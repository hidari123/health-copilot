/**
 * 第八阶段设计系统 · 组件层。
 *
 * 对应《第八阶段设计方案-全页面.md》第一章。
 * 视觉对齐源码包 `subjects-viz` 的设计系统，但画布改浅蓝绿、主色改 teal。
 *
 * ⚠️ 三条硬约束（实测踩过）：
 *   1. `#2568C1` 不能做白字底色 —— 白字 4.30:1 偏弱。带白字的表面用 `#1D6EA5`（5.49:1）。
 *   2. 辅助文字不能用 `#8A8A8A` —— 仅 3.45:1。用 `#6E6E6E`（5.10:1）。
 *   3. 卡片 vs 画布分离度只有 1.05–1.12 —— 分离靠**阴影 + 细边**，
 *      不靠压暗画布。画布再浅卡片就会「糊」。
 *
 * ⚠️ canvas 2D **不解析 CSS 变量** —— 图表颜色一律从 `canvasPalette` 取硬编码 hex。
 */

import type { ReactNode } from 'react';

/* ══════════════════════════════════════════════════════════════════════
 * 颜色工具
 * ══════════════════════════════════════════════════════════════════════ */

/** 状态 → 配色（与 watchScore.ts 的 STATUS_META 保持一致） */
export type HcStatus = 'ok' | 'notice' | 'attention' | 'not_judged' | 'insufficient' | 'missing';

const STATUS_COLOR: Record<HcStatus, { fg: string; bg: string; label: string }> = {
  /* ⚠️ 「在常见区间」5 字在 20px 下需要 116px，胶囊放不下会折行
     （实测「在常见区 / 间」断成两行）。这里用「常见区间」4 字。 */
  ok: { fg: '#1D6EA5', bg: '#E3EEF7', label: '常见区间' },
  notice: { fg: '#175A8A', bg: '#E7F0F8', label: '提示' },
  attention: { fg: '#A85B05', bg: '#FBF1E3', label: '关注' },
  not_judged: { fg: '#6E6E6E', bg: '#F0F2F4', label: '不判定' },
  insufficient: { fg: '#6E6E6E', bg: '#F0F2F4', label: '数据不足' },
  missing: { fg: '#6E6E6E', bg: '#F0F2F4', label: '无数据' },
};

export function statusColor(s: HcStatus) {
  return STATUS_COLOR[s] ?? STATUS_COLOR.missing;
}

/** 分数 → 配色（按分数区间，不按受试者评级） */
export function scoreColor(score: number | null) {
  if (score == null) return { fg: '#6E6E6E', bg: '#F0F2F4', label: '—' };
  /* ⚠️ 70–89 档用**亮琥珀**而不是深棕 —— 深棕 #A85B05 画 12px 高的条
     看着像「坏了」，而且一条屏上同时出现 3 条深棕条太重。
     条形用亮色、文字用深色（WCAG 要求文字 ≥4.5:1，图形 ≥3:1 即可）。 */
  if (score >= 90) return { fg: '#1D6EA5', bg: '#E3EEF7', label: '常见区间' };
  if (score >= 70) return { fg: '#E8963A', bg: '#FBF1E3', label: '提示' };
  return { fg: '#E11D48', bg: '#FBECEF', label: '关注' };
}

/* ══════════════════════════════════════════════════════════════════════
 * 指标 → 颜色 + 图表类型
 * ══════════════════════════════════════════════════════════════════════ */

/**
 * 指标色 —— 趋势图按**指标本身的颜色**，状态色只用在徽标和分数上，两者不混。
 *
 * ⚠️ 紫色在 SDNN / HRV 上是**数据色**（不是 UI 装饰）。
 *    之前的规则是「紫色仅装饰」，第八阶段放宽到「图表数据色第 2 位」。
 */
export const METRIC_COLOR: Record<string, string> = {
  rhr: '#E11D48',
  hrAvg: '#F43F5E',
  sleepMin: '#5B52E0',
  steps: '#2568C1',
  spo2Avg: '#0284C7',
  spo2Min: '#0E7490',
  respRate: '#0E7490',
  sdnn: '#7C3AED',
  hrvMs: '#7C3AED',
  exerciseMin: '#B45309',
  recovery: '#0284C7',
  strain: '#B45309',
  vitality: '#0E7490',
  daylightMin: '#B45309',
};

/** 柱状图的指标（面积折线的其余） */
export const BAR_METRICS = new Set([
  'sleepMin',
  'steps',
  'spo2Avg',
  'spo2Min',
  'exerciseMin',
  'strain',
  'daylightMin',
]);

export function metricColor(field: string | undefined | null, fallback = '#0D9488'): string {
  if (!field) return fallback;
  return METRIC_COLOR[field] ?? fallback;
}

export function metricChartType(field: string): 'area' | 'bar' {
  return BAR_METRICS.has(field) ? 'bar' : 'area';
}

/* ══════════════════════════════════════════════════════════════════════
 * 数值格式化
 * ══════════════════════════════════════════════════════════════════════ */

/** 按字段取小数位：步数/时长取整，其余 1 位 */
const DIGITS: Record<string, number> = {
  steps: 0,
  sleepMin: 0,
  exerciseMin: 0,
  workoutMin: 0,
  activeKcal: 0,
  daylightMin: 0,
  sleepDebtMin: 0,
  inBedMin: 0,
  deepMin: 0,
  remMin: 0,
  lightMin: 0,
  awakeMin: 0,
  napMin: 0,
  standHours: 0,
  workoutCount: 0,
  rhr: 1,
  hrAvg: 1,
  hrMin: 1,
  hrMax: 1,
  sdnn: 1,
  respRate: 1,
  spo2Avg: 1,
  spo2Min: 1,
  hrvMs: 1,
  recovery: 1,
  strain: 1,
  vitality: 1,
};

export function fmtMetric(field: string, value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  const d = DIGITS[field] ?? 1;
  return value.toFixed(d);
}

/**
 * 睡眠时长的**显示**单位换算：分钟 → 小时。
 *
 * ⚠️ 为什么只在显示层换：
 *   数据里、模型依据里、参考区间（420–540 分钟）都是**分钟**口径 ——
 *   改了那些，「4.7 小时低于 420–540 分钟」这种句子就读不通了。
 *   所以只换**屏幕上那个数字和单位**，依据文字原样保留分钟。
 *
 * 规则：≥ 60 分钟才换算成小时（不足 1 小时还是显示分钟更好读）。
 *
 * @returns 显示值 + 显示单位
 */
export function fmtSleepDuration(value: number | null | undefined): {
  value: string;
  unit: string;
} {
  if (value == null || !Number.isFinite(value)) return { value: '—', unit: '小时' };
  if (Math.abs(value) < 60) return { value: value.toFixed(0), unit: '分钟' };
  /* 保留 1 位小数：284 分钟 → 4.7 小时。 */
  const hours = value / 60;
  return { value: hours.toFixed(1), unit: '小时' };
}

/**
 * 把「静息心率 (bpm)」拆成名称与单位。
 * 指标标签里单位用括号，UI 上单位要小一号、浅一档。
 */
export function splitLabel(label: string): { name: string; unit: string } {
  const m = label.match(/^(.*?)\s*\((.*?)\)\s*$/);
  if (m) return { name: m[1].trim(), unit: m[2].trim() };
  return { name: label.trim(), unit: '' };
}

/**
 * 口径说明归一化 —— 把 note 压成一个短标签（≤9 字），用于指标卡的胶囊。
 *
 * ⚠️ 之前直接 `note.slice(0, 9)` 会把「在成人静息呼吸率常见区间」截成
 *    「在成人静息呼吸率」—— 读起来像半句话。这里按语义归一化。
 */
export function shortNote(note: string | undefined, status: HcStatus): string {
  if (!note) return statusColor(status).label;
  if (/常见区间内|常见参考内|参考内|区间内/.test(note)) return '在常见区间';
  if (/^低于|低于常见|低于成人/.test(note)) return '低于常见区间';
  if (/^高于|高于常见|高于成人/.test(note)) return '高于常见区间';
  if (/无通用参考|无参考区间/.test(note)) return '无通用参考';
  if (/不足|仅\s*\d+\s*天|只有\s*\d+\s*天/.test(note)) return '记录不足';
  return statusColor(status).label;
}

/* ══════════════════════════════════════════════════════════════════════
 * 组件
 * ══════════════════════════════════════════════════════════════════════ */

/** 卡片 —— 白底 + 蓝绿细边 + 柔光（靠阴影分离，不靠压暗画布） */
export function HcCard({
  children,
  className = '',
  as: As = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article';
}) {
  return (
    <As
      className={`rounded-[20px] border border-hc-brand/20 bg-white shadow-card dark:border-hc-d-line dark:bg-hc-d-card ${className}`}
    >
      {children}
    </As>
  );
}

/**
 * 主角卡 —— 白到淡蓝绿的渐变 + 蓝绿柔光。
 * 总览页用它承载「今天最需要知道的 1 件事」。
 */
export function HcHeroCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-hc-brand/25 bg-gradient-to-br from-white via-[#F5FAFC] to-[#FAFCFD] shadow-card dark:border-hc-d-line dark:from-hc-d-card dark:via-hc-d-card dark:to-hc-d-card ${className}`}
    >
      {/* 右上角柔光 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(20,160,170,.15) 0%, rgba(20,160,170,0) 70%)',
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** 状态药丸 */
export function HcStatusPill({
  status,
  label,
  className = '',
}: {
  status: HcStatus;
  label?: string;
  className?: string;
}) {
  const c = statusColor(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-meta font-semibold leading-tight ${className}`}
      style={{ background: c.bg, color: c.fg }}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: c.fg }} />
      {label ?? c.label}
    </span>
  );
}

/** 趋势药丸 —— ↗ / ↘ + 百分比 */
export function HcTrendPill({
  dir,
  pct,
  suffix,
  compact = false,
  tone,
  className = '',
}: {
  dir: 'up' | 'down' | 'flat';
  pct?: number;
  suffix?: string;
  /** 紧凑档：胶囊内边距减半（指标卡里放不下） */
  compact?: boolean;
  /**
   * 颜色覆盖。
   *
   * ⚠️ 默认按**方向**着色（涨=teal、跌=红），这是事实陈述。
   *    但当这个方向**本身没有问题**时（行程心率在个人基线 ±10% 带内
   *    跌了 4.9%），红色会读成「异常」—— 和旁边的「平稳」自相矛盾
   *    （实测：心率变异 51 ms ↘ -4.9% 平稳，红色胶囊像报警）。
   *
   *    所以：调用方判定「这个方向没问题」时传 tone='neutral'，
   *    胶囊变灰，只陈述事实不暗示好坏。
   */
  tone?: 'neutral' | 'up' | 'down';
  className?: string;
}) {
  const arrow = dir === 'up' ? '↗' : dir === 'down' ? '↘' : '→';
  /* 颜色按方向，不按好坏 —— 静息心率上升要结合场景判断，
     统一标红会误导。 */
  const toneColor =
    tone === 'neutral'
      ? { bg: 'rgba(110,110,110,.10)', fg: '#5A5A5A' }
      : tone === 'up'
        ? { bg: 'rgba(37,104,193,.12)', fg: '#1D6EA5' }
        : tone === 'down'
          ? { bg: 'rgba(225,29,72,.11)', fg: '#C4314E' }
          : dir === 'up'
            ? { bg: 'rgba(37,104,193,.12)', fg: '#1D6EA5' }
            : dir === 'down'
              ? { bg: 'rgba(225,29,72,.11)', fg: '#C4314E' }
              : { bg: 'rgba(110,110,110,.10)', fg: '#5A5A5A' };
  /* ⚠️ flat 方向**不显示百分比** —— 「→ -3.4%」自相矛盾
     （箭头说没方向，数字说有方向）。这种情况只给「持平」两个字。 */
  /* ⚠️ **suffix（后半段）不能放进胶囊里** ——
     胶囊是 nowrap 的，「↘ -10.4%　后半段」在 230px 宽的卡片里放不下，
     会溢出压到隔壁卡片上（实测车机 4 张指标卡全部互相重叠）。
     胶囊只放「箭头 + 百分比」，suffix 拆成独立的灰字。 */
  const text =
    dir === 'flat' ? '持平' : pct == null ? '' : `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`;
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      {/* ⚠️ 显式收紧行高 —— `text-meta` 的 line-height 是 1.7（20px→34px），
          在胶囊里会让胶囊高 38px，固定高度的指标卡放不下（实测超 20px）。 */}
      <span
        className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full font-semibold leading-tight ${
          compact ? 'px-2 py-1 text-meta' : 'px-2.5 py-1 text-meta'
        }`}
        style={{ background: toneColor.bg, color: toneColor.fg }}
      >
        <span aria-hidden>{arrow}</span>
        <span className="leading-tight">{text}</span>
      </span>
      {suffix && (
        <span className="shrink-0 whitespace-nowrap text-meta text-ink-muted dark:text-hc-d-ink-mute">
          {suffix}
        </span>
      )}
    </span>
  );
}

/**
 * 维度进度条 —— 报告页用。
 * 状态色只在这里和徽标上出现，不进图表。
 */
export function HcDimensionBar({
  name,
  score,
  status,
  showPill = true,
}: {
  name: string;
  score: number | null;
  status: HcStatus;
  showPill?: boolean;
}) {
  const c = scoreColor(score);
  return (
    /* ⚠️ 行高压到 28px —— 8 个维度要在一屏里比完，
       行高 20px 的槽 + 8px 间距 = 224px，8 行就是 448px，
       车机首屏（483px）根本放不下。
       名称列 128px（「心血管与心率」6 字 × 20px = 120px，实测 96px 会截成「心血管…」）。 */
    <div className="flex items-center gap-2.5">
      <span className="w-32 shrink-0 truncate text-body leading-tight font-medium text-ink-soft dark:text-hc-d-ink-soft">
        {name}
      </span>
      <span className="relative h-3 flex-1 overflow-hidden rounded-[3px] bg-hc-brand/15 dark:bg-hc-d-sunken">
        <span
          className="absolute inset-y-0 left-0 rounded-[3px]"
          style={{ width: `${score ?? 0}%`, background: c.fg }}
        />
      </span>
      <span
        className="w-9 shrink-0 text-right text-body leading-tight font-bold tabular-nums"
        style={{ color: score == null ? '#B0B6BF' : statusColor(status).fg }}
      >
        {score ?? '—'}
      </span>
      {showPill && (
        <span
          className="w-[6.5rem] shrink-0 rounded-full px-2 py-0.5 text-center text-meta leading-tight font-semibold"
          style={{ background: statusColor(status).bg, color: statusColor(status).fg }}
        >
          {statusColor(status).label}
        </span>
      )}
    </div>
  );
}

/**
 * 指标卡 —— 图标 + 大数值 + 单位 + 趋势药丸。
 * 数值用 `tabular-nums` —— 跳数字时不抖动。
 */
export function HcMetricCard({
  field,
  label,
  value,
  unit,
  days,
  trend,
  note,
  onClick,
  className = '',
}: {
  field: string;
  label: string;
  value: number | null;
  unit?: string;
  days?: number;
  trend?: { dir: 'up' | 'down' | 'flat'; pct?: number; suffix?: string };
  note?: string;
  /**
   * 点击跳转（跳到该指标的详情页）。
   *
   * ⚠️ 第八阶段回归修复：旧的 `MetricOverviewCard` 有 `onClick`，
   *    重做成 `HcMetricCard` 时**漏了这个 prop**，
   *    导致总览的 4 张指标卡点不动（用户反馈：「这几个卡片之前可以点击跳转的 现在怎么不行」）。
   *
   *    有 onClick 时渲染成 `<button>`（可聚焦、可回车触发），
   *    没有时保持 `<div>` —— 不给纯展示卡片加无意义的按钮语义。
   */
  onClick?: () => void;
  className?: string;
}) {
  const { name, unit: parsedUnit } = splitLabel(label);
  const u = unit ?? parsedUnit;
  return (
    /* ⚠️ 固定高度 136px —— 内容是 3 行（图标 / 数值 / 底部），
       实测内容高 129–134px（呼吸率那张因为胶囊文案长一点）。
       固定高度的好处：字号变化不会让卡片高度浮动，首屏布局稳定。

       ⚠️ 第八阶段末：140 → 136px。
       总览首屏加了「今日建议」卡，4 张指标卡整体下移。
       ⚠️ **不能用 132px** —— 实测呼吸率那张内容 134px，会被裁掉 4px
       （audit-clip.js 抓到）。136px = 内容上限 134 + 2px 余量。 */
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`flex h-[136px] min-w-0 flex-col overflow-hidden rounded-[20px] border border-hc-brand/20 bg-white p-3 text-left shadow-card transition dark:border-hc-d-line dark:bg-hc-d-card ${
        onClick
          ? 'cursor-pointer hover:border-hc-brand/45 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hc-brand/60'
          : ''
      } ${className}`}
    >
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white ring-1 ring-hc-brand/15 dark:bg-hc-d-sunken dark:ring-hc-d-line">
          <MetricGlyph field={field} size={17} />
        </span>
        <span className="truncate text-meta font-medium leading-tight text-ink-soft dark:text-hc-d-ink-soft">
          {name}
        </span>
      </div>
      {/* ⚠️ 不要用 `mt-auto` —— 它把数值行推到最底部，和底部行叠在一起，
          固定高度下就被裁掉（实测 122px 卡里内容 138px，超 18px）。
          改成固定 margin-top，卡片高度和内容高度就解耦了。 */}
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-number font-bold leading-none tabular-nums tracking-[-0.02em] text-ink dark:text-hc-d-ink">
          {fmtMetric(field, value)}
        </span>
        {u && (
          <span className="text-meta font-medium text-ink-muted dark:text-hc-d-ink-mute">{u}</span>
        )}
      </div>
      {/* ⚠️ 底部一行只放**胶囊 + 天数**。
          「胶囊 + 后半段 + 天数」三样放一行在 230px 宽的卡里放不下，
          会折成两行把卡片撑高、首屏露出不全（实测车机 4 张卡全部超高）。
          「后半段」这种限定词只在**主角卡**上出现（那里空间够），
          指标卡上省掉 —— 趋势的方向和数值已经够表意。 */}
      <div className="mt-1.5 flex min-w-0 items-center gap-1.5">
        {trend ? (
          <HcTrendPill dir={trend.dir} pct={trend.pct} compact />
        ) : note ? (
          <span className="inline-flex shrink-0 items-center rounded-full bg-ink-muted/10 px-2 py-0.5 text-meta font-medium text-ink-soft dark:text-hc-d-ink-soft">
            {shortNote(note, 'ok')}
          </span>
        ) : null}
        {days != null && (
          <span className="shrink-0 whitespace-nowrap text-meta leading-tight text-ink-muted dark:text-hc-d-ink-mute">
            {days} 天
          </span>
        )}
      </div>
    </div>
  );
}

/** 指标图标（内联 SVG，不引 lucide —— 图表/卡片里要能精确控制描边色） */
export function MetricGlyph({ field, size = 18 }: { field: string; size?: number }) {
  const c = metricColor(field);
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: c,
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (field) {
    case 'rhr':
    case 'hrAvg':
      return (
        <svg {...common}>
          <path d="M3 12h4l2-6 4 12 2-6h6" />
        </svg>
      );
    case 'sdnn':
    case 'hrvMs':
      return (
        <svg {...common}>
          <path d="M3 17l5-6 4 4 4-8 5 5" />
        </svg>
      );
    case 'steps':
      return (
        <svg {...common}>
          <path d="M5 20l3-9 3 5 3-11 3 12 2-4" />
        </svg>
      );
    case 'respRate':
      return (
        <svg {...common}>
          <path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0" />
        </svg>
      );
    case 'sleepMin':
      return (
        <svg {...common}>
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        </svg>
      );
    case 'spo2Avg':
    case 'spo2Min':
      return (
        <svg {...common}>
          <path d="M12 3s6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 12 3 12 3z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M6 12h12M9 8v8M15 8v8" />
        </svg>
      );
  }
}

/**
 * 完整度热力条 —— 一行一个指标，格子表示当天有没有数据。
 *
 * ⚠️ 缺失日画成灰格而不是留空 —— 「有数据但为 0」和「没数据」必须能区分。
 */
export function HcCompletenessRow({
  name,
  have,
  total,
}: {
  name: string;
  have: number;
  total: number;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {/* ⚠️ 名称列 64 → 96px —— 「静息心率」4 字 × 20px = 80px，
          64px 会截成「静息…」（实测）。 */}
      <span className="w-24 shrink-0 truncate text-meta text-ink-soft dark:text-hc-d-ink-soft">
        {name}
      </span>
      <span className="flex flex-1 gap-0.5" aria-hidden>
        {Array.from({ length: total }, (_, i) => (
          <i
            key={i}
            className="h-2.5 flex-1 rounded-[2px]"
            style={{ background: i < have ? '#00C2B2' : '#E3E6EA' }}
          />
        ))}
      </span>
      <span className="w-10 shrink-0 text-right text-meta tabular-nums text-ink-muted dark:text-hc-d-ink-mute">
        {have}/{total}
      </span>
    </div>
  );
}
