/** 内嵌到页面的对话数据（<script id="viz-data">）。只放右侧助手需要的事实，不放任何密钥。 */

export interface ChatFactor {
  label: string;
  impact: number;
  basis: string;
  kind: 'status' | 'trend' | 'watch';
}

export interface ChatTrend {
  label: string;
  first: number;
  second: number;
  diffPct: number;
  firstRange: [string, string];
  secondRange: [string, string];
}

export interface ChatRow {
  label: string;
  value: number | null;
  days?: number;
  note?: string;
}

export interface ChatDim {
  key: string;
  title: string;
  status: string;
  statusLabel: string;
  score: number | null;
  weightPct: number;
  counted: boolean;
  skipReason?: string;
  rows: ChatRow[];
  factors: ChatFactor[];
  trends: ChatTrend[];
}

export interface ChatIndicator {
  field: string;
  label: string;
  dimTitle: string;
  value: number | null;
  days?: number;
  score: number | null;
  judged: boolean;
  basis: string[];
}

export interface ChatAdvice {
  title: string;
  text: string;
  basis: string;
}

export interface ChatPerson {
  code: string;
  label: string;
  formatLabel: string;
  grade: string;
  gradeLabel: string;
  period: { start: string; end: string; days: number; validDays: number };
  total: number | null;
  totalReason: string;
  coveragePct: number;
  countedDims: number;
  dimCount: number;
  headline: string;
  summary: string[];
  advice: ChatAdvice[];
  boundary: string[];
  sourceNote: string;
  dims: ChatDim[];
  indicators: ChatIndicator[];
  quality: { label: string; detail: string }[];
  unused: { label: string; file: string; why: string }[];
  suggestions: string[];
}

export interface ChatPreset {
  key: string;
  label: string;
  baseUrl: string;
  defaultModel: string;
  hint: string;
}

export interface ChatData {
  persons: ChatPerson[];
  presets: ChatPreset[];
}
