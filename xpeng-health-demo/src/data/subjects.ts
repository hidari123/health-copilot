import { WATCH_PERSON_REPORTS } from './watchReportsV2';
import type { WatchGrade } from '../types/watchReport';

/** 主驾（车端演示）的视角代号：车端行程数据只属于这位演示乘员 */
export const DRIVER_CODE = 'DRIVER';

/** 全局视角清单项 */
export interface SubjectSummary {
  code: string;
  label: string;
  /** 脱敏代号（mg / zzh / tm …） */
  alias?: string;
  periodStart: string;
  periodEnd: string;
  formatLabel: string;
  grade: WatchGrade | 'demo';
  headline: string;
  /** 是否有车端行程数据（只有主驾演示有） */
  hasCarData: boolean;
  isDemo: boolean;
}

/** 7 位真实受试者（数据来自脱敏后的穿戴周期报告） */
export const SUBJECTS: SubjectSummary[] = WATCH_PERSON_REPORTS.map((p) => ({
  code: p.code,
  label: p.label,
  alias: p.label,
  periodStart: p.period.start,
  periodEnd: p.period.end,
  formatLabel: p.formatLabel,
  grade: p.grade,
  headline: p.copy.headline,
  hasCarData: false,
  isDemo: false,
}));

/**
 * 主驾视角。
 *
 * ⚠️ 第八阶段末：原来这里是个**虚构的「演示乘员」**
 * （FACE_ID_01/02，`isDemo: true`）—— 用户反馈
 * 「主驾是模拟的人是吧 换成一个真人 比如说是某个信息最全面的人 这7个人里面」。
 *
 * 现在主驾 = **F（huanghexiao）**，7 人里信息最全的：
 *   · 7/8 维度可判定（最高）
 *   · 核心指标逐日 30/30 天齐全（rhr / sleepMin / spo2Avg / respRate / skinTemp）
 *   · 15 个逐字段来源 + 12 个平台专有指标
 *
 * ⚠️ 「车端演示」指的是**车端行程数据**（来自 scenario.signals），
 *    那是真的没有 —— 7 位受试者都没有自己的车端行程记录。
 *    所以 hasCarData 仍是 true，但**人**是真的了。
 */
const DRIVER_PERSPECTIVE: SubjectSummary = {
  code: DRIVER_CODE,
  label: '主驾',
  periodStart: '',
  periodEnd: '',
  formatLabel: '车端行程数据',
  grade: 'demo',
  headline: '车端能力演示数据',
  hasCarData: true,
  isDemo: false,
};

/** 主驾视角背后用的真实受试者 code（见 DRIVER_PERSPECTIVE 的说明）。 */
export const DRIVER_PERSON_CODE = 'F';

/** 顶栏可切换的全部视角：7 位受试者 + 主驾演示 */
export const PERSPECTIVES: SubjectSummary[] = [...SUBJECTS, DRIVER_PERSPECTIVE];

export function getSubject(code: string): SubjectSummary {
  return PERSPECTIVES.find((s) => s.code === code) ?? SUBJECTS[0];
}

/**
 * 视角标签（去掉演示措辞）。
 *
 * 真实模式下不该出现「演示」这类内部措辞，但**入口必须还在** ——
 * 视角切换是功能，不是文字标注。
 */
export function perspectiveLabel(s: SubjectSummary, review: boolean): string {
  if (review) return s.label;
  return s.isDemo ? '主驾' : s.label;
}

/**
 * 视角显示名（受试者）。
 *
 * 双标：「受试者 A（mg）」—— 受试者编号是评审/对照用的稳定标识，
 * 脱敏代号是业务侧对外说的名字。两个都保留，避免评审时找不到对应的人。
 */
export function subjectDisplayName(s: SubjectSummary, review: boolean): string {
  if (s.isDemo) return perspectiveLabel(s, review);
  if (review) return `受试者 ${s.code}（${s.label}）`;
  return s.label;
}

/** 是否为真实受试者（false = 主驾演示） */
export function isRealSubject(code: string): boolean {
  return code !== DRIVER_CODE;
}
