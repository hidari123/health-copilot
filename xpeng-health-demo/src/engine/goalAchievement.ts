import type { WatchPersonReport } from '../types/watchReport';

/**
 * 个人目标达成率。
 *
 * ══ 数据来源 ══
 * · A（mg）/ B（zzh）：`activity_summary.csv` 里的 Goal 列
 *   （activeEnergyBurnedGoal / appleExerciseTimeGoal / appleStandHoursGoal）
 * · D（zlc）：`user_fitness_profile.csv` 里的
 *   DailyStepGoal / DailySleepGoal / DailyCalGoal / DailyStandGoal
 *
 * ⚠️ 目标值是**用户自己设的**，不是医学推荐值 ——
 *   所以达成率只作个人纵向参考，**不参与维度计分**（跟「平台专有指标」一样）。
 *
 * ⚠️ E/F/G 三个导出包里**没有目标字段**，所以他们没有目标达成。
 *   C 的导出包里也没有。
 */
export interface GoalSpec {
  /** 展示名，如「活动能量」 */
  label: string;
  /** 字段名（对应 daily） */
  field: string;
  /** 目标值 */
  target: number;
  /** 单位 */
  unit: string;
  /** 达成率 = 均值 / 目标 */
  pct: number;
  /** 有效天数 */
  days: number;
  /** 目标来源文件 */
  source: string;
  /** 周期均值（原始值，按字段单位） */
  avg: number;
}

/** 各人的目标设定（来自原始导出包） */
export const GOAL_SPECS: Record<string, Array<Omit<GoalSpec, 'pct' | 'days'>>> = {
  A: [
    {
      label: '活动能量',
      field: 'activeKcal',
      target: 350,
      unit: 'kcal',
      source: 'activity_summary.csv（activeEnergyBurnedGoal）',
    },
    {
      label: '锻炼时长',
      field: 'exerciseMin',
      target: 30,
      unit: '分钟',
      source: 'activity_summary.csv（appleExerciseTimeGoal）',
    },
    {
      label: '站立时长',
      field: 'standHours',
      target: 12,
      unit: '小时',
      source: 'activity_summary.csv（appleStandHoursGoal）',
    },
  ],
  B: [
    {
      label: '活动能量',
      field: 'activeKcal',
      target: 500,
      unit: 'kcal',
      source: 'activity_summary.csv（activeEnergyBurnedGoal）',
    },
    {
      label: '锻炼时长',
      field: 'exerciseMin',
      target: 30,
      unit: '分钟',
      source: 'activity_summary.csv（appleExerciseTimeGoal）',
    },
    {
      label: '站立时长',
      field: 'standHours',
      target: 12,
      unit: '小时',
      source: 'activity_summary.csv（appleStandHoursGoal）',
    },
  ],
  D: [
    {
      label: '每日步数',
      field: 'steps',
      target: 6000,
      unit: '步',
      source: 'user_fitness_profile.csv（DailyStepGoal）',
    },
    {
      label: '睡眠时长',
      field: 'sleepMin',
      target: 480,
      unit: '分钟',
      source: 'user_fitness_profile.csv（DailySleepGoal）',
    },
    {
      label: '活动能量',
      field: 'activeKcal',
      target: 400,
      unit: 'kcal',
      source: 'user_fitness_profile.csv（DailyCalGoal）',
    },
  ],
};

/**
 * 算这个人的目标达成率。
 *
 * @param person 受试者档案
 * @param code 受试者 code
 */
export function goalAchievements(person: WatchPersonReport, code: string): GoalSpec[] {
  const specs = GOAL_SPECS[code];
  if (!specs) return [];
  const daily = (person.daily ?? []) as Array<Record<string, number | null>>;
  const out: GoalSpec[] = [];
  for (const s of specs) {
    const vals = daily.map((d) => d[s.field]).filter((v): v is number => v != null);
    if (vals.length === 0) continue;
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    if (s.target <= 0) continue;
    out.push({
      ...s,
      pct: (avg / s.target) * 100,
      days: vals.length,
      avg,
    });
  }
  return out;
}

/** 达成率的显示文案 */
export function goalPctText(pct: number): string {
  return `${Math.round(pct)}%`;
}

/** 达成率的状态（用状态色，不参与计分） */
export function goalTone(pct: number): 'ok' | 'notice' | 'attention' {
  if (pct >= 100) return 'ok';
  if (pct >= 70) return 'notice';
  return 'attention';
}
