import { Info } from 'lucide-react';
import { DemoOnly } from '../design/ReviewMode';
import type { ThemeMode } from '../types/health';

interface CarDemoBannerProps {
  subjectLabel: string;
  /** true = 主驾演示视角（本页就是它的数据） */
  isDemo: boolean;
  theme: ThemeMode;
  onOpenHealthReport?: () => void;
}

/**
 * 车端页面统一横幅：说明当前视角与本页数据的关系。
 * 受试者没有车端行程数据 → 明确标注本页为主驾（演示乘员）的车端能力演示；
 * 主驾演示视角 → 标注本页为演示数据。
 *
 * 整条横幅都属于「产品/演示说明」—— 真实数据接入后不该出现在用户面前，
 * 所以只���评审模式下渲染（DemoOnly）。
 */
export function CarDemoBanner({
  subjectLabel,
  isDemo,
  theme,
  onOpenHealthReport,
}: CarDemoBannerProps) {
  const isDark = theme === 'dark';
  return (
    <DemoOnly>
      <div
        className={`mb-3 flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2 text-note leading-relaxed ${
          isDark
            ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
            : 'border-amber-300 bg-amber-50 text-amber-800'
        }`}
      >
        <Info className="h-3.5 w-3.5 shrink-0" />
        <span className="min-w-0 flex-1">
          {isDemo ? (
            <>
              当前视角：{subjectLabel}。本页为车端能力演示，
              <strong className="font-semibold">数据为演示数据</strong>。
            </>
          ) : (
            <>
              当前视角：{subjectLabel}
              。该对象暂无车端行程数据，本页为主驾（演示乘员）的车端能力演示，
              <strong className="font-semibold">数据非该对象实测</strong>。
            </>
          )}
        </span>
        {onOpenHealthReport && (
          <button
            type="button"
            onClick={onOpenHealthReport}
            className={`shrink-0 rounded-lg border px-2.5 py-1 text-note font-semibold transition ${
              isDark
                ? 'border-amber-500/50 text-amber-200 hover:bg-amber-900/40'
                : 'border-amber-400 text-amber-900 hover:bg-amber-100'
            }`}
          >
            查看健康报告
          </button>
        )}
      </div>
    </DemoOnly>
  );
}
