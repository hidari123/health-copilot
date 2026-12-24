import type { WatchPersonReport } from '../../types/watchReport';
import { deepSleepStats, estimateAgeBand } from '../../engine/ageEstimate';

/**
 * 估算年龄范围卡。
 *
 * ⚠️ 定位：**粗筛**，不是测量。
 *   · 10 岁一档，不给点估计
 *   · 单信号（深睡占比），误差约 ±10–15 岁
 *   · 数据不足的人显示「数据不足」并说明差多少
 *
 * ⚠️ 叫「估算年龄范围」，**不叫「生物年龄」** ——
 *   生物年龄是临床概念，需要经过验证的算法；这里只是按深睡占比做的粗分档。
 *
 * ⚠️ 界面上必须把它**视觉上弱化**于真实数据：
 *   估算值用虚线/浅底 + 明确的「估算」标签，
 *   免得用户把它当成实测值（这是健康产品最容易出问题的地方）。
 */
export function HcAgeEstimateCard({
  person,
  isDark,
}: {
  person: WatchPersonReport;
  isDark: boolean;
}) {
  const { deepPct, nights } = deepSleepStats(person);
  const est = estimateAgeBand(deepPct, nights);

  const softText = isDark ? 'text-hc-d-ink-mute' : 'text-ink-muted';
  const lineText = isDark ? 'text-hc-d-ink-soft' : 'text-ink-soft';

  if (est.status === 'insufficient') {
    return (
      <div
        className={`rounded-[14px] border border-dashed px-3 py-2.5 ${
          isDark ? 'border-hc-d-line bg-hc-d-sunken/40' : 'border-hc-line bg-hc-sunken/40'
        }`}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className={`text-body font-bold ${lineText}`}>估算年龄范围</span>
          <span className={`shrink-0 text-meta ${softText}`}>数据不足</span>
        </div>
        <p className={`mt-1 text-meta leading-relaxed ${softText}`}>{est.reason}，暂不估算。</p>
      </div>
    );
  }

  return (
    <div
      className={`rounded-[14px] border px-3 py-2.5 ${
        isDark ? 'border-hc-d-line bg-hc-d-sunken/40' : 'border-hc-line bg-hc-sunken/40'
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className={`text-body font-bold ${lineText}`}>估算年龄范围</span>
        <span className={`shrink-0 text-meta ${softText}`}>估算 · 非实测</span>
      </div>
      <div className="mt-1 flex items-baseline gap-2">
        {/* ⚠️ 虚线下边框 = 「这是个估算值」的可视标记 */}
        <span
          className={`border-b border-dashed pb-0.5 text-emph font-bold ${
            isDark ? 'text-hc-d-ink' : 'text-ink'
          }`}
        >
          {est.band!.label}
        </span>
        <span className={`text-meta ${softText}`}>（10 岁一档，粗筛）</span>
      </div>
      <p className={`mt-1 text-meta leading-relaxed ${softText}`}>
        依据：{est.basis}（{est.nights} 夜）。单人纵向参考，不作医学判断。
      </p>
    </div>
  );
}
