import { useId } from 'react';
import type { ScoreRingProps } from '../types';

/**
 * 总分环。
 *
 * 规则：
 * - value 为 null 时不画环，改画说明 —— 数据不足就不给分，不给「低分」误导。
 * - caption 是口径声明，不允许省略：分数是「个人纵向相对分」，不是健康评级。
 * - ci 为 null 时不显示区间，不编造。
 */
export function ScoreRing({
  value,
  ci = null,
  max = 100,
  level = 'ok',
  caption,
  reason,
  ariaLabel,
  size = 'md',
}: ScoreRingProps) {
  const titleId = useId();
  const R = 52;
  const C = 2 * Math.PI * R;

  const color = {
    ok: 'var(--cockpit-brand)',
    notice: 'var(--cockpit-notice)',
    risk: 'var(--cockpit-risk)',
    neutral: 'var(--cockpit-muted)',
  }[level];

  // 尺寸随容器宽度走：窄容器（手机）用小环，避免整屏只剩一个环；
  // 宽容器（车机）用大环。
  // 'xs' 给车机首屏用 —— 168px 的环会把结论文字挤到只剩两行。
  const ringBox =
    size === 'xs'
      ? 'h-[104px] w-[104px] shrink-0'
      : size === 'sm'
        ? 'h-[120px] w-[120px] shrink-0'
        : 'h-[168px] w-[168px] shrink-0';
  const ringNum = size === 'xs' ? 'text-3xl' : size === 'sm' ? 'text-3xl' : 'text-4xl';

  if (value === null) {
    // ⚠️ 不给总分时**不能把理由塞进圆环**。
    // 圆环是放一个数字的容器，104px 里塞一整句理由会：
    //   1. 把「不给总分」断成「不给总 / 分」
    //   2. 理由文字溢出到环外，压住下方的 caption
    // （实测：环实测 139px，文字外溢，caption 被覆盖）
    //
    // 改成：环里只放「不给总分」四个字（能放下），
    // 理由和口径说明移到环外，与 caption 同级。
    return (
      <div className="flex flex-col items-center gap-2" aria-labelledby={titleId}>
        <div
          className={`hc-stripe flex ${ringBox} items-center justify-center rounded-full border border-[var(--cockpit-border)] text-center`}
          role="img"
          aria-label={ariaLabel ?? '本期不给总分'}
        >
          <div className="text-xs font-semibold leading-tight text-ink-muted">不给总分</div>
        </div>
        {reason && (
          <div className="max-w-[13rem] text-center text-xs leading-[1.5] text-ink-muted">
            {reason}
          </div>
        )}
        <div className="text-center text-xs leading-[1.5] text-ink-muted">{caption}</div>
      </div>
    );
  }

  const ratio = Math.max(0, Math.min(1, value / max));
  const offset = C * (1 - ratio);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`relative ${ringBox}`} role="img" aria-label={ariaLabel}>
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            stroke="var(--cockpit-sunken)"
            strokeWidth="10"
          />
          <circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`${ringNum} font-semibold leading-none tracking-[-0.03em] text-ink`}>
            {value}
          </div>
          {ci && (
            <div className="mt-1.5 font-mono text-xs text-ink-muted">
              {ci[0]} – {ci[1]}
            </div>
          )}
        </div>
      </div>
      <div className="text-center text-xs leading-[1.5] text-ink-muted">{caption}</div>
    </div>
  );
}
