import type { DemoScenario } from '../types/health';
import type { WatchPersonReport } from '../types/watchReport';

/**
 * 从**真实受试者档案**推导车端场景的 user。
 *
 * ⚠️ 第八阶段末：主驾视角原来用的是虚构的「演示乘员」
 *   （FACE_ID_01/02，`isDemo: true`）。用户反馈
 *   「主驾是模拟的人是吧 换成一个真人 比如说是某个信息最全面的人 这7个人里面」。
 *
 *   现在主驾 = F（huanghexiao），7 人里信息最全的：
 *     · 7/8 维度可判定（最高）
 *     · 核心指标逐日 30/30 天齐全
 *     · 15 个逐字段来源 + 12 个平台专有指标
 *
 * ⚠️ **车端行程数据仍然是演示的** ——
 *   7 位受试者都没有自己的车端行程记录（`hasCarData: false`），
 *   行程信号来自 scenario.signals（车端实测样本）。
 *   所以「人」是真的，「这趟行程」是演示的 —— 这两件事不能混为一谈。
 *
 * 推导规则（都取自真实档案，不是编的）：
 *   name        = 受试者 label
 *   baselineHR  = 静息心率均值（cardio 维度）
 *   baselineRMSSD = 心率变异性均值（hrv 维度）
 *   baselineRR  = 呼吸率均值（respiration 维度）
 *   baselineDays = 有效天数
 */
export function personToScenarioUser(
  person: WatchPersonReport,
  base: DemoScenario['user'],
): DemoScenario['user'] {
  const rowOf = (dimKey: string, field: string): number | null => {
    const dim = person.dims.find((d) => d.key === dimKey);
    const row = dim?.rows.find((r) => r.field === field);
    return row?.value ?? null;
  };

  const baselineHR = rowOf('cardio', 'rhr') ?? rowOf('cardio', 'hrAvg') ?? base.baselineHR;
  const baselineRMSSD = rowOf('hrv', 'sdnn') ?? rowOf('hrv', 'hrvMs') ?? base.baselineRMSSD;
  const baselineRR = rowOf('respiration', 'respRate') ?? base.baselineRR;

  return {
    ...base,
    /* 姓名换成真人 —— 这是这次改动的核心 */
    name: person.label,
    roleLabel: '主驾',
    faceId: person.code,
    baselineDays: person.period.validDays,
    baselineHR,
    baselineRMSSD,
    baselineRR,
    /* 病史：档案里没有就留空，不编 */
    medicalHistory: [],
    medications: [],
  };
}
