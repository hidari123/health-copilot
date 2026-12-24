/**
 * 画布色板 —— canvas / ECharts 专用。
 *
 * ⚠️ **为什么不能直接用 CSS 变量**：
 * canvas 2D 的 `fillStyle` / `strokeStyle` 不解析 CSS 变量。
 * 实测（probe-canvas-var.js）：
 *   fillStyle = '#1D6EA5'              → rgba(29,110,165,255)  ✓
 *   fillStyle = 'var(--hc-brand)'      → rgba(0,0,0,255)       ✗ 黑色（非法值被忽略）
 *   fillStyle = 'color-mix(...)'       → rgba(30,110,165,128)  ✓
 *
 * 非法值会被静默忽略并**保留上一次的绘制颜色** —— 所以图表会渲染成黑色，
 * 而且不报任何错。ECharts 的 canvas 渲染器同理。
 *
 * 所以：凡是要进 canvas 的颜色，一律从这里取**硬编码 hex**，
 * 按主题（浅/深）切换时用对应的那一套。
 *
 * 数值与 index.css 里的 `--hc-*` token 一一对应，改色板时两边同步。
 */

/** 浅色主题（画布 / 卡片 / 描边 / 文字 / 语义 / 数据）
 *  ⚠️ 这些是**硬编码 hex** —— canvas 2D 不解析 CSS 变量，
 *     写 var(--hc-brand) 会被静默忽略并保留上一次的颜色（→ 图表全黑）。
 *     改 index.css 里的 --hc-* 时必须同步改这里。 */
export const CANVAS_LIGHT = {
  canvas: '#EAF4F7',
  card: '#FFFFFF',
  sunken: '#DFEAEF',
  line: '#D6E5EA',

  ink: '#1A1A1A',
  inkSoft: '#5A5A5A',
  inkMid: '#555F66',
  inkMute: '#6E6E6E',

  brand: '#0B7A6E',
  brandBlue: '#0D9488',
  brandInk: '#0B7A6E',
  brandTint: '#E3F2F0',

  vital: '#0B7A6E',
  notice: '#A85B05',
  risk: '#C4314E',

  data1: '#0D9488',
  data2: '#2568C1',
  data3: '#7B6FE8',

  violetDecor: '#7B6FE8',

  /* 指标色 —— 趋势图按指标分色，状态色只用在徽标和分数上，两者不混 */
  metric: {
    rhr: '#E11D48',
    hrAvg: '#F43F5E',
    sleepMin: '#6366F1',
    steps: '#0D9488',
    spo2Avg: '#0EA5E9',
    spo2Min: '#0284C7',
    respRate: '#14B8A6',
    sdnn: '#8B5CF6',
    hrvMs: '#8B5CF6',
    exerciseMin: '#F59E0B',
    recovery: '#0EA5E9',
    strain: '#F59E0B',
    vitality: '#14B8A6',
    daylightMin: '#F59E0B',
  },
} as const;

/** 深色主题 */
export const CANVAS_DARK = {
  canvas: '#0A0E14',
  card: '#161B24',
  sunken: '#0B0F16',
  line: '#2B3949',

  ink: '#F2F5F9',
  inkSoft: '#C3CBD8',
  inkMid: '#A6B0C0',
  inkMute: '#8B97A8',

  brand: '#2DD4BF',
  brandBlue: '#14B8A6',
  brandInk: '#5EEAD4',
  brandTint: '#123430',

  vital: '#2DD4BF',
  notice: '#FBBF24',
  risk: '#F87171',

  data1: '#14B8A6',
  data2: '#5B8DEF',
  data3: '#A78BFA',

  violetDecor: '#A78BFA',

  metric: {
    rhr: '#FB7185',
    hrAvg: '#FDA4AF',
    sleepMin: '#818CF8',
    steps: '#2DD4BF',
    spo2Avg: '#38BDF8',
    spo2Min: '#0EA5E9',
    respRate: '#5EEAD4',
    sdnn: '#A78BFA',
    hrvMs: '#A78BFA',
    exerciseMin: '#FBBF24',
    recovery: '#38BDF8',
    strain: '#FBBF24',
    vitality: '#5EEAD4',
    daylightMin: '#FBBF24',
  },
} as const;

export type CanvasPalette = {
  canvas: string;
  card: string;
  sunken: string;
  line: string;
  ink: string;
  inkSoft: string;
  inkMid: string;
  inkMute: string;
  brand: string;
  brandBlue: string;
  brandInk: string;
  brandTint: string;
  vital: string;
  notice: string;
  risk: string;
  data1: string;
  data2: string;
  data3: string;
  violetDecor: string;
  metric: Record<string, string>;
};

/** 按主题取色板 */
export function canvasPalette(isDark: boolean): CanvasPalette {
  return isDark ? CANVAS_DARK : CANVAS_LIGHT;
}

/**
 * 指标色 —— 趋势图按指标本身的颜色，不按维度状态色。
 *
 * ⚠️ 状态色（好/注意/差）只用在徽标和分数上，**两者不混**。
 * 混了就会出现「100 分的维度也是橙的」这种看着别扭的结果。
 */
export function metricColor(field: string | undefined | null, fallback: string): string {
  if (!field) return fallback;
  const p = canvasPalette(false);
  return p.metric[field] ?? fallback;
}

/**
 * 带透明度的色值 —— canvas 支持 color-mix()（实测有效），
 * 但为了兼容性更好，这里直接给出 rgba 字面量。
 */
export function alpha(hex: string, pct: number): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${pct / 100})`;
}

/**
 * ECharts 常用的颜色角色 —— 一次取齐，避免各处散落字面量。
 *
 * 用法：
 *   const c = chartColors(isDark);
 *   option = { axisLabel: { color: c.text }, ... }
 */
export interface ChartColors {
  /** 卡片底（tooltip 背景） */
  card: string;
  /** 卡片描边（tooltip 边框） */
  line: string;
  /** 网格线 / 轴线 */
  grid: string;
  /** 轴标签 / 次要文字 */
  text: string;
  /** 主文字 */
  ink: string;
  /** 主色（数据线 1） */
  brand: string;
  /** 数据色 1（青） */
  data1: string;
  /** 数据色 2（蓝） */
  data2: string;
  /** 数据色 3（紫，装饰） */
  data3: string;
  /** 需关注（橙） */
  notice: string;
  /** 风险（红） */
  risk: string;
  /** 轨道底色（进度条未填充部分） */
  track: string;
}

export function chartColors(isDark: boolean): ChartColors {
  const p = canvasPalette(isDark);
  return {
    card: p.card,
    line: p.line,
    grid: p.sunken,
    text: p.inkMute,
    ink: p.ink,
    brand: p.brand,
    data1: p.data1,
    data2: p.data2,
    data3: p.data3,
    notice: p.notice,
    risk: p.risk,
    track: p.sunken,
  };
}
