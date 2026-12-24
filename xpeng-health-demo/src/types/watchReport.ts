/** 周期健康报告（手表导出数据）的数据结构。与车端行程报告完全独立。 */

export type WatchDimStatus =
  'ok' | 'attention' | 'notice' | 'not_judged' | 'insufficient' | 'missing';

export type WatchGrade = 'ok' | 'notice' | 'attention' | 'insufficient';

export interface WatchDimRow {
  field: string;
  label: string;
  value: number | null;
  days?: number;
  min?: number;
  max?: number;
  note?: string;
}

export interface WatchTrend {
  field: string;
  label: string;
  first: number;
  second: number;
  diffPct: number;
  direction: 'up' | 'down' | 'flat';
  firstRange: [string, string];
  secondRange: [string, string];
}

export interface WatchDim {
  key: string;
  title: string;
  status: WatchDimStatus;
  reason?: string;
  rows: WatchDimRow[];
  trends: WatchTrend[];
}

export interface WatchAnomaly {
  field: string;
  label: string;
  count: number;
  issue: string;
  firstDate: string;
  lastDate: string;
  valueRange?: [number, number] | null;
}

export interface WatchAdvice {
  title: string;
  text: string;
  basis: string;
  actionLabel: string;
}

/**
 * 逐日数据点。
 *
 * 前 10 个字段是所有档案共有的通用指标；后面是平台专有指标
 * （Whoop / 小米 / Apple 各自的算法），**不参与评分，只作说明与纵向比较**。
 */
export interface WatchDailyPoint {
  date: string;
  /* ── 通用指标 ── */
  rhr: number | null;
  hrAvg: number | null;
  steps: number | null;
  sleepMin: number | null;
  spo2Avg: number | null;
  spo2Min: number | null;
  respRate: number | null;
  sdnn: number | null;
  exerciseMin: number | null;
  /* ── 睡眠构成 ── */
  hrMin?: number | null;
  hrMax?: number | null;
  deepMin?: number | null;
  remMin?: number | null;
  lightMin?: number | null;
  awakeMin?: number | null;
  inBedMin?: number | null;
  napMin?: number | null;
  /* ── 活动与行为 ── */
  activeKcal?: number | null;
  standHours?: number | null;
  workoutCount?: number | null;
  workoutMin?: number | null;
  stressAvg?: number | null;
  wearSamples?: number | null;
  /* ── 平台专有（E/F/G 有）── */
  hrvMs?: number | null;
  skinTemp?: number | null;
  wristTemp?: number | null;
  recovery?: number | null;
  strain?: number | null;
  sleepDebtMin?: number | null;
  sleepPerf?: number | null;
  sleepEff?: number | null;
  sleepConsist?: number | null;
  daylightMin?: number | null;
  vitality?: number | null;
}

/** 某个字段来自哪个导出文件、有什么口径限制 */
export interface WatchFieldSource {
  label: string;
  file: string;
  note?: string;
}

/** 平台专有指标（不参与评分，只作说明与纵向比较） */
export interface WatchExtra {
  label: string;
  value: number;
  unit: string;
  note?: string;
  source?: string;
  days?: number;
}

/** 未纳入本报告的导出数据及原因 */
export interface WatchUnused {
  label: string;
  file: string;
  why: string;
}

/** 模型分析（来自固化分析文件），带数据指纹用于判断是否过期 */
export interface WatchModelDim {
  key: string;
  title: string;
  status: WatchDimStatus;
  score: number | null;
  reason?: string;
  evidence?: string[];
}

export interface WatchModelVerdict {
  /** 源码包的提示词指纹（原样保留，用于追溯分析来源） */
  fingerprint: string;
  /** 数据指纹 —— 构建时算的，运行时重算比对，用来判断分析是否过期 */
  dataFingerprint: string;
  model: string;
  createdAt: string;
  warnings: string[];
  overall: { status: WatchDimStatus; summary: string };
  analysis: { highlights: string[]; concerns: string[]; trend: string };
  dims: WatchModelDim[];
}

export interface WatchPersonReport {
  code: string;
  label: string;
  formatLabel: string;
  grade: WatchGrade;
  period: { start: string; end: string; days: number; validDays: number };
  dims: WatchDim[];
  anomalies: WatchAnomaly[];
  excluded: { field: string; reason: string }[];
  notes: string[];
  daily: WatchDailyPoint[];
  copy: {
    headline: string;
    summary: string[];
    advice: WatchAdvice[];
    boundary: string[];
    sourceNote: string;
  };
  /** 按字段列出的数据来源与口径说明（键为指标字段名） */
  sources: Record<string, WatchFieldSource>;
  /** 排除了哪些导出数据、为什么 */
  unused: WatchUnused[];
  /** 平台专有指标 */
  extras: WatchExtra[];
  /** 长周期逐日数据（超出本期周期的部分） */
  longDaily: WatchDailyPoint[];
  /** 长周期跨度（天） */
  spanDays: number;
  /** 固化分析：整周期 + 近 14 天 + 近 7 天 */
  verdicts: Record<string, WatchModelVerdict>;
}
