import type { WatchPersonReport } from '../../types/watchReport';
import { capabilityTiers, tierTone } from '../../engine/capabilityTiers';

/**
 * 报告能力对比 —— 同一份数据，四档能力。
 *
 * ⚠️ 每一档都用**这个人的真实数据**算，标了数据来源（需求里的「+来源」）。
 * ⚠️ 不是跟别的供应商比 —— 那是小鹏那边自己做的对比。
 */
export function HcCapabilityCompare({
  person,
  isDark,
}: {
  person: WatchPersonReport;
  isDark: boolean;
}) {
  const tiers = capabilityTiers(person);
  const line = isDark ? 'text-hc-d-ink-soft' : 'text-ink-soft';
  const mute = isDark ? 'text-hc-d-ink-mute' : 'text-ink-muted';
  const card = isDark ? 'border-hc-d-line bg-hc-d-card' : 'border-hc-line bg-white';

  const TONE: Record<string, { bar: string; text: string }> = {
    ok: { bar: 'bg-hc-brand', text: isDark ? 'text-hc-d-brand-ink' : 'text-hc-brand-ink' },
    notice: {
      bar: 'bg-hc-notice',
      text: isDark ? 'text-hc-d-ink-soft' : 'text-hc-notice',
    },
    muted: { bar: 'bg-ink-mute/35', text: mute },
  };

  return (
    <section className={`rounded-card border p-4 ${card}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className={`text-verdict font-semibold ${line}`}>同一份数据，四档报告能力</h3>
        <span className={`text-meta ${mute}`}>数据源逐级增加，看报告能多说出什么</span>
      </div>

      <div className="mt-3 space-y-2">
        {tiers.map((t) => {
          const tone = tierTone(t, person.dims.length);
          const tc = TONE[tone];
          return (
            <div
              key={t.key}
              className={`rounded-[14px] border px-3 py-2.5 ${
                isDark ? 'border-hc-d-line bg-hc-d-sunken/35' : 'border-hc-line bg-hc-sunken/40'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 text-meta font-bold ${
                    isDark ? 'bg-hc-d-sunken text-slate-300' : 'bg-white text-ink-soft'
                  }`}
                >
                  {t.key}
                </span>
                <span className={`text-body font-bold ${line}`}>{t.name}</span>
                <span className={`shrink-0 text-meta ${tc.text}`}>
                  {t.key === 'L0' ? '不出总分' : `${t.judged}/${t.dimCount} 维度可判定`}
                </span>
              </div>

              {/* 维度覆盖条 */}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-ink-mute/15 dark:bg-slate-700">
                  <div
                    className={`h-full rounded-full ${tc.bar}`}
                    style={{ width: `${Math.max(2, (t.judged / t.dimCount) * 100)}%` }}
                  />
                </div>
                <span className={`shrink-0 text-meta ${mute}`}>{t.judged} 个维度</span>
              </div>

              {/* 数据来源 */}
              <div className={`mt-1 text-meta leading-relaxed ${mute}`}>
                <span className="font-semibold">来源：</span>
                {t.sources}
              </div>

              {/* 能说什么 / 缺什么 */}
              <div className="mt-1 text-meta leading-relaxed ${line}">{t.boundary}</div>

              {t.concerns.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {t.concerns.map((c) => (
                    <span
                      key={c}
                      className={`rounded-full px-2 py-0.5 text-meta font-medium ${
                        c.includes('需关注')
                          ? isDark
                            ? 'bg-hc-risk/20 text-hc-d-ink-soft'
                            : 'bg-hc-risk-tint text-hc-risk'
                          : isDark
                            ? 'bg-hc-notice/20 text-hc-d-ink-soft'
                            : 'bg-hc-notice-tint text-hc-notice'
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {t.missingDims.length > 0 && (
                <div className={`mt-1 text-meta ${mute}`}>缺：{t.missingDims.join('、')}</div>
              )}
            </div>
          );
        })}
      </div>

      <p className={`mt-2.5 text-meta leading-relaxed ${mute}`}>
        四档用的是同一个人的同一份导出数据，只是可用的数据源不同。 L0 是车端 rPPG 单独能做到的事，L3
        是接上穿戴设备 + 行为日志 + 个人目标后能做到的事。
      </p>
    </section>
  );
}
