import type { WatchDimStatus } from '../../engine/watchScore';

/**
 * 健康形象 —— 人体轮廓 + 各系统分区着色。
 *
 * ⚠️ 为什么不是头像：
 *   7 个人的导出包里**都没有头像数据**（Icon 字段全空，
 *   Apple Health 导出根本不含 profile，小米导出里 Icon 也是空的）。
 *   但「形象」不一定非得是照片 ——
 *   这里做的是**数据驱动的身体画像**：
 *   人体轮廓上标出 6 个系统分区，哪个系统亮红灯一眼就能看出来。
 *
 * ⚠️ 颜色 = 该维度**真实判定状态**，不是装饰色：
 *   好（蓝）/ 需留意（橙）/ 需关注（红）/ 无数据（灰）
 *   图形对象对比度 ≥ 3:1（WCAG AA）。
 *
 * ⚠️ 不用「生物年龄」之类概念 —— 这里只是把**已判定的维度**画在对应位置。
 */

export type BodyRegion = 'head' | 'chest' | 'arm' | 'leg' | 'belly';

/** 维度 key → 身体分区 */
export const DIM_REGION: Record<string, BodyRegion> = {
  sleep: 'head',
  cardio: 'chest',
  respiration: 'chest',
  spo2: 'chest',
  stress: 'belly',
  temp: 'head',
  hrv: 'chest',
  activity: 'leg',
};

/** 分区 → 该分区涉及的维度（用于图例） */
export const REGION_LABELS: Record<BodyRegion, string> = {
  head: '睡眠 / 体温',
  chest: '心率 / 呼吸 / 血氧 / 自主神经',
  belly: '压力',
  arm: '手臂',
  leg: '活动与运动',
};

export interface RegionStatus {
  region: BodyRegion;
  /** 该分区里最严重的维度状态 */
  status: WatchDimStatus;
  /** 该分区涉及的维度标题（用于 tooltip） */
  dims: string[];
}

const STATUS_FILL: Record<string, string> = {
  ok: '#1D6EA5',
  notice: '#A85B05',
  attention: '#C4314E',
  missing: '#8A9099',
  not_judged: '#8A9099',
  insufficient: '#8A9099',
};

const STATUS_FILL_DARK: Record<string, string> = {
  ok: '#4DA3E8',
  notice: '#E8B04B',
  attention: '#F07188',
  missing: '#7A828C',
  not_judged: '#7A828C',
  insufficient: '#7A828C',
};

const STATUS_TEXT: Record<string, string> = {
  ok: '在常见区间',
  notice: '需留意',
  attention: '需关注',
  missing: '无数据',
  not_judged: '不判定',
  insufficient: '数据不足',
};

/**
 * 从维度列表算出各分区的状态。
 *
 * ⚠️ 一个分区可能有多个维度（胸部分心血管/呼吸/血氧/自主神经）——
 *    取**最严重**的那个来着色。这跟报告页的状态口径一致
 *    （同一个分区的不同维度不会给出矛盾的整体印象）。
 */
export function computeRegions(
  dims: Array<{ key: string; title: string; status: WatchDimStatus }>,
): RegionStatus[] {
  const order: BodyRegion[] = ['head', 'chest', 'belly', 'arm', 'leg'];
  const RANK: Record<string, number> = {
    attention: 4,
    notice: 3,
    ok: 2,
    insufficient: 1,
    not_judged: 1,
    missing: 0,
  };
  const map = new Map<BodyRegion, RegionStatus>();
  for (const r of order) {
    map.set(r, { region: r, status: 'missing', dims: [] });
  }
  for (const d of dims) {
    const region = DIM_REGION[d.key];
    if (!region) continue;
    const cur = map.get(region)!;
    cur.dims.push(d.title);
    if (RANK[d.status] > RANK[cur.status]) cur.status = d.status;
  }
  /* 没分配到任何维度的分区（arm）标成 missing，不参与着色 */
  return order.map((r) => map.get(r)!);
}

export function regionFill(status: WatchDimStatus, isDark: boolean): string {
  return (isDark ? STATUS_FILL_DARK : STATUS_FILL)[status] ?? '#8A9099';
}

export function statusText(status: WatchDimStatus): string {
  return STATUS_TEXT[status] ?? '无数据';
}

/**
 * 人体轮廓 SVG。
 *
 * 尺寸 120×260（竖版人像）。分区用**填充块**，不是描边 ——
 * 填充块面积大，颜色对比更明显，缩小到手机屏也能看清。
 */
export function HcBodyPortrait({
  regions,
  isDark,
  size = 120,
}: {
  regions: RegionStatus[];
  isDark: boolean;
  size?: number;
}) {
  const fillOf = (r: BodyRegion) => {
    const s = regions.find((x) => x.region === r);
    return regionFill(s?.status ?? 'missing', isDark);
  };
  const head = fillOf('head');
  const chest = fillOf('chest');
  const belly = fillOf('belly');
  const leg = fillOf('leg');
  const arm = fillOf('arm');
  const outline = isDark ? '#3A4654' : '#C3CFDB';

  const H = Math.round((size * 260) / 120);
  return (
    <svg
      width={size}
      height={H}
      viewBox="0 0 120 260"
      role="img"
      aria-label="健康形象：各身体系统的数据状态"
      className="shrink-0"
    >
      {/* 头 —— 睡眠 / 体温 */}
      <circle cx="60" cy="26" r="19" fill={head} opacity={head === arm ? 0.35 : 0.92} />
      {/* 颈 */}
      <rect x="54" y="42" width="12" height="10" fill={outline} opacity="0.5" />
      {/* 胸 —— 心率 / 呼吸 / 血氧 / 自主神经 */}
      <path d="M34 52 L86 52 L92 96 L84 112 L36 112 L28 96 Z" fill={chest} opacity="0.9" />
      {/* 腹 —— 压力 */}
      <path d="M36 112 L84 112 L80 140 L40 140 Z" fill={belly} opacity="0.88" />
      {/* 手臂 */}
      <path d="M28 54 L14 60 L12 118 L24 118 L26 68 Z" fill={arm} opacity="0.35" />
      <path d="M92 54 L106 60 L108 118 L96 118 L94 68 Z" fill={arm} opacity="0.35" />
      {/* 腿 —— 活动与运动 */}
      <path d="M40 140 L58 140 L54 210 L42 210 Z" fill={leg} opacity="0.9" />
      <path d="M62 140 L80 140 L78 210 L66 210 Z" fill={leg} opacity="0.9" />
      {/* 脚 */}
      <path d="M40 210 L54 210 L54 232 L36 232 Z" fill={leg} opacity="0.9" />
      <path d="M66 210 L78 210 L84 232 L66 232 Z" fill={leg} opacity="0.9" />
      {/* 描边（让形状在浅色/深色底上都清晰） */}
      <g stroke={outline} strokeWidth="1.6" fill="none" opacity="0.85">
        <circle cx="60" cy="26" r="19" />
        <path d="M34 52 L86 52 L92 96 L84 112 L36 112 L28 96 Z" />
        <path d="M36 112 L84 112 L80 140 L40 140 Z" />
        <path d="M28 54 L14 60 L12 118 L24 118 L26 68 Z" />
        <path d="M92 54 L106 60 L108 118 L96 118 L94 68 Z" />
        <path d="M40 140 L58 140 L54 210 L42 210 Z" />
        <path d="M62 140 L80 140 L78 210 L66 210 Z" />
      </g>
    </svg>
  );
}
