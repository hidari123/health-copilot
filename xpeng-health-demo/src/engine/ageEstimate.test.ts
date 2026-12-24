import { describe, expect, it } from 'vitest';
import { WATCH_PERSON_REPORTS } from '../data/watchReportsV2';
import { KNOWN_AGE_ANCHOR, deepSleepStats, estimateAgeBand } from '../engine/ageEstimate';

/**
 * 估算年龄范围的验收。
 *
 * ⚠️ 核心是**校验点**：D（zlc）有真实出生日期，是唯一能验证方法的锚。
 *    如果 D 的估算档不包含真实年龄，说明方法不成立，必须改方法或停用。
 */
describe('估算年龄范围', () => {
  const person = (code: string) => WATCH_PERSON_REPORTS.find((p) => p.code === code)!;

  it('★ 校验点：D 的估算档必须包含真实年龄 26 岁', () => {
    const anchor = KNOWN_AGE_ANCHOR.D;
    const p = person('D');
    const { deepPct, nights } = deepSleepStats(p);
    const est = estimateAgeBand(deepPct, nights);

    expect(est.status).toBe('ok');
    expect(est.band).toBeDefined();
    /* D 的真实年龄（数据周期 2025-09 时 26 岁）必须落在估算档里 */
    expect(est.band!.min).toBeLessThanOrEqual(anchor.atDataPeriod);
    expect(est.band!.max).toBeGreaterThanOrEqual(anchor.atDataPeriod);
  });

  it('D 的深睡占比 ≥ 20%（只有这样才会落到 20–29 档）', () => {
    const { deepPct, nights } = deepSleepStats(person('D'));
    expect(nights).toBeGreaterThanOrEqual(7);
    expect(deepPct!).toBeGreaterThanOrEqual(20);
  });

  it('A：睡眠分期只有 2 夜 → 必须判「数据不足」', () => {
    const { deepPct, nights } = deepSleepStats(person('A'));
    expect(nights).toBeLessThan(7);
    const est = estimateAgeBand(deepPct, nights);
    expect(est.status).toBe('insufficient');
    expect(est.band).toBeUndefined();
  });

  it('C：没有睡眠数据 → 必须判「数据不足」', () => {
    const { deepPct, nights } = deepSleepStats(person('C'));
    expect(nights).toBe(0);
    const est = estimateAgeBand(deepPct, nights);
    expect(est.status).toBe('insufficient');
  });

  it('7 人：可估的人必须给出档位，不可估的人必须给出原因', () => {
    for (const p of WATCH_PERSON_REPORTS) {
      const { deepPct, nights } = deepSleepStats(p);
      const est = estimateAgeBand(deepPct, nights);
      if (est.status === 'ok') {
        expect(est.band).toBeDefined();
        expect(est.band!.label).toMatch(/^\d+[–-]\d+ 岁$/);
        expect(est.basis).toContain('深睡占比');
      } else {
        expect(est.reason).toBeTruthy();
      }
    }
  });

  it('档位随深睡占比单调不增（深睡越少 → 档位越高或持平）', () => {
    const cases = [28, 22, 17, 13, 10, 7];
    const mins = cases.map((d) => estimateAgeBand(d, 20).band!.min);
    for (let i = 1; i < mins.length; i += 1) {
      /* 多个深睡值可能落在同一档，所以是「不下降」而不是「严格递增」 */
      expect(mins[i]).toBeGreaterThanOrEqual(mins[i - 1]);
    }
    /* 但整体必须真的降了档 —— 防止映射写反 */
    expect(mins[0]).toBeLessThan(mins[mins.length - 1]);
  });

  it('任何档位都不出现点估计（label 里不能有单个数字）', () => {
    for (const d of [5, 9, 12, 15, 20, 35]) {
      const est = estimateAgeBand(d, 20);
      expect(est.band!.label).toMatch(/^\d+[–-]\d+ 岁$/);
    }
  });
});
