import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import type { DualTrackScoreBreakdown, ThemeMode } from '../types/health';

interface ScoreChainCardProps {
  score: DualTrackScoreBreakdown;
  theme: ThemeMode;
  defaultOpen?: boolean;
}

/**
 * 评分链路（建议文档 4.3）
 * 评分环已移出首屏：环需要 2–3 秒理解，超出驾驶视线预算，且强化「打分」心理。
 * 完整链路 S_base → α·Clip(R_adv) → S_total 折叠在此，默认收起，停车后查看。
 */
export function ScoreChainCard({ score, theme, defaultOpen = false }: ScoreChainCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const isDark = theme === 'dark';

  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringPct = score.finalScore !== null ? score.finalScore / 100 : score.baselineDays / 7;
  const ringOffset = ringCircumference * (1 - Math.max(0.05, Math.min(1, ringPct)));
  const ringStroke =
    score.finalScore === null
      ? '#0D9488'
      : score.finalScore >= 85
        ? '#0D9488'
        : score.finalScore >= 78
          ? '#073A78'
          : '#D97706';

  const surface = isDark
    ? 'border-[#2B3A55] bg-[#162033] text-slate-100'
    : 'border-[#E6E3DC] bg-white text-slate-900 shadow-sm';

  return (
    <section className={`rounded-card border ${surface}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 p-4 text-left"
      >
        <div>
          <h3 className="text-body font-bold text-[#073A78] dark:text-white">
            评分链路（停车后查看）
          </h3>
          <p className="mt-0.5 text-tag text-ink-muted">
            骨架分 → 穿戴残差修正 → 终分；评分仅作趋势参考，不作诊断依据
          </p>
        </div>
        {open ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-ink-muted" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-ink-muted" />
        )}
      </button>

      {open && (
        <div className="border-t border-[#E6E3DC] p-4 dark:border-[#2B3A55]">
          <div className="flex flex-wrap items-center gap-6">
            <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
              <svg className="h-36 w-36 -rotate-90" viewBox="0 0 132 132">
                <circle
                  cx="66"
                  cy="66"
                  r={ringRadius}
                  fill="none"
                  stroke={isDark ? '#2B3A55' : '#E6E3DC'}
                  strokeWidth="10"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={ringRadius}
                  fill="none"
                  stroke={ringStroke}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {score.isColdStartBuilding ? (
                  <>
                    <span className="text-tag font-semibold text-[var(--cockpit-teal)]">
                      基线建立中
                    </span>
                    <span className="mt-0.5 font-mono text-value font-bold text-[#073A78] dark:text-white">
                      {score.baselineDays}/7
                    </span>
                    <span className="text-tag text-ink-muted">已累计天数</span>
                  </>
                ) : (
                  <>
                    <span className="text-tag text-ink-muted">综合健康分</span>
                    <AnimatedNumber
                      value={score.finalScore ?? 0}
                      className="font-mono text-hero font-bold text-[#073A78] dark:text-white"
                    />
                    <span className="text-tag font-semibold text-[var(--cockpit-teal)]">
                      {score.finalScore !== null && score.finalScore >= 90
                        ? '稳态优良'
                        : score.finalScore !== null && score.finalScore >= 85
                          ? '稳态良好'
                          : score.finalScore !== null && score.finalScore >= 78
                            ? '轻度负荷'
                            : '建议关注'}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="rounded-btn border border-[#E6E3DC] px-3 py-2 dark:border-[#2B3A55]">
                  <div className="text-tag text-ink-muted">核心骨架分 S_base</div>
                  <div className="font-mono text-value font-bold text-[#073A78] dark:text-white">
                    {score.baseSkeletonScore ?? '--'}
                  </div>
                  <div className="text-tag text-ink-muted">车端恒定锚点</div>
                </div>
                <div className="rounded-btn border border-[#E6E3DC] px-3 py-2 dark:border-[#2B3A55]">
                  <div className="text-tag text-ink-muted">进阶修正 α·Clip(R_adv)</div>
                  <div className="font-mono text-value font-bold text-[var(--cockpit-teal)]">
                    {score.effectiveWatchDelta >= 0 ? '+' : ''}
                    {score.effectiveWatchDelta.toFixed(1)}
                  </div>
                  <div className="text-tag text-ink-muted">
                    α={score.alphaConfidence.toFixed(2)}
                  </div>
                </div>
                <div className="rounded-btn border border-[#E6E3DC] px-3 py-2 dark:border-[#2B3A55]">
                  <div className="text-tag text-ink-muted">终分 S_total</div>
                  <div className="font-mono text-value font-bold text-[#073A78] dark:text-white">
                    {score.finalScore ?? '--'}
                  </div>
                  <div className="text-tag text-ink-muted">Clamp(0, 100)</div>
                </div>
              </div>

              <p className="text-note leading-relaxed text-ink-soft">
                评分是跨人群常模的量化结果，而本产品的核心叙事是个人纵向对比。完整链路同步展示在右侧「工程透视」面板中。
              </p>
            </div>
          </div>

          {score.baseComponents.length > 0 && (
            <div className="mt-4 space-y-1.5">
              <h4 className="text-note font-semibold text-ink-soft">骨架分构成</h4>
              {score.baseComponents.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 rounded-btn bg-[#F7F6F2] px-3 py-2 dark:bg-[#0E1525]"
                >
                  <span className="text-note text-ink-soft">
                    {item.label}（权重 {item.weight}）
                  </span>
                  <span className="font-mono text-body font-semibold text-[#073A78] dark:text-white">
                    {item.score}
                  </span>
                  <span className="w-full text-tag text-ink-muted">{item.detail}</span>
                </div>
              ))}
            </div>
          )}

          {score.residualReasons.length > 0 && (
            <div className="mt-4 space-y-1.5">
              <h4 className="text-note font-semibold text-ink-soft">穿戴残差修正来源</h4>
              {score.residualReasons.map((reason) => (
                <div
                  key={reason.factor}
                  className="flex flex-wrap items-baseline justify-between gap-2 rounded-btn bg-[#F7F6F2] px-3 py-2 dark:bg-[#0E1525]"
                >
                  <span className="text-note text-ink-soft">{reason.factor}</span>
                  <span className="font-mono text-body font-semibold text-[var(--cockpit-teal)]">
                    {reason.delta >= 0 ? '+' : ''}
                    {reason.delta}
                  </span>
                  <span className="w-full text-tag text-ink-muted">{reason.detail}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
