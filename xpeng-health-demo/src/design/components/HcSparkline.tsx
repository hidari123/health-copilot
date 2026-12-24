/**
 * 迷你趋势图（sparkline）。
 *
 * 三个关键手法（都是从参考站的设计里抄的，也是这套图最有价值的部分）：
 *
 * 1. **缺失日画成浅灰柱，不是留空** ——
 *    「有数据但为 0」和「没数据」必须能区分。留空的话，
 *    一条断掉的线既可能是缺数据也可能是真的掉到 0。
 *
 * 2. **缺失段用虚线连接** —— 明确表示「这里没有数据，不是数值突变」。
 *
 * 3. **最后一天用实心圆点强调** —— 最近的状态最重要。
 *
 * 图表类型按指标分：柱状（从 0 起）或面积折线。
 * 颜色用**指标本身的颜色**，不是状态色 —— 状态色只用在徽标和分数上。
 *
 * ⚠️ canvas / SVG 不解析 CSS 变量 —— 颜色一律硬编码 hex。
 */

import { metricChartType, metricColor } from './hcUi';

export interface HcSparklineProps {
  /** 逐日数值，null = 当天无数据 */
  values: (number | null)[];
  /** 指标字段名，决定颜色与图表类型 */
  field: string;
  /** SVG 逻辑宽高（viewBox），实际尺寸由 CSS 控制 */
  width?: number;
  height?: number;
  /** 是否强调最后一天 */
  emphasizeLast?: boolean;
  className?: string;
}

export function HcSparkline({
  values,
  field,
  width = 320,
  height = 34,
  emphasizeLast = true,
  className = '',
}: HcSparklineProps) {
  const color = metricColor(field);
  const type = metricChartType(field);
  const n = values.length;
  if (n === 0) return null;

  const present = values.filter((v): v is number => v != null);
  if (present.length === 0) {
    return (
      <svg className={className} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="无数据">
        <rect x="0" y="2" width={width} height={height - 4} rx="3" fill="#E7E9EC" />
      </svg>
    );
  }

  /* 柱状图 */
  if (type === 'bar') {
    const mx = Math.max(...present);
    const gap = Math.max(1.5, (width / n) * 0.22);
    const bw = width / n - gap;
    return (
      <svg
        className={className}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label="趋势"
      >
        {values.map((v, i) => {
          const x = i * (width / n) + gap / 2;
          if (v == null) {
            return (
              <rect
                key={i}
                x={x}
                y={2}
                width={bw}
                height={height - 4}
                rx="2"
                fill="#E7E9EC"
              />
            );
          }
          /* 柱状一律从 0 起 —— 截断基线会夸大小差异 */
          const bh = Math.max(3, (v / (mx || 1)) * (height - 6));
          const isLast = emphasizeLast && i === n - 1;
          return (
            <rect
              key={i}
              x={x}
              y={height - bh}
              width={bw}
              height={bh}
              rx="2"
              fill={isLast ? color : `${color}B8`}
            />
          );
        })}
      </svg>
    );
  }

  /* 面积折线 */
  const mn = Math.min(...present);
  const rg = Math.max(...present) - mn || 1;
  const bw = width / n;
  const pts: (readonly [number, number] | null)[] = values.map((v, i) => {
    if (v == null) return null;
    const y = height - 4 - ((v - mn) / rg) * (height - 10);
    return [i * bw + bw / 2, y] as const;
  });

  /* 按连续段切分 */
  const segs: (readonly [number, number][])[] = [];
  let cur: (readonly [number, number])[] = [];
  for (const p of pts) {
    if (p) cur.push(p);
    else if (cur.length) {
      segs.push(cur);
      cur = [];
    }
  }
  if (cur.length) segs.push(cur);

  const last = pts[pts.length - 1];

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="趋势"
    >
      {/* 缺失日灰柱 */}
      {values.map((v, i) =>
        v == null ? (
          <rect
            key={i}
            x={i * bw + bw * 0.2}
            y={2}
            width={bw * 0.6}
            height={height - 4}
            rx="2"
            fill="#E7E9EC"
          />
        ) : null,
      )}
      {/* 面积 + 折线 */}
      {segs.map((sg, si) => {
        const d = sg.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
        const area = `${d} L${sg[sg.length - 1][0].toFixed(1)} ${height} L${sg[0][0].toFixed(1)} ${height} Z`;
        return (
          <g key={si}>
            <path d={area} fill={color} opacity="0.1" />
            <path
              d={d}
              fill="none"
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      {/* 缺失段虚线连接 */}
      {segs.map((sg, si) => {
        if (si >= segs.length - 1) return null;
        const a = sg[sg.length - 1];
        const b = segs[si + 1][0];
        return (
          <path
            key={`d${si}`}
            d={`M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}`}
            fill="none"
            stroke={color}
            strokeWidth="1.6"
            strokeDasharray="3 3"
            opacity="0.55"
          />
        );
      })}
      {/* 最后一天强调 */}
      {emphasizeLast && last && (
        <circle cx={last[0].toFixed(1)} cy={last[1].toFixed(1)} r="4" fill={color} />
      )}
    </svg>
  );
}
