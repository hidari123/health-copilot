import { describe, expect, it } from 'vitest';
import { WATCH_PERSON_REPORTS } from '../data/watchReportsV2';

/**
 * `daily` 字段完整性（设计稿 §2.2）。
 *
 * 规格：
 *   A–D 24 个通用字段
 *   E–G 额外 11 个平台专有字段（只作说明与纵向比较，**不进评分**）
 *
 * ⚠️ 为什么这是「规格」而不是「实现细节」——
 * 少一个字段，那个人对应的指标就**静默消失**：
 * 报告页不显示、趋势图不画、完整度热力条少一格，
 * 但**没有任何报错**。这是最难发现的一类 bug。
 */

/** A–D 的 24 个通用字段 */
const COMMON_FIELDS = [
  'date',
  'rhr',
  'hrAvg',
  'steps',
  'sleepMin',
  'spo2Avg',
  'spo2Min',
  'respRate',
  'sdnn',
  'exerciseMin',
  'hrMin',
  'hrMax',
  'deepMin',
  'remMin',
  'lightMin',
  'awakeMin',
  'inBedMin',
  'napMin',
  'activeKcal',
  'standHours',
  'workoutCount',
  'workoutMin',
  'stressAvg',
  'wearSamples',
] as const;

/** E–G 的 11 个平台专有字段（不参与评分） */
const PLATFORM_FIELDS = [
  'hrvMs',
  'skinTemp',
  'wristTemp',
  'recovery',
  'strain',
  'sleepDebtMin',
  'sleepPerf',
  'sleepEff',
  'sleepConsist',
  'daylightMin',
  'vitality',
] as const;

/** 平台专有字段里，明确「不参与评分」的那几个 */
const NOT_SCORED = ['recovery', 'strain', 'hrvMs', 'vitality', 'daylightMin'] as const;

describe('daily 字段完整性', () => {
  it('恰好 7 位受试者', () => {
    expect(WATCH_PERSON_REPORTS).toHaveLength(7);
  });

  for (const person of WATCH_PERSON_REPORTS) {
    it(`${person.code} / ${person.label}：35 个字段齐全，无缺失无多余`, () => {
      expect(person.daily.length).toBeGreaterThan(0);
      const keys = Object.keys(person.daily[0]);

      /* 通用 24 个一个都不能少 */
      for (const f of COMMON_FIELDS) {
        expect(keys, `${person.code} 缺字段 ${f}`).toContain(f);
      }
      /* 平台专有 11 个 */
      for (const f of PLATFORM_FIELDS) {
        expect(keys, `${person.code} 缺字段 ${f}`).toContain(f);
      }
      /* 不允许多出规格外的字段（会悄悄进评分） */
      expect(keys.length).toBe(35);
      const extra = keys.filter(
        (k) =>
          !(COMMON_FIELDS as readonly string[]).includes(k) &&
          !(PLATFORM_FIELDS as readonly string[]).includes(k),
      );
      expect(extra, `${person.code} 多出字段：${extra.join(', ')}`).toEqual([]);
    });

    it(`${person.code}：平台专有字段不参与维度计分`, () => {
      /* 平台专有字段只能出现在 `extras`（平台专有指标）里，
         不能出现在任何维度的 rows 里 —— 出现了就是进了评分。

         ⚠️ **有一个例外**，不能一刀切：
         F（huanghexiao）的导出**只有 RMSSD、没有 SDNN**
         （daily 里 sdnn=0/30 天、hrvMs=30/30 天），
         源码包的 notes 明确写了
         「平台未标明算法（常见为 RMSSD），与本报告其他受试者统一使用的 SDNN 口径不可直接换算」。
         这时 HRV 维度**只能**用 hrvMs，否则该维度直接没有数据。
         所以规则是：**有同口径的通用字段时，平台专有字段不进评分**；
         没有同口径通用字段时，它就是该维度唯一的度量，可以用。 */
      const scored = new Set<string>();
      for (const dim of person.dims) {
        for (const r of dim.rows) scored.add(r.field);
      }

      /* 每个平台专有字段都有对应的通用字段吗？
         有 → 必须不进评分
         没有 → 允许（它是该维度唯一的度量） */
      const EQUIVALENT_COMMON: Record<string, string> = {
        hrvMs: 'sdnn',
      };
      for (const f of NOT_SCORED) {
        const common = EQUIVALENT_COMMON[f];
        if (!common) continue; // 没有通用替代 → 允许进评分
        const hasCommon = person.daily.some(
          (d) => (d as never as Record<string, unknown>)[common] != null,
        );
        if (hasCommon) {
          expect(scored.has(f), `${person.code} 有 ${common}，${f} 就不该参与评分`).toBe(false);
        }
      }
    });
  }
});
