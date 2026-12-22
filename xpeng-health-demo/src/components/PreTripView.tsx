import { CloudSun, ShieldCheck } from 'lucide-react';
import type { DemoScenario, ThemeMode } from '../types/health';

interface PreTripViewProps {
  scenario: DemoScenario;
  theme: ThemeMode;
  cabinTempC: number;
}

/**
 * 上车前视图（建议文档 5.4）
 * 不主动打扰；仅在极端天气或有健康风险时给一条环境贴士。
 */
export function PreTripView({ scenario, theme, cabinTempC }: PreTripViewProps) {
  const isDark = theme === 'dark';

  const surface = isDark
    ? 'border-[#2B3A55] bg-[#162033] text-slate-100'
    : 'border-[#E6E3DC] bg-white text-slate-900 shadow-sm';

  return (
    <div className="space-y-4">
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-card border p-3.5 ${surface}`}
      >
        <span className="inline-flex items-center gap-2 rounded-pill bg-[#073A78]/10 px-3 py-1 text-tag font-semibold text-[#073A78] dark:bg-sky-500/15 dark:text-sky-300">
          上车前 · 不主动打扰
        </span>
        <span className="inline-flex items-center gap-1.5 text-tag text-ink-soft">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--cockpit-teal)]" />
          端侧离线 · 数据本地加密
        </span>
      </div>

      <div className={`rounded-card border p-5 ${surface}`}>
        <div className="flex items-center gap-2">
          <CloudSun className="h-5 w-5 text-[var(--cockpit-teal)]" />
          <h2 className="text-title font-bold text-[#073A78] dark:text-white">今日环境贴士</h2>
          <span className="rounded-pill bg-emerald-500/10 px-2.5 py-0.5 text-tag font-semibold text-emerald-700 dark:text-emerald-300">
            {scenario.aqiText}
          </span>
        </div>

        <p className="mt-3 text-body leading-relaxed text-ink-soft">{scenario.weatherTip}</p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-btn bg-[#F7F6F2] px-3 py-2 dark:bg-[#0E1525]">
            <div className="text-tag text-ink-muted">外部天气</div>
            <div className="text-body font-semibold text-slate-900 dark:text-slate-100">
              {scenario.outsideWeather}
            </div>
          </div>
          <div className="rounded-btn bg-[#F7F6F2] px-3 py-2 dark:bg-[#0E1525]">
            <div className="text-tag text-ink-muted">座舱温度</div>
            <div className="font-mono text-body font-semibold text-slate-900 dark:text-slate-100">
              {cabinTempC.toFixed(1)}°C
            </div>
          </div>
        </div>

        <p className="mt-3 text-tag text-ink-muted">
          上车前不推送健康结论；仅在极端天气或存在健康风险时给出这一条环境贴士。
        </p>
      </div>
    </div>
  );
}
