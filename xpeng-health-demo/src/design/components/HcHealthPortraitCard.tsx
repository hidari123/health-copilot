import type { WatchPersonReport } from '../../types/watchReport';
import type { WatchDimStatus } from '../../engine/watchScore';
import {
  HcBodyPortrait,
  REGION_LABELS,
  computeRegions,
  regionFill,
  statusText,
} from './HcBodyPortrait';

/**
 * 健康形象卡 —— 人体轮廓 + 各系统状态图例。
 *
 * ⚠️ 放在「我」页 who 卡里（用户指定的位置）。
 * ⚠️ 颜色 = **真实判定状态**，图例写清楚每个分区对应哪些维度，
 *    免得用户以为这是装饰插画。
 */
export function HcHealthPortraitCard({
  person,
  score,
  isDark,
}: {
  person: WatchPersonReport;
  score: { dims: Array<{ key: string; title: string; status: WatchDimStatus }> };
  isDark: boolean;
}) {
  const regions = computeRegions(score.dims);
  /* 只展示有维度落在上面的分区（arm 没有维度，不画） */
  const shown = regions.filter((r) => r.dims.length > 0);

  const line = isDark ? 'text-hc-d-ink-soft' : 'text-ink-soft';
  const mute = isDark ? 'text-hc-d-ink-mute' : 'text-ink-muted';

  return (
    <div
      className={`rounded-[14px] border px-3 py-2.5 ${
        isDark ? 'border-hc-d-line bg-hc-d-sunken/40' : 'border-hc-line bg-hc-sunken/40'
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className={`text-body font-bold ${line}`}>健康形象</span>
        <span className={`shrink-0 text-meta ${mute}`}>按系统着色</span>
      </div>
      <div className="mt-2 flex items-start gap-3">
        <HcBodyPortrait regions={regions} isDark={isDark} size={96} />
        <ul className="min-w-0 flex-1 space-y-1.5">
          {shown.map((r) => (
            <li key={r.region} className="flex items-start gap-2">
              <span
                aria-hidden
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: regionFill(r.status, isDark) }}
              />
              <span className="min-w-0">
                <span className={`block text-meta font-semibold ${line}`}>
                  {REGION_LABELS[r.region]}
                </span>
                <span className={`block text-meta ${mute}`}>
                  {statusText(r.status)}
                  {r.dims.length > 1 ? ` · ${r.dims.length} 个维度` : ''}
                </span>
              </span>
            </li>
          ))}
          <li className={`pt-1 text-meta leading-snug ${mute}`}>
            {person.dims.filter((d) => d.status === 'missing').length} 个维度无数据，未着色。
          </li>
        </ul>
      </div>
    </div>
  );
}
