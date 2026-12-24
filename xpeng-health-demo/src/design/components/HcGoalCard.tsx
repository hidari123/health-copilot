import type { WatchPersonReport } from '../../types/watchReport';
import {
  goalAchievements,
  goalPctText,
  goalTone,
  type GoalSpec,
} from '../../engine/goalAchievement';

/**
 * 目标值的显示格式。
 *
 * ⚠️ 睡眠时长在 daily 里是**分钟**，但目标（DailySleepGoal=480）也是分钟。
 *    这里统一换算成小时显示，跟报告里其他地方一致（其余维度都用小时）。
 *    锻炼时长是分钟，保持分钟（30 分钟目标比 0.5 小时好读）。
 */
function fmtGoalValue(g: GoalSpec): string {
  if (g.field === 'sleepMin') {
    const h = g.avg / 60;
    return `${h.toFixed(1)} 小时`;
  }
  if (g.field === 'exerciseMin') return `${Math.round(g.avg)} 分钟`;
  if (g.field === 'standHours') return `${g.avg.toFixed(1)} 小时`;
  return `${Math.round(g.avg)} ${g.unit}`;
}

/**
 * 个人目标达成率卡。
 *
 * ⚠️ 目标值是**用户自己设的**，不是医学推荐值 ——
 *   所以这里只作个人纵向参考，**不参与维度计分**（跟「平台专有指标」同级别）。
 *   界面上必须写明这一点，否则用户会把它当成「健康达标线」。
 *
 * ⚠️ 也没有目标字段的人（E/F/G/C）不显示这张卡 ——
 *   他们的导出包里没有目标记录，不能编。
 */
export function HcGoalCard({
  person,
  code,
  isDark,
}: {
  person: WatchPersonReport;
  code: string;
  isDark: boolean;
}) {
  const goals = goalAchievements(person, code);
  if (goals.length === 0) return null;

  const line = isDark ? 'text-hc-d-ink-soft' : 'text-ink-soft';
  const mute = isDark ? 'text-hc-d-ink-mute' : 'text-ink-muted';

  const TONE_COLOR = {
    ok: isDark ? '#4DA3E8' : '#1D6EA5',
    notice: isDark ? '#E8B04B' : '#A85B05',
    attention: isDark ? '#F07188' : '#C4314E',
  } as const;
  const TONE_BG = {
    ok: isDark ? 'bg-hc-d-brand-ink/18' : 'bg-hc-brand/12',
    notice: isDark ? 'bg-hc-notice/18' : 'bg-hc-notice/12',
    attention: isDark ? 'bg-hc-risk/18' : 'bg-hc-risk/12',
  } as const;

  return (
    <div
      className={`rounded-[14px] border px-3 py-2.5 ${
        isDark ? 'border-hc-d-line bg-hc-d-sunken/40' : 'border-hc-line bg-hc-sunken/40'
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className={`text-body font-bold ${line}`}>个人目标达成</span>
        <span className={`shrink-0 text-meta ${mute}`}>你自己设的目标</span>
      </div>
      <div className="mt-2 space-y-1.5">
        {goals.map((g) => {
          const tone = goalTone(g.pct);
          return (
            <div key={g.field} className="flex items-center gap-2">
              <span className={`w-16 shrink-0 text-meta ${line}`}>{g.label}</span>
              <div className="min-w-0 flex-1">
                <div
                  className={`h-1.5 w-full overflow-hidden rounded-full ${
                    isDark ? 'bg-slate-700' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className={`h-full rounded-full ${TONE_BG[tone]}`}
                    style={{
                      width: `${Math.min(100, Math.max(3, g.pct))}%`,
                      backgroundColor: TONE_COLOR[tone],
                    }}
                  />
                </div>
                <div className={`mt-0.5 text-meta ${mute}`}>
                  {goalPctText(g.pct)} · 均值 {fmtGoalValue(g)} / 目标 {g.target} {g.unit}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className={`mt-2 text-meta leading-snug ${mute}`}>
        达成率 = 周期均值 ÷ 你设定的目标。目标由你自己设置，不作健康标准。
      </p>
    </div>
  );
}
