/** 本页自绘的图表件：全部为内联 SVG 或纯 CSS，无外部资源、无脚本依赖，打印可正常出图。 */
import type { TrendVerdict } from './indicatorScore';

export interface RadarItem {
  key: string;
  title: string;
  score: number;
}

/** 维度得分雷达：只画可判定维度，少于 3 个不画。 */
export function RadarChart({
  items,
  size = 260,
  color = '#0D9488',
  gridColor = '#E2E8F0',
  labelColor = '#475569',
}: {
  items: RadarItem[];
  size?: number;
  color?: string;
  gridColor?: string;
  labelColor?: string;
}) {
  const n = items.length;
  if (n < 3) {
    return (
      <p className="text-tag text-ink-muted">
        可判定维度不足 3 个，不画雷达图；维度得分以右侧清单为准。
      </p>
    );
  }

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 46;
  const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const pt = (i: number, v: number): [number, number] => {
    const a = angle(i);
    const rr = (r * v) / 100;
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  };
  const poly = (vals: number[]) =>
    vals
      .map((v, i) => pt(i, v).map((x) => x.toFixed(1)).join(','))
      .join(' ');
  const rings = [25, 50, 75, 100];

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="维度得分雷达图"
      className="overflow-visible"
    >
      {rings.map((ring) => (
        <polygon
          key={ring}
          points={poly(items.map(() => ring))}
          fill="none"
          stroke={gridColor}
          strokeWidth={1}
        />
      ))}
      {items.map((d, i) => {
        const [x, y] = pt(i, 100);
        return <line key={d.key} x1={cx} y1={cy} x2={x} y2={y} stroke={gridColor} strokeWidth={1} />;
      })}
      <polygon
        points={poly(items.map((d) => d.score))}
        fill={color}
        fillOpacity={0.16}
        stroke={color}
        strokeWidth={2}
      />
      {items.map((d, i) => {
        const [x, y] = pt(i, d.score);
        return <circle key={d.key} cx={x} cy={y} r={3} fill={color} />;
      })}
      {items.map((d, i) => {
        const a = angle(i);
        const lx = cx + (r + 20) * Math.cos(a);
        const ly = cy + (r + 20) * Math.sin(a);
        const cos = Math.cos(a);
        const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
        return (
          <text
            key={d.key}
            x={lx}
            y={ly}
            textAnchor={anchor}
            dominantBaseline="middle"
            fontSize={12}
            fill={labelColor}
          >
            {d.title} {d.score}
          </text>
        );
      })}
    </svg>
  );
}

export interface ImpactItem {
  key: string;
  label: string;
  impact: number;
  basis: string;
}

/** 扣分影响条：条长 = 该因子扣了多少分。 */
export function ImpactBars({ items, max = 24 }: { items: ImpactItem[]; max?: number }) {
  if (items.length === 0) {
    return <p className="text-tag text-ink-muted">本周期没有扣分因子。</p>;
  }
  return (
    <div className="space-y-2.5">
      {items.map((it) => (
        <div key={it.key}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-tag font-semibold" title={it.label}>
              {it.label}
            </span>
            <span className="shrink-0 font-mono text-tag font-semibold text-amber-700">
              −{it.impact} 分
            </span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="h-full rounded-full bg-amber-500"
              style={{ width: `${Math.min(100, (it.impact / max) * 100)}%` }}
            />
          </div>
          <p className="mt-0.5 truncate text-tag text-ink-muted" title={it.basis}>
            依据：{it.basis}
          </p>
        </div>
      ))}
    </div>
  );
}

/** 0–100 得分条；不给分时显示「不判定」。 */
export function ScoreBar({
  value,
  color = '#0D9488',
  nullLabel = '不判定',
}: {
  value: number | null;
  color?: string;
  nullLabel?: string;
}) {
  if (value == null) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200/80" />
        <span className="shrink-0 rounded-pill border border-dashed border-slate-300 px-2 py-0.5 text-tag text-ink-muted">
          {nullLabel}
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200/80">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
      <span
        className="w-8 shrink-0 text-right font-mono text-tag font-bold"
        style={{ color }}
      >
        {value}
      </span>
    </div>
  );
}

/** 周期内变化一行：前半段 → 后半段 + 变化幅度 + 判定。 */
export function TrendRow({
  label,
  first,
  second,
  diffPct,
  verdict,
  judged = true,
  firstRange,
  secondRange,
}: {
  label: string;
  first: number;
  second: number;
  diffPct: number;
  verdict: TrendVerdict;
  /** false = 所属维度不判定，只展示原始数值，不给任何判定 */
  judged?: boolean;
  firstRange: [string, string];
  secondRange: [string, string];
}) {
  const chip = !judged
    ? 'border-slate-200 bg-slate-50 text-slate-500'
    : verdict === 'penalty'
      ? 'border-amber-200 bg-amber-50 text-amber-700'
      : verdict === 'watch'
        ? 'border-slate-200 bg-slate-100 text-slate-600'
        : verdict === 'improve'
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-slate-200 bg-slate-50 text-slate-500';
  const text = !judged
    ? '本维度不判定 · 不参与评分'
    : verdict === 'penalty'
      ? '方向不利 · 扣 8 分'
      : verdict === 'watch'
        ? '需结合场景 · 观察'
        : verdict === 'improve'
          ? '方向改善 · 不扣分'
          : '未达 10% 阈值 · 不计';
  const arrow = diffPct > 0 ? '↑' : diffPct < 0 ? '↓' : '→';
  return (
    <div className="rounded-btn border border-[#E6E3DC] px-2.5 py-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-tag font-semibold">{label}</span>
        <span className={`rounded-pill border px-2 py-0.5 text-tag font-semibold ${chip}`}>
          {arrow} {Math.abs(diffPct).toFixed(1)}% · {text}
        </span>
      </div>
      <p className="mt-0.5 font-mono text-tag text-ink-soft">
        {first.toFixed(1)} → {second.toFixed(1)}
        <span className="ml-2 font-sans text-ink-muted">
          前半段 {firstRange[0]} ~ {firstRange[1]} · 后半段 {secondRange[0]} ~ {secondRange[1]}
        </span>
      </p>
    </div>
  );
}

const NO_TREND = (
  <div className="flex h-full items-center text-tag text-ink-muted">有效点不足 2 个，不画趋势</div>
);

/** 概览卡面积折线：缺口处断开，不跨缺失日连线；纵轴按本周期最小值到最大值铺满。 */
export function AreaSpark({
  points,
  color,
}: {
  points: (number | null)[];
  color: string;
}) {
  const W = 200;
  const H = 44;
  const pad = 4;
  const vals = points.filter((v): v is number => v != null);
  if (vals.length < 2) return NO_TREND;

  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const n = points.length;
  const x = (i: number) => pad + (i / Math.max(1, n - 1)) * (W - pad * 2);
  const y = (v: number) => H - pad - ((v - min) / span) * (H - pad * 2);

  const segs: { i: number; v: number }[][] = [];
  let cur: { i: number; v: number }[] = [];
  points.forEach((v, i) => {
    if (v == null) {
      if (cur.length) segs.push(cur);
      cur = [];
    } else {
      cur.push({ i, v });
    }
  });
  if (cur.length) segs.push(cur);
  const last = segs[segs.length - 1][segs[segs.length - 1].length - 1];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      {segs.map((seg, si) => {
        if (seg.length < 2) return null;
        const line = seg.map((p) => `${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
        const area =
          `M${x(seg[0].i).toFixed(1)},${H} ` +
          seg.map((p) => `L${x(p.i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ') +
          ` L${x(seg[seg.length - 1].i).toFixed(1)},${H} Z`;
        return (
          <g key={si}>
            <path d={area} fill={color} fillOpacity={0.14} />
            <polyline
              points={line}
              fill="none"
              stroke={color}
              strokeWidth={1.8}
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}
      <circle cx={x(last.i)} cy={y(last.v)} r={2.4} fill={color} />
    </svg>
  );
}

/** 概览卡柱状：一律从 0 起画（不截断纵轴）；缺失日只画一条浅灰底线。 */
export function BarSpark({ points, color }: { points: (number | null)[]; color: string }) {
  const vals = points.filter((v): v is number => v != null);
  if (vals.length < 2) return NO_TREND;

  const max = Math.max(...vals) || 1;
  let lastValid = -1;
  points.forEach((v, i) => {
    if (v != null) lastValid = i;
  });

  return (
    <div className="flex h-full w-full items-end gap-[2px]" aria-hidden="true">
      {points.map((v, i) =>
        v == null ? (
          <span key={i} className="h-[2px] flex-1 rounded-t-[1px] bg-slate-200" />
        ) : (
          <span
            key={i}
            className="flex-1 rounded-t-[2px]"
            style={{
              height: `${Math.max(4, (v / max) * 100)}%`,
              backgroundColor: color,
              opacity: i === lastValid ? 1 : 0.5,
            }}
          />
        ),
      )}
    </div>
  );
}
