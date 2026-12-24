import type { WatchPersonReport } from '../types/watchReport';

/**
 * 报告能力对比 —— **同一份数据**，四档报告能力。
 *
 * ══ 回答的问题 ══
 * 「同一份健康数据，报告能力不同会差在哪？」
 * 这不是「跟别的供应商比」（那是小鹏那边自己做的），
 * 而是**同一份导出数据**在**不同数据源层级**下，能出多细的报告。
 *
 * ══ 四档 ══
 *   L0  只有车端 rPPG（行车时段连续心率）—— 没有任何可穿戴数据
 *   L1  + 手表基础三项（心率 / 睡眠 / 活动）
 *   L2  + 平台专有字段（自主神经 / 血氧 / 呼吸 / 体温 / 压力）
 *   L3  + 行为日志 / 个人目标
 *
 * ⚠️ 每一档都是**用这个人的真实数据**算的，不是假设。
 * ⚠️ 每一档都标了**数据来源**，这是需求里的「+来源」。
 */

export interface CapabilityTier {
  /** 档位 key */
  key: 'L0' | 'L1' | 'L2' | 'L3';
  /** 档位名 */
  name: string;
  /** 这一档包含哪些数据源 */
  sources: string;
  /** 参与判定的维度数 */
  judged: number;
  /** 总维度数 */
  dimCount: number;
  /** 能判定的维度标题 */
  judgedDims: string[];
  /** 缺数据的维度标题 */
  missingDims: string[];
  /** 这一档能识别出的「需关注/需留意」项 */
  concerns: string[];
  /** 能不能给总分 */
  canScore: boolean;
  /** 说明：这一档的能力边界 */
  boundary: string;
}

/** 基础三项（手表能稳定提供的） */
const L1_DIMS = ['cardio', 'sleep', 'activity'];
/** 平台专有字段 */
const L2_DIMS = ['hrv', 'spo2', 'respiration', 'temp', 'stress'];

/** 车端 rPPG 单独能做什么（来自 scenarios 的真实能力边界） */
const L0 = {
  name: '只有车端 rPPG',
  sources: '行车时段连续心率序列（非接触 rPPG）',
  dims: [] as string[],
  boundary:
    '只能看到开车时段的连续心率。没有睡眠、没有活动量、没有可穿戴设备，无法给出周期健康评分。',
  canScore: false,
};

/** L3 附加的数据源（按人不同） */
function extraSources(person: WatchPersonReport): string[] {
  const out: string[] = [];
  /* 行为日志 —— F 有 162 条睡前饮食/咖啡因问卷 */
  if (person.code === 'F') {
    out.push('行为日志（睡前饮食 / 咖啡因问卷）');
  }
  /* 个人目标 —— A/B/D 有 */
  if (['A', 'B', 'D'].includes(person.code)) {
    out.push('个人目标（活动能量 / 锻炼 / 站立 / 步数）');
  }
  return out;
}

export function capabilityTiers(person: WatchPersonReport): CapabilityTier[] {
  const dims = person.dims;
  const byKey = new Map(dims.map((d) => [d.key, d]));

  const tierOf = (
    key: 'L0' | 'L1' | 'L2' | 'L3',
    name: string,
    sources: string,
    dimKeys: string[],
    boundary: string,
    canScore: boolean,
  ): CapabilityTier => {
    const judgedDims: string[] = [];
    const missingDims: string[] = [];
    const concerns: string[] = [];
    for (const k of dimKeys) {
      const d = byKey.get(k);
      if (!d) continue;
      if (d.status === 'missing' || d.status === 'not_judged') {
        missingDims.push(d.title);
      } else {
        judgedDims.push(d.title);
        if (d.status === 'attention' || d.status === 'notice') {
          concerns.push(`${d.title} · ${d.status === 'attention' ? '需关注' : '需留意'}`);
        }
      }
    }
    return {
      key,
      name,
      sources,
      judged: judgedDims.length,
      dimCount: dims.length,
      judgedDims,
      missingDims,
      concerns,
      canScore,
      boundary,
    };
  };

  const out: CapabilityTier[] = [];

  /* L0 —— 车端单独 */
  out.push(tierOf('L0', L0.name, L0.sources, L0.dims, L0.boundary, L0.canScore));

  /* L1 —— + 手表基础三项 */
  out.push(
    tierOf(
      'L1',
      '手表基础三项',
      '心率（静息/日均/最高/最低）· 睡眠时长 · 步数与活动量',
      L1_DIMS,
      '能覆盖心血管、睡眠、活动三个维度，给得出总分，但看不出自主神经与呼吸的细节。',
      true,
    ),
  );

  /* L2 —— + 平台专有字段 */
  const l2Judged = L2_DIMS.filter((k) => {
    const d = byKey.get(k);
    return d && d.status !== 'missing' && d.status !== 'not_judged';
  }).length;
  out.push(
    tierOf(
      'L2',
      '加平台专有字段',
      '心率变异性 · 血氧 · 呼吸率 · 体温 · 压力',
      [...L1_DIMS, ...L2_DIMS],
      l2Judged === 0
        ? '这一档仍然只有基础三项 —— 该导出没有平台专有字段。'
        : `再加 ${l2Judged} 个维度，能看出自主神经与呼吸细节，也能给扣分因子。`,
      true,
    ),
  );

  /* L3 —— + 行为日志 / 目标 */
  const extras = extraSources(person);
  out.push(
    tierOf(
      'L3',
      '加行为日志与个人目标',
      extras.length > 0 ? extras.join(' · ') : '该导出没有行为日志与个人目标字段',
      dims.map((d) => d.key),
      extras.length > 0
        ? '能把「睡眠差」和「前一天吃了什么 / 目标没达成」联系起来 —— 这是前几档给不出的。'
        : '这一档与 L2 相同 —— 该导出里没有行为日志和目标字段。',
      true,
    ),
  );

  return out;
}

/** 各档的对比色（好/需留意/无数据） */
export function tierTone(tier: CapabilityTier, totalDims: number): 'ok' | 'notice' | 'muted' {
  if (tier.key === 'L0') return 'muted';
  if (tier.judged === 0) return 'muted';
  if (tier.judged >= totalDims - 1) return 'ok';
  if (tier.judged >= 3) return 'notice';
  return 'muted';
}

/** 最严重状态的排序（用于排序 concern） */
export function sortConcerns(list: string[]): string[] {
  return list.sort((a, b) => (a.includes('需关注') ? -1 : 1) - (b.includes('需关注') ? -1 : 1));
}
