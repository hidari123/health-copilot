import { chartColors } from '../design/canvasPalette';
import type { CoachVerdict } from '../engine/coachVerdict';
import { buildPersonScore } from '../engine/watchScore';
import { DimStatusStrip, MiniTrend, ScoreRing } from './ReportVisuals';
import type { WatchGrade, WatchPersonReport } from '../types/watchReport';
import type {
  DemoScenario,
  DualTrackScoreBreakdown,
  SignalQualityReport,
  StructuredAIReport,
} from '../types/health';

const GRADE_LABEL: Record<WatchGrade, string> = {
  ok: '平稳',
  notice: '提示',
  attention: '关注',
  insufficient: '数据不足',
};

const GRADE_COLOR: Record<WatchGrade, string> = {
  ok: '#208EB6',
  notice: '#1A6089',
  attention: '#B54708',
  insufficient: '#667085',
};

const PREVIEW_TRENDS: {
  field: keyof WatchPersonReport['daily'][number];
  label: string;
  unit: string;
}[] = [
  { field: 'rhr', label: '静息心率', unit: 'bpm' },
  { field: 'steps', label: '日步数', unit: '步' },
  { field: 'sleepMin', label: '睡眠时长', unit: '分钟' },
];

/** 报告文件预览：受试者（穿戴周期数据） */
export function SubjectReportPreview({
  person,
  isDark = false,
}: {
  person: WatchPersonReport;
  isDark?: boolean;
}) {
  const score = buildPersonScore(person);
  // ⚠️ ECharts 走 canvas 2D —— 不认 CSS 变量（非法值被静默忽略 → 渲染成黑色）
  const cc = chartColors(isDark);
  const color = GRADE_COLOR[person.grade];
  const textColor = cc.ink;
  const subColor = cc.text;
  const trackColor = cc.grid;
  const bandColor = cc.data1;
  const stripDims = score.dims.map((d) => ({
    key: d.key,
    title: d.title,
    status: d.status,
    score: d.counted ? d.score : null,
  }));

  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-hc-brand dark:text-sky-300">
          {person.label} · 健康报告
        </span>
        <span className="rounded-full bg-hc-brand/10 px-2 py-0.5 text-tag font-semibold text-hc-brand dark:bg-sky-500/20 dark:text-sky-300">
          {GRADE_LABEL[person.grade]}
        </span>
      </div>

      <p className="text-xs text-ink-muted">
        周期 {person.period.start} ~ {person.period.end}（{person.period.days} 天，有效{' '}
        {person.period.validDays} 天）· 数据源：可穿戴（{person.formatLabel}
        ）；车端行程、体检报告未接入
      </p>

      <p className="text-sm font-semibold leading-relaxed">{person.copy.headline}</p>

      <div className="flex flex-wrap items-center gap-3">
        <ScoreRing
          value={score.total != null ? score.total : score.coveragePct}
          size={76}
          stroke={8}
          color={color}
          trackColor={trackColor}
          centerLabel={score.total != null ? String(score.total) : `${score.coveragePct}%`}
          centerSub={score.total != null ? '总分' : '覆盖'}
          textColor={textColor}
          subColor={subColor}
        />
        {/* ⚠️ 第五阶段：`sm:grid-cols-3` 是**媒体查询** —— 演示时窗口 1680px
           会误命中，3 列挤进设备框。改用容器查询。 */}
        <div className="hc-grid-wrap min-w-[200px] flex-1">
          <div className="hc-grid-auto hc-cols-3 gap-2">
            <div className="rounded-btn bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
              <div className="font-mono text-sm font-bold text-hc-brand dark:text-white">
                {score.total != null ? `${score.total} 分` : '不给总分'}
              </div>
              <div className="text-xs text-ink-muted">周期总分（仅作趋势参考）</div>
            </div>
            <div className="rounded-btn bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
              <div className="font-mono text-sm font-bold text-hc-brand dark:text-white">
                {score.coveragePct}%
              </div>
              <div className="text-xs text-ink-muted">
                可判定维度覆盖（{score.countedDims}/{score.dimCount}）
              </div>
            </div>
            <div className="rounded-btn bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
              <div className="font-mono text-sm font-bold text-hc-brand dark:text-white">
                {score.factors.length} 项
              </div>
              <div className="text-xs text-ink-muted">本周期需关注</div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-ink-muted">
        {score.totalReason}。分数只反映偏离幅度，不反映严重程度。
      </p>

      <div>
        <div className="mb-1 text-xs font-bold text-hc-brand dark:text-sky-300">维度状态一览</div>
        <DimStatusStrip dims={stripDims} isDark={isDark} compact />
      </div>

      <div>
        <div className="mb-1 text-xs font-bold text-hc-brand dark:text-sky-300">
          逐日趋势（迷你图，蓝底为个人参考带）
        </div>
        {/* ⚠️ 第五阶段：`sm:grid-cols-3` 是**媒体查询** —— 演示时窗口 1680px
           会误命中，3 列挤进设备框。改用容器查询。 */}
        <div className="hc-grid-wrap">
          <div className="hc-grid-auto hc-cols-3 gap-2">
            {PREVIEW_TRENDS.map((m) => {
              const values = person.daily
                .filter((d) => d[m.field] != null)
                .map((d) => d[m.field] as number);
              if (values.length < 2) {
                return (
                  <div
                    key={m.field as string}
                    className="rounded-card border border-slate-200/70 p-2 text-xs text-ink-muted dark:border-slate-700"
                  >
                    {m.label}：本次未接入
                  </div>
                );
              }
              const mean = values.reduce((s, v) => s + v, 0) / values.length;
              return (
                <div
                  key={m.field as string}
                  className="rounded-card border border-slate-200/70 p-2 dark:border-slate-700"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{m.label}</span>
                    <MiniTrend
                      values={values}
                      color={color}
                      bandColor={bandColor}
                      width={96}
                      height={30}
                    />
                  </div>
                  <div className="mt-1 text-xs text-ink-muted">
                    均值 {mean.toFixed(1)} {m.unit} · 有效 {values.length} 天
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {score.factors.length > 0 && (
        <div>
          <div className="mb-1 text-xs font-bold text-hc-brand dark:text-sky-300">扣分因子清单</div>
          <ul className="space-y-1 text-xs leading-relaxed text-ink-soft dark:text-ink-muted">
            {score.factors.map((f) => (
              <li key={f.key}>
                · {f.label}
                {f.kind === 'watch' ? '（观察，不扣分）' : `（−${f.impact} 分）`}
                <span className="block text-xs text-ink-muted">依据：{f.basis}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <div className="mb-1 text-xs font-bold text-hc-brand dark:text-sky-300">异常摘要</div>
        <ul className="space-y-1 text-xs leading-relaxed text-ink-soft dark:text-ink-muted">
          {person.copy.summary.map((s) => (
            <li key={s}>· {s}</li>
          ))}
        </ul>
      </div>

      <div>
        <div className="mb-1 text-xs font-bold text-hc-brand dark:text-sky-300">建议与行动</div>
        <ul className="space-y-1.5 text-xs leading-relaxed">
          {person.copy.advice.map((a) => (
            <li key={a.title}>
              <span className="font-semibold">{a.title}</span>：{a.text}
              <span className="block text-xs text-ink-muted">依据：{a.basis}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="border-t border-slate-200/70 pt-2 text-xs leading-relaxed text-ink-muted dark:border-slate-700">
        {person.copy.boundary.join(' ')}
      </p>
    </div>
  );
}

/** 报告文件预览：主驾（车端行程 + 剧本多源） */
export function DriverReportPreview({
  scenario,
  score,
  verdict,
  activeReport,
  signalReport,
}: {
  scenario: DemoScenario;
  score: DualTrackScoreBreakdown;
  verdict: CoachVerdict;
  activeReport: StructuredAIReport;
  signalReport: SignalQualityReport;
}) {
  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-hc-brand dark:text-sky-300">
          主驾 · 健康报告（车端演示数据）
        </span>
      </div>

      <p className="text-meta text-ink-muted">
        行程 {scenario.tripDate} {scenario.tripTimeRange}（{scenario.tripDurationMin} 分钟）·
        数据源：车端行程
        {scenario.user.watchConnected ? ' + 可穿戴' : ''}
        {scenario.user.medicalHistory.length > 0 ? ' + 体检报告' : ''}
      </p>

      <p className="text-sm font-semibold leading-relaxed">{verdict.headline}</p>

      {/* ⚠️ 第五阶段：`sm:grid-cols-3` 是**媒体查询** —— 演示时窗口 1680px
         会误命中，3 列挤进设备框。改用容器查询。 */}
      <div className="hc-grid-wrap">
        <div className="hc-grid-auto hc-cols-3 gap-2">
          {[
            { label: '心率有效覆盖率', value: `${signalReport.hrCoveragePct}%` },
            { label: '有效心率均值', value: `${signalReport.meanHrValid ?? '--'} bpm` },
            {
              label: '综合评分',
              value: score.isColdStartBuilding ? '建档中' : `${score.finalScore} 分`,
            },
          ].map((k) => (
            <div key={k.label} className="rounded-btn bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
              <div className="font-mono text-sm font-bold text-hc-brand dark:text-white">
                {k.value}
              </div>
              <div className="text-xs text-ink-muted">{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-1 text-xs font-bold text-hc-brand dark:text-sky-300">建议与行动</div>
        <ul className="space-y-1 text-xs leading-relaxed text-ink-soft dark:text-ink-muted">
          {activeReport.actionableAdvice.map((a, i) => (
            <li key={i}>· {a.text}</li>
          ))}
        </ul>
      </div>

      <p className="border-t border-slate-200/70 pt-2 text-xs leading-relaxed text-ink-muted dark:border-slate-700">
        {activeReport.medicalBoundary} 本报告数据为车端能力演示数据，不对应任何真实受试者。
      </p>
    </div>
  );
}
