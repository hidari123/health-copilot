import { useMemo, useRef, useState } from 'react';
import type { EChartsOption } from 'echarts';
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  Hourglass,
  Info,
  Layers,
  ListChecks,
  MoonStar,
  Printer,
  FileDown,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { EChartsBox } from './EChartsBox';
import { Collapsible, InfoTip } from '../design';
import { canvasPalette } from '../design/canvasPalette';
import { DemoNote } from '../design/ReviewMode';
import {
  CompletenessGrid,
  DIM_STATUS_COLOR,
  ScoreRing,
  SleepStructureBar,
  StatTrio,
  type CompletenessRow,
} from './ReportVisuals';
import { WATCH_PERSON_REPORTS } from '../data/watchReportsV2';
import { HcDimensionBar, fmtSleepDuration } from '../design/components/hcUi';
import {
  CROSS_SOURCE_ROWS,
  SOURCE_SCOPE_TIERS,
  unusedExports,
  fieldSource,
} from '../data/watchSources';
import {
  DIM_WEIGHTS,
  TREND_THRESHOLD_PCT,
  buildDisplayScore,
  personalBand,
  sortDims,
  DIM_TITLE,
  type WatchWindow,
} from '../engine/watchScore';
import type {
  WatchDimStatus,
  WatchGrade,
  WatchPersonReport,
  WatchTrend,
} from '../types/watchReport';
import type { ThemeMode, ViewportMode } from '../types/health';

/**
 * 把扣分因子的「依据」拆成「数值主行」+「区间元数据行」。
 *
 * 第五阶段实测：原来一行 75 字排 3 行（24px 正文），例如
 *   「前半段 7737.1（2026-09-01 ~ 2026-09-15）→ 后半段 6761.8（2026-09-16 ~ 2026-09-30）」
 * 拆开后：
 *   主行（正文 24px）：前半段 7737.1 → 后半段 6761.8
 *   元数据（20px）：2026-09-01 ~ 09-15 · 09-16 ~ 09-30
 *
 * ⚠️ 解析失败时原样返回，不丢信息。
 */
function splitBasis(basis: string): { main: string; range: string | null } {
  // 形如：前半段 X（区间A）→ 后半段 Y（区间B）
  const m = basis.match(/^(前半段[^（]*?)\s*（([^）]*)）\s*→\s*(后半段[^（]*?)\s*（([^）]*)）\s*$/);
  if (!m) return { main: basis, range: null };
  const [, headA, rangeA, headB, rangeB] = m;
  // 区间里的日期省略年份（2026-09-01 → 09-01），省空间
  const short = (s: string) => s.replace(/^\d{4}-/, '');
  return {
    main: `${headA} → ${headB}`,
    range: `${short(rangeA)} · ${short(rangeB)}`,
  };
}

interface HealthReportPageProps {
  viewport: ViewportMode;
  theme: ThemeMode;
  /** 统计窗口（整周期 / 近 14 天 / 近 7 天）—— 外侧产品栏切换 */
  watchWindow?: WatchWindow;
  /** 全局视角（与顶栏切换同步） */
  subjectCode: string;
  onChangeSubject: (code: string) => void;
  /** 打开「生成健康报告文件」 */
  onExport: () => void;
  /** 打印 / 存为 PDF */
  onPrint: () => void;
}

/** 维度中文名 → dim key（异常摘要分组用）。
 *  「心率变异性 SDNN」这种带后缀的也要能匹配上 —— 前缀命中即可。 */
const DIM_BY_LABEL: Record<string, string> = Object.fromEntries(
  Object.entries(DIM_TITLE).map(([k, v]) => [v, k]),
);

/** summary 前缀 → 所属维度 key（可多个 = 合并行）。
 *  ⚠️ 这些前缀是**指标名**，不是维度中文名。 */
const SUMMARY_PREFIX_TO_DIM: Record<string, string[]> = {
  静息心率: ['cardio'],
  心率: ['cardio'],
  心血管: ['cardio'],
  睡眠: ['sleep'],
  血氧: ['spo2'],
  体温: ['temp'],
  压力: ['stress'],
  活动: ['activity'],
  运动: ['activity'],
  步数: ['activity'],
  心率变异性: ['hrv'],
  SDNN: ['hrv'],
  RMSSD: ['hrv'],
  呼吸: ['respiration'],
};

/** 维度状态严重度排序（取最严重的一个） */
const RANK: Record<string, number> = {
  attention: 4,
  notice: 3,
  insufficient: 2,
  not_judged: 1,
  ok: 0,
  missing: -1,
};

const STATUS_META: Record<WatchDimStatus, { label: string; chip: string }> = {
  ok: { label: '在常见区间', chip: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  attention: { label: '关注', chip: 'bg-amber-50 text-amber-700 border-amber-200' },
  notice: { label: '提示', chip: 'bg-sky-50 text-sky-700 border-sky-200' },
  not_judged: {
    label: '不判定',
    chip: 'bg-slate-100 text-hc-ink-soft dark:text-hc-d-ink-soft border-slate-200',
  },
  insufficient: {
    label: '数据不足',
    chip: 'bg-slate-100 text-hc-ink-soft dark:text-hc-d-ink-soft border-slate-200',
  },
  missing: {
    label: '未接入',
    chip: 'bg-slate-100 text-hc-ink-mute dark:text-hc-d-ink-mute border-slate-200',
  },
};

/**
 * 评级元信息。
 *
 * ⚠️ `ring` 是**硬编码 hex** —— 它会进 ECharts（canvas 2D），
 * canvas 不认 CSS 变量（实测 var() 会静默失效 → 渲染成黑色）。
 * SVG 侧（ScoreRing）用 CSS 变量，主题切换自动跟随。
 *
 * `ringDark` 是深色主题下的 canvas 版本。
 */
const GRADE_META: Record<
  WatchGrade,
  { label: string; chip: string; desc: string; ring: string; ringDark: string }
> = {
  ok: {
    label: '平稳',
    chip: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    desc: '各维度在常见区间内',
    ring: '#208EB6',
    ringDark: '#22D3EE',
  },
  notice: {
    label: '提示',
    chip: 'bg-sky-50 text-sky-700 border-sky-200',
    desc: '有指标出现趋势变化',
    ring: '#1A6089',
    ringDark: '#67E8F9',
  },
  attention: {
    label: '关注',
    chip: 'bg-amber-50 text-amber-700 border-amber-200',
    desc: '有维度低于常见参考',
    ring: '#B54708',
    ringDark: '#FBBF24',
  },
  insufficient: {
    label: '数据不足',
    chip: 'bg-slate-100 text-hc-ink-soft dark:text-hc-d-ink-soft border-slate-200',
    desc: '可判定维度有限',
    ring: '#667085',
    ringDark: '#8B97A8',
  },
};

const TREND_METRICS: {
  field: keyof WatchPersonReport['daily'][number];
  label: string;
  unit: string;
}[] = [
  { field: 'rhr', label: '静息心率', unit: 'bpm' },
  { field: 'steps', label: '日步数', unit: '步' },
  { field: 'sleepMin', label: '睡眠时长', unit: '分钟' },
];

const MODULE_METRICS: {
  field: keyof WatchPersonReport['daily'][number];
  label: string;
  unit: string;
}[] = [
  { field: 'spo2Avg', label: '平均血氧', unit: '%' },
  { field: 'spo2Min', label: '最低血氧', unit: '%' },
  { field: 'respRate', label: '呼吸率', unit: '次/分' },
  { field: 'sdnn', label: 'SDNN', unit: 'ms' },
  { field: 'exerciseMin', label: '锻炼时长', unit: '分钟' },
];

/** 逐日完整度热力条的行（整行浅灰 = 本次未接入）。 */
const COMPLETENESS_ROWS: CompletenessRow[] = [
  { field: 'rhr', label: '静息心率' },
  { field: 'hrAvg', label: '日均心率' },
  { field: 'steps', label: '步数' },
  { field: 'sleepMin', label: '睡眠时长' },
  { field: 'spo2Avg', label: '平均血氧' },
  { field: 'spo2Min', label: '最低血氧' },
  { field: 'respRate', label: '呼吸率' },
  { field: 'sdnn', label: 'SDNN' },
  { field: 'exerciseMin', label: '锻炼时长' },
];

const fmt = (v: number | null | undefined, digits = 1): string =>
  v == null || Number.isNaN(v) ? '—' : v.toFixed(digits);

function trendText(t: WatchTrend): string {
  const dir = t.direction === 'up' ? '上升' : t.direction === 'down' ? '下降' : '平稳';
  return `前半段 ${fmt(t.first)} → 后半段 ${fmt(t.second)}（${t.diffPct >= 0 ? '+' : ''}${fmt(t.diffPct)}%，${dir}）`;
}

/** 未采用项对应的补数据指引：缺什么 → 怎么补 → 补完解锁什么。 */
const FIX_GUIDE: Record<string, { how: string; unlock: string }> = {
  睡眠时长与分期: {
    how: '睡眠时佩戴手表并开启睡眠记录，导出整夜记录而非片段',
    unlock: '睡眠时长、深睡与 REM 占比',
  },
  睡眠期心率: {
    how: '同上：整夜记录后即可获得夜间心率',
    unlock: '夜间心率与昼夜节律',
  },
  respRate: {
    how: '向数据提供方确认呼吸率字段单位（当前原始值 130–145，疑似放大 10 倍）',
    unlock: '呼吸维度结论',
  },
  睡眠呼吸筛查: {
    how: '确认筛查记录是否采集成功（当前 14/14 条无效）',
    unlock: '睡眠呼吸筛查结论',
  },
  鼾声: {
    how: '确认鼾声采集是否开启（当前全为 0，无法区分「无鼾声」与「未采集」）',
    unlock: '鼾声与睡眠呼吸关联',
  },
  spo2: {
    how: '导出时包含血氧文件',
    unlock: '夜间血氧与低氧提示',
  },
  sdnn: {
    how: '导出心率变异性数据（SDNN 或 RMSSD）',
    unlock: '自主神经维度',
  },
};

const GAP_HOW: Record<WatchDimStatus, string> = {
  ok: '',
  notice: '',
  attention: '',
  not_judged: '数据口径不足，需按整夜 / 全天口径补齐',
  insufficient: '有效天数不足，需连续佩戴补足有效天数',
  missing: '本次导出不含该维度数据，需在导出时包含',
};

/** 未采用项的展示名（原始字段名不直接外露）。 */
const EXCLUDED_LABEL: Record<string, string> = {
  睡眠时长与分期: '睡眠时长与分期',
  睡眠期心率: '睡眠期心率',
  respRate: '呼吸率（单位待确认）',
  睡眠呼吸筛查: '睡眠呼吸筛查',
  鼾声: '鼾声',
  spo2: '血氧',
  sdnn: '心率变异性',
};

/** 维度已由某条「未采用项」解释时，不再重复列缺口。 */
const DIM_TO_EXCLUDED: Record<string, string[]> = {
  sleep: ['睡眠时长与分期'],
  respiration: ['respRate'],
  hrv: ['sdnn'],
  spo2: ['spo2'],
};

/** 个别维度的补法要说准，不能套通用文案。 */
const GAP_HOW_BY_DIM: Record<string, string> = {
  sleep: '整夜佩戴并开启睡眠分期记录（当前多数夜晚分期不足）',
  activity: '导出全天步数表（当前只有运动记录中的步数）',
};

export function HealthReportPage({
  viewport,
  theme,
  subjectCode,
  onChangeSubject,
  onExport,
  onPrint,
  watchWindow = 'whole',
}: HealthReportPageProps) {
  const isDark = theme === 'dark';
  const isMobile = viewport === 'mobile_portrait';
  const [toast, setToast] = useState<string | null>(null);
  /** 维度状态条默认只显示 4 个，「全部 N 项」展开。 */
  /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
  const [showAllDims, setShowAllDims] = useState(false);
  const anomalyRef = useRef<HTMLDivElement | null>(null);

  const person =
    WATCH_PERSON_REPORTS.find((p) => p.code === subjectCode) ?? WATCH_PERSON_REPORTS[0];

  /* ⚠️ 屏内展示用分数 —— 模型分优先，规则分兜底。
     导出 PDF 走的是同一个函数（healthReportExport.ts），
     所以屏内和导出必然同分。 */
  const score = useMemo(() => buildDisplayScore(person, watchWindow), [person, watchWindow]);
  const allScores = useMemo(
    () =>
      WATCH_PERSON_REPORTS.map((p) => ({ person: p, score: buildDisplayScore(p, watchWindow) })),
    [],
  );

  /** 维度按设计顺序排（心血管 → 睡眠 → 血氧 → 活动 → HRV → 呼吸 → 体温 → 压力） */
  const displayDims = useMemo(() => sortDims(score.dims), [score.dims]);

  /* ⚠️ 第八阶段末：PDF 表 12（11 个维度覆盖）和表 1（换口径复核）的两个洞察区块
     已按用户要求从**报告页**移除。
     数据本身还在 `PDF_DIM_COVERAGE` / `PDF_ARCHIVE_COMPARE` 里，
     「我」页的数据溯源区仍在用 —— 不是丢掉，是换了个出口。 */

  /* ══ 异常摘要：按维度分组 ══════════════════════════════════════════
     person.copy.summary 每条是「维度名：内容」的一整句话。
     直接平铺出来 = 6 段等重的长句，眼睛扫不出重点（用户反馈）。

     这里把它拆成 {dim, detail, tone, statusLabel}：
       ① 「维度名：」冒号前是维度名
       ② 状态从**该维度真实的判定状态**取（不是猜的）
       ③ 排序：需关注 → 提示 → 常见区间 → 无数据
       ④ 「口径」「没有数据」这类不是结论的，归到最后 */
  const groupedSummary = useMemo(() => {
    const statusOf = (dimName: string): { tone: 'attention' | 'notice' | 'ok'; label: string } => {
      /* ⚠️ summary 里的前缀**不是**维度中文名 —— 它是指标名：
           「静息心率」→ cardio 维度（心血管与心率）
           「心率变异性 SDNN」→ hrv 维度
           「血氧、体温、压力」→ 三个维度的合并行，且是「没有数据」
        所以要按**指标 → 维度**的对应关系反查，不能直接拿前缀去撞维度名。 */
      /* ⚠️ 前缀可能带后缀（「心率变异性 SDNN」），
         也可能是多个维度的合并行（「血氧、体温、压力」）。
         所以：先整词命中，命中不了就把前缀按「、」拆开逐个查。 */
      let dimKeys = SUMMARY_PREFIX_TO_DIM[dimName];
      if (!dimKeys) {
        const parts = dimName
          .split(/[、,，]/)
          .map((x) => x.trim())
          .filter(Boolean);
        const hit = parts.map((x) => SUMMARY_PREFIX_TO_DIM[x]).filter(Boolean) as string[][];
        if (hit.length) dimKeys = hit.flat();
      }
      /* 仍命中不了 → 试前缀（「心率变异性 SDNN」命中「心率变异性」） */
      if (!dimKeys) {
        const hit = Object.entries(SUMMARY_PREFIX_TO_DIM).find(([k]) => dimName.startsWith(k));
        dimKeys = hit?.[1];
      }
      if (!dimKeys) return { tone: 'ok', label: '说明' };

      /* 合并行（「血氧、体温、压力」）：全都没数据 → 「无数据」
         否则取最严重的那一个维度状态 */
      const ds = dimKeys.map((k) => score.dims.find((x) => x.key === k)).filter(Boolean);
      if (ds.length === 0) return { tone: 'ok', label: '说明' };
      if (ds.every((d) => d!.status === 'missing' || d!.status === 'not_judged'))
        return { tone: 'ok', label: '无数据' };

      const worst = ds.reduce((a, b) => (RANK[b!.status] > RANK[a!.status] ? b : a));
      if (worst!.status === 'attention') return { tone: 'attention', label: '需关注' };
      if (worst!.status === 'notice') return { tone: 'notice', label: '需留意' };
      if (worst!.status === 'not_judged' || worst!.status === 'insufficient')
        return { tone: 'ok', label: '不判定' };
      return { tone: 'ok', label: '在常见区间' };
    };

    const ORDER = { attention: 0, notice: 1, ok: 2 };
    const rows = person.copy.summary.map((line) => {
      const m = line.match(/^([^：]{1,12})：([\s\S]*)$/);
      const dim = m ? m[1].trim() : '周期结论';
      const detail = (m ? m[2] : line).trim();
      /* 「口径」是解释不是结论 —— 单独标记，排到最后 */
      const isNote = /口径/.test(dim);
      const st = statusOf(dim);
      return {
        key: line,
        dim,
        detail,
        tone: isNote ? ('ok' as const) : st.tone,
        statusLabel: isNote ? '口径' : st.label,
        isNote,
      };
    });

    /* 同一维度的多条合并（「睡眠」+「睡眠口径」），口径行归到末尾 */
    rows.sort((a, b) => {
      if (a.isNote !== b.isNote) return a.isNote ? 1 : -1;
      return (ORDER[a.tone] ?? 3) - (ORDER[b.tone] ?? 3);
    });
    return rows;
  }, [person, score]);

  const card = isDark
    ? 'border-hc-d-line bg-hc-d-card text-slate-100'
    : 'border-hc-line bg-white text-hc-ink dark:text-hc-d-ink shadow-card';
  /* 文字 3 档层级：
     L1 主   --hc-ink      #101828   标题 / 结论 / 主数值
     L2 正文 --hc-ink-soft #344054   次要正文（说明、归因、描述）
     L3 次要 --hc-ink-mute #667085   元数据（单位、来源、时间戳、口径注释）

     ⚠️ 原来 subText 直接用 L3，于是**所有次要正文都成了最弱的灰** ——
     实测报告页 158 处是 L3、只有 2 处是 L2，L1 和 L3 之间没有中间层，
     这就是「看不出重点」。现在 L2 兜住次要正文，
     真正的元数据靠 `text-meta` 类 + L3 显式指定。 */
  const subText = isDark ? 'text-hc-ink-soft dark:text-hc-d-ink-soft' : 'text-hc-ink-soft';
  const metaText = isDark ? 'text-hc-ink-mute dark:text-hc-d-ink-mute' : 'text-hc-ink-mute';
  /* ⚠️ 第七阶段新增：中间档（解释 / 说明）。
     实测维度卡里 4 个语义层（权重 / 参与计算 / 指标名 / 指标说明）
     全是同一个颜色 rgb(52,64,84) —— 读者分不出标签和解释。
     现在：指标名 L2-soft(9.7:1) / 说明 L2-mid(7.2:1) / 元数据 L3-mute(4.6:1)。 */
  const midText = isDark ? 'text-hc-ink-mid dark:text-hc-d-ink-mid' : 'text-hc-ink-mid';
  // ⚠️ ECharts 走 canvas 2D —— **不认 CSS 变量**（非法值会被静默忽略，
  //    保留上一次的颜色 → 图表变黑且不报错）。所以图表颜色一律取硬编码 hex。
  const cp = canvasPalette(isDark);
  const axisColor = cp.inkMute;
  const gridColor = cp.sunken;
  const bandColor = cp.data1;
  const trackColor = cp.sunken;

  const buildOption = (
    field: keyof WatchPersonReport['daily'][number],
    label: string,
    unit: string,
  ): EChartsOption | null => {
    const pts = person.daily.filter((d) => d[field] != null);
    if (pts.length < 2) return null;
    const values = pts.map((d) => d[field] as number);
    const band = personalBand(values);
    return {
      /* ⚠️ 第七阶段：grid.left 44 → containLabel: true。
         固定 44px 只够放 3 位数（16000 要 ~52px），
         实测打印 PDF 里日步数图的 y 轴标签被截成「,000」——
         首位的「17」被切掉了，读数是错的。
         containLabel 让 ECharts 自己按标签实际宽算左边距。 */
      grid: { left: 8, right: 12, top: 26, bottom: 26, containLabel: true },
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: pts.map((d) => d.date.slice(5)),
        /* ⚠️ 第七阶段 G-7 修正：`interval: 4`（固定跳过 4 个）→ `'auto'` + hideOverlap。
           固定 interval 只按**个数**跳，不按**像素宽**算 ——
           窄容器里标签照样叠。实测手机竖屏绘图区 ~300px、
           标签「11-25」需要 39px，槽位不够时固定 interval 会漏。 */
        axisLabel: { color: axisColor, fontSize: 16, interval: 'auto', hideOverlap: true },
        axisLine: { lineStyle: { color: gridColor } },
      },
      yAxis: {
        type: 'value',
        scale: true,
        axisLabel: { color: axisColor, fontSize: 16, hideOverlap: true },
        splitLine: { lineStyle: { color: gridColor } },
      },
      series: [
        {
          name: `${label} (${unit})`,
          type: 'line',
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 2 },
          areaStyle: { opacity: 0.12 },
          data: values,
          ...(band
            ? {
                markArea: {
                  silent: true,
                  itemStyle: { color: bandColor, opacity: 0.14 },
                  data: [[{ yAxis: band.p25 }, { yAxis: band.p75 }]],
                },
                markLine: {
                  silent: true,
                  symbol: 'none',
                  lineStyle: { type: 'dashed', color: bandColor, width: 1 },
                  label: { show: false },
                  data: [{ yAxis: band.median }],
                },
              }
            : {}),
        },
      ],
    };
  };

  const findTrend = (field: string): WatchTrend | undefined => {
    for (const d of person.dims) {
      const t = d.trends.find((x) => x.field === field);
      if (t) return t;
    }
    return undefined;
  };

  const grade = GRADE_META[person.grade];

  // 维度状态条数据（首屏一屏看清 8 个维度）
  /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
  const stripDims = score.dims.map((d) => ({
    key: d.key,
    title: d.title,
    status: d.status,
    score: d.counted ? d.score : null,
  }));

  // 维度得分雷达：只画可判定维度，少于 3 个不画
  const radarOption: EChartsOption | null = (() => {
    const items = score.dims.filter((d) => d.counted && d.score != null);
    if (items.length < 3) return null;
    // ⚠️ 全部用硬编码 hex —— ECharts 走 canvas 2D，不认 CSS 变量
    const ringColor = isDark ? grade.ringDark : grade.ring;
    return {
      tooltip: { trigger: 'item' },
      radar: {
        indicator: items.map((d) => ({ name: d.title, max: 100 })),
        radius: '62%',
        center: ['50%', '55%'],
        axisName: { color: axisColor, fontSize: 18 },
        splitLine: { lineStyle: { color: gridColor } },
        splitArea: {
          areaStyle: {
            color: isDark ? [cp.card, cp.sunken] : [cp.card, cp.sunken],
          },
        },
        axisLine: { lineStyle: { color: gridColor } },
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: items.map((d) => d.score as number),
              name: '维度得分',
              lineStyle: { color: ringColor, width: 2 },
              itemStyle: { color: ringColor },
              areaStyle: { color: ringColor, opacity: 0.16 },
            },
          ],
        },
      ],
    };
  })();

  // 扣分影响条形图：条长 = 该因子扣了多少分
  const impactOption: EChartsOption | null = (() => {
    const items = score.factors
      .filter((f) => f.impact > 0)
      .slice(0, 8)
      .reverse();
    if (items.length === 0) return null;
    return {
      grid: { left: 8, right: 56, top: 8, bottom: 24, containLabel: true },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: {
        type: 'value',
        max: 24,
        axisLabel: { color: axisColor, fontSize: 16, hideOverlap: true },
        splitLine: { lineStyle: { color: gridColor } },
      },
      yAxis: {
        type: 'category',
        data: items.map((f) => f.label),
        axisLabel: { color: axisColor, fontSize: 18, width: 200, overflow: 'truncate' },
        axisLine: { lineStyle: { color: gridColor } },
        axisTick: { show: false },
      },
      series: [
        {
          type: 'bar',
          barWidth: 14,
          data: items.map((f) => f.impact),
          itemStyle: { color: '#B54708', borderRadius: [0, 4, 4, 0] },
          label: {
            show: true,
            position: 'right',
            formatter: '−{c} 分',
            color: axisColor,
            fontSize: 18,
          },
        },
      ],
    };
  })();

  // 数据源覆盖：有哪一路就写哪一路，缺的一律标未接入
  /* eslint-disable-next-line @typescript-eslint/no-unused-vars --
     数据源覆盖区块第八阶段移到了「我」页（每份档案的真实来源文件清单），
     这里保留计算供打印版报告复用。 */
  const sources: { label: string; state: '已接入' | '未接入'; note: string }[] = [
    { label: '车端行程', state: '未接入', note: '未接入车端行程数据' },
    { label: '可穿戴', state: '已接入', note: person.formatLabel },
    { label: '体检报告', state: '未接入', note: '本周期未导入' },
  ];

  const needCount = score.factors.length;
  const qualityCount = score.quality.filter((q) => q.kind !== 'note').length;

  // 补数据指引：未采用项 + 未参与维度
  const fixList: { what: string; how: string; unlock: string }[] = [];
  for (const e of person.excluded) {
    const g = FIX_GUIDE[e.field];
    fixList.push({
      what: EXCLUDED_LABEL[e.field] ?? e.field,
      how: g?.how ?? e.reason,
      unlock: g?.unlock ?? '该维度结论',
    });
  }
  for (const d of score.dims.filter((x) => !x.counted)) {
    const covered = (DIM_TO_EXCLUDED[d.key] ?? []).some((f) =>
      person.excluded.some((e) => e.field === f),
    );
    if (covered) continue;
    fixList.push({
      what: `${d.title}（${STATUS_META[d.status].label}）`,
      how: GAP_HOW_BY_DIM[d.key] ?? GAP_HOW[d.status],
      unlock: `${d.title}维度结论`,
    });
  }

  return (
    <div className="space-y-4">
      {/* ══ 屏 1 · 首屏（第八阶段重做）═════════════════════════════
          设计：《第八阶段设计方案-全页面.md》§3.2
          首屏只放 3 件事：① 一句话结论 ② 8 个维度横条 ③ 总分

          ⚠️ 移除了产品侧元素（用户要求「产品侧都移动到外面」）：
            - 「健康报告 · 多源汇总」→ 改「健康报告」（多源汇总归外侧栏）
            - 「打印 / 存为 PDF」「生成健康报告文件」→ 移到外侧栏
            - 7 张受试者切换卡 → 移到外侧栏（受试者选择器）
            功能都没删，只是不在屏内了。 */}
      <section className={`rounded-[20px] border p-4 ${card}`}>
        {/* 标题行 */}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-title font-bold text-ink dark:text-hc-d-ink">健康报告</h2>
          <span className={`text-tag ${metaText}`}>
            {person.period.start} ~ {person.period.end} · {person.period.days} 天
          </span>
        </div>

        {/* ① 一句话结论 —— 这是本周期最需要知道的一件事
            ⚠️ 20px（text-body）不是 30px —— 一句话结论有 50 多字，
            30px 在车机 976px 宽里要占 2 行还截断，
            20px 只要 2 行，8 个维度横条才排得进首屏（实测正好卡在 483px 折线上）。 */}
        <p className="mt-2.5 text-body font-semibold leading-snug text-ink dark:text-hc-d-ink">
          <span className={`font-medium ${metaText}`}>这周期最需要知道的一件事 · </span>
          {person.copy.headline}
        </p>

        {/* ② 8 个维度横条 —— 一屏比完，不用滚 */}
        <div className="mt-2 space-y-1">
          {displayDims.map((d) => (
            <HcDimensionBar
              key={d.key}
              name={d.title}
              score={d.score}
              status={d.status}
              showPill={!isMobile}
            />
          ))}
        </div>

        {/* ③ 总分 */}
        <div className="mt-3 flex items-center gap-3 rounded-[20px] bg-hc-brand/10 px-4 py-3 dark:bg-hc-d-sunken">
          <span className={`shrink-0 text-meta font-medium ${metaText}`}>总分</span>
          <span className="text-verdict font-bold tabular-nums text-ink dark:text-hc-d-ink">
            {score.total != null ? `${score.total} / 100` : '不给总分'}
          </span>
          <span className={`text-meta ${metaText}`}>
            {displayDims.filter((d) => d.score != null).length}/{displayDims.length} 维度可判定
          </span>
          {/* ⚠️ 不放 totalReason —— 它把每个维度的权重都列出来了
              （「由 5 个有数据的维度按本次权重加权（模型维度分按权重加权）：
              心血管与心率 24%、睡眠 30%…」），在条里放不下会压住别的字。
              权重明细在下面的「分维与因子」区块里有。 */}
          <span className={`ml-auto hidden text-meta ${metaText} sm:block`}>
            {score.model ? '模型维度分 · 按本次权重加权' : '规则维度分 · 按本次权重加权'}
          </span>
        </div>

        {/* 需关注 / 口径问题入口 —— 保留为可点的入口，不是按钮堆 */}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              anomalyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-hc-notice-tint px-3 py-1 text-meta font-semibold text-hc-notice transition hover:brightness-95 dark:bg-hc-d-notice/20 dark:text-hc-d-notice"
          >
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            {needCount > 0 ? `本周期发现 ${needCount} 项需关注` : '本周期未见需关注项'}
          </button>
          {qualityCount > 0 && (
            <span className={`text-meta ${metaText}`}>另有 {qualityCount} 项口径问题待处理</span>
          )}
        </div>
      </section>

      {/* 报告输出入口 —— **只在手机端显示**。
          车机屏内不放产品按钮（用户要求「产品侧都移动到外面」），
          但手机端没有外侧产品栏，这里不放就没有导出/打印的入口了。
          功能一个没删，只是按视口决定放哪。 */}
      {isMobile && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 rounded-btn border border-hc-line bg-white px-3 py-1.5 text-meta font-semibold text-hc-ink-soft transition hover:bg-hc-sunken dark:border-hc-d-line dark:bg-hc-d-card dark:text-slate-300"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            打印 / 存为 PDF
          </button>
          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-1.5 rounded-btn bg-hc-brand px-3 py-1.5 text-meta font-semibold text-white transition hover:bg-hc-brand-hover"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            生成健康报告文件
          </button>
        </div>
      )}

      {/* 屏 2 · 异常摘要（置顶，可从首屏跳转） */}
      <section ref={anomalyRef} className={`rounded-card border p-4 ${card}`}>
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          {/* ⚠️ 第五阶段：屏级标题从 text-sm（24px）提到 text-verdict（30px）——
              它是整屏的标题，不该和旁边的说明文字同档。 */}
          <h3 className="text-verdict font-semibold">异常摘要</h3>
          <span className={`text-meta ${subText}`}>
            {needCount > 0 ? `本周期发现 ${needCount} 项需关注` : '本周期未见需关注项'}
          </span>
        </div>
        {/* ⚠️ 第八阶段末重做：原来是 6 段**平铺**的长句，
            每段一样长、一样重、一样是橙点 —— 眼睛扫不出重点（用户：「整体看不出重点 看着有点累」）。

            改成**按维度分组 + 状态药丸**：
              ① 标题（维度名）加粗、有色药丸 → 一眼看到哪个维度有问题
              ② 正文缩到 17px 灰 → 不抢标题的注意力
              ③ 维度按「需关注 → 提示 → 常见区间 → 无数据」排序 → 重点在前
              ④ 「口径」类说明单独归到末尾，不混在结论里

            数据没变（还是 person.copy.summary），只是**排版**改了。 */}
        <ul className="mt-3 space-y-1.5">
          {groupedSummary.map((g) => (
            <li
              key={g.key}
              className={`rounded-lg border px-3 py-2 ${
                g.tone === 'attention'
                  ? 'border-hc-notice/30 bg-hc-notice-tint/45'
                  : g.tone === 'notice'
                    ? 'border-hc-brand/20 bg-hc-brand/6'
                    : 'border-hc-line bg-hc-sunken/50 dark:border-hc-d-line dark:bg-hc-d-canvas/40'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-body font-bold text-ink dark:text-hc-d-ink">{g.dim}</span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-meta font-semibold ${
                    g.tone === 'attention'
                      ? 'bg-hc-notice/12 text-hc-notice'
                      : g.tone === 'notice'
                        ? 'bg-hc-brand/12 text-hc-brand-ink'
                        : 'bg-ink-mute/10 text-ink-muted dark:text-hc-d-ink-mute'
                  }`}
                >
                  {g.statusLabel}
                </span>
              </div>
              <p className={`mt-0.5 text-fine leading-relaxed ${midText}`}>{g.detail}</p>
            </li>
          ))}
        </ul>
        {person.anomalies.length > 0 && (
          <div className="mt-2 space-y-1">
            {person.anomalies.map((a) => (
              <div
                key={a.field}
                className={`rounded-lg border px-3 py-2 text-xs ${
                  isDark ? 'border-hc-d-line bg-slate-900/40' : 'border-hc-line bg-slate-50'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{a.label}</span>
                  <span className={subText}>
                    {a.count} 次 · {a.firstDate} ~ {a.lastDate}
                  </span>
                  {a.valueRange && (
                    <span className={subText}>
                      取值 {fmt(a.valueRange[0], 0)}–{fmt(a.valueRange[1], 0)}
                    </span>
                  )}
                </div>
                <div className={`mt-1 ${subText}`}>{a.issue}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 屏 3 · 分维与因子：得分环 + 扣分因子清单 + 数据来源标识 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-600" />
          {/* ⚠️ 第五阶段：屏级标题 text-verdict（30px） */}
          <h3 className="text-verdict font-semibold">分维与因子</h3>
          <span className={`text-meta ${subText}`}>
            得分环 + 扣分因子清单 + 数据来源标识；未参与计算的维度既不加分也不扣分
          </span>
        </div>

        {/* 可视化：维度得分雷达 + 扣分影响条形 */}
        <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <div
            className={`rounded-xl border p-3 ${isDark ? 'border-hc-d-line' : 'border-hc-line'}`}
          >
            {/* ⚠️ 第六阶段：图表卡标题 text-xs（20px），
                和下面的说明文字一样大。改：标题 text-emph（26px），说明 20px。 */}
            <div className="text-emph font-semibold">维度得分雷达</div>
            <p className={`mt-0.5 text-meta ${metaText}`}>只画可判定的维度；越靠外越接近满分 100</p>
            {radarOption ? (
              <EChartsBox option={radarOption} className="mt-2 h-56 w-full" />
            ) : (
              <p className={`mt-3 text-meta ${metaText}`}>
                可判定维度不足 3 个，不画雷达图（见下方维度卡）
              </p>
            )}
          </div>
          <div
            className={`rounded-xl border p-3 ${isDark ? 'border-hc-d-line' : 'border-hc-line'}`}
          >
            <div className="text-emph font-semibold">扣分影响幅度</div>
            <p className={`mt-0.5 text-meta ${metaText}`}>
              条长 = 该因子扣了多少分；单维度趋势扣分封顶 24 分
            </p>
            {impactOption ? (
              <EChartsBox option={impactOption} className="mt-2 h-56 w-full" />
            ) : (
              <p className={`mt-3 text-meta ${metaText}`}>本周期没有扣分因子</p>
            )}
          </div>
        </div>

        {/* 扣分因子清单 */}
        <div className="mt-3">
          <div className="text-emph font-semibold">扣分因子清单（{score.factors.length}）</div>
          {score.factors.length === 0 ? (
            <p className={`mt-2 text-meta ${metaText}`}>本周期没有达到扣分阈值的因子。</p>
          ) : (
            <div className="mt-2 space-y-1.5">
              {score.factors.map((f) => (
                <div
                  key={f.key}
                  className={`rounded-lg border px-3 py-2 text-xs ${
                    isDark ? 'border-hc-d-line bg-slate-900/40' : 'border-hc-line bg-slate-50'
                  }`}
                >
                  {/* 扣分因子行三段式：
                     ① 因子名（强调 26px 粗）+ 右对齐扣分徽标
                     ② 依据（正文 20px）
                     ③ 归属维度 / 权重（元数据 20px，L3）
                     ⚠️ 原来整块 text-xs（22px），因子名和依据同档，
                     读不出「哪个是名字」。 */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-emph font-semibold">{f.label}</span>
                    {f.kind === 'watch' ? (
                      <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-tag font-semibold text-hc-ink-soft dark:text-hc-d-ink-soft">
                        观察 · 不扣分
                      </span>
                    ) : (
                      <span className="shrink-0 whitespace-nowrap rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-tag font-semibold text-amber-700">
                        −{f.impact} 分
                      </span>
                    )}
                  </div>
                  {/* 依据：原来「依据：前半段 7737.1（2026-09-01 ~ 2026-09-15）→ 后半段
                     6761.8（2026-09-16 ~ 2026-09-30）」是一行 75 字、排 3 行的正文。
                     第五阶段拆成两行：数值行（正文）+ 区间行（元数据）。
                     日期区间从 basis 里拆出来 —— basis 形如
                     「前半段 X（起 ~ 止）→ 后半段 Y（起 ~ 止）」。 */}
                  <div className={`mt-1 text-body ${subText}`}>
                    依据：{splitBasis(f.basis).main}
                  </div>
                  {splitBasis(f.basis).range && (
                    <div className={`mt-0.5 text-meta tabular-nums ${metaText}`}>
                      {splitBasis(f.basis).range}
                    </div>
                  )}
                  <div className={`mt-0.5 text-meta ${metaText}`}>
                    归属维度：{f.dimTitle} · 权重 {Math.round((DIM_WEIGHTS[f.dimKey] ?? 0) * 100)}%
                  </div>
                </div>
              ))}
            </div>
          )}
          {/* ⚠️ 第五阶段：扣分规则 162 字平铺排了 7 行，是全页最长段落。
             改成默认折叠 —— 标题常驻，展开后内容完整（折叠 ≠ 删除）。
             打印时 Collapsible 会强制展开。 */}
          <Collapsible
            title="扣分规则"
            hint={`提示 10 分 / 关注 22 分 · 趋势项封顶 24 分`}
            className="mt-2"
          >
            <p className={`text-body leading-relaxed ${subText}`}>
              维度整体偏离常见参考扣 10 分（提示）/ 22 分（关注）；单项趋势变化幅度 ≥{' '}
              {TREND_THRESHOLD_PCT}% 且方向明确不利时扣 8 分，单维度趋势扣分封顶 24
              分。方向含义需结合场景判断的指标（如静息心率、日均心率、呼吸率）只列为观察项，不扣分；反方向的变化视为改善，不列入清单。数据质量问题不扣分，单独列在「口径与数据质量」。
            </p>
          </Collapsible>
        </div>

        {/* 维度卡：得分环 + 指标 + 来源 */}
        <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {person.dims.map((d) => {
            const meta = STATUS_META[d.status];
            const dimScore = score.dims.find((x) => x.key === d.key);
            const rows = d.rows.filter((r) => r.value != null);
            /* 第五阶段：来源去重 —— 原来每条指标下方都跟一行
               「来源：XXX（file.csv）」，报告页共 15 处（sleep.csv 重复 4 次）。
               现在整卡只在底部汇总一次，保留完整信息（标签 + 文件名 + 口径）。 */
            const cardSources = Array.from(
              new Set(
                rows
                  .map((r) => fieldSource(person.code, r.field, person.sources))
                  .filter(Boolean)
                  .map((s) => `${s!.label}（${s!.file}）${s!.note ? ` · ${s!.note}` : ''}`),
              ),
            );
            const sleepVal = (f: string) => d.rows.find((r) => r.field === f)?.value ?? null;
            // 只有可判定的睡眠维度才画结构条；分期不足（如 2 夜）时不画，避免以偏概全
            const sleepParts =
              d.key === 'sleep' && dimScore?.counted
                ? {
                    total: sleepVal('sleepMin'),
                    deep: sleepVal('deepMin'),
                    rem: sleepVal('remMin'),
                    awake: sleepVal('awakeMin'),
                  }
                : null;
            return (
              <div
                key={d.key}
                className={`rounded-xl border p-3 ${isDark ? 'border-hc-d-line' : 'border-hc-line'}`}
              >
                {/* ⚠️ 第七阶段：标题 + 徽标 + 权重 的排布。
                    原来一个 flex 行塞三样东西：
                      标题(26px, 6 字 = 156px) + 徽标(药丸, ~100px) + 权重
                    窄容器（打印时卡片只有 326px）里标题只剩 84px
                    → 26px 字号只能放 3 个字 → **标题折成 3 行**（实测 PDF）。

                    修法：给标题加 whitespace-nowrap（宁可换行到下一行，
                    也不要断成「心血管 / 与心率」），
                    并允许这一行 flex-wrap —— 放不下时徽标整体换到第二行。 */}
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    {/* ⚠️ 第七阶段：维度名 text-title（32px）→ text-emph（26px）。
                        报告页有 **8 张**维度卡，8 个 32px 的名字并排，
                        全是大字，反而看不出哪个维度重要 ——
                        而且和「维度状态」条里的同名（26px → 20px）不一致。
                        现在两层都对齐：状态条 20px / 维度卡 26px。
                        报告页真正的标题是「健康报告 · 多源汇总」（32px）。 */}
                    <span className="whitespace-nowrap text-emph font-semibold">{d.title}</span>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-meta ${meta.chip}`}
                    >
                      {meta.label}
                    </span>
                  </div>
                  <span className={`shrink-0 whitespace-nowrap text-fine ${metaText}`}>
                    权重 {Math.round((DIM_WEIGHTS[d.key] ?? 0) * 100)}%
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-3">
                  {/* 维度得分环用**该维度自己的状态色**（DIM_STATUS_COLOR），
                      不是受试者整体评级色 —— 之前用 GRADE_META[person.grade].ring，
                      结果「关注」的受试者所有维度环都是橙色，连 100 分的维度也是橙的，
                      既误导又违反「橙色只做短标签」。
                      ⚠️ 第七阶段：环 56px → 72px。
                      实测 594px 宽的卡里唯一图形只有 56px（9%），没有图形锚点。
                      （先试过 96px，卡片从 599px 涨到 781px，太肿，回退到 72px。） */}
                  {dimScore?.counted ? (
                    <ScoreRing
                      value={dimScore.score}
                      size={72}
                      stroke={8}
                      color={DIM_STATUS_COLOR[d.status]}
                      trackColor={trackColor}
                      centerLabel={String(dimScore.score)}
                      textColor={isDark ? 'var(--hc-ink)' : 'var(--hc-ink)'}
                    />
                  ) : (
                    <ScoreRing
                      value={null}
                      size={72}
                      stroke={8}
                      color="var(--hc-ink-mute)"
                      trackColor={trackColor}
                      centerLabel="—"
                      textColor={isDark ? 'var(--hc-ink-mute)' : 'var(--hc-ink-mute)'}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    {dimScore?.counted ? (
                      <p className={`text-fine ${metaText}`}>
                        参与计算 · 扣分因子 {dimScore.factors.length} 条
                      </p>
                    ) : (
                      <p className={`text-fine ${metaText}`}>
                        未参与计算：{dimScore?.skipReason ?? '本维度不判定'}
                      </p>
                    )}
                    {d.reason && <p className={`mt-1 text-fine ${metaText}`}>口径：{d.reason}</p>}
                  </div>
                </div>

                {rows.length > 0 ? (
                  <>
                    {/* ⚠️ 第七阶段 G-1：间距语义装正。
                       原来 `space-y-1`（4px）加在**指标组之间**，组内（指标行→说明）是 0px
                       —— 实测组内 0px / 组间 5.3px，读者分不出说明属于上面还是独立一行。
                       现在：组间 16px，组内 4px。**不加分隔线** —— 加了反而更碎。 */}
                    <div className="mt-2 space-y-3">
                      {rows.map((r) => {
                        return (
                          /* 维度明细行（第七阶段）：
                             ① 指标名在左，20px —— 降为标签（原来 26px，与数值同档）
                             ② 数值在右，30px，等宽加粗 —— 全卡唯一的大元素
                             ③ 说明在下一行，17px，L2-mid 灰 —— 原来 20px 且与指标名同色
                             ④ 天数跟在数值后，17px w400（原来继承 w600，
                               和数值一样重，粘成「96.4· 27 天」一个字符串）

                             ⚠️ **内容全部展示**：不压缩、不折叠、不加问号提示。
                                用户明确要求：「不要搞那些问号提示…内容都展示上去」。
                                说明仍是完整原文（21–31 字），只是降到 17px。 */
                          <div key={r.field}>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-body font-medium text-hc-ink-soft dark:text-hc-d-ink-soft">
                                {/* ⚠️ 值换成小时后，标签里的「(分钟)」也要换 ——
                                    否则「睡眠时长 (分钟) 4.7 小时」量纲不自洽。 */}
                                {r.field === 'sleepMin'
                                  ? r.label.replace(/\s*\((分钟)\)\s*$/, '').trim()
                                  : r.label}
                              </span>
                              <span className="text-number font-bold tabular-nums text-hc-ink dark:text-hc-d-ink">
                                {/* ⚠️ 睡眠时长显示成**小时**（用户要求）。
                                    只换显示值和单位 —— 下面的说明文字、
                                    参考区间（420–540 分钟）仍是分钟口径。 */}
                                {r.field === 'sleepMin'
                                  ? fmtSleepDuration(r.value as number).value
                                  : fmt(r.value, Number.isInteger(r.value as number) ? 0 : 1)}
                                {r.field === 'sleepMin' && (
                                  <span className="ml-1.5 text-fine font-normal text-hc-ink-soft dark:text-hc-d-ink-soft">
                                    {fmtSleepDuration(r.value as number).unit}
                                  </span>
                                )}
                                {r.days != null && (
                                  <span
                                    className={`ml-1.5 text-fine font-normal tabular-nums ${metaText}`}
                                  >
                                    {r.days} 天
                                  </span>
                                )}
                              </span>
                            </div>
                            {r.note && (
                              <div className={`mt-1 text-fine leading-relaxed ${midText}`}>
                                {r.note}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {cardSources.length > 0 && (
                      /* 来源汇总：整卡只出现一次，完整展示（不折叠、不加问号）。
                         ⚠️ 第七阶段：20px → 17px（行高也变小，占比从 30% 降到 ~22%）。 */
                      <div className={`mt-3 text-fine leading-relaxed ${metaText}`}>
                        来源：{cardSources.join(' · ')}
                      </div>
                    )}
                  </>
                ) : (
                  <p className={`mt-2 text-body ${subText}`}>
                    {d.status === 'insufficient'
                      ? '有效天数不足 7 天，本维度不判定'
                      : '本次未接入该维度数据'}
                  </p>
                )}

                {sleepParts &&
                  sleepParts.total != null &&
                  sleepParts.deep != null &&
                  sleepParts.rem != null &&
                  sleepParts.awake != null && (
                    <div className="mt-2">
                      <div className={`mb-1 text-xs ${subText}`}>
                        睡眠结构（周期均值，占睡眠时长比例）
                      </div>
                      <SleepStructureBar
                        total={sleepParts.total}
                        deep={sleepParts.deep}
                        rem={sleepParts.rem}
                        awake={sleepParts.awake}
                      />
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 屏 4 · 数据趋势对比（个人基线带）
          默认收起 —— 三张趋势图是 L2 明细，展开后会把首屏结论挤下去。 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <Collapsible
          title={
            <span className="flex items-center gap-2">
              <MoonStar className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              数据趋势对比
            </span>
          }
          hint="3 项"
        >
          <div className={`mt-1.5 flex items-center gap-1.5 text-xs ${subText}`}>
            <InfoTip text="蓝色带为个人周期参考带（P25–P75），虚线为中位数；不是临床参考区间。" />
            <span>参考带为个人周期区间，非临床区间</span>
          </div>
          <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
            {TREND_METRICS.map((m) => {
              const opt = buildOption(m.field, m.label, m.unit);
              const t = findTrend(m.field as string);
              const values = person.daily
                .filter((d) => d[m.field] != null)
                .map((d) => d[m.field] as number);
              return (
                <div
                  key={m.field as string}
                  className={`rounded-xl border p-3 ${isDark ? 'border-hc-d-line' : 'border-hc-line'}`}
                >
                  <div className="text-xs font-semibold">
                    {m.label} <span className={subText}>({m.unit})</span>
                  </div>
                  {opt ? (
                    <>
                      <div className="mt-2">
                        <StatTrio values={values} unit={m.unit} />
                      </div>
                      <EChartsBox option={opt} className="mt-2 h-36 w-full" />
                      {t && <p className={`mt-1 text-xs ${subText}`}>{trendText(t)}</p>}
                    </>
                  ) : (
                    <p className={`mt-3 text-xs ${subText}`}>本次未接入，逐日数据不足 2 天</p>
                  )}
                </div>
              );
            })}
          </div>
          <p className={`mt-3 text-xs leading-relaxed ${subText}`}>
            环比 /
            同比：本对象只有一个周期数据，缺少上一周期，无法计算，报告中不给出该类结论；趋势对比一律为「前半段
            → 后半段」。
          </p>
        </Collapsible>
      </section>

      {/* 屏 5 · 健康模块趋势对比 */}
      {/* 屏 5 · 健康模块趋势对比（默认收起） */}
      <section className={`rounded-card border p-4 ${card}`}>
        <Collapsible
          title={
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              健康模块趋势对比
            </span>
          }
          hint={`${MODULE_METRICS.length} 项`}
        >
          <div className={`mt-3 grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
            {MODULE_METRICS.map((m) => {
              const opt = buildOption(m.field, m.label, m.unit);
              const t = findTrend(m.field as string);
              const values = person.daily
                .filter((d) => d[m.field] != null)
                .map((d) => d[m.field] as number);
              return (
                <div
                  key={m.field as string}
                  className={`rounded-xl border p-3 ${isDark ? 'border-hc-d-line' : 'border-hc-line'}`}
                >
                  <div className="text-xs font-semibold">
                    {m.label} <span className={subText}>({m.unit})</span>
                  </div>
                  {opt ? (
                    <>
                      <div className="mt-2">
                        <StatTrio values={values} unit={m.unit} />
                      </div>
                      <EChartsBox option={opt} className="mt-2 h-32 w-full" />
                      {t && <p className={`mt-1 text-xs ${subText}`}>{trendText(t)}</p>}
                    </>
                  ) : (
                    <p className={`mt-3 text-xs ${subText}`}>本次未接入</p>
                  )}
                </div>
              );
            })}
          </div>
        </Collapsible>
      </section>

      {/* 屏 6 · 建议与行动 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-emerald-600" />
          {/* ⚠️ 第五阶段：屏级标题 text-verdict（30px） */}
          <h3 className="text-verdict font-semibold">建议与行动</h3>
          <span className={`text-meta ${subText}`}>最多 3 条</span>
        </div>
        <div className="mt-3 space-y-2">
          {person.copy.advice.map((a) => (
            <div
              key={a.title}
              className={`rounded-xl border p-3 ${isDark ? 'border-hc-d-line' : 'border-hc-line'}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* ⚠️ 第六阶段：原来标题/正文/依据全是 text-xs（20px），
                    4 个文本一个字号，完全没有层级。
                    改三段式：标题 26px / 正文 20px / 依据 20px 灰。 */}
                <span className="text-emph font-semibold">{a.title}</span>
                <button
                  type="button"
                  onClick={() => setToast(`已加入待办：${a.title}（演示）`)}
                  className="rounded-btn border border-emerald-500 px-2.5 py-1 text-meta font-medium text-emerald-700 transition hover:bg-emerald-50"
                >
                  {a.actionLabel}
                </button>
              </div>
              <p className="mt-1.5 text-body leading-relaxed">{a.text}</p>
              <p className={`mt-1 text-meta ${metaText}`}>依据：{a.basis}</p>
            </div>
          ))}
        </div>
        {toast && (
          <p className="mt-2 rounded-btn bg-emerald-50 px-3 py-1.5 text-xs text-emerald-700">
            {toast}
          </p>
        )}
      </section>

      {/* 屏 7 · 多人视图（家庭视图入口）—— 功能入口，永远可见 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Users className="h-4 w-4 text-hc-brand dark:text-sky-300" />
          {/* ⚠️ 第六阶段：标题 text-sm（24px），说明 text-note（22px）只差 2px。
              改：标题 text-verdict（30px），说明 text-meta（20px）。 */}
          <h3 className="text-verdict font-semibold">多人视图（家庭视图入口）</h3>
          <span className={`text-meta ${metaText}`}>点击卡片切换当前对象</span>
        </div>
        <div className={`mt-3 grid gap-2 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {allScores.map(({ person: p, score: s }) => {
            const g = GRADE_META[p.grade];
            const active = p.code === person.code;
            return (
              <button
                key={p.code}
                type="button"
                onClick={() => onChangeSubject(p.code)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30'
                    : isDark
                      ? 'border-hc-d-line hover:border-slate-600'
                      : 'border-hc-line hover:border-slate-300'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-tag font-semibold">{p.label}</span>
                  <span className={`rounded-full border px-2 py-0.5 text-tag ${g.chip}`}>
                    {g.label}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed">{p.copy.headline}</p>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-meta">
                    <span className={subText}>维度覆盖</span>
                    <span className="font-mono font-semibold">{s.coveragePct}%</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-700/50">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${s.coveragePct}%`, backgroundColor: g.ring }}
                    />
                  </div>
                </div>
                <div className={`mt-1.5 text-xs ${subText}`}>
                  周期 {p.period.start} ~ {p.period.end} · 维度覆盖 {s.coveragePct}% · 需关注{' '}
                  {s.factors.length} 项
                </div>
              </button>
            );
          })}
        </div>
        <p className={`mt-3 text-note leading-relaxed ${subText}`}>
          家庭成员视图在车端由 FACE ID 档案隔离支撑：不同成员的数据分属独立档案，互不混用。
          <DemoNote as="span">当前为多人摘要演示数据。</DemoNote>
        </p>
      </section>

      {/* 数据源决定能反馈什么 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Layers className="h-4 w-4 text-emerald-600" />
          <h3 className="text-verdict font-semibold">数据源与可反馈范围</h3>
          <span className={`text-meta ${metaText}`}>接了哪一路数据，就能反馈哪一类健康维度</span>
        </div>
        <div className="mt-3 space-y-2">
          {SOURCE_SCOPE_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`rounded-xl border p-3 ${isDark ? 'border-hc-d-line' : 'border-hc-line'}`}
            >
              {/* ⚠️ 第六阶段：层级名继承 text-xs（20px），
                  覆盖药丸显式 text-tag（22px）—— 药丸比标题大。
                  改：层级名 text-emph（26px），药丸 text-meta（20px）。 */}
              <div className="text-emph font-semibold">{tier.tier}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {tier.status(person.code).map((it) => (
                  <span
                    key={it.label}
                    className={`rounded-full border px-2 py-0.5 text-meta ${
                      it.state === '已覆盖'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : it.state === '部分覆盖'
                          ? 'border-amber-200 bg-amber-50 text-amber-700'
                          : 'border-slate-200 bg-slate-100 text-hc-ink-mute dark:text-hc-d-ink-mute'
                    }`}
                  >
                    {it.label} · {it.state}
                  </span>
                ))}
              </div>
              <p className={`mt-2 text-xs ${subText}`}>该层可反馈：{tier.items.join('、')}</p>
            </div>
          ))}
        </div>
        {unusedExports(person.code, person.unused).length ? (
          <div className="mt-3">
            {/* ⚠️ 第六阶段：分区标题 20px / 未纳入卡 3 个文本全 20px。
                改：分区标题 text-emph（26px），文件名 20px 灰，说明 20px。 */}
            <div className="text-emph font-semibold">导出中存在但本版未纳入结论的数据</div>
            <div className="mt-2 space-y-1.5">
              {unusedExports(person.code, person.unused).map((u) => (
                <div
                  key={u.file}
                  className={`rounded-lg border px-3 py-2 ${
                    isDark ? 'border-hc-d-line bg-slate-900/40' : 'border-hc-line bg-slate-50'
                  }`}
                >
                  {/* ⚠️ 第六阶段：文件名/说明是元数据（20px 灰），
                      名称是标题 → 必须比元数据大一档（26px）。 */}
                  <span className="text-emph font-semibold">{u.label}</span>
                  <span className={`ml-2 text-meta ${metaText}`}>{u.file}</span>
                  <div className={`mt-0.5 text-meta ${metaText}`}>{u.why}</div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {/* 同一维度、不同数据源 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex flex-wrap items-center gap-2">
          <ArrowLeftRight className="h-4 w-4 text-hc-brand dark:text-sky-300" />
          <h3 className="text-verdict font-semibold">同一维度，不同数据源</h3>
          <span className={`text-meta ${metaText}`}>手表能覆盖车端基础三项到什么程度</span>
        </div>
        <div className="mt-3 space-y-2">
          {CROSS_SOURCE_ROWS.map((row) => {
            const avail = row.available(person.code);
            return (
              <div
                key={row.dim}
                className={`rounded-xl border p-3 ${
                  isDark ? 'border-hc-d-line' : 'border-hc-line'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* ⚠️ 第六阶段：维度名继承 text-xs（20px），
                      状态药丸显式 text-tag（22px）—— 药丸比名字大。
                      改：维度名 text-emph（26px），药丸 text-meta（20px）。 */}
                  <span className="text-emph font-semibold">{row.dim}</span>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 text-meta ${
                      avail === '有'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : avail === '部分'
                          ? 'border-amber-200 bg-amber-50 text-amber-700'
                          : 'border-slate-200 bg-slate-100 text-hc-ink-mute dark:text-hc-d-ink-mute'
                    }`}
                  >
                    本对象手表侧：{avail}
                  </span>
                </div>
                {/* ⚠️ 第五阶段：原来 `sm:grid-cols-2`（媒体查询）——
                   演示时窗口 1680px 会误命中，2 列挤进手机框。改容器查询。 */}
                <div className="hc-grid-wrap mt-2">
                  <div className="hc-grid-auto hc-cols-2 gap-2">
                    <div>
                      <div className={`text-xs font-semibold ${subText}`}>车端 OMS 口径</div>
                      <div className="mt-0.5 leading-relaxed">{row.car}</div>
                    </div>
                    <div>
                      <div className={`text-xs font-semibold ${subText}`}>手表导出口径</div>
                      <div className="mt-0.5 leading-relaxed">{row.watch}</div>
                    </div>
                  </div>
                </div>
                <div className={`mt-2 ${subText}`}>结论：{row.verdict}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 同龄人对比与生物年龄（占位） */}
      <section className={`rounded-card border p-4 ${card}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Hourglass className="h-4 w-4 text-hc-ink-mute dark:text-hc-d-ink-mute" />
          <h3 className="text-verdict font-semibold">同龄人对比与生物年龄</h3>
          <span className="rounded-full border border-slate-300 px-2 py-0.5 text-tag text-hc-ink-mute dark:text-hc-d-ink-mute">
            待接入
          </span>
        </div>
        {/* ⚠️ 第五阶段：原来 4 个长段落平铺（每个 3–4 行）+ 一个 52 字的说明段。
           现在：卡片上只留标题 + 一行摘要，完整口径收进 InfoTip（点开可见，不是删除）。
           栅格同时从媒体查询 `sm:grid-cols-2` 改成容器查询。 */}
        <div className="hc-grid-wrap mt-3">
          <div className="hc-grid-auto hc-cols-2 gap-2">
            <div
              className={`rounded-xl border border-dashed p-3 ${
                isDark ? 'border-hc-d-line' : 'border-hc-line'
              }`}
            >
              <div className="flex items-center gap-1.5">
                {/* ⚠️ 第六阶段：标题继承 text-xs（20px），摘要也是 20px，
                    两个文本完全一样大。改：标题 text-emph（26px），摘要 20px。 */}
                <div className="text-emph font-semibold">相比同龄人</div>
                <InfoTip text="需要按年龄、性别分层的参考人群常模。当前没有参考人群数据，本版不给任何数值，也不做「优于 / 低于同龄人」的判断。" />
              </div>
              <p className={`mt-1 leading-relaxed ${subText}`}>本版不估算 · 缺参考人群常模</p>
            </div>
            <div
              className={`rounded-xl border border-dashed p-3 ${
                isDark ? 'border-hc-d-line' : 'border-hc-line'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <div className="text-emph font-semibold">生物年龄</div>
                <InfoTip text="需要经过验证的生物年龄模型与人群校准。当前没有该模型，本版不估算，不给「生理年龄比实际年龄小几岁」这类结论。" />
              </div>
              <p className={`mt-1 leading-relaxed ${subText}`}>本版不估算 · 缺生物年龄模型</p>
            </div>
          </div>
        </div>
        <p className={`mt-3 text-xs leading-relaxed ${subText}`}>
          <span className="font-medium text-hc-ink-soft">接入后能做什么：</span>
          把个人周期指标放到同龄同性别分布里定位，并给出趋势方向；在此之前，报告只做个人纵向对比。
        </p>
      </section>

      {/* 补数据指引 */}
      {fixList.length > 0 && (
        <section className={`rounded-card border p-4 ${card}`}>
          <div className="flex flex-wrap items-center gap-2">
            <ListChecks className="h-4 w-4 text-amber-600" />
            <h3 className="text-verdict font-semibold">把这份报告补全</h3>
            <span className={`text-meta ${metaText}`}>缺什么 → 怎么补 → 补完能解锁什么</span>
          </div>
          <div className="mt-2 space-y-1">
            {fixList.map((f) => (
              <div
                key={`${f.what}-${f.unlock}`}
                className={`rounded-lg border px-3 py-2 ${
                  isDark ? 'border-hc-d-line bg-slate-900/40' : 'border-hc-line bg-slate-50'
                }`}
              >
                {/* ⚠️ 第六阶段：原来 3 个文本全是 text-xs（20px），
                    「缺什么」和「怎么补」一样大，看不出这是标题。
                    改：缺什么 text-emph（26px），怎么补/解锁 20px 灰。 */}
                <span className="text-emph font-semibold">{f.what}</span>
                <div className={`mt-0.5 text-body leading-snug ${subText}`}>怎么补：{f.how}</div>
                <div className={`mt-0.5 text-meta ${metaText}`}>解锁：{f.unlock}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 数据边界与未接入项 + 口径与数据质量
          默认收起 —— 这是 L3 证据层，深究时才看。 */}
      <section className={`rounded-card border p-4 ${card}`}>
        <Collapsible
          title={
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              数据边界与未接入项
            </span>
          }
          hint={
            person.excluded.length > 0 ? `${person.excluded.length} 项未接入` : '口径与数据质量'
          }
        >
          <div className="mt-3">
            <div className="text-xs font-semibold">逐日数据完整度</div>
            <p className={`mt-0.5 text-xs ${subText}`}>
              一格一天；整行浅灰表示该指标本次未接入，这正是下面「未接入项」的来源
            </p>
            <div className="mt-2">
              <CompletenessGrid daily={person.daily} rows={COMPLETENESS_ROWS} isDark={isDark} />
            </div>
          </div>
          <ul className="mt-3 space-y-1.5">
            {person.copy.boundary.map((b) => (
              <li key={b} className="flex gap-2 text-xs leading-relaxed">
                <Info className={`mt-0.5 h-3 w-3 shrink-0 ${subText}`} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          {person.excluded.length > 0 && (
            <div className="mt-2 space-y-1">
              {person.excluded.map((e) => (
                <div
                  key={e.field}
                  className={`rounded-lg border px-3 py-2 text-xs ${
                    isDark ? 'border-hc-d-line bg-slate-900/40' : 'border-hc-line bg-slate-50'
                  }`}
                >
                  <span className="font-semibold">
                    未接入 · {EXCLUDED_LABEL[e.field] ?? e.field}
                  </span>
                  <div className={`mt-0.5 ${subText}`}>{e.reason}</div>
                </div>
              ))}
            </div>
          )}
          {person.notes.length > 0 && (
            <div className={`mt-3 space-y-1 text-xs ${subText}`}>
              <div className="font-semibold text-hc-ink-soft dark:text-slate-300">
                口径与数据质量
              </div>
              {person.notes.map((n) => (
                <div key={n}>· {n}</div>
              ))}
            </div>
          )}
        </Collapsible>
      </section>
    </div>
  );
}
