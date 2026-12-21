/** 四个页签的内容面板：概览 / 维度评分 / 指标明细 / 口径与质量。数据与评分口径只读复用主应用。 */
import { ArrowRight, Database, Info, Sparkles } from 'lucide-react';
import { fieldSource, UNUSED_EXPORTS } from '../../xpeng-health-demo/src/data/watchSources';
import {
  CompletenessGrid,
  DimStatusStrip,
  ScoreRing,
  SleepStructureBar,
  DIM_STATUS_COLOR,
  DIM_STATUS_LABEL,
} from '../../xpeng-health-demo/src/components/ReportVisuals';
import type { WatchPersonReport } from '../../xpeng-health-demo/src/types/watchReport';
import type { PersonScore } from '../../xpeng-health-demo/src/engine/watchScore';
import {
  judgeTrend,
  KNOWN_RANGES,
  RANGE_PENALTY_MILD,
  RANGE_PENALTY_STRONG,
  RANGE_STRONG_RATIO,
  TREND_PENALTY,
  TREND_THRESHOLD_PCT,
  type IndicatorScore,
} from './indicatorScore';
import { AreaSpark, BarSpark, ImpactBars, RadarChart, ScoreBar, TrendRow } from './charts';
import { CARD, CARD_SPECS, COMPLETENESS_ROWS, GRADE_META, SUB, type CardSpec } from './meta';

export interface PanelProps {
  person: WatchPersonReport;
  score: PersonScore;
  indicators: IndicatorScore[];
}

const fmtNum = (v: number | null | undefined, digits = 1): string =>
  v == null ? '—' : v.toFixed(digits);

const qualityWord = (present: number, total: number): string => {
  const r = total > 0 ? present / total : 0;
  return r >= 0.8 ? '良好' : r >= 0.5 ? '一般' : '偏少';
};

/* ---------- 概览 ---------- */

interface PickedCard {
  spec: CardSpec;
  series: (number | null)[];
  present: number;
  value: number;
  ind: IndicatorScore | undefined;
  srcLabel: string;
  /** 所属维度不参与计算时的原因；参与计算则为 undefined */
  caveat: string | undefined;
}

function pickCards(
  person: WatchPersonReport,
  score: PersonScore,
  indicators: IndicatorScore[],
): PickedCard[] {
  const rowOf = (field: string) => person.dims.flatMap((d) => d.rows).find((r) => r.field === field);
  return CARD_SPECS.map((spec) => {
    const field = spec.field as string;
    const series = person.daily.map((p) => (p[spec.field] ?? null) as number | null);
    const vals = series.filter((v): v is number => v != null);
    if (vals.length < 2) return null;
    const row = rowOf(field);
    const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
    const src = fieldSource(person.code, field);
    const dim = person.dims.find((d) => d.rows.some((r) => r.field === field));
    const dimScore = dim ? score.dims.find((d) => d.key === dim.key) : undefined;
    return {
      spec,
      series,
      present: vals.length,
      value: row?.value ?? mean,
      ind: indicators.find((i) => i.field === field),
      srcLabel: src?.label ?? '可穿戴导出',
      caveat:
        dimScore && !dimScore.counted ? (dimScore.skipReason ?? dim?.reason) : undefined,
    };
  })
    .filter((c): c is PickedCard => c != null)
    .slice(0, 5);
}

function ScorePill({ ind }: { ind?: IndicatorScore }) {
  if (!ind || !ind.judged || ind.score == null) {
    return (
      <span className="shrink-0 rounded-pill border border-dashed border-slate-300 px-2 py-0.5 text-tag text-ink-muted">
        不判定
      </span>
    );
  }
  const cls =
    ind.score >= 90
      ? 'border-teal-200 bg-teal-50 text-teal-700'
      : ind.score >= 70
        ? 'border-amber-200 bg-amber-50 text-amber-700'
        : 'border-rose-200 bg-rose-50 text-rose-700';
  return (
    <span className={`shrink-0 rounded-pill border px-2 py-0.5 text-tag font-semibold ${cls}`}>
      指标分 {ind.score}
    </span>
  );
}

/** 指标卡：图标 + 名称 → 大数字 + 单位 → 趋势图 → 指标分 → 来源与质量 → 口径提醒。 */
function MetricCard({ person, card }: { person: WatchPersonReport; card: PickedCard }) {
  const { spec, series, present, value, ind, srcLabel, caveat } = card;
  const Icon = spec.icon;
  const total = person.daily.length;
  const quality = qualityWord(present, total);
  return (
    <button
      type="button"
      data-goto-tab="indicators"
      data-goto-ind={`${person.code}-${spec.field as string}`}
      className="metric-card"
      title="查看该指标的明细与指标分"
    >
      <div className="flex items-center gap-1.5">
        <Icon className="h-4 w-4 shrink-0" style={{ color: spec.color }} />
        <span className="truncate text-body font-semibold">{spec.label}</span>
      </div>

      <div className="mt-1.5 flex flex-wrap items-baseline gap-1">
        <span className="font-mono text-[30px] font-bold leading-none">{value.toFixed(spec.digits)}</span>
        <span className={`text-tag ${SUB}`}>{spec.unit}</span>
      </div>
      {spec.alt && <p className="mt-0.5 text-tag text-ink-soft">{spec.alt(value)}</p>}

      <div className="mt-2 h-11 w-full">
        {spec.chart === 'bar' ? (
          <BarSpark points={series} color={spec.color} />
        ) : (
          <AreaSpark points={series} color={spec.color} />
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <ScorePill ind={ind} />
      </div>

      <div className={`mt-1.5 flex items-center gap-1 text-tag ${SUB}`}>
        <Database className="h-3 w-3 shrink-0" />
        <span className="truncate" title={srcLabel}>
          {srcLabel}
        </span>
      </div>
      <p className={`mt-0.5 text-tag ${SUB}`}>
        {present}/{total} 天 · 质量{quality}
      </p>
      {caveat && (
        <p className={`mt-0.5 truncate text-tag ${SUB}`} title={caveat}>
          口径：{caveat}
        </p>
      )}
    </button>
  );
}

export function OverviewPanel({ person, score, indicators }: PanelProps) {
  const cards = pickCards(person, score, indicators);
  const stripDims = score.dims.map((d) => ({
    key: d.key,
    title: d.title,
    status: d.status,
    score: d.counted ? d.score : null,
  }));

  return (
    <>
      <section>
        <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <h3 className="text-title font-bold">健康概览</h3>
            <span className={`text-tag ${SUB}`}>
              周期 {person.period.start} ~ {person.period.end} · 有效 {person.period.validDays}/
              {person.period.days} 天 · 逐日趋势取自导出明细
            </span>
          </div>
          <button
            type="button"
            data-goto-tab="indicators"
            className="inline-flex items-center gap-1 text-tag font-semibold text-[#073A78] transition hover:underline"
          >
            全部指标
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {cards.map((c) => (
            <MetricCard key={c.spec.field as string} person={person} card={c} />
          ))}
        </div>
        <p className={`mt-2 text-tag ${SUB}`}>
          柱状图从 0 起画，折线按本周期最小值到最大值铺满；缺口表示当天没有数据。图下的「指标分」是该指标自己的分数，
          再往下是来源与数据质量；点开卡片可跳到指标明细。
        </p>
      </section>

      <section className={`${CARD} p-4`}>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-title font-bold">维度状态与得分</h3>
          <button
            type="button"
            data-goto-tab="dims"
            className="inline-flex items-center gap-1 text-tag font-semibold text-[#073A78] transition hover:underline"
          >
            维度评分明细
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <DimStatusStrip dims={stripDims} compact />
        <p className={`mt-2 text-tag ${SUB}`}>
          颜色 = 状态，条长 = 维度得分（0–100）；不判定、数据不足、未接入的维度不给分，既不加分也不扣分。
        </p>
      </section>

      {person.copy.advice.length > 0 && (
        <section className={`${CARD} p-4`}>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <h3 className="text-title font-bold">建议与依据</h3>
          </div>
          <div className="mt-2.5 grid gap-2.5 xl:grid-cols-2">
            {person.copy.advice.map((a) => (
              <div key={a.title} className="rounded-btn border border-[#E6E3DC] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-body font-semibold">{a.title}</div>
                  <span className="rounded-pill bg-slate-100 px-2 py-0.5 text-tag text-ink-soft">
                    {a.actionLabel}
                  </span>
                </div>
                <p className="mt-1 text-note leading-relaxed text-ink-soft">{a.text}</p>
                <p className={`mt-1 text-tag ${SUB}`}>依据：{a.basis}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/* ---------- 维度评分 ---------- */

export function DimScorePanel({ person, score, indicators }: PanelProps) {
  const grade = GRADE_META[person.grade];
  const radarItems = score.dims
    .filter((d) => d.counted && d.score != null)
    .map((d) => ({ key: d.key, title: d.title, score: d.score as number }));
  const impactItems = score.factors
    .filter((f) => f.impact > 0)
    .slice(0, 8)
    .map((f) => ({ key: f.key, label: f.label, impact: f.impact, basis: f.basis }));
  const watchItems = score.factors.filter((f) => f.impact === 0);
  const indOf = (field: string) => indicators.find((i) => i.field === field);

  return (
    <>
      <section className={`${CARD} p-4`}>
        <h3 className="text-title font-bold">维度评分</h3>
        <p className={`mt-1 text-tag leading-relaxed ${SUB}`}>
          维度分按维度整体状态与趋势计算，指标分按单指标区间与趋势计算，两者口径不同：维度被判为「关注」而单项指标偏离较轻时，
          维度分低于指标分属正常。指标分只用于解释维度分，不重复计入总分。
        </p>
        <p className={`mt-1 text-tag ${SUB}`}>
          权重：
          {score.dims.map((d) => `${d.title} ${Math.round(d.weight * 100)}%`).join(' · ')}
        </p>
      </section>

      <div className="grid gap-3 xl:grid-cols-2">
        <section className={`${CARD} p-4`}>
          <h4 className="text-body font-bold">维度得分雷达</h4>
          <p className={`mt-0.5 text-tag ${SUB}`}>只画可判定维度；不判定与未接入的维度不参与，也不画</p>
          <div className="mt-2 flex justify-center">
            <RadarChart items={radarItems} color={grade.ring} />
          </div>
        </section>

        <section className={`${CARD} p-4`}>
          <h4 className="text-body font-bold">扣分影响（按影响从大到小）</h4>
          <p className={`mt-0.5 text-tag ${SUB}`}>条长 = 该因子扣了多少分；观察项不扣分</p>
          <div className="mt-2">
            <ImpactBars items={impactItems} />
          </div>
          {watchItems.length > 0 && (
            <div className="mt-3 border-t border-[#E6E3DC] pt-2.5">
              <div className="text-tag font-semibold text-ink-soft">观察项（不扣分）</div>
              <ul className={`mt-1 space-y-1 text-tag ${SUB}`}>
                {watchItems.map((f) => (
                  <li key={f.key}>
                    · {f.label}
                    <span className="block pl-3">依据：{f.basis}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        {score.dims.map((d) => {
          const color = DIM_STATUS_COLOR[d.status];
          const dimTrends = person.dims.find((x) => x.key === d.key)?.trends ?? [];
          return (
            <section key={d.key} className={`${CARD} p-4`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-title font-bold">{d.title}</h4>
                    <span
                      className="rounded-pill px-2 py-0.5 text-tag font-semibold"
                      style={{ backgroundColor: `${color}1F`, color }}
                    >
                      {DIM_STATUS_LABEL[d.status]}
                    </span>
                    <span className={`text-tag ${SUB}`}>权重 {Math.round(d.weight * 100)}%</span>
                  </div>
                  <p className={`mt-1 text-tag ${SUB}`}>
                    {d.counted
                      ? `参与计算 · 扣分 / 观察因子 ${d.factors.length} 条`
                      : `${d.skipReason ?? '本维度不参与计算'}；既不加分也不扣分`}
                  </p>
                </div>
                {d.counted ? (
                  <ScoreRing
                    value={d.score}
                    size={56}
                    stroke={7}
                    color={color}
                    trackColor="#E2E8F0"
                    centerLabel={String(d.score)}
                  />
                ) : (
                  <span className="shrink-0 rounded-pill border border-dashed border-slate-300 px-2 py-1 text-tag text-ink-muted">
                    不给分
                  </span>
                )}
              </div>

              {d.factors.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {d.factors.map((f) => (
                    <li key={f.key} className="rounded-btn bg-slate-50 px-2.5 py-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-tag font-semibold">{f.label}</span>
                        <span
                          className={`shrink-0 text-tag font-semibold ${
                            f.impact > 0 ? 'text-amber-700' : 'text-slate-500'
                          }`}
                        >
                          {f.impact > 0 ? `−${f.impact} 分` : '观察 · 不扣分'}
                        </span>
                      </div>
                      <p className={`mt-0.5 text-tag ${SUB}`}>依据：{f.basis}</p>
                    </li>
                  ))}
                </ul>
              )}

              {dimTrends.length > 0 && (
                <div className="mt-3 space-y-1.5">
                  <div className="text-tag font-semibold text-ink-soft">
                    周期内变化（前半段 → 后半段）
                  </div>
                  {dimTrends.map((t) => {
                    const ind = indOf(t.field);
                    const verdict = ind?.trend?.verdict ?? judgeTrend(t.field, t.diffPct).verdict;
                    return (
                      <TrendRow
                        key={`${d.key}-${t.field}`}
                        label={t.label}
                        first={t.first}
                        second={t.second}
                        diffPct={t.diffPct}
                        verdict={verdict}
                        judged={d.counted}
                        firstRange={t.firstRange}
                        secondRange={t.secondRange}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

/* ---------- 指标明细 ---------- */

function IndicatorBlock({ ind, id }: { ind: IndicatorScore; id: string }) {
  const color = ind.judged ? '#0D9488' : '#94A3B8';
  return (
    <div id={id} className="scroll-mt-20 rounded-btn border border-[#E6E3DC] px-2.5 py-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-body font-semibold">{ind.label}</span>
        <span className="font-mono text-body font-bold">
          {fmtNum(ind.value)}
          {ind.days != null && (
            <span className={`ml-1.5 font-sans text-tag font-normal ${SUB}`}>有效 {ind.days} 天</span>
          )}
        </span>
      </div>
      <div className="mt-1.5">
        <ScoreBar value={ind.score} color={color} />
      </div>
      <ul className={`mt-1.5 space-y-0.5 text-tag leading-relaxed ${SUB}`}>
        {ind.basis.map((b) => (
          <li key={b}>· {b}</li>
        ))}
      </ul>
    </div>
  );
}

export function IndicatorPanel({ person, score, indicators }: PanelProps) {
  return (
    <>
      <section className={`${CARD} p-4`}>
        <h3 className="text-title font-bold">指标明细与指标分</h3>
        <p className={`mt-1 text-tag leading-relaxed ${SUB}`}>
          指标分 = 100 − 区间项 − 趋势项，只用于解释维度分，不重复计入总分。区间项只对数据说明中已声明常见区间的{' '}
          {Object.keys(KNOWN_RANGES).length} 项指标生效，其余指标没有通用区间，区间项不扣分，绝不自造参考区间；
          所属维度不判定时，该维度下所有指标一律不判定、不给分。完整口径见「口径与质量」页签。
        </p>
      </section>

      {score.dims.map((d) => {
        const list = indicators.filter((i) => i.dimKey === d.key);
        if (list.length === 0) return null;
        const color = DIM_STATUS_COLOR[d.status];
        return (
          <section key={d.key} className={`${CARD} p-4`}>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-title font-bold">{d.title}</h4>
              <span
                className="rounded-pill px-2 py-0.5 text-tag font-semibold"
                style={{ backgroundColor: `${color}1F`, color }}
              >
                {DIM_STATUS_LABEL[d.status]}
              </span>
              <span className={`text-tag ${SUB}`}>
                {d.counted
                  ? `维度分 ${d.score} · 权重 ${Math.round(d.weight * 100)}%`
                  : `${d.skipReason ?? '本维度不参与计算'}`}
              </span>
            </div>
            <div className="mt-3 grid gap-2.5 xl:grid-cols-2">
              {list.map((ind) => (
                <IndicatorBlock key={`${d.key}-${ind.field}`} id={`ind-${person.code}-${ind.field}`} ind={ind} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}

/* ---------- 口径与质量 ---------- */

export function CriteriaPanel({ person, score }: Pick<PanelProps, 'person' | 'score'>) {
  const unused = UNUSED_EXPORTS[person.code] ?? [];

  const sleepDim = person.dims.find((d) => d.key === 'sleep');
  const sleepRow = (f: string) => sleepDim?.rows.find((r) => r.field === f)?.value ?? null;
  const sleepTotal = sleepRow('sleepMin');
  const sleepDeep = sleepRow('deepMin');
  const sleepRem = sleepRow('remMin');
  const sleepAwake = sleepRow('awakeMin');
  const hasSleepStructure = sleepTotal != null && sleepDeep != null;

  return (
    <>
      <section className={`${CARD} p-4`}>
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-[#073A78]" />
          <h3 className="text-title font-bold">评分口径（公开可核对）</h3>
        </div>
        <div className="mt-2 grid gap-3 xl:grid-cols-3">
          <div>
            <div className="text-tag font-semibold">总分</div>
            <p className={`mt-1 text-tag leading-relaxed ${SUB}`}>
              总分 = 可判定维度得分按权重加权。只有「在常见区间 / 提示 / 关注」的维度参与计算；不判定、
              数据不足、未接入的维度一律不参与，既不加分也不扣分。可判定维度权重不足 40% 或整体数据不足时不给总分，
              只给覆盖度。
            </p>
          </div>
          <div>
            <div className="text-tag font-semibold">维度分</div>
            <p className={`mt-1 text-tag leading-relaxed ${SUB}`}>
              维度分 = 100 − 状态扣分（提示 {RANGE_PENALTY_MILD} 分 / 关注 {RANGE_PENALTY_STRONG} 分）−
              趋势扣分（每条 {TREND_PENALTY} 分，单维度封顶 24 分）。趋势只统计后半段较前半段变化 ≥
              {TREND_THRESHOLD_PCT}% 且方向不利的项。
            </p>
          </div>
          <div>
            <div className="text-tag font-semibold">指标分</div>
            <p className={`mt-1 text-tag leading-relaxed ${SUB}`}>
              指标分 = 100 − 区间项 − 趋势项，只用于解释维度分，不重复计入总分。区间项只对数据说明中已声明常见区间的{' '}
              {Object.keys(KNOWN_RANGES).length} 项指标生效：在区间内不扣分，区间外按偏离幅度扣{' '}
              {RANGE_PENALTY_MILD} 或 {RANGE_PENALTY_STRONG} 分（偏离超过区间宽度{' '}
              {Math.round(RANGE_STRONG_RATIO * 100)}% 记为关注档）；其余指标没有通用区间，区间项不扣分，
              绝不自造参考区间。趋势项与维度分同阈值同分值。
            </p>
          </div>
        </div>
        <p className={`mt-2 text-tag ${SUB}`}>
          已声明常见区间的指标：
          {Object.entries(KNOWN_RANGES)
            .map(([, r]) => `${r.source}`)
            .join('；')}
          。
        </p>
      </section>

      <section className={`${CARD} p-4`}>
        <h3 className="text-title font-bold">口径与数据质量（不扣健康分）</h3>
        {score.quality.length > 0 && (
          <ul className="mt-2 space-y-1.5">
            {score.quality.map((q) => (
              <li key={q.key} className="rounded-btn bg-slate-50 px-2.5 py-1.5">
                <span className="text-tag font-semibold">{q.label}</span>
                <span className={`block text-tag ${SUB}`}>{q.detail}</span>
              </li>
            ))}
          </ul>
        )}
        {unused.length > 0 && (
          <div className="mt-3">
            <div className="text-tag font-semibold text-ink-soft">导出中未纳入结论的文件</div>
            <ul className={`mt-1 space-y-1 text-tag ${SUB}`}>
              {unused.map((u) => (
                <li key={u.file}>
                  · {u.label}（{u.file}）：{u.why}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <div className="grid gap-3 xl:grid-cols-2">
        <section className={`${CARD} p-4`}>
          <h3 className="text-body font-bold">逐日数据完整度</h3>
          <p className={`mt-0.5 text-tag ${SUB}`}>一格一天；整行浅灰表示该指标本次未接入</p>
          <div className="mt-2">
            <CompletenessGrid daily={person.daily} rows={COMPLETENESS_ROWS} />
          </div>
        </section>

        <section className={`${CARD} p-4`}>
          <h3 className="text-body font-bold">睡眠结构</h3>
          <p className={`mt-0.5 text-tag ${SUB}`}>按周期均值占比；只有分段数据的对象才画</p>
          <div className="mt-2">
            {hasSleepStructure ? (
              <SleepStructureBar
                total={sleepTotal as number}
                deep={sleepDeep as number}
                rem={(sleepRem ?? 0) as number}
                awake={(sleepAwake ?? 0) as number}
              />
            ) : (
              <p className={`text-tag ${SUB}`}>本次导出没有深睡 / REM 分段数据，不画结构条。</p>
            )}
          </div>
        </section>
      </div>

      <section className={`${CARD} p-4`}>
        <h3 className="text-title font-bold">数据边界与来源</h3>
        <div className="mt-2 grid gap-3 xl:grid-cols-2">
          <div>
            <div className="text-tag font-semibold text-ink-soft">数据边界</div>
            <ul className={`mt-1 space-y-1 text-tag leading-relaxed ${SUB}`}>
              {person.copy.boundary.map((b) => (
                <li key={b}>· {b}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-tag font-semibold text-ink-soft">数据来源</div>
            <p className={`mt-1 text-tag leading-relaxed ${SUB}`}>{person.copy.sourceNote}</p>
            <p className={`mt-2 text-tag leading-relaxed ${SUB}`}>
              分数只反映偏离幅度，不反映严重程度，仅作个人周期内的趋势参考；各受试者周期不同，不做横向比较。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
