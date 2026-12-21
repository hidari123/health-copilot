/**
 * 四位受试者 · 周期健康评分可视化页（静态渲染 + 一段浏览器脚本）。
 * 版式：顶部栏 → 左侧首页式概览（问候 / 结论 + 喇叭 / 胶囊按钮 / 指标卡）+ 页签，右侧对话面板。
 * 数据与评分口径只读复用 xpeng-health-demo 的 src；本页只新增「指标明细分」与版式。
 */
import {
  Bot,
  ChevronRight,
  Layers,
  Mic,
  Printer,
  Send,
  Settings,
  Volume2,
  X,
} from 'lucide-react';
import { WATCH_PERSON_REPORTS } from '../../xpeng-health-demo/src/data/watchReports';
import { buildPersonScore, type PersonScore } from '../../xpeng-health-demo/src/engine/watchScore';
import { ScoreRing } from '../../xpeng-health-demo/src/components/ReportVisuals';
import { LLM_PROVIDER_PRESETS } from '../../xpeng-health-demo/src/services/llmService';
import type { LLMProviderPreset } from '../../xpeng-health-demo/src/types/health';
import type { WatchPersonReport } from '../../xpeng-health-demo/src/types/watchReport';
import { buildIndicatorScores } from './indicatorScore';
import { GRADE_META, SUB, TABS } from './meta';
import { CriteriaPanel, DimScorePanel, IndicatorPanel, OverviewPanel } from './panels';

function LogoMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
      <rect width="28" height="28" rx="8" fill="#0D9488" />
      <path
        d="M5 15h4l2-5 3 9 2.5-6 1.5 2H23"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TopBar({ persons }: { persons: WatchPersonReport[] }) {
  return (
    <header className="no-print sticky top-0 z-30 h-14 border-b border-[#E6E3DC] bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-full max-w-[1440px] items-center gap-2 px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <LogoMark />
          <span className="hidden truncate text-title font-bold sm:inline">健康管家</span>
          <span
            className={`hidden rounded-pill border border-[#E6E3DC] bg-white px-2 py-0.5 text-tag ${SUB} md:inline`}
          >
            脱敏数据 · 非临床
          </span>
        </div>

        <div
          role="tablist"
          aria-label="选择受试者"
          className="mx-auto flex min-w-0 items-center gap-1 overflow-x-auto rounded-pill bg-slate-100/90 p-1"
        >
          {persons.map((p, i) => {
            const s = buildPersonScore(p);
            const g = GRADE_META[p.grade];
            return (
              <button
                key={p.code}
                type="button"
                role="tab"
                data-person={p.code}
                aria-selected={i === 0 ? 'true' : 'false'}
                title={`${p.label} · ${s.total != null ? `总分 ${s.total}` : `覆盖 ${s.coveragePct}%`}`}
                className="seg-btn whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: g.ring }} />
                  <span className="hidden sm:inline">受试者</span>
                  <span>{p.code}</span>
                  <span className="font-mono font-normal opacity-80">
                    {s.total != null ? s.total : `${s.coveragePct}%`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            data-action="print"
            className="icon-btn"
            aria-label="打印或存为 PDF"
            title="打印 / 存为 PDF（输出当前受试者的全部页签）"
          >
            <Printer className="h-4 w-4" />
          </button>
          <button
            type="button"
            data-action="open-chat"
            className="inline-flex h-8 items-center gap-1 rounded-pill bg-[#0D9488] px-2.5 text-tag font-semibold text-white lg:hidden"
          >
            <Bot className="h-3.5 w-3.5" />
            助手
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ person, score }: { person: WatchPersonReport; score: PersonScore }) {
  const grade = GRADE_META[person.grade];
  const waveId = `heroWave-${person.code}`;
  return (
    <div className="hero-card">
      <div
        className="hero-orb"
        style={{ width: 340, height: 340, right: -80, top: -140, background: 'rgba(13,148,136,0.26)' }}
      />
      <div
        className="hero-orb"
        style={{ width: 280, height: 280, right: 140, bottom: -160, background: 'rgba(14,165,233,0.2)' }}
      />
      <svg
        className="pointer-events-none absolute bottom-0 right-0 h-40 w-3/4"
        viewBox="0 0 600 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={waveId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0D9488" stopOpacity="0.2" />
            <stop offset="1" stopColor="#0D9488" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 118 C 90 60, 170 150, 250 100 S 420 40, 600 108 L600 160 L0 160 Z"
          fill={`url(#${waveId})`}
        />
        <path
          d="M0 96 C 110 36, 210 140, 310 88 S 500 28, 600 78"
          fill="none"
          stroke="#0D9488"
          strokeOpacity="0.28"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="relative flex flex-wrap items-center gap-6 p-5 sm:p-6">
        <div className="min-w-[260px] flex-1">
          <div className={`flex flex-wrap items-center gap-2 text-tag ${SUB}`}>
            <span>{person.formatLabel}</span>
            <span>·</span>
            <span>
              周期 {person.period.start} ~ {person.period.end}
            </span>
            <span>·</span>
            <span>
              有效 {person.period.validDays}/{person.period.days} 天
            </span>
          </div>

          <h2 className="mt-1 text-[32px] font-bold leading-tight tracking-tight sm:text-[40px]">
            <span data-greeting>你好</span>，{person.label}
          </h2>

          <p className="mt-2.5 flex items-start gap-2 text-verdict font-semibold leading-snug">
            <span className="min-w-0">{person.copy.headline}</span>
            <button
              type="button"
              data-speak={person.copy.headline}
              className="icon-btn mt-0.5 shrink-0"
              aria-label="播报结论"
              title="播报结论"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </p>

          <div className="no-print mt-4 flex flex-wrap gap-2.5">
            <button type="button" data-goto-tab="dims" className="capsule-primary">
              查看维度评分
            </button>
            <button type="button" data-goto-tab="criteria" className="capsule-secondary">
              口径与数据质量
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="rounded-full bg-white/70 p-3 shadow-sm backdrop-blur">
            <ScoreRing
              value={score.total ?? score.coveragePct}
              size={152}
              stroke={13}
              color={grade.ring}
              trackColor="rgba(226,232,240,0.9)"
              centerLabel={score.total != null ? String(score.total) : `${score.coveragePct}%`}
              centerSub={score.total != null ? '总分' : '覆盖'}
            />
          </div>
          <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
            <span className={`rounded-pill border px-2 py-0.5 text-tag font-semibold ${grade.chip}`}>
              {grade.label}
            </span>
            <span className="rounded-pill border border-white/80 bg-white/80 px-2 py-0.5 text-tag text-ink-soft">
              可判定 {score.countedDims}/{score.dimCount} 维度
            </span>
            <span className="rounded-pill border border-white/80 bg-white/80 px-2 py-0.5 text-tag text-ink-soft">
              覆盖 {score.coveragePct}%
            </span>
          </div>
          <p className={`mt-1.5 max-w-[240px] text-center text-tag ${SUB}`}>
            {score.total != null ? '0–100 · 可判定维度加权' : '本周期不给总分，只给覆盖度'}
          </p>
        </div>
      </div>
    </div>
  );
}

function PersonSection({ person, active }: { person: WatchPersonReport; active: boolean }) {
  const score = buildPersonScore(person);
  const indicators = buildIndicatorScores(person, score);
  const speechText = [person.copy.headline, ...person.copy.summary].join('。');

  return (
    <section
      data-person-panel={person.code}
      className={active ? '' : 'hidden'}
      aria-label={person.label}
    >
      <Hero person={person} score={score} />

      <div data-tabbar className="no-print mt-4 flex flex-wrap items-center gap-2 scroll-mt-16">
        {TABS.map((t, i) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            data-tab={t.key}
            aria-selected={i === 0 ? 'true' : 'false'}
            className="tab-btn"
          >
            {t.label}
          </button>
        ))}
      </div>

      <div data-tab-panel="overview" className="mt-3 space-y-4">
        <OverviewPanel person={person} score={score} indicators={indicators} />
      </div>
      <div data-tab-panel="dims" className="mt-3 hidden space-y-4">
        <DimScorePanel person={person} score={score} indicators={indicators} />
      </div>
      <div data-tab-panel="indicators" className="mt-3 hidden space-y-4">
        <IndicatorPanel person={person} score={score} indicators={indicators} />
      </div>
      <div data-tab-panel="criteria" className="mt-3 hidden space-y-4">
        <CriteriaPanel person={person} score={score} />
      </div>

      {/* 底部语音条：播报结论与依据 */}
      <div
        data-voice-dock
        className="voice-dock no-print sticky bottom-3 z-20 mx-auto mt-4 flex w-fit max-w-full items-center gap-2 rounded-pill border border-white/80 bg-white/90 px-3 py-1.5 shadow-lg backdrop-blur"
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
          <Volume2 className="h-3.5 w-3.5" />
        </span>
        <button type="button" data-speak={speechText} className="text-tag font-semibold text-ink-soft">
          播报结论与依据
        </button>
        <span className="flex h-4 items-end gap-[2px]" aria-hidden="true">
          <span className="eq-bar h-full w-[2px] rounded-full bg-[#0D9488]" />
          <span className="eq-bar h-full w-[2px] rounded-full bg-[#0D9488]" style={{ animationDelay: '0.15s' }} />
          <span className="eq-bar h-full w-[2px] rounded-full bg-[#0D9488]" style={{ animationDelay: '0.3s' }} />
          <span className="eq-bar h-full w-[2px] rounded-full bg-[#0D9488]" style={{ animationDelay: '0.45s' }} />
        </span>
      </div>
    </section>
  );
}

function ChatPanel() {
  return (
    <>
      <div
        data-chat-backdrop
        className="chat-backdrop no-print fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[2px]"
      />
      <aside
        id="chat-panel"
        className="chat-panel no-print lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] lg:self-start"
        aria-label="健康助手"
      >
        <div className="flex h-full flex-col border-l border-[#E6E3DC] bg-[#F7F6F2]/95 backdrop-blur">
          <div className="flex items-center gap-2.5 border-b border-[#E6E3DC] bg-white/90 px-3.5 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
              <Bot className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-body font-bold">健康助手</div>
              <div data-chat-subtitle className={`truncate text-tag ${SUB}`}>
                周期报告解读
              </div>
            </div>
            <button
              type="button"
              data-action="open-settings"
              className="icon-btn"
              aria-label="模型设置"
              title="模型设置"
            >
              <Settings className="h-4 w-4" />
            </button>
            <button
              type="button"
              data-action="close-chat"
              className="icon-btn lg:hidden"
              aria-label="关闭助手"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 border-b border-[#E6E3DC] px-3.5 py-2">
            <button
              type="button"
              data-action="toggle-provenance"
              className="inline-flex items-center gap-1 text-tag font-semibold text-ink-soft"
            >
              <Layers className="h-3.5 w-3.5" />
              依据来源
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <label className="inline-flex items-center gap-1.5 text-tag text-ink-soft">
              语音播报
              <input
                type="checkbox"
                data-action="auto-read"
                className="h-4 w-4 accent-[#0D9488]"
                aria-label="自动播报回答"
              />
            </label>
          </div>

          <div
            data-chat-provenance
            className={`hidden border-b border-[#E6E3DC] bg-white/70 px-3.5 py-2.5 text-tag leading-relaxed ${SUB}`}
          />
          <div
            data-chat-status
            className="hidden border-b border-amber-200 bg-amber-50 px-3.5 py-2 text-tag leading-relaxed text-amber-800"
          />

          <div
            data-chat-log
            className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3"
            aria-live="polite"
          />

          <div
            data-chat-suggestions
            className="flex flex-wrap gap-1.5 border-t border-[#E6E3DC] px-3.5 pt-2.5"
          />

          <form data-chat-form className="px-3.5 pb-2 pt-2">
            <div className="flex items-center gap-2 rounded-pill border border-[#E6E3DC] bg-white px-2.5 py-1.5">
              <button
                type="button"
                data-action="voice-input"
                className="icon-btn"
                aria-label="语音输入"
                title="语音输入"
              >
                <Mic className="h-4 w-4" />
              </button>
              <input
                data-chat-input
                type="text"
                placeholder="问问这份报告，例如：为什么是这个总分"
                className="min-w-0 flex-1 bg-transparent text-note outline-none placeholder:text-ink-muted"
                aria-label="向健康助手提问"
              />
              <button
                type="submit"
                data-chat-send
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white transition hover:bg-[#0F766E]"
                aria-label="发送"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>

          <p className={`px-3.5 pb-3 text-center text-tag ${SUB}`}>
            以上内容仅供参考，不构成医疗诊断
          </p>
        </div>
      </aside>
    </>
  );
}

function SettingsDialog() {
  return (
    <div
      data-settings
      className="no-print fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="模型设置"
    >
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-card border border-[#E6E3DC] bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-title font-bold">模型设置</h2>
          <button type="button" data-action="close-settings" className="icon-btn" aria-label="关闭">
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className={`mt-1 text-tag leading-relaxed ${SUB}`}>
          右侧助手调用你自己配置的大模型（OpenAI 兼容接口）。密钥只保存在这台电脑的浏览器里，只发往你填写的端点；
          页面源码不含任何密钥。未配置时，助手只做报告原文回答，不做推理。
        </p>

        <div className="mt-3 space-y-2.5">
          <label className="block">
            <span className="text-tag font-semibold">服务商</span>
            <select
              data-setting="provider"
              className="mt-1 w-full rounded-btn border border-[#E6E3DC] bg-white px-2.5 py-1.5 text-note"
            >
              {(Object.keys(LLM_PROVIDER_PRESETS) as LLMProviderPreset[]).map((key) => (
                <option key={key} value={key}>
                  {LLM_PROVIDER_PRESETS[key].label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-tag font-semibold">Base URL</span>
            <input
              data-setting="baseUrl"
              type="text"
              className="mt-1 w-full rounded-btn border border-[#E6E3DC] px-2.5 py-1.5 text-note"
              placeholder="https://…/v1"
            />
          </label>
          <label className="block">
            <span className="text-tag font-semibold">模型名</span>
            <input
              data-setting="modelName"
              type="text"
              className="mt-1 w-full rounded-btn border border-[#E6E3DC] px-2.5 py-1.5 text-note"
              placeholder="qwen-plus"
            />
          </label>
          <label className="block">
            <span className="text-tag font-semibold">API Key</span>
            <input
              data-setting="apiKey"
              type="password"
              autoComplete="off"
              className="mt-1 w-full rounded-btn border border-[#E6E3DC] px-2.5 py-1.5 text-note"
              placeholder="只存本机浏览器，不写进页面"
            />
          </label>
          <p data-setting-hint className={`text-tag ${SUB}`} />
        </div>

        <div data-setting-status className="mt-2 hidden rounded-btn px-2.5 py-1.5 text-tag" />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" data-action="save-settings" className="capsule-primary">
            保存
          </button>
          <button type="button" data-action="test-connection" className="capsule-secondary">
            测试连接
          </button>
          <button
            type="button"
            data-action="clear-key"
            className={`ml-auto text-tag ${SUB} hover:underline`}
          >
            清除密钥
          </button>
        </div>
      </div>
    </div>
  );
}

export function Page() {
  const persons = WATCH_PERSON_REPORTS;

  return (
    <div data-chat="closed" className="min-h-screen">
      <TopBar persons={persons} />

      <div className="mx-auto grid max-w-[1440px] gap-4 px-3 sm:px-4 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-5">
        <main className="min-w-0 py-4">
          {persons.map((p, i) => (
            <PersonSection key={p.code} person={p} active={i === 0} />
          ))}

          <footer className={`mt-6 pb-6 text-tag leading-relaxed ${SUB}`}>
            本页由脱敏后的可穿戴导出数据离线生成，数据与评分口径与主应用一致；报告只作健康趋势参考，不构成临床诊断，
            也不用于受试者之间的横向比较。打印或另存为 PDF 时只输出当前受试者的全部页签。
          </footer>
        </main>

        <ChatPanel />
      </div>

      <SettingsDialog />

      <div
        data-toast
        className="no-print pointer-events-none fixed bottom-16 left-1/2 z-50 hidden -translate-x-1/2 rounded-pill bg-slate-900/90 px-3 py-1.5 text-tag text-white shadow-lg"
      />
    </div>
  );
}
