/** 页面共用的常量：等级配色、概览卡规格、页签、完整度行、卡片样式。 */
import {
  Activity,
  Droplets,
  Footprints,
  HeartPulse,
  MoonStar,
  Timer,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import type { WatchDailyPoint, WatchGrade } from '../../xpeng-health-demo/src/types/watchReport';

export const GRADE_META: Record<WatchGrade, { label: string; chip: string; ring: string }> = {
  ok: { label: '平稳', chip: 'border-emerald-200 bg-emerald-50 text-emerald-700', ring: '#0D9488' },
  notice: { label: '提示', chip: 'border-sky-200 bg-sky-50 text-sky-700', ring: '#0284C7' },
  attention: { label: '关注', chip: 'border-amber-200 bg-amber-50 text-amber-700', ring: '#D97706' },
  insufficient: {
    label: '数据不足',
    chip: 'border-slate-200 bg-slate-100 text-slate-600',
    ring: '#94A3B8',
  },
};

export interface CardSpec {
  field: keyof WatchDailyPoint;
  label: string;
  unit: string;
  digits: number;
  icon: LucideIcon;
  color: string;
  /** 面积折线 / 柱状（柱状一律从 0 起画） */
  chart: 'area' | 'bar';
  /** 数值旁的换算说明 */
  alt?: (v: number) => string;
}

/** 概览卡优先级：按此顺序取前 5 个有逐日数据的指标。 */
export const CARD_SPECS: CardSpec[] = [
  { field: 'rhr', label: '静息心率', unit: '次/分', digits: 1, icon: HeartPulse, color: '#E11D48', chart: 'area' },
  {
    field: 'sleepMin',
    label: '睡眠时长',
    unit: '分钟',
    digits: 0,
    icon: MoonStar,
    color: '#6366F1',
    chart: 'bar',
    alt: (v) => `≈ ${(v / 60).toFixed(1)} 小时`,
  },
  { field: 'steps', label: '日步数', unit: '步', digits: 0, icon: Footprints, color: '#0D9488', chart: 'bar' },
  { field: 'spo2Avg', label: '平均血氧', unit: '%', digits: 1, icon: Droplets, color: '#0EA5E9', chart: 'bar' },
  { field: 'respRate', label: '呼吸率', unit: '次/分', digits: 1, icon: Wind, color: '#14B8A6', chart: 'area' },
  { field: 'sdnn', label: 'SDNN', unit: 'ms', digits: 1, icon: Activity, color: '#8B5CF6', chart: 'area' },
  { field: 'hrAvg', label: '日均心率', unit: '次/分', digits: 1, icon: HeartPulse, color: '#F43F5E', chart: 'area' },
  { field: 'exerciseMin', label: '锻炼时长', unit: '分钟', digits: 0, icon: Timer, color: '#F59E0B', chart: 'bar' },
  { field: 'spo2Min', label: '最低血氧', unit: '%', digits: 1, icon: Droplets, color: '#0284C7', chart: 'bar' },
];

export const COMPLETENESS_ROWS: { field: keyof WatchDailyPoint; label: string }[] = [
  { field: 'rhr', label: '静息心率' },
  { field: 'hrAvg', label: '日均心率' },
  { field: 'steps', label: '步数' },
  { field: 'sleepMin', label: '睡眠时长' },
  { field: 'spo2Avg', label: '平均血氧' },
  { field: 'spo2Min', label: '最低血氧' },
  { field: 'respRate', label: '呼吸率' },
  { field: 'sdnn', label: 'SDNN' },
  { field: 'exerciseMin', label: '锻炼时长' },
];

/** 左侧页签：概览 / 维度评分 / 指标明细 / 口径与质量，各自独立。 */
export const TABS = [
  { key: 'overview', label: '概览' },
  { key: 'dims', label: '维度评分' },
  { key: 'indicators', label: '指标明细' },
  { key: 'criteria', label: '口径与质量' },
] as const;

export type TabKey = (typeof TABS)[number]['key'];

export const CARD = 'rounded-card border border-[#E6E3DC] bg-white text-slate-900 shadow-sm';
export const SUB = 'text-ink-muted';
