import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  Bot,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Clock,
  Cpu,
  Database,
  HelpCircle,
  Loader2,
  Lock,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { extractSessionMemory } from '../services/llmService';
import { DemoOnly } from '../design/ReviewMode';
import { DemoNote } from '../design/ReviewMode';
import type {
  ChatMessage,
  DemoScenario,
  DualTrackScoreBreakdown,
  SignalQualityReport,
  ThemeMode,
  ViewportMode,
} from '../types/health';
import type { WatchPersonReport } from '../types/watchReport';
import { buildDisplayScore, WATCH_WINDOW_LABEL, type WatchWindow } from '../engine/watchScore';

export type AgentToolActionId =
  | 'cabin_ac_vent'
  | 'open_trip_report'
  | 'toggle_watch'
  | 'copy_visit_summary'
  | 'trigger_soc_alert';

interface VoiceChatPageProps {
  scenario: DemoScenario;
  signalReport: SignalQualityReport;
  score: DualTrackScoreBreakdown;
  watchConnected: boolean;
  hasMedicalHistory: boolean;
  messages: ChatMessage[];
  isSending: boolean;
  onSendMessage: (text: string) => void;
  onResetChat: () => void;
  onExecuteAgentTool: (actionId: AgentToolActionId, payload?: string) => void;
  /**
   * 外侧产品栏「问答案例」选中的问题。
   * 变化时自动填入输入框 —— 案例列表已移出车机屏，这里是回填入口。
   */
  pendingQuestion?: string | null;
  viewport: ViewportMode;
  theme: ThemeMode;
  /** 受试者（可穿戴周期数据）—— 有值时建议问题从他的 advice[] 生成 */
  person?: WatchPersonReport | null;
  /** 统计窗口（整周期 / 近 14 天 / 近 7 天）—— 外侧产品栏切换。
   *  ⚠️ 必须叫 watchWindow —— 叫 `window` 会**遮蔽全局 window**，
   *     导致 `'speechSynthesis' in window` 抛
   *     「Cannot use 'in' operator to search for 'speechSynthesis' in whole」
   *     （实测：问小P 页一进去就报错，语音播报整个失效）。 */
  watchWindow?: WatchWindow;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function VoiceChatPage({
  scenario,
  signalReport,
  score,
  watchConnected,
  hasMedicalHistory,
  messages,
  isSending,
  onSendMessage,
  onResetChat,
  onExecuteAgentTool,
  pendingQuestion,
  viewport,
  theme,
  person,
  watchWindow = 'whole',
}: VoiceChatPageProps) {
  const isDark = theme === 'dark';
  const isMobile = viewport === 'mobile_portrait';
  const [input, setInput] = useState('');

  /* ══ 建议问题（第八阶段 P9）═════════════════════════════════════
     按设计稿 §3.4 的三个模板，**不是硬编码**：

       ① 「{advice[0].title}」具体怎么做？
       ② 报告说明里有哪些口径？
       ③ {无数据的维度}为什么没有分？

     ① 来自这个人的 advice[0].title（每人的第一建议不同：
        A 是「核对在床时长与实际睡眠的差距」，G 是「补全睡眠记录」）
     ③ 来自**这个人的**无数据维度（不是所有人的同一句）

     ⚠️ 兜底：没有 advice / 没有无数据维度时，
        补上模型分析里的具体结论（每条都含数值），
        保证 chip 永远是「这个人关心的事」，不是通用套话。
     */
  const suggestionChips = useMemo(() => {
    if (!person) return [];

    const out: string[] = [];
    const push = (q: string) => {
      if (q && !out.includes(q)) out.push(q);
    };

    /* ══ 「猜你想问」按**这个人**的情况生成 ══
       ⚠️ 第八阶段末（用户：「整体根据不同的人设计不同的猜你想问」）：
       之前三条是「建议 / 口径 / 无数据维度」的固定模板，
       7 个人里有 4 个人的第 2 条完全一样（「报告说明里有哪些口径？」）——
       那不叫个性化。

       现在按优先级取**这个人的真实内容**：
         ① 最需要关注的那条建议 —— 问他怎么落地
         ② 他自己的口径说明里最具体的那条 —— 问他为什么这么算
         ③ 他没有数据的维度 —— 问他为什么没分
         ④ 模型分析里点名最严重的维度 —— 问他那一项具体怎么样
       取不到就换下一类，凑满 3 条。 */

    /* ① 最需要关注的那条建议（按维度严重度排序，不一定是 advice[0]） */
    const dimStatusOf = (dimTitle: string): number => {
      const key = person.dims.find((d) => d.title === dimTitle)?.key;
      const st = key ? person.dims.find((d) => d.key === key)?.status : undefined;
      return st === 'attention' ? 3 : st === 'notice' ? 2 : st === 'insufficient' ? 1 : 0;
    };
    const adviceRanked = [...(person.copy?.advice ?? [])].sort(
      (a, b) => dimStatusOf(b.title) - dimStatusOf(a.title),
    );
    if (adviceRanked[0]?.title) push(`「${adviceRanked[0].title}」具体怎么做？`);

    /* ② 这个人的口径 —— 拿他**自己的**口径原文提问，不是通用套话 */
    const note = person.notes?.[0];
    if (note) {
      /* ⚠️ 口径原文很长（「31 夜按手机在床段计入…」），
         直接截前 14 字会切出半截词（「压力表的 max_hr/mi」）
         或嵌套引号（「日粒度按平台日聚合的「醒来日」）。
         改成：切到第一个标点 → 去掉内部的引号 → 截到**词边界**（不切半个英文词）。 */
      let topic = note.split(/[，,。；;：:]/)[0].trim();
      topic = topic.replace(/[「」『』"']/g, '').trim();
      if (topic.length > 16) {
        topic = topic.slice(0, 16);
        /* 别切在半个英文词中间 —— 退到最近的空格 */
        const cut = topic.lastIndexOf(' ');
        if (cut > 8) topic = topic.slice(0, cut);
        topic += '…';
      }
      push(`「${topic}」是怎么算的？`);
    } else if ((person.notes?.length ?? 0) > 0) {
      push('报告说明里有哪些口径？');
    }

    /* ③ 他没有数据的维度 */
    const noData = (person.dims ?? [])
      .filter((d) => d.status === 'missing' || d.status === 'insufficient')
      .map((d) => d.title);
    if (noData.length) push(`${noData[0]}为什么没有分？`);

    /* ④ 模型分析里点名最严重的维度（带具体数值，比通用套话有用） */
    if (out.length < 3) {
      const verdict = person.verdicts?.[person.code];
      const concerns = verdict?.analysis?.concerns ?? [];
      for (const c of concerns) {
        if (out.length >= 3) break;
        const head = c.split(/[，,。；;]/)[0];
        const subject = head.match(/^[^0-9]+?(?=[0-9（(])/)?.[0]?.trim() ?? head.trim();
        push(`${subject}这一项具体怎么样？`);
      }
    }

    /* ⑤ 还是不够 → 用他的总分问一句 */
    if (out.length < 3) {
      const total = buildDisplayScore(person, watchWindow).total;
      if (total != null) push(`我的 ${total} 分是怎么算出来的？`);
    }

    return out.slice(0, 3);
  }, [person]);

  /* ══ 上下文卡（设计稿 §3.4）════════════════════════════════════
     受试者视角下，AI 开口之前要先说清楚「我读了谁的哪份报告」。
     没有这张卡，用户会问「79 分是怎么来的」，AI 没有上下文。
     */
  const subjectContext = useMemo(() => {
    if (!person) return null;
    const score = buildDisplayScore(person, watchWindow);
    return {
      name: person.label,
      period: `${person.period.start} ~ ${person.period.end}`,
      valid: `${person.period.validDays}/${person.period.days}`,
      total: score.total,
      source: person.formatLabel,
      from: person.period.start,
      /* ⚠️ 这个字段之前漏了，渲染处却在读它 → 页面显示成「总分 79 分（）」
         （实测截图）。写代码时字段和渲染必须一起改。 */
      windowLabel: WATCH_WINDOW_LABEL[watchWindow],
    };
  }, [person, watchWindow]);

  // 外侧产品栏选了案例 → 回填输入框
  useEffect(() => {
    if (pendingQuestion) setInput(pendingQuestion);
  }, [pendingQuestion]);
  const [isListening, setIsListening] = useState(false);
  const [voiceIndex, setVoiceIndex] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [executedActionKeys, setExecutedActionKeys] = useState<string[]>([]);
  const [expandedAuditIds, setExpandedAuditIds] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  /* ══ 「猜你想问」插在哪 ══
     ⚠️ 第八阶段末修（用户两次反馈）：
       第一次：「猜你想问不要一直固定在对话流最下方啊 跟着一起滚动
                现在用户问了话 ai的回复在猜你想问上面 都看不到了」
       第二次：「只出现一次 在这个健康管家卡片下方 跟随滚动」

     结论：它应该出现在**欢迎卡（第一条消息）下方**，
     作为对话流的**第一条内容** —— 跟历史记录一样往上滚，
     用户之后问的问题和 AI 的回复都排在它**下面**。

     所以：
       · 位置 = messages[0]（欢迎卡）之后，**只出现一次**
       · 不再跟最新消息走
       · 在流里滚动时它自然往上走，不会挡住新内容
     ⚠️ 用 messages[0] 的 id 做锚点，而不是下标 0 ——
        因为「重置」会把消息数组换掉，下标 0 仍然是欢迎卡，但 id 更稳。 */
  const welcomeMsgId = messages[0]?.id;
  const showGuess = suggestionChips.length > 0 && !messages.some((m) => m.isStreaming);
  /** 消息流容器 —— 只滚它，不滚外层页面。 */
  const messageListRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const cardSurface = isDark
    ? 'border-hc-d-line bg-hc-d-card text-slate-100'
    : 'border-hc-line bg-white text-hc-ink dark:text-hc-d-ink shadow-card';

  const liveMemory = useMemo(
    () => extractSessionMemory(messages, '', hasMedicalHistory),
    [messages, hasMedicalHistory],
  );

  const memorySlots = useMemo(
    () => [
      {
        label: '作息与睡眠',
        filled: liveMemory.mentionedLateSleep || !!liveMemory.extractedSleepHours,
        value:
          liveMemory.extractedSleepHours ??
          (liveMemory.mentionedLateSleep ? '熬夜/晚睡' : '待采集'),
      },
      {
        label: '咖啡与饮食',
        filled: liveMemory.mentionedCaffeine || liveMemory.mentionedExerciseOrDiet,
        value: liveMemory.mentionedCaffeine
          ? '摄入咖啡/浓茶'
          : liveMemory.mentionedExerciseOrDiet
            ? '饮食/运动关注'
            : '待采集',
      },
      {
        label: '夜间呼吸线索',
        filled: liveMemory.mentionedSnoringOrDryMouth,
        value: liveMemory.mentionedSnoringOrDryMouth ? '打鼾/口干' : '待采集',
      },
      {
        label: '血压与用药',
        filled: liveMemory.mentionedHomeBp || !!liveMemory.extractedBpReading,
        value:
          liveMemory.extractedBpReading ?? (liveMemory.mentionedHomeBp ? '已有记录' : '待采集'),
      },
      {
        label: '主观不适症状',
        filled: liveMemory.mentionedSymptoms,
        value: liveMemory.mentionedSymptoms ? '已记录线索' : '待采集',
      },
    ],
    [liveMemory],
  );

  const filledSlotCount = memorySlots.filter((s) => s.filled).length;

  useEffect(() => {
    // ⚠️ 只滚消息流容器，**不能**用 scrollIntoView ——
    // 它会连带滚所有祖先容器，手机上会把外层页面也滚到底，
    // 结果对话区（现在是第一屏）被顶出可视区。
    const el = messageListRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
      setSpeakingId(null);
      setIsListening(false);
    };
  }, [scenario.user.faceId]);

  const handleSend = (text?: string) => {
    const query = (text ?? input).trim();
    if (!query || isSending) return;
    setInput('');
    onSendMessage(query);
  };

  const triggerSimulatedVoice = () => {
    const pool = scenario.presetQuestions;
    const sampleVoiceText =
      pool[voiceIndex % Math.max(1, pool.length)]?.text ?? '帮我看看刚才行程的心率趋势有没有问题？';
    setVoiceIndex((i) => i + 1);
    setTimeout(() => {
      setInput(sampleVoiceText);
      setIsListening(false);
    }, 680);
  };

  const handleToggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    setIsListening(true);

    const SpeechRecCtor =
      typeof window !== 'undefined'
        ? (window as unknown as Record<string, unknown>).SpeechRecognition ||
          (window as unknown as Record<string, unknown>).webkitSpeechRecognition
        : null;

    if (typeof SpeechRecCtor === 'function') {
      try {
        const rec = new (SpeechRecCtor as new () => SpeechRecognitionLike)();
        rec.lang = 'zh-CN';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        let gotResult = false;
        rec.onresult = (event) => {
          gotResult = true;
          const transcript = event.results?.[0]?.[0]?.transcript;
          if (transcript) setInput(transcript);
          setIsListening(false);
        };
        rec.onerror = () => {
          if (!gotResult) triggerSimulatedVoice();
        };
        rec.onend = () => {
          if (!gotResult) setIsListening(false);
        };
        recognitionRef.current = rec;
        rec.start();
        return;
      } catch {
        // 回退至模拟座舱语音
      }
    }
    triggerSimulatedVoice();
  };

  const handleSpeak = (msg: ChatMessage) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(msg.content.replace(/\*\*/g, ''));
    utter.lang = 'zh-CN';
    utter.rate = 1.05;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utter);
  };

  const handleRunToolAction = (msgId: string, actionId: AgentToolActionId, payload?: string) => {
    const key = `${msgId}_${actionId}`;
    setExecutedActionKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
    if (
      actionId === 'copy_visit_summary' &&
      payload &&
      typeof navigator !== 'undefined' &&
      navigator.clipboard
    ) {
      navigator.clipboard.writeText(payload).catch(() => {});
    }
    onExecuteAgentTool(actionId, payload);
  };

  const toggleAuditExpanded = (id: string) => {
    setExpandedAuditIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    /* 整屏填满：根元素 flex-1 + min-h-0，让对话窗口能占满可视高度。
       原来固定 h-[610px]，车机屏逻辑高只有 600px —— 必然溢出要滚。
       手机上用 order-2/-1 把对话区排到前面：
       对话是主任务，记忆板是辅助信息，不该挡在输入框上面。 */
    <div className={`grid min-h-0 flex-1 gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
      {/* 左侧精简栏：一行状态 + Agent 5 槽位记忆画像板 */}
      <div
        className={`space-y-3 overflow-y-auto rounded-card border p-4 ${cardSurface} ${
          isMobile ? 'order-2' : 'col-span-4'
        }`}
      >
        {/* 上下文卡 —— 受试者视角下先说清楚读了谁的哪份报告。
            ⚠️ 第八阶段末：从**右栏**移到**左栏顶部**。
            原来它和 3 个建议问题一起压在对话区上方，把消息列表挤没了 ——
            用户反馈「右侧对话区没办法对话了 都给挡完了」。
            它是**背景信息**不是对话内容，放左侧栏更合适；
            放**顶部**是因为左栏内容长，放底部要滚动才看得到，等于没挪。

            同时删掉了原来这里的「精选案例已移至外侧工具栏」提示块 ——
            它只是解释一个已经不在屏内的东西，占位置不办事（用户要求去掉）。 */}
        {subjectContext && (
          /* ⚠️ 原来是一整段话，在 300px 宽的左栏里折成 5 行，
             把下面的「Agent 记忆板」整个顶出可视区（实测）。
             改成 2 行紧凑式：谁 + 多少分 一行，周期 + 依据 一行。 */
          <div className="rounded-[16px] border border-hc-brand/20 bg-hc-brand/8 px-3 py-2">
            <div className="flex flex-wrap items-baseline gap-x-2 text-meta">
              <span className="text-ink-muted dark:text-hc-d-ink-mute">已读取</span>
              <b className="font-bold text-ink dark:text-hc-d-ink">{subjectContext.name}</b>
              {subjectContext.total != null && (
                <span className="text-ink-muted dark:text-hc-d-ink-mute">
                  <b className="font-bold tabular-nums text-ink dark:text-hc-d-ink">
                    {subjectContext.total}
                  </b>
                  分
                </span>
              )}
              <span className="shrink-0 rounded-full bg-hc-brand/12 px-1.5 py-0.5 text-meta font-semibold text-hc-brand-ink">
                {subjectContext.windowLabel}
              </span>
            </div>
            <div className="mt-1 text-meta leading-snug text-ink-muted dark:text-hc-d-ink-mute">
              {subjectContext.period} · 有效 {subjectContext.valid} 天
            </div>
            <div className="mt-0.5 truncate text-meta text-ink-muted dark:text-hc-d-ink-mute">
              依据：{subjectContext.source}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* ⚠️ 第六阶段：面板标题 text-sm（24px）→ text-verdict（30px），
              与下面的「记忆槽位」（26px）拉开层级。
              ⚠️ 第七阶段：加 flex-wrap + 标题 whitespace-nowrap ——
                 打印 PDF 里这个 h2 被「重置」按钮挤到 128px 宽，
                 「Agent 记忆板」折成两行（「Agent 记忆」/「板」）。 */}
          <h2 className="whitespace-nowrap text-verdict font-bold text-hc-brand dark:text-white">
            Agent 记忆板
            <DemoNote as="span">与演示案例</DemoNote>
          </h2>
          <button
            type="button"
            onClick={() => {
              setExecutedActionKeys([]);
              setExpandedAuditIds([]);
              onResetChat();
            }}
            title="清空当前对话开启新一轮多轮问诊"
            className="inline-flex items-center gap-1 rounded-btn border border-slate-200 px-2 py-0.5 text-xs font-medium text-ink-soft transition hover:border-hc-brand hover:text-hc-brand dark:border-slate-700 dark:text-slate-300"
          >
            <RotateCcw className="h-3 w-3" />
            <span>重置</span>
          </button>
        </div>

        {/* 极简一行乘员与数据源状态
            ⚠️ 窄面板里两种极端都不行：
              flex-wrap →「纯车端」徽标孤零零掉到第二行
              truncate  →「65.9 bpm · 91分」被截成「65.9 bpm · ...」
            解法：信息本身用**元数据档 20px**（本来就该小），
            徽标允许换行但整行不再 split。 */}
        <div
          className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-meta ${
            isDark ? 'bg-hc-d-canvas/80' : 'bg-hc-canvas'
          }`}
        >
          {/* ⚠️ 第五阶段：加 whitespace-nowrap —— 「65.9 bpm · 91分」被断成
             「65.9 bpm · 91」/「分」两行，右边的「纯车端」徽标把行挤窄了。
             数值本身不该断行；真放不下时让徽标先让位。 */}
          <span className="min-w-0 whitespace-nowrap font-semibold text-hc-brand dark:text-sky-300">
            {/* 「演示乘员」是演示占位名，真实模式不显示 */}
            <DemoNote as="span">{scenario.user.name} · </DemoNote>
            {signalReport.meanHrValid ?? '--'} bpm ·{' '}
            {score.isColdStartBuilding ? '建档期' : `${score.finalScore}分`}
          </span>
          <div className="flex shrink-0 items-center gap-1 text-xs">
            <span className="whitespace-nowrap rounded bg-hc-brand/10 px-1.5 py-0.5 font-semibold text-hc-brand-ink">
              {watchConnected ? '已联手表' : '纯车端'}
            </span>
            {hasMedicalHistory && (
              <span className="whitespace-nowrap rounded bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-700 dark:text-amber-300">
                含病史
              </span>
            )}
          </div>
        </div>

        {/* Agent 实时多轮问诊记忆画像板
            ⚠️ 第六阶段：原来 12 个文本全是 text-xs（20px）——
            「记忆槽位」「0/5 已采集」、5 个槽位名、5 个「待采集」完全一样大。
            改三段式：
              面板标题 26px（emph）
              槽位名 20px（body）
              计数 / 待采集 20px 灰（meta）
        */}
        <div
          className={`rounded-xl border p-2.5 ${
            isDark
              ? 'border-hc-brand-ink/35 bg-hc-d-canvas/70'
              : 'border-hc-brand-ink/25 bg-[#F4FBF9]'
          }`}
        >
          {/* 标题行：窄面板里不能硬挤一行 —— 「多轮问诊记忆槽位」和
              「0/5 已采集」各占一半会把标题折成两行（实测「已槽位」被拆开）。
              做法：标题缩短 + 计数 shrink-0 不折行。
              ⚠️ 第七阶段：打印 PDF 里「记忆槽位」被 truncate 到 26px（只剩 1 个字宽）
                 —— 计数是 shrink-0 的，把标题挤没了。
                 修法：这一行允许 flex-wrap，放不下时计数换到第二行，
                 标题本身加 whitespace-nowrap（宁可换行，不要断字）。 */}
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
            <span className="flex min-w-0 items-center gap-1 text-emph font-bold text-hc-brand dark:text-sky-300">
              <BrainCircuit className="h-3.5 w-3.5 shrink-0 text-hc-brand-ink" />
              <span className="whitespace-nowrap">记忆槽位</span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono text-meta font-bold text-hc-brand-ink">
              {filledSlotCount}/5 已采集
            </span>
          </div>
          <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-hc-brand transition-all duration-500"
              style={{ width: `${Math.max(10, (filledSlotCount / 5) * 100)}%` }}
            />
          </div>

          {/* ⚠️ 第八阶段末：0/5 的时候原来列 5 行「xxx · 待采集」——
              整整 5 行大字，**一片灰、没有重点**，用户问「要这一栏干什么」
              「原来是干什么的 怎么采集」。

              改成两种状态：
              ① **一个都没采集** → 只放一张**引导卡**：
                 说清楚「这 5 个槽位从**对话里**提取」+ 举 2 个例子，
                 一眼就知道该怎么做、为什么现在是空的。
              ② **采到了 ≥1 个** → 只列**已采集**的（重点），
                 没采集的收成一行「还可以说：…」提示，不再占 5 行。 */}
          {filledSlotCount === 0 ? (
            /* ⚠️ 引导卡要**短** —— 原来写成两行例子 + 说明 = 370px，
               比 5 行「待采集」还高，正好是用户说的「文字大片 有点累」。
               现在压成 **2 行**：一句说明 + 一句例子。 */
            <p className="rounded-lg bg-white/70 px-2.5 py-2 text-meta leading-snug text-ink-muted dark:bg-hc-d-sunken/60 dark:text-hc-d-ink-mute">
              说到相关的就会自动记下来，比如
              <b className="font-semibold text-ink-soft dark:text-hc-d-ink-soft">
                「昨晚熬到 1 点」
              </b>
              、
              <b className="font-semibold text-ink-soft dark:text-hc-d-ink-soft">
                「早上血压 142/90」
              </b>
              。
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-1">
              {memorySlots
                .filter((s) => s.filled)
                .map((slot) => (
                  <div
                    key={slot.label}
                    className="flex items-center justify-between gap-2 text-body"
                  >
                    <span className="text-ink-soft dark:text-ink-muted">{slot.label}</span>
                    <span className="shrink-0 rounded bg-hc-brand/15 px-1.5 py-0.5 text-meta font-semibold text-hc-brand-ink">
                      {slot.value}
                    </span>
                  </div>
                ))}
              {memorySlots.some((s) => !s.filled) && (
                <p className="mt-1 text-meta leading-snug text-ink-muted dark:text-hc-d-ink-mute">
                  还可以说：
                  {memorySlots
                    .filter((s) => !s.filled)
                    .slice(0, 3)
                    .map((s) => s.label)
                    .join('、')}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 右侧：极简高级双向问诊主窗口 —— 填满剩余高度 */}
      <div
        className={`flex min-h-0 flex-col overflow-hidden rounded-card border ${cardSurface} ${
          isMobile ? 'order-1 h-[520px]' : 'col-span-8'
        }`}
      >
        {/* ⚠️ 第八阶段末：对话顶栏从 **3 行**压成 **1 行**。
            用户：「上面这部分占的位置太多 HealthCopilot 端侧医疗问诊智能体
            只展示这一行就行」

            删掉的：
              「基础 7B 本地流式 · 六类安全门控在线」—— 技术参数，用户不关心
              「多轮问答 · 第 1/3+ 轮」—— 内部状态，暴露给用户没意义
              「F2 守护」—— 内部门控代号
            留下的：**这一行标题 + 一个「本机运行」的状态点**（车端最关心的隐私点）。 */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-2.5 dark:border-hc-d-line">
          <div className="flex min-w-0 items-center gap-2">
            <div className="shrink-0 rounded-btn bg-hc-brand p-1.5 text-white">
              <Bot className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-body font-bold text-hc-brand dark:text-white">
                HealthCopilot 端侧医疗问诊智能体
              </div>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-hc-brand/10 px-2.5 py-0.5 text-meta font-semibold text-hc-brand-ink">
            <Lock className="h-3 w-3" aria-hidden="true" />
            本机运行
          </span>
        </div>

        {/* 消息流 */}
        <div ref={messageListRef} className="flex-1 space-y-3.5 overflow-y-auto p-4">
          {messages.map((msg, msgIdx) => {
            const isUser = msg.role === 'user';
            const auditExpanded = expandedAuditIds.includes(msg.id);
            const hasAuditDetails =
              !isUser &&
              !msg.isStreaming &&
              ((msg.agentSteps && msg.agentSteps.length > 0) ||
                !!msg.provenance ||
                (msg.citations && msg.citations.length > 0));

            return (
              <div
                key={msg.id}
                className={`flex flex-wrap gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-hc-brand text-white">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[87%] rounded-card px-3.5 py-3 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-hc-brand text-white'
                      : msg.safetyIntercepted
                        ? 'border border-red-200 bg-red-50/80 text-slate-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-slate-100'
                        : isDark
                          ? 'border border-hc-d-line bg-hc-d-canvas/80 text-slate-100'
                          : 'border border-hc-line bg-hc-sunken text-slate-800'
                  }`}
                >
                  {/* 动态思考动画（首字返回前） */}
                  {!isUser && msg.isStreaming && !msg.content && (
                    <div className="flex items-center gap-2 py-1 text-xs font-medium text-hc-brand-ink">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>正在检索 UFS 档案 → 融合多轮记忆 → 匹配指南与安全门控...</span>
                    </div>
                  )}

                  {msg.safetyIntercepted && (
                    <div className="mb-2 flex flex-wrap items-center gap-1.5 rounded-btn bg-red-600/10 px-2.5 py-1 text-xs font-bold text-red-700 dark:text-red-300">
                      <AlertOctagon className="h-3.5 w-3.5" />
                      <span>六类医疗安全门控已拦截</span>
                      {msg.matchedRedLines && msg.matchedRedLines.length > 0 && (
                        <span className="font-normal">
                          （命中：{msg.matchedRedLines.join(' / ')}）
                        </span>
                      )}
                    </div>
                  )}

                  {/* 主角 ①：清晰正文 */}
                  {msg.content && <div className="whitespace-pre-wrap">{msg.content}</div>}
                  {msg.isStreaming && msg.content && (
                    <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-hc-brand align-middle" />
                  )}

                  {/* 主角 ②：结构化 30 秒复诊卡 + 一键工具与座舱联动 */}
                  {!isUser && !msg.isStreaming && msg.visitSummaryText && (
                    <div
                      className={`mt-2.5 rounded-xl border p-3 text-xs ${
                        isDark
                          ? 'border-sky-800/60 bg-hc-d-card text-slate-200'
                          : 'border-hc-brand/25 bg-white text-hc-ink-soft dark:text-hc-d-ink-soft shadow-sm'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="font-bold text-hc-brand dark:text-sky-300">
                          30 秒医院复诊沟通卡
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleRunToolAction(msg.id, 'copy_visit_summary', msg.visitSummaryText)
                          }
                          className="inline-flex items-center gap-1 rounded-btn bg-hc-brand px-2 py-1 text-xs font-semibold text-white hover:bg-hc-brand-hover"
                        >
                          {executedActionKeys.includes(`${msg.id}_copy_visit_summary`) ? (
                            <>
                              <CheckCircle2 className="h-3 w-3" />
                              <span>已复制</span>
                            </>
                          ) : (
                            <>
                              <ClipboardCopy className="h-3 w-3" />
                              <span>复制发给医生</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed opacity-90">
                        {msg.visitSummaryText}
                      </pre>
                    </div>
                  )}

                  {!isUser && !msg.isStreaming && msg.toolActions && msg.toolActions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.toolActions.map((act) => {
                        const done = executedActionKeys.includes(`${msg.id}_${act.id}`);
                        return (
                          <button
                            key={act.id}
                            type="button"
                            onClick={() =>
                              handleRunToolAction(msg.id, act.id, msg.visitSummaryText)
                            }
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                              done
                                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : act.id === 'trigger_soc_alert'
                                  ? 'border-red-300 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300'
                                  : 'border-hc-brand/30 bg-hc-brand/8 text-hc-brand hover:bg-hc-brand hover:text-white dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-300 dark:hover:bg-sky-600 dark:hover:text-white'
                            }`}
                          >
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <Zap className="h-3.5 w-3.5 text-hc-brand-ink" />
                            )}
                            <span>{done ? `${act.label}（已执行）` : act.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* 主角 ③：智能体主动追问 + 快捷多轮回复芯片 */}
                  {!isUser && !msg.isStreaming && msg.followUpQuestion && (
                    <div
                      className={`mt-2.5 space-y-2 rounded-xl border p-2.5 ${
                        isDark
                          ? 'border-hc-brand-ink/35 bg-hc-brand/10 text-teal-100'
                          : 'border-hc-brand-ink/25 bg-[#F0FAF8] text-hc-brand'
                      }`}
                    >
                      <div className="flex items-start gap-1.5">
                        <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hc-brand-ink" />
                        <div className="text-body">
                          {/* ⚠️ 第六阶段：「智能体追问：」和追问内容一样大。
                              改：追问标签 text-emph（26px），内容 20px。 */}
                          <span className="text-emph font-bold text-hc-brand-ink">
                            智能体追问：
                          </span>
                          <span>{msg.followUpQuestion}</span>
                        </div>
                      </div>

                      {msg.quickReplies && msg.quickReplies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pl-5">
                          {msg.quickReplies.map((reply) => (
                            <button
                              key={reply}
                              type="button"
                              disabled={isSending}
                              onClick={() => handleSend(reply)}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-left text-xs font-medium transition disabled:opacity-50 ${
                                isDark
                                  ? 'border-hc-brand-ink/50 bg-hc-d-canvas/80 text-teal-200 hover:bg-hc-brand/25'
                                  : 'border-hc-brand-ink/40 bg-white text-hc-brand hover:border-hc-brand hover:bg-hc-sunken'
                              }`}
                            >
                              <Sparkles className="h-2.5 w-2.5 shrink-0 text-hc-brand-ink" />
                              <span>{reply}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* 折叠层：推理轨迹 + RFI 三要素溯源 + 指南 + 朗读（默认极简单行，点击按需展开） */}
                  {!isUser && !msg.isStreaming && (
                    <div className="mt-2.5 border-t border-slate-200/60 pt-2 dark:border-hc-d-line">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        {/* ⚠️ 第八阶段末：「2 步推理 · 数字可追溯 87% · 来源与边界」
                            这个按钮**从屏内去掉了**（用户：「这种说明不要 注意我们展示的是
                            真实的车机/手机页面 不要这种说明相关的语言 这一看就是报告/大模型输出」）。

                            它暴露的是**大模型内部过程**（几步推理、哪些数字能追溯）——
                            真实产品不会把这种内部状态摆在每条回复下面。
                            内容没删，挪到**评审模式**（DemoOnly）里，评审时还能看。 */}
                        <DemoOnly>
                          {hasAuditDetails ? (
                            <button
                              type="button"
                              onClick={() => toggleAuditExpanded(msg.id)}
                              className="inline-flex items-center gap-1 rounded-full bg-slate-200/60 px-2.5 py-0.5 font-medium text-hc-ink-soft dark:text-hc-d-ink-soft transition hover:bg-slate-200 hover:text-hc-brand dark:bg-slate-800 dark:text-slate-300"
                            >
                              <Cpu className="h-3 w-3 text-hc-brand-ink" />
                              <span>
                                {msg.agentSteps ? `${msg.agentSteps.length} 步推理` : '安全溯源'}
                                {msg.traceability?.rate != null
                                  ? ` · 数字可追溯 ${Math.round(msg.traceability.rate * 100)}%`
                                  : ''}
                                {' · 来源与边界'}
                              </span>
                              {auditExpanded ? (
                                <ChevronUp className="h-3 w-3" />
                              ) : (
                                <ChevronDown className="h-3 w-3" />
                              )}
                            </button>
                          ) : (
                            <span className="text-ink-muted">{msg.modelLabel}</span>
                          )}
                        </DemoOnly>

                        <button
                          type="button"
                          onClick={() => handleSpeak(msg)}
                          className="inline-flex items-center gap-1 rounded-btn px-1.5 py-0.5 text-ink-soft transition hover:bg-slate-200/60 hover:text-hc-brand dark:hover:bg-slate-800"
                        >
                          {speakingId === msg.id ? (
                            <>
                              <VolumeX className="h-3 w-3 text-hc-brand-ink" />
                              <span>停止</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3 w-3" />
                              <span>播报</span>
                            </>
                          )}
                        </button>
                      </div>

                      {auditExpanded && (
                        <div className="mt-2 space-y-2 text-xs">
                          {msg.agentSteps && msg.agentSteps.length > 0 && (
                            <div
                              className={`rounded-xl border px-2.5 py-2 ${
                                isDark
                                  ? 'border-hc-d-line bg-hc-d-card text-slate-300'
                                  : 'border-hc-brand/15 bg-hc-sunken text-hc-ink-soft dark:text-hc-d-ink-soft'
                              }`}
                            >
                              <div className="mb-1 font-bold text-hc-brand dark:text-sky-300">
                                Agent 推理与工具检索链路
                              </div>
                              {msg.agentSteps.map((step, idx) => (
                                <div key={idx} className="flex items-start gap-1.5 leading-snug">
                                  <span className="font-mono font-bold text-hc-brand-ink">
                                    {idx + 1}.
                                  </span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {msg.provenance && (
                            <div
                              className={`space-y-1 rounded-xl border p-2.5 ${
                                isDark
                                  ? 'border-hc-d-line bg-hc-d-card text-slate-300'
                                  : 'border-hc-line bg-white text-hc-ink-soft dark:text-hc-d-ink-soft'
                              }`}
                            >
                              <div className="flex items-center gap-1.5">
                                <Database className="h-3 w-3 shrink-0 text-hc-brand dark:text-sky-400" />
                                <strong className="text-hc-brand dark:text-sky-300">
                                  来源记录：
                                </strong>
                                <span>{msg.provenance.sourceRecord}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Clock className="h-3 w-3 shrink-0 text-hc-brand-ink" />
                                <strong className="text-hc-brand-ink">数据时段：</strong>
                                <span>{msg.provenance.timeWindow}</span>
                              </div>
                              <div className="flex items-start gap-1.5">
                                <ShieldAlert className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" />
                                <strong className="shrink-0 text-amber-700 dark:text-amber-300">
                                  适用限制：
                                </strong>
                                <span>{msg.provenance.limitation}</span>
                              </div>
                            </div>
                          )}

                          {msg.citations && msg.citations.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {msg.citations.map((c) => (
                                <span
                                  key={c}
                                  className="inline-flex items-center gap-1 rounded-full bg-hc-brand/10 px-2 py-0.5 font-medium text-hc-brand-ink"
                                >
                                  <BookOpen className="h-2.5 w-2.5" />
                                  {c}
                                </span>
                              ))}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2 text-ink-muted">
                            {msg.modelLabel && <span>{msg.modelLabel}</span>}
                            {msg.latencyMs && (
                              <span className="font-mono">TTFT {msg.latencyMs}ms</span>
                            )}
                            {msg.traceability?.rate != null && (
                              <span className="text-emerald-600 dark:text-emerald-400">
                                数字可追溯 {msg.traceability.traced}/{msg.traceability.total}（
                                {Math.round(msg.traceability.rate * 100)}%）
                              </span>
                            )}
                            {msg.safetyGates &&
                              msg.safetyGates.some((g) => g.status === 'unverified') && (
                                <span className="text-amber-600 dark:text-amber-400">
                                  {msg.safetyGates.filter((g) => g.status === 'unverified').length}{' '}
                                  道门控未验证
                                </span>
                              )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-hc-brand text-white">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}

                {/* 猜你想问 —— 紧跟在**欢迎卡（第一条消息）**下面。
                    放在消息根 div 内部（w-full 撑满一行），所以它跟消息一起
                    在同一条流里滚动：往上滚是历史，往下滚是新的提问与回复。 */}
                {showGuess && msg.id === welcomeMsgId && (
                  <div className="w-full basis-full rounded-[14px] border border-hc-brand/20 bg-hc-brand/6 px-3 py-2.5">
                    <div className="mb-1.5 flex items-center gap-1.5 text-meta font-semibold text-hc-brand-ink">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      猜你想问
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {suggestionChips.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => {
                            setInput(q);
                            handleSend(q);
                          }}
                          className="rounded-full border border-hc-brand/25 bg-white px-3 py-1.5 text-meta font-medium text-hc-ink-soft transition hover:border-hc-brand hover:text-hc-brand-ink dark:border-hc-d-line dark:bg-hc-d-card dark:text-slate-300"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* ══ 猜你想问 —— 插在**最后一条用户消息之后**、AI 回复之前 ══
              ⚠️ 第八阶段末修：原来它在**消息流的最末尾**（所有回复之后），
              所以用户刚问完话、AI 正在回复时，它就压在回复**下面**，
              最新那条回复被顶到屏幕外看不见了
              （用户：「猜你想问不要一直固定在对话流最下方啊 跟着一起滚动
              现在用户问了话 ai的回复在猜你想问上面 都看不到了」）。

              现在：它跟着消息流走，出现在**用户刚问的那句话下面**，
              AI 的回复在它**下面** —— 回复永远可见。
              且只在**没有正在流式输出**时显示（避免回复还在生成就跳提示）。 */}
          <div ref={bottomRef} />
        </div>

        {/* 底部输入栏 */}
        <div className="border-t border-slate-200/80 p-3 dark:border-hc-d-line">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleVoice}
              title="座舱语音输入（优先浏览器普通话识别，不支持时自动切换口语案例）"
              aria-label={isListening ? '停止语音输入' : '开始语音输入'}
              data-hc-icon
              className={`rounded-xl border p-2.5 transition ${
                isListening
                  ? 'animate-pulse border-red-400 bg-red-50 text-red-600'
                  : isDark
                    ? 'border-hc-d-line bg-hc-d-canvas text-slate-300 hover:bg-slate-800'
                    : 'border-hc-line bg-hc-canvas text-hc-ink-soft dark:text-hc-d-ink-soft hover:bg-slate-100'
              }`}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              placeholder={
                isListening
                  ? '正在聆听座舱语音输入...'
                  : '自由输入（如"昨晚只睡了5小时，今早血压142/90"）'
              }
              className={`min-w-0 flex-1 rounded-xl border px-3.5 py-2.5 text-xs outline-none transition focus:border-hc-brand ${
                isDark
                  ? 'border-hc-d-line bg-hc-d-canvas text-white placeholder:text-ink-soft'
                  : 'border-hc-line bg-hc-sunken text-hc-ink dark:text-hc-d-ink placeholder:text-ink-muted'
              }`}
            />

            <button
              type="button"
              disabled={!input.trim() || isSending}
              onClick={() => handleSend()}
              title="发送"
              aria-label="发送"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-btn bg-hc-brand px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-hc-brand-hover disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              <span>发送</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
