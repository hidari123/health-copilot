/**
 * 周期报告的可解释评分：总分 → 维度得分 → 扣分因子，层层可拆。
 *
 * 口径声明（写在页面与导出文件里）：
 * - 分数只作个人周期内的趋势参考，不作诊断依据，也不与他人横向比较。
 * - 只有「可判定」的维度参与计算；不判定 / 数据不足 / 未接入的维度一律不参与，
 *   既不加分也不扣分，避免「数据差的人分数低」。
 * - 数据质量问题（异常值、口径缺口）不扣健康分，单独列在「口径与数据质量」里。
 *
 * ## 两套分数，怎么用
 *
 * - **规则分**（本文件的 `buildPersonScore`）：完全确定、可复算，但扣分因子是硬阈值
 *   （状态扣 0/10/22、趋势扣 8），展示出来就是一张「扣分清单」，观感差且容易被质疑。
 * - **模型分**（`buildPersonScoreWithModel`）：来自固化分析，每个维度带
 *   `status` + `score` + `reason` + `evidence[]`，可读性和说服力都更好。
 *
 * 源码包已经做过一次选择（`effectiveScore.ts` 原话）：
 * 「规则扣分因子不再展示（用户选择「规则分不展示」），需要关注的内容改由模型理由承担。」
 *
 * 所以本项目：**屏内用模型分，规则分只做兜底和校验。**
 *
 * ## 导出必须一致
 *
 * 源码包自己有个坑：实时页走模型分（79），下载版 `reports/A.html` 走规则分（88），
 * 用户导出后看到分数变了。本项目**导出必须和屏内走同一个函数**。
 *
 * ## 过期保护
 *
 * 固化分析带 `fingerprint`（数据指纹）。数据变了但分析没重新生成时，
 * **不能静默退回规则分** —— 那会让分数从 79 突然跳到 88，用户以为数据出问题。
 * 要显式标「分析已过期」。
 */
import type {
  WatchDimStatus,
  WatchModelVerdict,
  WatchPersonReport,
} from '../types/watchReport';

/** 维度权重（公开写死在页面上，便于核对）。合计 1.0。 */
export const DIM_WEIGHTS: Record<string, number> = {
  cardio: 0.24,
  sleep: 0.2,
  activity: 0.16,
  hrv: 0.14,
  spo2: 0.1,
  respiration: 0.08,
  stress: 0.05,
  temp: 0.03,
};

/** 维度状态扣分：只看「相对常见区间 / 个人趋势」的偏离档位。 */
const STATUS_PENALTY: Record<string, number> = {
  ok: 0,
  notice: 10,
  attention: 22,
};

/** 趋势变化达到该幅度才计入清单（百分比）。 */
export const TREND_THRESHOLD_PCT = 10;
/** 单条趋势因子扣分。 */
const TREND_PENALTY = 8;
/** 单个维度内趋势扣分封顶，避免某一条曲线把整个维度压垮。 */
const TREND_PENALTY_CAP = 24;
/** 参与维度权重不足该比例时不给总分。 */
const MIN_WEIGHT_FOR_TOTAL = 0.4;

/**
 * 指标变化方向的好坏判断。
 * - 'up' / 'down'：只有该方向的变化才扣分，反方向视为改善，不列入清单。
 * - 'none'：方向含义需结合场景（如静息心率下降、日均心率、呼吸率），只列为观察项，不扣分。
 */
const FIELD_POLARITY: Record<string, 'up' | 'down' | 'none'> = {
  rhr: 'none',
  hrAvg: 'none',
  hrMin: 'none',
  hrMax: 'none',
  sleepMin: 'down',
  deepMin: 'down',
  remMin: 'down',
  awakeMin: 'up',
  steps: 'down',
  exerciseMin: 'down',
  workoutMin: 'down',
  sdnn: 'down',
  spo2Avg: 'down',
  spo2Min: 'down',
  respRate: 'none',
  wristTempMin: 'none',
  wristTempMax: 'none',
  stressAvg: 'up',
  stressRelaxMin: 'down',
  stressNormalMin: 'down',
};

export interface ScoreFactor {
  key: string;
  dimKey: string;
  dimTitle: string;
  label: string;
  /** status = 维度整体偏离；trend = 明确不利方向的趋势变化；watch = 方向需结合场景的观察项 */
  kind: 'status' | 'trend' | 'watch';
  /** 扣分值（正数表示扣了多少分；观察项为 0） */
  impact: number;
  basis: string;
}

export interface QualityFactor {
  key: string;
  label: string;
  kind: 'anomaly' | 'excluded' | 'note' | 'gap';
  detail: string;
}

export interface DimScore {
  key: string;
  title: string;
  status: WatchDimStatus;
  /** null = 未参与计算 */
  score: number | null;
  weight: number;
  counted: boolean;
  factors: ScoreFactor[];
  /** 未参与计算的原因 */
  skipReason?: string;
}

export interface PersonScore {
  /** null = 本周期不给总分 */
  total: number | null;
  totalReason: string;
  /** 可判定维度的权重覆盖（0–100） */
  coveragePct: number;
  countedDims: number;
  dimCount: number;
  dims: DimScore[];
  /** 汇总扣分因子，按影响从大到小 */
  factors: ScoreFactor[];
  /** 口径与数据质量（不扣分） */
  quality: QualityFactor[];
}

const isCounted = (status: WatchDimStatus): boolean =>
  status === 'ok' || status === 'notice' || status === 'attention';

const skipReasonOf = (status: WatchDimStatus): string => {
  if (status === 'not_judged') return '本维度不判定，不参与计算';
  if (status === 'insufficient') return '有效天数不足，不参与计算';
  if (status === 'missing') return '本次未接入该维度数据';
  return '';
};

export function buildPersonScore(person: WatchPersonReport): PersonScore {
  const dims: DimScore[] = [];
  const factors: ScoreFactor[] = [];
  const quality: QualityFactor[] = [];

  for (const dim of person.dims) {
    const weight = DIM_WEIGHTS[dim.key] ?? 0;
    const counted = isCounted(dim.status);

    if (!counted) {
      dims.push({
        key: dim.key,
        title: dim.title,
        status: dim.status,
        score: null,
        weight,
        counted: false,
        factors: [],
        skipReason: dim.reason ?? skipReasonOf(dim.status),
      });
      quality.push({
        key: `gap-${dim.key}`,
        label: `${dim.title}未参与计算`,
        kind: 'gap',
        detail: dim.reason ?? skipReasonOf(dim.status),
      });
      continue;
    }

    const dimFactors: ScoreFactor[] = [];
    const statusPenalty = STATUS_PENALTY[dim.status] ?? 0;
    if (statusPenalty > 0) {
      // 依据优先取该维度里实际给出判定说明的指标，避免「趋势变化」这类笼统措辞
      const noted = dim.rows.find(
        (r) => r.note && (r.note.includes('低于') || r.note.includes('高于')),
      );
      const basis = noted?.note
        ? `${noted.label}：${noted.note}`
        : dim.status === 'attention'
          ? '该维度有指标低于常见参考区间'
          : '该维度有指标偏离常见参考或出现趋势变化';
      dimFactors.push({
        key: `status-${dim.key}`,
        dimKey: dim.key,
        dimTitle: dim.title,
        label: `${dim.title}整体偏离常见参考`,
        kind: 'status',
        impact: statusPenalty,
        basis,
      });
    }

    let trendPenalty = 0;
    for (const t of dim.trends) {
      if (Math.abs(t.diffPct) < TREND_THRESHOLD_PCT) continue;
      const polarity = FIELD_POLARITY[t.field] ?? 'none';
      const direction = t.diffPct > 0 ? 'up' : 'down';
      const basis = `前半段 ${t.first.toFixed(1)}（${t.firstRange[0]} ~ ${t.firstRange[1]}）→ 后半段 ${t.second.toFixed(1)}（${t.secondRange[0]} ~ ${t.secondRange[1]}）`;
      const label = `${t.label}后半段较前半段${direction === 'up' ? '上升' : '下降'} ${Math.abs(t.diffPct).toFixed(1)}%`;

      // 方向明确不利 → 扣分；方向含义需结合场景 → 只列为观察项
      const unfavorable =
        polarity === 'up' ? direction === 'up' : polarity === 'down' ? direction === 'down' : false;

      if (polarity !== 'none' && !unfavorable) continue; // 反方向视为改善，不列入清单

      if (!unfavorable) {
        dimFactors.push({
          key: `watch-${dim.key}-${t.field}`,
          dimKey: dim.key,
          dimTitle: dim.title,
          label,
          kind: 'watch',
          impact: 0,
          basis: `${basis}；该指标的方向含义需结合场景判断，本报告只作观察，不扣分`,
        });
        continue;
      }

      if (trendPenalty + TREND_PENALTY > TREND_PENALTY_CAP) continue;
      trendPenalty += TREND_PENALTY;
      dimFactors.push({
        key: `trend-${dim.key}-${t.field}`,
        dimKey: dim.key,
        dimTitle: dim.title,
        label,
        kind: 'trend',
        impact: TREND_PENALTY,
        basis,
      });
    }

    const raw = 100 - statusPenalty - trendPenalty;
    const score = Math.max(0, Math.min(100, Math.round(raw)));

    dims.push({
      key: dim.key,
      title: dim.title,
      status: dim.status,
      score,
      weight,
      counted: true,
      factors: dimFactors,
    });
    factors.push(...dimFactors);
  }

  factors.sort((a, b) => b.impact - a.impact);

  for (const a of person.anomalies) {
    quality.push({
      key: `anom-${a.field}`,
      label: `${a.label} · ${a.count} 次`,
      kind: 'anomaly',
      detail: `${a.issue}（${a.firstDate} ~ ${a.lastDate}）`,
    });
  }
  for (const e of person.excluded) {
    quality.push({
      key: `excl-${e.field}`,
      label: `未采用 · ${e.field}`,
      kind: 'excluded',
      detail: e.reason,
    });
  }
  for (const n of person.notes) {
    quality.push({ key: `note-${n}`, label: '口径说明', kind: 'note', detail: n });
  }

  const countedWeight = dims.filter((d) => d.counted).reduce((s, d) => s + d.weight, 0);
  const coveragePct = Math.round(countedWeight * 100);
  const countedDims = dims.filter((d) => d.counted).length;

  let total: number | null = null;
  let totalReason: string;
  if (person.grade === 'insufficient') {
    totalReason = '本周期可判定维度有限，不给总分，只给维度覆盖度';
  } else if (countedWeight < MIN_WEIGHT_FOR_TOTAL) {
    totalReason = `可判定维度权重仅 ${coveragePct}%，不足 ${Math.round(MIN_WEIGHT_FOR_TOTAL * 100)}%，不给总分`;
  } else {
    const weighted = dims
      .filter((d) => d.counted && d.score != null)
      .reduce((s, d) => s + (d.score as number) * d.weight, 0);
    total = Math.round(weighted / countedWeight);
    totalReason = `由 ${countedDims} 个可判定维度按权重加权得到，覆盖 ${coveragePct}%`;
  }

  return {
    total,
    totalReason,
    coveragePct,
    countedDims,
    dimCount: dims.length,
    dims,
    factors,
    quality,
  };
}

/** 个人周期参考带：P25–P75 + 中位数。仅作个人周期内参考，不是临床参考区间。 */
export interface PersonalBand {
  median: number;
  p25: number;
  p75: number;
  n: number;
}

export function personalBand(values: number[]): PersonalBand | null {
  const v = values.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (v.length < 5) return null;
  const q = (p: number): number => {
    const pos = (v.length - 1) * p;
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    if (lo === hi) return v[lo];
    return v[lo] + (v[hi] - v[lo]) * (pos - lo);
  };
  return { median: q(0.5), p25: q(0.25), p75: q(0.75), n: v.length };
}

/* ══════════════════════════════════════════════════════════════════════
 * 个性化权重：没有数据的维度不参与，它原本的权重重新分给这个人
 * **实际有数据**的维度。
 *
 * ⚠️ 分配规则是**组内优先**（不是简单归一化）——
 *    简单归一化会把「基础健康分析 / 进阶健康分析」两组之间的原始比重
 *    打得面目全非：某个人缺了进阶组的睡眠，总分权重就会全部压到基础组。
 *
 *    规则（与源码包 `weights.ts` 一致）：
 *    1. 同组内还有有数据的维度时，缺失维度的权重按原始权重等比分给同组剩下的；
 *    2. 整组都没数据时，这一组的份额按原始权重等比分给另一组有数据的维度；
 *    3. 基础三类（心血管/心率变异性/呼吸）只要有一项有数据就一定给总分；
 *       只有这三类全都没数据、且有数据的维度原始权重合计不足 40% 时才不给总分。
 *
 *    实测（A / mg，模型维度分 89/55/88/90/96）：
 *      组内优先   → 79 分（与源码包一致）
 *      简单归一化 → 81 分（口径不一致，导出后用户会发现分数变了）
 * ══════════════════════════════════════════════════════════════════════ */

/** 基础健康分析三类（车端可直接采集） */
export const DIM_GROUP_BASIC = ['cardio', 'hrv', 'respiration'];
/** 进阶健康分析（需多源数据接入） */
export const DIM_GROUP_ADVANCED = ['sleep', 'spo2', 'activity', 'temp', 'stress'];

/** 基础三类全都没数据、且有数据的维度原始权重合计低于该比例时，才不给总分 */
export const MIN_BASE_COVERAGE = 0.4;

export interface WeightDim {
  key: string;
  weight: number;
  counted: boolean;
  score: number | null;
}

export interface WeightLine {
  key: string;
  /** 原始权重（0–1） */
  basePct: number;
  /** 本次实际计入的权重（0–1） */
  effective: number | null;
  /** 本次实际计入的权重（百分比，保留一位小数） */
  effectivePct: number | null;
  counted: boolean;
}

/** 组内优先的权重分配 */
export function allocateWeights(dims: WeightDim[]): WeightLine[] {
  const byKey = new Map(dims.map((d) => [d.key, d]));
  const grouped = new Set([...DIM_GROUP_BASIC, ...DIM_GROUP_ADVANCED]);
  const groups: WeightDim[][] = [
    DIM_GROUP_BASIC.map((k) => byKey.get(k)).filter((d): d is WeightDim => !!d),
    DIM_GROUP_ADVANCED.map((k) => byKey.get(k)).filter((d): d is WeightDim => !!d),
  ];
  const rest = dims.filter((d) => !grouped.has(d.key));
  if (rest.length > 0) groups.push(rest);

  const share = new Map<string, number>();
  let orphan = 0;
  for (const g of groups) {
    const groupShare = g.reduce((s, d) => s + d.weight, 0);
    const avail = g.filter((d) => d.counted);
    if (avail.length === 0) {
      orphan += groupShare;
      continue;
    }
    const availBase = avail.reduce((s, d) => s + d.weight, 0);
    for (const d of avail) share.set(d.key, (groupShare * d.weight) / availBase);
  }

  /* 整组都没有数据：这一组的份额按原始权重等比分给还有数据的维度 */
  if (orphan > 0) {
    const avail = dims.filter((d) => d.counted);
    const availBase = avail.reduce((s, d) => s + d.weight, 0);
    if (availBase > 0) {
      for (const d of avail) {
        share.set(d.key, (share.get(d.key) ?? 0) + (orphan * d.weight) / availBase);
      }
    }
  }

  return dims.map((d) => {
    const eff = d.counted ? (share.get(d.key) ?? null) : null;
    return {
      key: d.key,
      basePct: Math.round(d.weight * 100),
      effective: eff,
      effectivePct: eff == null ? null : Math.round(eff * 1000) / 10,
      counted: d.counted,
    };
  });
}

/** 基础三类里有没有任何一项有数据 */
function hasBaseData(dims: WeightDim[]): boolean {
  return dims.some((d) => DIM_GROUP_BASIC.includes(d.key) && d.counted);
}

/* ══════════════════════════════════════════════════════════════════════
 * 模型分层：屏内展示用的分数
 * ══════════════════════════════════════════════════════════════════════ */

/** 分析窗口 */
export type WatchWindow = 'whole' | 'd14' | 'd7';

export const WATCH_WINDOW_LABEL: Record<WatchWindow, string> = {
  whole: '整周期',
  d14: '近 14 天',
  d7: '近 7 天',
};

/** 维度顺序：与评分权重表一致 */
export const DIM_ORDER = [
  'cardio',
  'sleep',
  'spo2',
  'activity',
  'hrv',
  'respiration',
  'temp',
  'stress',
] as const;

/** 分数环 / 维度条按**分数区间**着色，不按受试者整体评级 ——
 *  否则一个「关注」受试者连 100 分的维度也是橙的。 */
export function scoreTone(score: number | null): { color: string; soft: string; label: string } {
  if (score == null) return { color: '#6E6E6E', soft: '#F0F2F4', label: '—' };
  if (score >= 90) return { color: '#0B7A6E', soft: '#E3F2F0', label: '在常见区间' };
  if (score >= 70) return { color: '#A85B05', soft: '#FBF1E3', label: '提示' };
  return { color: '#C4314E', soft: '#FBECEF', label: '关注' };
}

/** 维度 key → 中文名（模型分析里也用这套） */
export const DIM_TITLE: Record<string, string> = {
  cardio: '心血管与心率',
  sleep: '睡眠',
  spo2: '血氧',
  activity: '活动与运动',
  hrv: '心率变异性',
  respiration: '呼吸',
  temp: '体温',
  stress: '压力',
};

/**
 * 数据指纹：受试者数据变了就变。用于判断固化分析是否过期。
 * 轻量 FNV-1a 32bit。
 */
export function dataFingerprint(person: WatchPersonReport): string {
  const parts: string[] = [
    person.code,
    person.period.start,
    person.period.end,
    String(person.daily.length),
  ];
  for (const d of person.dims) {
    for (const r of d.rows) parts.push(`${r.field}:${r.value ?? 'null'}:${r.days ?? '-'}`);
  }
  let h = 0x811c9dc5;
  const s = parts.join('|');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/**
 * 数据指纹是否与固化分析里记录的一致。
 *
 * ⚠️ 必须在**构建脚本与运行时用同一套算法** —— 构建脚本在
 * `scripts/build-watch-reports.mjs` 的 `dataFingerprint()`。
 * 改一边不改另一边会导致所有分析都被判成「过期」。
 */
export function isVerdictStale(
  person: WatchPersonReport,
  verdict: WatchModelVerdict | undefined,
): boolean {
  if (!verdict) return false;
  return verdict.dataFingerprint !== dataFingerprint(person);
}

function windowKey(code: string, w: WatchWindow): string {
  return w === 'whole' ? code : `${code}@${w}`;
}

/** 维度分（展示用） */
export interface DisplayDim {
  key: string;
  title: string;
  status: WatchDimStatus;
  score: number | null;
  /** 这一分来自模型还是规则 */
  origin: 'model' | 'rule';
  reason?: string;
  evidence?: string[];
  /** 是否参与计算（维度有分就参与） */
  counted: boolean;
  /** 规则分的扣分因子（评审模式展示；模型分时也保留，作为依据） */
  factors: ScoreFactor[];
  /** 未参与计算的原因 */
  skipReason?: string;
}

/** 展示用总分 */
export interface DisplayScore {
  total: number | null;
  totalReason: string;
  dims: DisplayDim[];
  /** 可判定维度数 */
  judged: number;
  /** 维度总数 */
  dimCount: number;
  /** 可判定维度的权重覆盖（0–100） */
  coveragePct: number;
  /** 用了哪个窗口 */
  window: WatchWindow;
  /** 固化分析是否过期（数据指纹对不上） */
  stale: boolean;
  /** 模型名 / 生成时间 / 警告 */
  model?: string;
  createdAt?: string;
  warnings: string[];
  /** 模型分与规则分的差（评审模式报警用；正数 = 模型更严） */
  modelVsRule: Record<string, number>;
  /** 本次实际计入总分的权重（组内优先分配后） */
  weights: WeightLine[];
  /** 底层规则分结果（口径与数据质量、扣分因子从这里取） */
  rule: PersonScore;
  /** 扣分因子（规则口径；评审模式展示用） */
  factors: ScoreFactor[];
  /** 口径与数据质量 */
  quality: QualityFactor[];
  /** 可判定维度数（别名，等于 judged） */
  countedDims: number;
}

/**
 * 屏内展示用的分数。
 *
 * 口径优先级：**模型分 > 规则分**。
 * 模型分缺失或过期时用规则分兜底，并标 `stale`。
 *
 * ⚠️ 导出 PDF **必须**也调这个函数，否则会出现「屏内 79 / 导出 88」。
 */
export function buildDisplayScore(
  person: WatchPersonReport,
  window: WatchWindow = 'whole',
): DisplayScore {
  const rule = buildPersonScore(person);
  const verdict: WatchModelVerdict | undefined = person.verdicts?.[windowKey(person.code, window)];
  /* 过期判定：比对**数据指纹**（构建时算的）。
     源码包的 fingerprint 哈希的是提示词文本，复现不出来，
     所以构建脚本另外算了一个数据指纹存进来。 */
  const fp = dataFingerprint(person);
  const stale = !!verdict && verdict.dataFingerprint !== fp;
  const useVerdict = !!verdict && !stale;

  const dims: DisplayDim[] = person.dims.map((d) => {
    const ruleDim = rule.dims.find((x) => x.key === d.key);
    const mv = verdict?.dims.find((x) => x.key === d.key);
    const modelScore = useVerdict ? (mv?.score ?? null) : null;
    const useModel = modelScore != null;
    return {
      key: d.key,
      title: d.title,
      /* 状态以模型判定为准（模型有 status）；没有模型用维度自带的 status */
      status: useModel && mv ? mv.status : d.status,
      score: useModel ? modelScore : (ruleDim?.score ?? null),
      origin: useModel ? 'model' : 'rule',
      reason: useModel ? mv?.reason : d.reason,
      evidence: useModel ? mv?.evidence : undefined,
      counted: ruleDim?.counted ?? false,
      factors: ruleDim?.factors ?? [],
      skipReason: ruleDim?.skipReason,
    };
  });

  /* 总分按维度分加权（模型只给维度分，总分这里算，避免模型自己算错）。
     ⚠️ 权重用**组内优先**分配 —— 不是简单归一化。
        简单归一化在 A 上会算出 81 分，源码包是 79 分，
        导出后用户会发现分数变了。 */
  const weightDims: WeightDim[] = dims.map((d) => ({
    key: d.key,
    weight: DIM_WEIGHTS[d.key] ?? 0,
    counted: d.score != null,
    score: d.score,
  }));
  const weightLines = allocateWeights(weightDims);
  const effMap = new Map(weightLines.map((l) => [l.key, l.effective ?? 0]));
  const counted = weightDims.filter((d) => d.counted && d.score != null);
  const baseSum = counted.reduce((s, d) => s + d.weight, 0);

  let total: number | null = null;
  let totalReason: string;
  if (!hasBaseData(counted) && baseSum < MIN_BASE_COVERAGE) {
    totalReason = `基础健康分析的三类指标都没有数据，且有数据的维度原始权重合计 ${Math.round(
      baseSum * 100,
    )}%，不足 ${Math.round(MIN_BASE_COVERAGE * 100)}%，不给总分`;
  } else {
    const sum = counted.reduce(
      (s, d) => s + (d.score as number) * (effMap.get(d.key) ?? 0),
      0,
    );
    total = Math.round(sum);
    const origin = counted.some((d) => d.origin === 'model')
      ? '模型维度分按权重加权'
      : '规则维度分按权重加权';
    const weightText = counted
      .map((d) => `${d.title} ${weightLines.find((l) => l.key === d.key)?.effectivePct ?? 0}%`)
      .join('、');
    totalReason = `由 ${counted.length} 个有数据的维度按本次权重加权（${origin}）：${weightText}`;
  }

  /* 模型分 vs 规则分差（评审模式报警） */
  const modelVsRule: Record<string, number> = {};
  if (useVerdict) {
    for (const d of dims) {
      const r = rule.dims.find((x) => x.key === d.key);
      if (d.score == null || r?.score == null) continue;
      modelVsRule[d.key] = d.score - r.score;
    }
  }

  const judgedDims = dims.filter((d) => d.score != null).length;

  return {
    total,
    totalReason,
    dims,
    judged: judgedDims,
    dimCount: dims.length,
    coveragePct: rule.coveragePct,
    window,
    stale,
    model: verdict?.model,
    createdAt: verdict?.createdAt,
    warnings: verdict?.warnings ?? [],
    modelVsRule,
    weights: weightLines,
    factors: rule.factors,
    quality: rule.quality,
    countedDims: rule.countedDims,
    rule,
  };
}

/** 按维度顺序排 */
export function sortDims(dims: DisplayDim[]): DisplayDim[] {
  return [...dims].sort((a, b) => {
    const ia = DIM_ORDER.indexOf(a.key as (typeof DIM_ORDER)[number]);
    const ib = DIM_ORDER.indexOf(b.key as (typeof DIM_ORDER)[number]);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
}

