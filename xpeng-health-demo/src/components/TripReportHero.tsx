import { CalendarClock, Route } from 'lucide-react';
import { HcStatusPill, HcTrendPill, type HcStatus } from '../design/components/hcUi';

/**
 * 行程报告首屏（设计稿 §3.6）。
 *
 * ```text
 * ┌────────────────────────────────────────────────────────┐
 * │ 行程报告                            今天 08:12·行程后 │
 * │ ┌────────────────────────────────────────────────────┐ │
 * │ │ 科技园南区 → 滨海大道 → 南山家            关注      │ │
 * │ │ 早高峰通勤                              行程后判定  │ │
 * │ └────────────────────────────────────────────────────┘ │
 * │ ┌──────┐┌──────┐┌──────┐┌──────┐                      │
 * │ │平均心率││心率变异││呼吸率 ││负荷  │                      │
 * │ │86 bpm││28 ms ││17.2  ││偏高  │                      │
 * │ │↑偏高 ││↓偏低 ││常见区间││32分钟│                      │
 * │ └──────┘└──────┘└──────┘└──────┘                      │
 * │ ┌────────────────────────────────────────────────────┐ │
 * │ │ 这次行程对身体的影响                              │ │
 * │ │ 行程 32 分钟内平均心率 86 次/分，高于个人静息基线； │ │
 * │ │ 本次判定仅依据车端非接触 rPPG 信号，不构成临床诊断。│ │
 * │ └────────────────────────────────────────────────────┘ │
 * └────────────────────────────────────────────────────────┘
 * ```
 *
 * ⚠️ 这一页是**车端独有**的 —— 受试者 A–G 都没有车端行程数据，
 * 只有主驾演示有。所以它用的是**行程**的基线（不是受试者的周期基线）。
 *
 * ⚠️ 4 个 KPI 的颜色按**指标本身**（心率玫红 / HRV 紫 / 呼吸 teal），
 * 状态色（好/注意/差）只用在「负荷」那个标签上 —— 两者不混。
 */

/** 行程状态 → 展示状态 */
export type TripStatus = 'ok' | 'notice' | 'attention';

const TRIP_STATUS_MAP: Record<TripStatus, HcStatus> = {
  ok: 'ok',
  notice: 'notice',
  attention: 'attention',
};

const TRIP_STATUS_LABEL: Record<TripStatus, string> = {
  ok: '平稳',
  notice: '提示',
  attention: '关注',
};

/* ── 行程头卡 ─────────────────────────────────────────────────────── */

export function TripHero({
  route,
  scene,
  date,
  timeRange,
  status,
  statusLabel,
}: {
  route: string;
  scene: string;
  date: string;
  timeRange: string;
  status: TripStatus;
  statusLabel?: string;
}) {
  return (
    <section className="rounded-[20px] border border-hc-brand/20 bg-white p-4 shadow-card dark:border-hc-d-line dark:bg-hc-d-card">
      {/* 页标题行 */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-title font-bold text-ink dark:text-hc-d-ink">行程报告</h2>
        <span className="flex items-center gap-1.5 text-tag text-ink-muted dark:text-hc-d-ink-mute">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          {date} {timeRange}
        </span>
      </div>

      {/* 行程头卡 */}
      <div className="mt-3 rounded-[16px] border border-hc-brand/20 bg-hc-brand/6 p-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-2">
            <Route className="mt-0.5 h-4 w-4 shrink-0 text-hc-brand-ink" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-body font-bold text-ink dark:text-hc-d-ink">{route}</div>
              <div className="mt-0.5 text-meta text-ink-muted dark:text-hc-d-ink-mute">{scene}</div>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <HcStatusPill
              status={TRIP_STATUS_MAP[status]}
              label={statusLabel ?? TRIP_STATUS_LABEL[status]}
            />
            <span className="text-meta text-ink-muted dark:text-hc-d-ink-mute">行程后判定</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── KPI 卡 ───────────────────────────────────────────────────────── */

export interface TripKpi {
  key: string;
  label: string;
  value: string;
  unit: string;
  /** 相对个人基线的方向 */
  trend?: { dir: 'up' | 'down' | 'flat'; pct?: number; suffix?: string };
  /** 状态文字（如「偏高」「偏低」「常见区间」） */
  state?: string;
  /** 状态色（只有「负荷」这种综合指标才用状态色） */
  tone?: 'ok' | 'notice' | 'attention';
  /** 趋势胶囊的颜色：带内的方向用 neutral（只陈述事实，不暗示好坏） */
  trendTone?: 'neutral' | 'up' | 'down';
}

/** 指标色 —— 按指标本身，不按状态 */
const KPI_COLOR: Record<string, string> = {
  hr: '#E11D48',
  hrv: '#7C3AED',
  resp: '#0E7490',
  load: '#2568C1',
};

const TONE_COLOR = { ok: '#1D6EA5', notice: '#A85B05', attention: '#C4314E' } as const;

export function TripKpiCard({ kpi }: { kpi: TripKpi }) {
  const color = KPI_COLOR[kpi.key] ?? '#2568C1';
  const stateColor = kpi.tone ? TONE_COLOR[kpi.tone] : color;
  return (
    <div className="flex min-w-0 flex-col rounded-[16px] border border-hc-brand/20 bg-white p-3 shadow-card dark:border-hc-d-line dark:bg-hc-d-card">
      <div className="flex items-center gap-1.5">
        <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
        <span className="truncate text-meta font-semibold text-ink-soft dark:text-hc-d-ink-soft">
          {kpi.label}
        </span>
      </div>
      <div className="mt-1 flex items-baseline gap-1">
        <span
          className="text-number font-bold leading-none tabular-nums tracking-[-0.02em]"
          style={{ color: kpi.tone ? stateColor : color }}
        >
          {kpi.value}
        </span>
        {kpi.unit && (
          <span className="text-meta text-ink-muted dark:text-hc-d-ink-mute">{kpi.unit}</span>
        )}
      </div>
      <div className="mt-1.5 flex min-w-0 items-center gap-1.5">
        {kpi.trend && (
          <HcTrendPill dir={kpi.trend.dir} pct={kpi.trend.pct} compact tone={kpi.trendTone} />
        )}
        {kpi.state && (
          <span className="truncate text-meta font-medium" style={{ color: stateColor }}>
            {kpi.state}
          </span>
        )}
      </div>
    </div>
  );
}

/* ── 判定结论 ─────────────────────────────────────────────────────── */

export function TripVerdict({
  title,
  paragraphs,
  disclaimer,
}: {
  title: string;
  paragraphs: string[];
  disclaimer?: string;
}) {
  return (
    <section className="rounded-[20px] border border-hc-brand/20 bg-white p-4 shadow-card dark:border-hc-d-line dark:bg-hc-d-card">
      <h3 className="text-body font-bold text-ink dark:text-hc-d-ink">{title}</h3>
      <div className="mt-1.5 space-y-1.5">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-body leading-relaxed text-ink-soft dark:text-hc-d-ink-soft">
            {p}
          </p>
        ))}
      </div>
      {disclaimer && (
        <p className="mt-2 border-t border-hc-brand/15 pt-2 text-meta leading-relaxed text-ink-muted dark:text-hc-d-ink-mute">
          {disclaimer}
        </p>
      )}
    </section>
  );
}
