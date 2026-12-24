import { describe, expect, it } from 'vitest';
import {
  DIM_WEIGHTS,
  MIN_BASE_COVERAGE,
  allocateWeights,
  buildDisplayScore,
  dataFingerprint,
  isVerdictStale,
  scoreTone,
  sortDims,
  type WeightDim,
} from './watchScore';
import type { WatchPersonReport } from '../types/watchReport';

/**
 * 第八阶段：模型分层 + 组内优先权重。
 *
 * 这组测试锁的是**口径**，不是实现细节 ——
 * 口径变了分数就变了，而分数是用户拿去做健康决策的。
 *
 * 关键参照：A / mg 的模型维度分 89/55/88/90/96 → 总分 **79**
 *（与源码包 subjects-viz 完全一致）。简单归一化会算出 81 —— 差 2 分，
 * 用户导出 PDF 就会发现分数和屏内对不上。
 */

/** 造一个最小可用的受试者报告。 */
function makePerson(overrides: Partial<WatchPersonReport> = {}): WatchPersonReport {
  return {
    code: 'T',
    label: '测试受试者',
    formatLabel: '测试导出',
    grade: 'ok',
    period: { start: '2026-09-01', end: '2026-09-30', days: 30, validDays: 30 },
    dims: [],
    anomalies: [],
    excluded: [],
    notes: [],
    daily: [],
    copy: { headline: '', summary: [], advice: [], boundary: [], sourceNote: '' },
    sources: {},
    unused: [],
    extras: [],
    longDaily: [],
    spanDays: 30,
    verdicts: {},
    ...overrides,
  };
}

const WD = (key: string, score: number | null): WeightDim => ({
  key,
  weight: DIM_WEIGHTS[key] ?? 0,
  counted: score != null,
  score,
});

describe('allocateWeights —— 组内优先', () => {
  it('全部维度有数据时，权重 = 原始权重', () => {
    const dims = Object.keys(DIM_WEIGHTS).map((k) => WD(k, 80));
    const lines = allocateWeights(dims);
    for (const l of lines) {
      expect(l.effectivePct).toBeCloseTo(Math.round((DIM_WEIGHTS[l.key] ?? 0) * 1000) / 10, 5);
    }
  });

  it('进阶组缺睡眠时，睡眠的权重按原始比例分给进阶组剩下的维度', () => {
    // A / mg 的真实情况：spo2 / temp / stress 都没数据，sleep 有
    const dims = [
      WD('cardio', 89),
      WD('sleep', 55),
      WD('spo2', null),
      WD('activity', 88),
      WD('hrv', 90),
      WD('respiration', 96),
      WD('temp', null),
      WD('stress', null),
    ];
    const lines = allocateWeights(dims);
    const by = Object.fromEntries(lines.map((l) => [l.key, l]));

    // 进阶组原始合计 = sleep .20 + activity .16 + spo2 .10 + temp .03 + stress .05 = .54
    // 剩下 sleep + activity 按原始比例分这 .54：sleep .54*.20/.36 = .30
    expect(by.sleep.effectivePct).toBeCloseTo(30, 5);
    expect(by.activity.effectivePct).toBeCloseTo(24, 5);
    // 基础组不受影响
    expect(by.cardio.effectivePct).toBeCloseTo(24, 5);
    expect(by.hrv.effectivePct).toBeCloseTo(14, 5);
    expect(by.respiration.effectivePct).toBeCloseTo(8, 5);
  });

  it('不计入的维度 effective 为 null', () => {
    const dims = [WD('cardio', 89), WD('spo2', null)];
    const lines = allocateWeights(dims);
    expect(lines.find((l) => l.key === 'spo2')!.effective).toBeNull();
  });

  it('权重总和为 1（分配不会凭空多出或少掉）', () => {
    const dims = [
      WD('cardio', 89),
      WD('sleep', 55),
      WD('spo2', null),
      WD('activity', 88),
      WD('hrv', 90),
      WD('respiration', 96),
      WD('temp', null),
      WD('stress', null),
    ];
    const sum = allocateWeights(dims)
      .filter((l) => l.effective != null)
      .reduce((a, l) => a + (l.effective ?? 0), 0);
    expect(sum).toBeCloseTo(1, 6);
  });
});

describe('buildDisplayScore —— 总分口径', () => {
  it('A / mg 的模型维度分算出 79 分（与源码包一致）', () => {
    const person = makePerson({
      code: 'A',
      dims: [
        {
          key: 'cardio',
          title: '心血管与心率',
          status: 'ok',
          rows: [],
          trends: [],
        },
        {
          key: 'sleep',
          title: '睡眠',
          status: 'attention',
          rows: [],
          trends: [],
        },
        {
          key: 'spo2',
          title: '血氧',
          status: 'missing',
          rows: [],
          trends: [],
        },
        {
          key: 'activity',
          title: '活动与运动',
          status: 'ok',
          rows: [],
          trends: [],
        },
        {
          key: 'hrv',
          title: '心率变异性',
          status: 'ok',
          rows: [],
          trends: [],
        },
        {
          key: 'respiration',
          title: '呼吸',
          status: 'ok',
          rows: [],
          trends: [],
        },
        {
          key: 'temp',
          title: '体温',
          status: 'missing',
          rows: [],
          trends: [],
        },
        {
          key: 'stress',
          title: '压力',
          status: 'missing',
          rows: [],
          trends: [],
        },
      ],
      verdicts: {
        A: {
          fingerprint: 'src123',
          dataFingerprint: 'PLACEHOLDER',
          model: 'qwen4-35b-a3b',
          createdAt: '2026-12-23',
          warnings: [],
          overall: { status: 'notice', summary: '' },
          analysis: { highlights: [], concerns: [], trend: '' },
          dims: [
            {
              key: 'cardio',
              title: '心血管与心率',
              status: 'notice',
              score: 89,
              reason: '',
              evidence: [],
            },
            {
              key: 'sleep',
              title: '睡眠',
              status: 'attention',
              score: 55,
              reason: '',
              evidence: [],
            },
            {
              key: 'spo2',
              title: '血氧',
              status: 'insufficient',
              score: null,
              reason: '',
              evidence: [],
            },
            {
              key: 'activity',
              title: '活动与运动',
              status: 'notice',
              score: 88,
              reason: '',
              evidence: [],
            },
            {
              key: 'hrv',
              title: '心率变异性',
              status: 'notice',
              score: 90,
              reason: '',
              evidence: [],
            },
            {
              key: 'respiration',
              title: '呼吸',
              status: 'ok',
              score: 96,
              reason: '',
              evidence: [],
            },
            {
              key: 'temp',
              title: '体温',
              status: 'insufficient',
              score: null,
              reason: '',
              evidence: [],
            },
            {
              key: 'stress',
              title: '压力',
              status: 'insufficient',
              score: null,
              reason: '',
              evidence: [],
            },
          ],
        },
      },
    });

    /* 先算数据指纹再写进去 —— 模拟构建脚本的产物 */
    const fp = dataFingerprint(person);
    person.verdicts!.A.dataFingerprint = fp;

    const s = buildDisplayScore(person, 'whole');
    expect(s.total).toBe(79);
    expect(s.judged).toBe(5);
    expect(s.dimCount).toBe(8);
    expect(s.stale).toBe(false);
  });

  it('没有模型分析时退回规则分', () => {
    const person = makePerson({
      dims: Object.keys(DIM_WEIGHTS).map((k) => ({
        key: k,
        title: k,
        status: 'ok' as const,
        rows: [],
        trends: [],
      })),
    });
    const s = buildDisplayScore(person, 'whole');
    expect(s.total).not.toBeNull();
    expect(s.dims.every((d) => d.origin === 'rule')).toBe(true);
  });

  it('数据指纹不匹配时标记为过期，且**不静默退回规则分**', () => {
    const person = makePerson({
      code: 'A',
      dims: Object.keys(DIM_WEIGHTS).map((k) => ({
        key: k,
        title: k,
        status: 'ok' as const,
        rows: [],
        trends: [],
      })),
      verdicts: {
        A: {
          fingerprint: 'src123',
          dataFingerprint: 'deadbeef',
          model: 'm',
          createdAt: '2026-12-23',
          warnings: [],
          overall: { status: 'ok', summary: '' },
          analysis: { highlights: [], concerns: [], trend: '' },
          dims: [],
        },
      },
    });
    expect(isVerdictStale(person, person.verdicts!.A)).toBe(true);
    const s = buildDisplayScore(person, 'whole');
    expect(s.stale).toBe(true);
  });

  it('基础三类都没数据且权重不足 40% 时不给总分', () => {
    /* 只有 temp(.03) + stress(.05) = .08 < .4 */
    const person = makePerson({
      dims: Object.keys(DIM_WEIGHTS).map((k) => ({
        key: k,
        title: k,
        status: k === 'temp' || k === 'stress' ? ('ok' as const) : ('missing' as const),
        rows: [],
        trends: [],
      })),
    });
    const s = buildDisplayScore(person, 'whole');
    expect(s.total).toBeNull();
    expect(s.totalReason).toContain('不给总分');
    expect(MIN_BASE_COVERAGE).toBe(0.4);
  });
});

describe('scoreTone', () => {
  it('90 分以上为好，70–89 为注意，低于 70 为差', () => {
    expect(scoreTone(95).color).toBe('#0B7A6E');
    expect(scoreTone(80).color).toBe('#A85B05');
    expect(scoreTone(50).color).toBe('#C4314E');
    expect(scoreTone(null).color).toBe('#6E6E6E');
  });
});

describe('sortDims', () => {
  it('按固定顺序排：心血管 → 睡眠 → 血氧 → 活动 → HRV → 呼吸 → 体温 → 压力', () => {
    const dims = sortDims([
      {
        key: 'stress',
        title: '压力',
        status: 'missing',
        score: null,
        origin: 'rule',
        counted: false,
        factors: [],
      },
      {
        key: 'cardio',
        title: '心血管与心率',
        status: 'ok',
        score: 89,
        origin: 'model',
        counted: true,
        factors: [],
      },
      {
        key: 'sleep',
        title: '睡眠',
        status: 'attention',
        score: 55,
        origin: 'model',
        counted: true,
        factors: [],
      },
    ]);
    expect(dims.map((d) => d.key)).toEqual(['cardio', 'sleep', 'stress']);
  });
});
