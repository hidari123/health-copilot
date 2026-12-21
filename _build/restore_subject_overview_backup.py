# -*- coding: utf-8 -*-
"""把 SubjectOverviewPage.tsx 还原成「本轮可视化改动之前」的版本，写入 _build/backup 作为改动前备份。"""
import io

src = r'D:\桌面\HealthCopilot_V1_80a44f0\xpeng-health-demo\src\components\SubjectOverviewPage.tsx'
dst = r'D:\桌面\HealthCopilot_V1_80a44f0\_build\backup\xpeng-health-demo_src_components_SubjectOverviewPage.tsx_BEFORE_VISUALS_20261220'

s = io.open(src, encoding='utf-8').read()

# A. imports
a_new = """import {
  CoachAvatar,
  CompletenessGrid,
  MiniTrend,
  ScoreRing,
  type CompletenessRow,
} from './ReportVisuals';
import { CROSS_SOURCE_ROWS, fieldSource } from '../data/watchSources';
import { DIM_WEIGHTS, buildPersonScore } from '../engine/watchScore';"""
a_old = """import { CoachAvatar, ScoreRing } from './ReportVisuals';
import { CROSS_SOURCE_ROWS, fieldSource } from '../data/watchSources';
import { DIM_WEIGHTS, buildPersonScore, personalBand } from '../engine/watchScore';"""
assert a_new in s
s = s.replace(a_new, a_old)

# B. fmt + COMPLETENESS_ROWS -> fmt + Sparkline
b_new = """/** 逐日完整度热力条的行（整行浅灰 = 本次未接入）。 */
const COMPLETENESS_ROWS: CompletenessRow[] = [
  { field: 'rhr', label: '静息心率' },
  { field: 'hrAvg', label: '日均心率' },
  { field: 'steps', label: '步数' },
  { field: 'sleepMin', label: '睡眠时长' },
  { field: 'spo2Avg', label: '平均血氧' },
  { field: 'spo2Min', label: '最低血氧' },
  { field: 'respRate', label: '呼吸率' },
  { field: 'sdnn', label: 'SDNN' },
  { field: 'exerciseMin', label: '锻炼时长' },
];"""
b_old = """/** 迷你趋势线：折线 + 个人周期参考带（P25–P75）。纯 SVG，无外部依赖。 */
function Sparkline({
  values,
  color,
  bandColor,
  height = 34,
}: {
  values: number[];
  color: string;
  bandColor: string;
  height?: number;
}) {
  const band = personalBand(values);
  const w = 120;
  const pad = 3;
  if (values.length < 2) return null;
  const min = Math.min(...values, band ? band.p25 : Infinity);
  const max = Math.max(...values, band ? band.p75 : -Infinity);
  const span = max - min || 1;
  const y = (v: number) => height - pad - ((v - min) / span) * (height - pad * 2);
  const x = (i: number) => pad + (i / (values.length - 1)) * (w - pad * 2);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return (
    <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`} className="shrink-0" aria-hidden="true">
      {band && (
        <rect
          x={0}
          y={y(band.p75)}
          width={w}
          height={Math.max(1, y(band.p25) - y(band.p75))}
          fill={bandColor}
          opacity={0.16}
        />
      )}
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}"""
assert b_new in s
s = s.replace(b_new, b_old)

# C. MiniTrend -> Sparkline
c_new = '<MiniTrend values={series} color={grade.ring} bandColor={bandColor} />'
c_old = '<Sparkline values={series} color={grade.ring} bandColor={bandColor} />'
assert c_new in s
s = s.replace(c_new, c_old)

# D. 数据边界里的完整度块
d_new = """        <div className="mt-3">
          <div className="text-xs font-semibold">逐日数据完整度</div>
          <p className={`mt-0.5 text-[11px] ${subText}`}>
            一格一天；整行浅灰表示该指标本次未接入
          </p>
          <div className="mt-2">
            <CompletenessGrid daily={person.daily} rows={COMPLETENESS_ROWS} isDark={isDark} />
          </div>
        </div>
        <ul className={`mt-3 space-y-1 text-[11px] leading-relaxed ${subText}`}>"""
d_old = """        <ul className={`mt-2 space-y-1 text-[11px] leading-relaxed ${subText}`}>"""
assert d_new in s
s = s.replace(d_new, d_old)

io.open(dst, 'w', encoding='utf-8', newline='').write(s)
print('backup written:', dst, len(s))
