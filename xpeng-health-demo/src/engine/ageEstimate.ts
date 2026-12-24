import type { WatchPersonReport } from '../types/watchReport';

/**
 * 估算年龄范围（**粗筛**，不是测量）。
 *
 * ══ 为什么是「范围」而不是点估计 ══
 * 只有 D（zlc）有真实出生日期（1999-07-16，数据周期 2025-09 时 26 岁），
 * 是唯一的**校验点**。而 D 是小米导出，**没有步态和 VO2max** ——
 * 文献里最强的两个年龄预测因子恰好无法用 D 校验。
 *
 * 更麻烦的是各信号互相矛盾：
 *   · B（zzh）VO2max 38.5 看着像 30 多岁，但深睡占比 13.9% 看着像 40 多岁
 *   · G（zyg）SDNN 24.1 ms 按文献外推像 70 多岁，但他有 819 条跑步记录
 *     （配速 4.7 km/h）—— 说明是**体能好**，不是年轻
 *   · A/B/G 步速 1.14–1.25 m/s 全在健康成人正常区间（1.0–1.4），无区分度
 *
 * 所以只保留**唯一对 D 有效**的信号：**深睡占比**。
 * 深睡占比随年龄下降是文献里比较稳的一条，且 D 的校验通过。
 *
 * ══ 精度声明 ══
 * 单信号、10 岁一档、误差约 ±10–15 岁。界面上必须让它看起来像粗筛。
 */

/** 年龄档（10 岁一档） */
export interface AgeBand {
  /** 展示用，如「20–29 岁」 */
  label: string;
  /** 下界（含） */
  min: number;
  /** 上界（含） */
  max: number;
}

export interface AgeEstimate {
  /** 'ok' = 可估算；'insufficient' = 数据不足 */
  status: 'ok' | 'insufficient';
  /** 年龄档（status='ok' 时有值） */
  band?: AgeBand;
  /** 估算依据：深睡占比 */
  basis: string;
  /** 用了多少夜的有效睡眠分期 */
  nights: number;
  /** 数据不足的原因（status='insufficient' 时有值） */
  reason?: string;
}

/**
 * 深睡占比 → 年龄档的映射。
 *
 * ⚠️ 这是**文献量级**的粗映射，不是回归模型 ——
 * 只有 1 个校验点，不足以拟合任何多参数模型（那样不可证伪）。
 *
 * 依据（成人深睡占比随年龄下降的常见量级）：
 *   20s: 20–30%   30s: 15–20%   40s: 12–15%   50s: 9–12%   60s+: 6–9%
 */
function bandForDeepPct(deepPct: number): AgeBand {
  if (deepPct >= 20) return { label: '20–29 岁', min: 20, max: 29 };
  if (deepPct >= 15) return { label: '30–39 岁', min: 30, max: 39 };
  if (deepPct >= 12) return { label: '40–49 岁', min: 40, max: 49 };
  if (deepPct >= 9) return { label: '50–59 岁', min: 50, max: 59 };
  return { label: '60–79 岁', min: 60, max: 79 };
}

/** 有效睡眠分期至少要这么多夜才够估（低于此值深睡占比波动太大） */
const MIN_NIGHTS = 7;

/**
 * 估算某个受试者的年龄范围。
 *
 * @param person 受试者档案
 * @param deepPct 深睡占比（%）—— 由调用方从 daily 数据算好传进来，
 *                这样本模块不依赖 daily 的字段名。
 * @param deepNights 有有效深睡数据的夜数
 */
export function estimateAgeBand(deepPct: number | null, deepNights: number): AgeEstimate {
  if (deepNights < MIN_NIGHTS) {
    return {
      status: 'insufficient',
      basis: '睡眠分期不足',
      nights: deepNights,
      reason: `需 ≥ ${MIN_NIGHTS} 夜有效睡眠分期，当前 ${deepNights} 夜`,
    };
  }
  if (deepPct == null || !Number.isFinite(deepPct) || deepPct <= 0) {
    return {
      status: 'insufficient',
      basis: '无深睡数据',
      nights: deepNights,
      reason: '无有效深睡记录',
    };
  }
  return {
    status: 'ok',
    band: bandForDeepPct(deepPct),
    basis: `深睡占比 ${deepPct.toFixed(1)}%`,
    nights: deepNights,
  };
}

/**
 * 从受试者档案的 daily 数据直接算深睡占比 + 夜数。
 *
 * ⚠️ 深睡占比 = 深睡时长 / 睡眠时长。
 * ⚠️ 只有**有真实睡眠分期**的夜才计入 ——
 *    A（mg）虽然有 31 夜 sleepMin，但只有 2 夜有真实分期，
 *    睡眠时长是「手机在床段」，深睡占比算出来没有意义。
 *    这里靠「有 deepMin 且有 sleepMin 且 sleepMin > 0」过滤，
 *    A 只会剩 2 夜 → 自动判为数据不足。
 */
export function deepSleepStats(person: WatchPersonReport): {
  deepPct: number | null;
  nights: number;
} {
  const daily = (person.daily ?? []) as Array<Record<string, number | null>>;
  let deepSum = 0;
  let sleepSum = 0;
  let nights = 0;
  for (const d of daily) {
    const deep = d.deepMin ?? d.deepSleepMin ?? null;
    const sleep = d.sleepMin ?? d.sleepDurationMin ?? null;
    if (deep == null || sleep == null || sleep <= 0) continue;
    deepSum += deep;
    sleepSum += sleep;
    nights += 1;
  }
  if (nights === 0 || sleepSum <= 0) return { deepPct: null, nights: 0 };
  return { deepPct: (deepSum / sleepSum) * 100, nights };
}

/**
 * 已知的真实年龄（用于**校验**，不用于展示）。
 *
 * ⚠️ 只有 D（zlc）的 member_profile.csv 里有真实出生日期：
 *    Sex=male, Birth=1999-07-16, Height=169, Weight=65
 *    其余 6 人：Apple Health 导出不含档案（A/B/G），
 *              小米导出里 profile 字段全空（E）或只有表头（C）。
 *
 * ⚠️ 这是**测试用的校验锚点**，产品界面里不显示、也不进导出。
 */
export const KNOWN_AGE_ANCHOR: Record<string, { birth: string; atDataPeriod: number }> = {
  D: { birth: '1999-07-16', atDataPeriod: 26 },
};
