/**
 * 浏览器端脚本：受试者切换、页签切换、语音播报、右侧助手（真实大模型 + 报告原文兜底）。
 * 打包为 IIFE 后内联进 dist/index.html；页面事实来自 <script id="viz-data">。
 * 密钥只读写 localStorage，只发往用户自己配置的端点；模型输出一律用 textContent 渲染。
 */
import {
  isRecognitionSupported,
  isSpeechSupported,
  speak,
  startListening,
  stopSpeaking,
} from '../../xpeng-health-demo/src/services/speech';
import { auditModelOutput, inspectUserInput } from '../../xpeng-health-demo/src/engine/safetyGuard';
import type { ChatData, ChatPerson, ChatPreset } from './chatTypes';

const CONFIG_KEY = 'subjectsviz_llm_config_v1';
const AUTOREAD_KEY = 'subjectsviz_autoread_v1';
const DEFAULT_PROVIDER = 'qwen';
const TAB_KEYS = ['overview', 'dims', 'indicators', 'criteria'];
const INPUT_PLACEHOLDER = '问问这份报告，例如：为什么是这个总分';

interface LlmConfig {
  provider: string;
  baseUrl: string;
  apiKey: string;
  modelName: string;
  temperature: number;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  basis?: string;
  meta?: string;
  notice?: string;
}

const qs = <T extends HTMLElement>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector(sel) as T | null;
const qsa = <T extends HTMLElement>(sel: string, root: ParentNode = document): T[] =>
  Array.prototype.slice.call(root.querySelectorAll(sel)) as T[];

function el(tag: string, cls: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}

const ICON_VOLUME =
  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';

function cleanText(t: string): string {
  return t
    .replace(/\r/g, '')
    .replace(/\*\*/g, '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\s*[-*]\s+/gm, '· ')
    .trim();
}

function metaClass(meta?: string): string {
  if (!meta) return '';
  if (meta.indexOf('模型回答') === 0)
    return 'rounded-pill border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-tag text-teal-700';
  if (meta.indexOf('报告原文') === 0)
    return 'rounded-pill border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-tag text-amber-700';
  return 'rounded-pill border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-tag text-rose-700';
}

function boot(): void {
  const dataEl = document.getElementById('viz-data');
  if (!dataEl || !dataEl.textContent) return;
  let data: ChatData;
  try {
    data = JSON.parse(dataEl.textContent) as ChatData;
  } catch {
    return;
  }
  const persons = data.persons;
  if (!persons || persons.length === 0) return;

  const rootEl = qs('[data-chat]');
  const logEl = qs('[data-chat-log]');
  const inputEl = qs<HTMLInputElement>('[data-chat-input]');
  const formEl = qs<HTMLFormElement>('[data-chat-form]');
  const sendBtnEl = qs('[data-chat-send]');
  if (!rootEl || !logEl || !inputEl || !formEl || !sendBtnEl) return;
  const root: HTMLElement = rootEl;
  const log: HTMLElement = logEl;
  const input: HTMLInputElement = inputEl;
  const form: HTMLFormElement = formEl;
  const sendBtn: HTMLElement = sendBtnEl;

  const subtitle = qs('[data-chat-subtitle]');
  const provenance = qs('[data-chat-provenance]');
  const statusEl = qs('[data-chat-status]');
  const suggestions = qs('[data-chat-suggestions]');
  const toastEl = qs('[data-toast]');
  const settings = qs('[data-settings]');
  const backdrop = qs('[data-chat-backdrop]');

  const histories = new Map<string, ChatMessage[]>();
  let activeCode = persons[0].code;
  let busy = false;
  let controller: AbortController | null = null;
  let speakingEl: HTMLElement | null = null;
  let autoRead = false;
  let toastTimer = 0;

  try {
    autoRead = window.localStorage.getItem(AUTOREAD_KEY) === '1';
  } catch {
    autoRead = false;
  }

  const currentPerson = (): ChatPerson =>
    persons.find((p) => p.code === activeCode) ?? persons[0];

  /* ---------- 小工具 ---------- */

  function toast(msg: string): void {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.add('hidden'), 2600);
  }

  function scrollToBottom(): void {
    if (log) log.scrollTop = log.scrollHeight;
  }

  function pushMessage(code: string, m: ChatMessage): void {
    const list = histories.get(code) ?? [];
    list.push(m);
    histories.set(code, list);
  }

  /* ---------- 受试者与页签 ---------- */

  function showPerson(code: string, push: boolean): void {
    const p = persons.find((x) => x.code === code) ?? persons[0];
    activeCode = p.code;
    qsa('[data-person]').forEach((b) =>
      b.setAttribute('aria-selected', b.getAttribute('data-person') === p.code ? 'true' : 'false'),
    );
    qsa('[data-person-panel]').forEach((s) =>
      s.classList.toggle('hidden', s.getAttribute('data-person-panel') !== p.code),
    );
    if (push) {
      try {
        window.history.replaceState(null, '', `#${p.code}`);
      } catch {
        /* 忽略 */
      }
    }
    applyPersonToChat(p);
    window.scrollTo(0, 0);
  }

  function showTab(code: string, tab: string): void {
    const panel = qs(`[data-person-panel="${code}"]`);
    if (!panel || TAB_KEYS.indexOf(tab) < 0) return;
    qsa('[data-tab]', panel).forEach((b) =>
      b.setAttribute('aria-selected', b.getAttribute('data-tab') === tab ? 'true' : 'false'),
    );
    qsa('[data-tab-panel]', panel).forEach((x) =>
      x.classList.toggle('hidden', x.getAttribute('data-tab-panel') !== tab),
    );
  }

  /* ---------- 语音播报 ---------- */

  function setSpeaking(node: HTMLElement | null): void {
    if (speakingEl) {
      speakingEl.classList.remove('is-speaking');
      speakingEl.closest('[data-voice-dock]')?.classList.remove('is-speaking');
    }
    speakingEl = node;
    if (node) {
      node.classList.add('is-speaking');
      node.closest('[data-voice-dock]')?.classList.add('is-speaking');
    }
  }

  function toggleSpeak(node: HTMLElement): void {
    const text = node.getAttribute('data-speak') ?? '';
    if (!text) return;
    if (speakingEl === node) {
      stopSpeaking();
      setSpeaking(null);
      return;
    }
    if (!isSpeechSupported()) {
      toast('当前浏览器不支持语音播报');
      return;
    }
    const ok = speak(text, {
      onStart: () => setSpeaking(node),
      onEnd: () => setSpeaking(null),
    });
    if (!ok) toast('没有可播报的内容');
  }

  /* ---------- 对话渲染 ---------- */

  function renderMessage(m: ChatMessage): HTMLElement {
    const wrap = el('div', m.role === 'user' ? 'flex justify-end' : 'flex flex-col gap-1');
    if (m.role === 'user') {
      wrap.appendChild(el('div', 'chat-bubble-u', m.text));
      return wrap;
    }
    const bubble = el('div', 'chat-bubble-a');
    const paras = cleanText(m.text)
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (paras.length === 0) bubble.appendChild(el('p', '', '…'));
    paras.forEach((p, i) => bubble.appendChild(el('p', i === 0 ? '' : 'mt-1.5', p)));
    wrap.appendChild(bubble);

    const foot = el('div', 'flex flex-wrap items-center gap-1.5 pl-1');
    if (m.meta) foot.appendChild(el('span', metaClass(m.meta), m.meta));
    if (m.basis) foot.appendChild(el('span', 'text-tag text-ink-muted', `依据：${m.basis}`));
    const sp = el('button', 'icon-btn h-6 w-6') as HTMLButtonElement;
    sp.type = 'button';
    sp.setAttribute('data-speak', cleanText(m.text));
    sp.setAttribute('aria-label', '播报这条回答');
    sp.title = '播报';
    sp.innerHTML = ICON_VOLUME;
    foot.appendChild(sp);
    wrap.appendChild(foot);

    if (m.notice) wrap.appendChild(el('p', 'pl-1 text-tag text-amber-700', m.notice));
    return wrap;
  }

  function welcomeMessage(p: ChatPerson): ChatMessage {
    const total =
      p.total != null ? `总分 ${p.total} 分` : `覆盖 ${p.coveragePct}%（本周期不给总分）`;
    const ask =
      p.total != null
        ? '可以问我为什么是这个分数、某项指标为什么扣分，或者这份报告不能说明什么。'
        : '可以问我为什么不给总分、某项指标为什么不判定，或者这份报告不能说明什么。';
    return {
      role: 'assistant',
      text: `已读取${p.label}的周期报告：${p.period.start} ~ ${p.period.end}，有效 ${p.period.validDays}/${p.period.days} 天，${total}。${ask}`,
      basis: `${p.formatLabel} · ${p.period.start} ~ ${p.period.end}`,
    };
  }

  function applyPersonToChat(p: ChatPerson): void {
    if (subtitle) subtitle.textContent = `周期报告解读 · ${p.label}`;
    renderProvenance(p);
    renderSuggestions(p);
    renderStatus();
    if (!histories.get(p.code) || histories.get(p.code)!.length === 0) {
      pushMessage(p.code, welcomeMessage(p));
    }
    log.innerHTML = '';
    (histories.get(p.code) ?? []).forEach((m) => log.appendChild(renderMessage(m)));
    scrollToBottom();
  }

  /* ---------- 模型配置 ---------- */

  const presetOf = (key: string): ChatPreset | undefined =>
    data.presets.find((p) => p.key === key);

  function loadConfig(): LlmConfig {
    try {
      const raw = window.localStorage.getItem(CONFIG_KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<LlmConfig>;
        return {
          provider: typeof p.provider === 'string' ? p.provider : DEFAULT_PROVIDER,
          baseUrl: typeof p.baseUrl === 'string' ? p.baseUrl : '',
          apiKey: typeof p.apiKey === 'string' ? p.apiKey : '',
          modelName: typeof p.modelName === 'string' ? p.modelName : '',
          temperature:
            typeof p.temperature === 'number' && !Number.isNaN(p.temperature)
              ? Math.min(1, Math.max(0, p.temperature))
              : 0.3,
        };
      }
    } catch {
      /* 存储不可用或内容损坏 */
    }
    const d = presetOf(DEFAULT_PROVIDER);
    return {
      provider: DEFAULT_PROVIDER,
      baseUrl: d?.baseUrl ?? '',
      apiKey: '',
      modelName: d?.defaultModel ?? '',
      temperature: 0.3,
    };
  }

  function saveConfig(cfg: LlmConfig): void {
    try {
      window.localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    } catch {
      toast('浏览器不允许写入本地存储，配置只在本次会话有效');
    }
  }

  const isConfigured = (cfg: LlmConfig): boolean =>
    !!cfg.baseUrl.trim() && (!!cfg.apiKey.trim() || /localhost|127\.0\.0\.1/.test(cfg.baseUrl));

  const headersFor = (cfg: LlmConfig): Record<string, string> => ({
    'Content-Type': 'application/json',
    ...(cfg.apiKey.trim() ? { Authorization: `Bearer ${cfg.apiKey.trim()}` } : {}),
  });

  function renderStatus(): void {
    if (!statusEl) return;
    if (isConfigured(loadConfig())) {
      statusEl.classList.add('hidden');
      statusEl.textContent = '';
      return;
    }
    statusEl.classList.remove('hidden');
    statusEl.textContent = '';
    statusEl.appendChild(document.createTextNode('未配置模型：助手只做报告原文回答，不做推理。'));
    const b = el('button', 'ml-1 font-semibold underline', '打开设置') as HTMLButtonElement;
    b.type = 'button';
    b.setAttribute('data-action', 'open-settings');
    statusEl.appendChild(b);
    statusEl.appendChild(document.createTextNode('可接入你自己的大模型。'));
  }

  function renderProvenance(p: ChatPerson): void {
    if (!provenance) return;
    const cfg = loadConfig();
    provenance.textContent = '';
    [
      p.sourceNote,
      `覆盖：可判定 ${p.countedDims}/${p.dimCount} 维度，权重覆盖 ${p.coveragePct}%${
        p.total != null ? `，总分 ${p.total}` : '，本周期不给总分'
      }`,
      '口径：维度分与指标分口径不同，指标分只用于解释维度分；不判定的维度不给结论。',
      '范围：模型只看得到当前这一位受试者的数据，不做横向比较。',
      `模式：${isConfigured(cfg) ? `已接入模型 ${cfg.modelName}` : '未配置模型，仅报告原文回答'}`,
    ].forEach((t) => provenance.appendChild(el('p', '', t)));
  }

  function renderSuggestions(p: ChatPerson): void {
    if (!suggestions) return;
    suggestions.textContent = '';
    p.suggestions.forEach((s) => {
      const b = el('button', 'chat-chip', s) as HTMLButtonElement;
      b.type = 'button';
      b.setAttribute('data-suggest', s);
      suggestions.appendChild(b);
    });
  }

  /* ---------- 设置弹窗 ---------- */

  function field(name: string): HTMLInputElement | HTMLSelectElement | null {
    return settings ? qs<HTMLInputElement | HTMLSelectElement>(`[data-setting="${name}"]`, settings) : null;
  }

  function setField(name: string, value: string): void {
    const f = field(name);
    if (f) f.value = value;
  }

  const fieldValue = (name: string): string => field(name)?.value ?? '';

  function showHint(provider: string): void {
    const hint = settings ? qs('[data-setting-hint]', settings) : null;
    if (hint) hint.textContent = presetOf(provider)?.hint ?? '';
  }

  function setSettingStatus(text: string, kind: 'ok' | 'err' | ''): void {
    const node = settings ? qs('[data-setting-status]', settings) : null;
    if (!node) return;
    node.textContent = text;
    node.className =
      'mt-2 rounded-btn px-2.5 py-1.5 text-tag ' +
      (kind === 'ok'
        ? 'bg-emerald-50 text-emerald-700'
        : kind === 'err'
          ? 'bg-rose-50 text-rose-700'
          : 'bg-slate-100 text-ink-soft');
    node.classList.toggle('hidden', !text);
  }

  function openSettings(): void {
    if (!settings) return;
    const cfg = loadConfig();
    setField('provider', cfg.provider);
    setField('baseUrl', cfg.baseUrl);
    setField('modelName', cfg.modelName);
    setField('apiKey', cfg.apiKey);
    showHint(cfg.provider);
    setSettingStatus('', '');
    settings.classList.remove('hidden');
    settings.classList.add('flex');
  }

  function closeSettings(): void {
    if (!settings) return;
    settings.classList.add('hidden');
    settings.classList.remove('flex');
  }

  function readSettings(): LlmConfig {
    const cur = loadConfig();
    return {
      provider: fieldValue('provider') || cur.provider,
      baseUrl: fieldValue('baseUrl').trim(),
      apiKey: fieldValue('apiKey').trim(),
      modelName: fieldValue('modelName').trim(),
      temperature: cur.temperature,
    };
  }

  function afterConfigChange(cfg: LlmConfig): void {
    renderStatus();
    renderProvenance(currentPerson());
    if (!isConfigured(cfg)) {
      setSettingStatus('已保存。当前没有可用密钥，助手仍只做报告原文回答。', 'ok');
    } else {
      setSettingStatus('已保存到本机浏览器。', 'ok');
    }
  }

  function saveSettings(): void {
    const cfg = readSettings();
    saveConfig(cfg);
    afterConfigChange(cfg);
  }

  function clearKey(): void {
    const cfg = loadConfig();
    cfg.apiKey = '';
    saveConfig(cfg);
    setField('apiKey', '');
    setSettingStatus('已清除本机保存的密钥。', 'ok');
    renderStatus();
    renderProvenance(currentPerson());
  }

  async function testConnection(): Promise<void> {
    const cfg = readSettings();
    if (!cfg.baseUrl.trim()) {
      setSettingStatus('请先填写 Base URL。', 'err');
      return;
    }
    if (!isConfigured(cfg)) {
      setSettingStatus('请先填写 API Key（本地端点可留空）。', 'err');
      return;
    }
    setSettingStatus('正在测试连接…', '');
    const ctl = new AbortController();
    const timer = window.setTimeout(() => ctl.abort(), 15000);
    const startedAt = performance.now();
    try {
      const res = await fetch(`${cfg.baseUrl.replace(/\/+$/, '')}/chat/completions`, {
        method: 'POST',
        headers: headersFor(cfg),
        body: JSON.stringify({
          model: cfg.modelName,
          messages: [{ role: 'user', content: '请回复：OK' }],
          max_tokens: 8,
          stream: false,
        }),
        signal: ctl.signal,
      });
      const ms = Math.round(performance.now() - startedAt);
      if (!res.ok) {
        const t = await res.text().catch(() => '');
        setSettingStatus(`HTTP ${res.status}：${(t || '鉴权或模型名校验失败').slice(0, 120)}`, 'err');
        return;
      }
      setSettingStatus(`连接成功（模型 ${cfg.modelName} 响应正常，延迟 ${ms} ms）。记得点保存。`, 'ok');
    } catch (err) {
      setSettingStatus(
        err instanceof DOMException && err.name === 'AbortError'
          ? '请求超时（>15s），请检查网络或端点地址。'
          : '网络请求失败：端点不可达，或浏览器跨域（CORS）限制。',
        'err',
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  /* ---------- 提示词与兜底回答 ---------- */

  function buildSystemPrompt(p: ChatPerson): string {
    const dims = p.dims
      .map((d) => {
        const head = `- ${d.title}｜${d.statusLabel}｜${
          d.counted
            ? `维度分 ${d.score}｜权重 ${d.weightPct}%`
            : `不参与计算（${d.skipReason ?? '口径不足'}）`
        }`;
        const factors = d.factors.map(
          (f) =>
            `  · ${f.label}${f.impact > 0 ? `（扣 ${f.impact} 分）` : '（观察项，不扣分）'}；依据：${f.basis}`,
        );
        return [head, ...factors].join('\n');
      })
      .join('\n');
    const indicators = p.indicators
      .map(
        (i) =>
          `- ${i.label}：${i.value == null ? '无有效数值' : i.value}${
            i.days != null ? `（${i.days} 天有效）` : ''
          }｜${i.judged && i.score != null ? `指标分 ${i.score}` : '不判定'}｜${i.basis.join('；')}`,
      )
      .join('\n');
    const advice = p.advice.map((a) => `- ${a.title}：${a.text}（依据：${a.basis}）`).join('\n');
    const quality = p.quality.map((q) => `- ${q.label}：${q.detail}`).join('\n');
    const unused = p.unused.map((u) => `- ${u.label}（${u.file}）：${u.why}`).join('\n');

    return [
      '你是「健康助手」，只根据下面这一份周期健康报告的数据回答问题。',
      '',
      '【硬性边界】',
      '1. 不做临床诊断或确诊，不开处方，不建议加、减、停任何药物。',
      '2. 不编造参考区间、参考人群数据或生物年龄；报告里没有的数值一律说没有。',
      '3. 不得由心率变异性（HRV / PRV / SDNN）反推呼吸频率。',
      '4. 不与其他受试者横向比较，只做个人周期内的纵向比较。',
      '5. 标为「不判定 / 数据不足 / 未接入」的维度与指标不给结论，只说明原因。',
      '6. 分数只反映偏离幅度，不反映严重程度；报告仅作健康趋势参考。',
      '',
      '【输出格式】中文，280 字以内，分 4 段，每段一行：',
      '1. 结论：一句话直接回答。',
      '2. 依据：引用报告里的具体数值与时段。',
      '3. 建议：可执行、低风险的动作。',
      '4. 边界：说明这份报告不能说明什么；涉及确诊或用药时提示就医。',
      '最后另起一行写：依据：<本次引用到的数据项，用顿号分隔>。',
      '',
      '【报告数据】',
      `对象：${p.label}（${p.formatLabel}），周期 ${p.period.start} ~ ${p.period.end}，有效 ${p.period.validDays}/${p.period.days} 天`,
      `等级：${p.gradeLabel}；${
        p.total != null ? `总分 ${p.total}` : `本周期不给总分，覆盖 ${p.coveragePct}%`
      }（${p.totalReason}）`,
      `一句话结论：${p.headline}`,
      '摘要：',
      ...p.summary.map((s) => `- ${s}`),
      '维度（状态｜维度分｜权重｜扣分与观察因子）：',
      dims,
      '指标明细（数值｜指标分｜依据）：',
      indicators,
      '建议：',
      advice,
      '数据边界：',
      ...p.boundary.map((b) => `- ${b}`),
      '口径与数据质量（不扣健康分）：',
      quality,
      ...(unused ? ['导出中未纳入结论的文件：', unused] : []),
      p.sourceNote,
    ].join('\n');
  }

  function buildMessages(
    p: ChatPerson,
    history: ChatMessage[],
    question: string,
  ): { role: string; content: string }[] {
    const messages: { role: string; content: string }[] = [
      { role: 'system', content: buildSystemPrompt(p) },
    ];
    history
      .slice(0, -1)
      .slice(-6)
      .forEach((m) => messages.push({ role: m.role, content: m.text }));
    messages.push({ role: 'user', content: question });
    return messages;
  }

  function interceptText(labels: string[]): string {
    return [
      `这类问题涉及临床确诊或用药调整，助手不能回答（识别到：${labels.join('、')}）。`,
      '这份周期报告只由可穿戴设备导出的数据生成，只能用于个人周期内的健康趋势参考，不能用于确诊疾病，也不能替代医生开具或调整处方。',
      '建议把报告里的数值与时段整理好，带去正规医院对应科室，由医生结合病史、体格检查与必要的检验检查判断；用药请严格遵医嘱，不要自行加服、停用或更改剂量。',
      '如果出现剧烈胸痛、呼吸困难、突发晕厥等急症，请立即就近急诊或拨打 120。',
    ].join('\n');
  }

  interface KnowledgeItem {
    label: string;
    text: string;
    hay: string;
  }

  function knowledgeItems(p: ChatPerson): KnowledgeItem[] {
    const items: KnowledgeItem[] = [];
    items.push({
      label: '总分口径',
      text: `${
        p.total != null ? `总分 ${p.total} 分` : `本周期不给总分，覆盖 ${p.coveragePct}%`
      }：${p.totalReason}。`,
      hay: '总分 分数 怎么算 权重 覆盖 为什么',
    });
    items.push({ label: '一句话结论', text: p.headline, hay: `结论 总结 概览 情况 ${p.headline}` });
    p.summary.forEach((s) => items.push({ label: '报告摘要', text: s, hay: s }));
    p.dims.forEach((d) => {
      items.push({
        label: `${d.title}维度`,
        text: `${d.title}：${d.statusLabel}${
          d.counted
            ? `，维度分 ${d.score}，权重 ${d.weightPct}%`
            : `，不参与计算（${d.skipReason ?? '口径不足'}）`
        }。`,
        hay: `${d.title} ${d.statusLabel} 维度分 权重`,
      });
      d.factors.forEach((f) =>
        items.push({
          label: `${d.title} · ${f.impact > 0 ? '扣分因子' : '观察项'}`,
          text: `${f.label}${f.impact > 0 ? `（扣 ${f.impact} 分）` : '（观察项，不扣分）'}。依据：${f.basis}`,
          hay: `${d.title} ${f.label} ${f.basis} 扣分 为什么`,
        }),
      );
      d.trends.forEach((t) =>
        items.push({
          label: `${d.title} · 周期内变化`,
          text: `${t.label}：前半段 ${t.first.toFixed(1)} → 后半段 ${t.second.toFixed(1)}（${
            t.diffPct > 0 ? '+' : ''
          }${t.diffPct.toFixed(1)}%）。`,
          hay: `${t.label} 趋势 变化 前后半段 上升 下降`,
        }),
      );
    });
    p.indicators.forEach((i) =>
      items.push({
        label: `指标分 · ${i.label}`,
        text: `${i.label}：${i.value == null ? '无有效数值' : i.value}${
          i.days != null ? `（${i.days} 天有效）` : ''
        }，${i.judged && i.score != null ? `指标分 ${i.score}` : '不判定'}。${i.basis.join('；')}`,
        hay: `${i.label} ${i.dimTitle} 指标分 区间 扣分`,
      }),
    );
    p.advice.forEach((a) =>
      items.push({
        label: `建议 · ${a.title}`,
        text: `${a.title}：${a.text}（依据：${a.basis}）`,
        hay: `${a.title} ${a.text} 建议 怎么办 怎么做`,
      }),
    );
    p.boundary.forEach((b) =>
      items.push({ label: '数据边界', text: b, hay: `${b} 不能说明 边界 局限 注意` }),
    );
    p.quality.forEach((q) =>
      items.push({ label: '口径与数据质量', text: `${q.label}：${q.detail}`, hay: `${q.label} ${q.detail} 质量 口径` }),
    );
    p.unused.forEach((u) =>
      items.push({ label: '未纳入结论的文件', text: `${u.label}（${u.file}）：${u.why}`, hay: `${u.label} ${u.why}` }),
    );
    return items;
  }

  function bigrams(s: string): Set<string> {
    const t = s.replace(/[\s，。、：:；;？?！!（）()·\-—~「」]/g, '');
    const out = new Set<string>();
    for (let i = 0; i + 1 < t.length; i += 1) out.add(t.slice(i, i + 2));
    return out;
  }

  function localAnswer(
    p: ChatPerson,
    q: string,
    meta = '报告原文回答 · 未配置模型',
  ): ChatMessage {
    const qg = bigrams(q);
    const need = qg.size <= 2 ? 1 : 2;
    const hits = knowledgeItems(p)
      .map((it) => {
        const hg = bigrams(it.hay);
        let n = 0;
        qg.forEach((g) => {
          if (hg.has(g)) n += 1;
        });
        return { it, n };
      })
      .filter((x) => x.n >= need)
      .sort((a, b) => b.n - a.n)
      .slice(0, 3);

    if (hits.length === 0) {
      return {
        role: 'assistant',
        meta,
        text: '报告里没有直接对应的内容。可以换一种问法，例如：为什么是这个总分？某项指标为什么扣分？这份报告不能说明什么？',
        basis: `${p.label} 周期报告`,
      };
    }
    return {
      role: 'assistant',
      meta,
      text: [
        '以下为报告原文摘录（未调用大模型，不做推理）：',
        ...hits.map((x, i) => `${i + 1}. ${x.it.text}`),
      ].join('\n'),
      basis: Array.from(new Set(hits.map((x) => x.it.label))).join('、'),
    };
  }

  function splitBasis(text: string): { body: string; basis?: string } {
    const lines = cleanText(text).split('\n');
    let basis: string | undefined;
    for (let i = lines.length - 1; i >= 0; i -= 1) {
      const m = lines[i].match(/^\s*依据[：:]\s*(.+)$/);
      if (m) {
        basis = m[1].replace(/[。.]$/, '').trim();
        lines.splice(i, 1);
        break;
      }
    }
    return { body: lines.join('\n').trim(), basis };
  }

  /* ---------- 调用模型 ---------- */

  async function readStream(
    body: ReadableStream<Uint8Array>,
    onDelta: (t: string) => void,
  ): Promise<string> {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let out = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      for (const raw of lines) {
        const line = raw.trim();
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          const j = JSON.parse(payload) as {
            choices?: { delta?: { content?: string }; message?: { content?: string } }[];
          };
          const d = j?.choices?.[0]?.delta?.content ?? j?.choices?.[0]?.message?.content ?? '';
          if (typeof d === 'string' && d) {
            out += d;
            onDelta(out);
          }
        } catch {
          /* 忽略非 JSON 行 */
        }
      }
    }
    return out;
  }

  async function requestModel(
    cfg: LlmConfig,
    messages: { role: string; content: string }[],
    signal: AbortSignal,
    onDelta: (t: string) => void,
  ): Promise<string> {
    const endpoint = `${cfg.baseUrl.replace(/\/+$/, '')}/chat/completions`;
    const payload = {
      model: cfg.modelName,
      messages,
      temperature: cfg.temperature,
      max_tokens: 800,
      stream: true,
    };
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: headersFor(cfg),
      body: JSON.stringify(payload),
      signal,
    });
    if (!res.ok) {
      const t = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status}：${(t || '鉴权或模型名校验失败').slice(0, 160)}`);
    }
    if (res.body) {
      const text = await readStream(res.body, onDelta);
      if (text.trim()) return text;
    }
    // 端点不支持流式时退回一次性返回
    const res2 = await fetch(endpoint, {
      method: 'POST',
      headers: headersFor(cfg),
      body: JSON.stringify({ ...payload, stream: false }),
      signal,
    });
    if (!res2.ok) {
      const t = await res2.text().catch(() => '');
      throw new Error(`HTTP ${res2.status}：${(t || '鉴权或模型名校验失败').slice(0, 160)}`);
    }
    const j = (await res2.json()) as { choices?: { message?: { content?: string } }[] };
    const content = j?.choices?.[0]?.message?.content ?? '';
    if (!content) throw new Error('模型返回为空');
    onDelta(content);
    return content;
  }

  function createStreamBubble(): { wrap: HTMLElement; update: (t: string) => void } {
    const wrap = el('div', 'flex flex-col gap-1');
    const bubble = el('div', 'chat-bubble-a');
    const p = el('p', '', '正在读取报告并生成回答…');
    bubble.appendChild(p);
    wrap.appendChild(bubble);
    let pending = '';
    let raf = 0;
    return {
      wrap,
      update(t: string) {
        pending = t;
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          p.textContent = cleanText(pending) || '…';
          scrollToBottom();
        });
      },
    };
  }

  function setBusy(on: boolean): void {
    sendBtn.setAttribute('aria-label', on ? '停止' : '发送');
    sendBtn.classList.toggle('opacity-60', on);
    input.placeholder = on ? '正在生成回答，可点右侧按钮停止' : INPUT_PLACEHOLDER;
  }

  async function send(rawText: string): Promise<void> {
    const q = rawText.trim();
    if (!q || busy) return;
    const code = activeCode;
    const person = persons.find((p) => p.code === code);
    if (!person) return;

    input.value = '';
    pushMessage(code, { role: 'user', text: q });
    log.appendChild(renderMessage({ role: 'user', text: q }));
    scrollToBottom();

    busy = true;
    setBusy(true);

    const reply = (m: ChatMessage): void => {
      pushMessage(code, m);
      if (code !== activeCode) return;
      log.appendChild(renderMessage(m));
      scrollToBottom();
      if (autoRead && m.role === 'assistant' && isSpeechSupported()) speak(m.text);
    };

    try {
      const gate = inspectUserInput(q);
      if (gate.triggered) {
        reply({
          role: 'assistant',
          text: interceptText(gate.matchedLabels),
          meta: '安全门控',
          basis: '输入门控规则',
        });
        return;
      }

      const cfg = loadConfig();
      if (!isConfigured(cfg)) {
        reply(localAnswer(person, q));
        return;
      }

      const stream = createStreamBubble();
      log.appendChild(stream.wrap);
      scrollToBottom();

      controller = new AbortController();
      const timer = window.setTimeout(() => controller?.abort(), 90000);
      let raw = '';
      try {
        raw = await requestModel(
          cfg,
          buildMessages(person, histories.get(code) ?? [], q),
          controller.signal,
          (t) => {
            if (code === activeCode) stream.update(t);
          },
        );
      } catch (err) {
        stream.wrap.remove();
        const aborted = err instanceof DOMException && err.name === 'AbortError';
        if (aborted && code !== activeCode) {
          reply({ role: 'assistant', text: '（已切换受试者，本次回答已中止。）', meta: '请求失败' });
          return;
        }
        const reason = aborted
          ? '请求超时或已中止。'
          : `模型请求失败：${err instanceof Error ? err.message : String(err)}`;
        reply({
          role: 'assistant',
          text: `${reason}\n可点右上角设置检查端点、模型名与密钥；浏览器跨域（CORS）限制也会导致失败。下面先给出报告原文摘录。`,
          meta: '请求失败',
        });
        reply(localAnswer(person, q, '报告原文回答 · 模型请求失败'));
        return;
      } finally {
        window.clearTimeout(timer);
        controller = null;
      }

      const audit = auditModelOutput(raw, '');
      let text = raw;
      let notice: string | undefined;
      if (audit.intercepted) {
        text = audit.sanitizedText;
        notice = `输出校验门控已改写：${audit.matchedRedLines.join('、')}`;
      }
      const split = splitBasis(text);
      stream.wrap.remove();
      reply({
        role: 'assistant',
        text: split.body || cleanText(raw),
        basis: split.basis ?? `${person.label} 周期报告（${person.period.start} ~ ${person.period.end}）`,
        meta: `模型回答 · ${cfg.modelName}`,
        notice,
      });
    } finally {
      busy = false;
      setBusy(false);
    }
  }

  /* ---------- 事件绑定 ---------- */

  function handleAction(name: string): void {
    switch (name) {
      case 'print':
        window.print();
        break;
      case 'open-chat':
        root.setAttribute('data-chat', 'open');
        break;
      case 'close-chat':
        root.setAttribute('data-chat', 'closed');
        break;
      case 'toggle-provenance':
        provenance?.classList.toggle('hidden');
        break;
      case 'open-settings':
        openSettings();
        break;
      case 'close-settings':
        closeSettings();
        break;
      case 'save-settings':
        saveSettings();
        break;
      case 'test-connection':
        void testConnection();
        break;
      case 'clear-key':
        clearKey();
        break;
      case 'voice-input':
        if (!isRecognitionSupported()) {
          toast('当前浏览器不支持语音输入');
          break;
        }
        if (startListening((t) => void send(t), (msg) => toast(`语音识别失败：${msg}`))) {
          toast('正在聆听…');
        }
        break;
      default:
        break;
    }
  }

  document.addEventListener('click', (ev) => {
    const target = ev.target;
    if (!(target instanceof Element)) return;

    const personBtn = target.closest('[data-person]');
    if (personBtn) {
      showPerson(personBtn.getAttribute('data-person') ?? '', true);
      return;
    }

    const tabBtn = target.closest('[data-tab]');
    if (tabBtn) {
      const panel = tabBtn.closest('[data-person-panel]');
      const code = panel?.getAttribute('data-person-panel') ?? activeCode;
      showTab(code, tabBtn.getAttribute('data-tab') ?? '');
      return;
    }

    const goto = target.closest('[data-goto-tab]');
    if (goto) {
      const panel = goto.closest('[data-person-panel]');
      const code = panel?.getAttribute('data-person-panel') ?? activeCode;
      showTab(code, goto.getAttribute('data-goto-tab') ?? '');
      const ind = goto.getAttribute('data-goto-ind');
      if (ind) {
        window.requestAnimationFrame(() => {
          document.getElementById(`ind-${ind}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      } else {
        const bar = panel ? qs('[data-tabbar]', panel) : null;
        bar?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    const suggest = target.closest('[data-suggest]');
    if (suggest) {
      void send(suggest.getAttribute('data-suggest') ?? '');
      return;
    }

    const speakBtn = target.closest('[data-speak]');
    if (speakBtn instanceof HTMLElement) {
      toggleSpeak(speakBtn);
      return;
    }

    const action = target.closest('[data-action]');
    if (action) handleAction(action.getAttribute('data-action') ?? '');
  });

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (busy) {
      controller?.abort();
      return;
    }
    void send(input.value);
  });

  backdrop?.addEventListener('click', () => root.setAttribute('data-chat', 'closed'));

  document.addEventListener('keydown', (ev) => {
    if (ev.key !== 'Escape') return;
    closeSettings();
    root.setAttribute('data-chat', 'closed');
  });

  const providerField = field('provider');
  providerField?.addEventListener('change', () => {
    const p = presetOf(providerField.value);
    if (p) {
      setField('baseUrl', p.baseUrl);
      setField('modelName', p.defaultModel);
    }
    showHint(providerField.value);
  });

  const autoReadBox = qs<HTMLInputElement>('[data-action="auto-read"]');
  if (autoReadBox) {
    autoReadBox.checked = autoRead;
    autoReadBox.addEventListener('change', () => {
      autoRead = autoReadBox.checked;
      try {
        window.localStorage.setItem(AUTOREAD_KEY, autoRead ? '1' : '0');
      } catch {
        /* 忽略 */
      }
      if (!autoRead) stopSpeaking();
    });
  }

  if (!isRecognitionSupported()) {
    qs('[data-action="voice-input"]')?.classList.add('hidden');
  }

  /* ---------- 启动 ---------- */

  const hour = new Date().getHours();
  const greeting = hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
  qsa('[data-greeting]').forEach((node) => {
    node.textContent = greeting;
  });

  const hash = (window.location.hash || '').replace(/^#/, '');
  const [hashCode, hashTab] = hash.split('/');
  const startPerson = persons.find((p) => p.code === hashCode) ?? persons[0];
  showPerson(startPerson.code, false);
  if (hashTab) showTab(startPerson.code, hashTab);
}

boot();
