import { WATCH_WINDOW_LABEL, type WatchWindow } from '../../engine/watchScore';

/**
 * 统计窗口切换器（**屏内**）。
 *
 * ⚠️ 第八阶段末：从外侧产品栏**挪进屏内** —— 用户明确说
 *   「整周期 14天 7天的这种放在首页总分那里 放车机/手机里面
 *     这个是属于用户自己切换的」。
 *
 *   之前放外侧栏是按「产品侧外移」那条规则做的，但那条规则针对的是
 *   **产品功能入口**（导出、打印、选案例）。统计窗口是**用户视角的
 *   内容筛选** —— 跟看总览、看趋势是同一类动作，用户会期望在屏内切换。
 *
 *   形态：**分段控件**（segmented control），不是下拉 ——
 *   三个选项一眼都看得见，不用点开才知道有哪些。
 */
export function HcWindowSwitch({
  value,
  onChange,
  size = 'md',
  className = '',
}: {
  value: WatchWindow;
  onChange: (w: WatchWindow) => void;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const keys = Object.keys(WATCH_WINDOW_LABEL) as WatchWindow[];
  const pad = size === 'sm' ? 'px-2 py-0.5 text-meta' : 'px-2.5 py-1 text-meta';
  return (
    <div
      role="tablist"
      aria-label="切换统计窗口"
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-full bg-ink-mute/10 p-0.5 dark:bg-hc-d-sunken ${className}`}
    >
      {keys.map((k) => {
        const active = k === value;
        return (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(k)}
            className={`whitespace-nowrap rounded-full font-medium transition ${pad} ${
              active
                ? 'bg-hc-brand text-white shadow-sm'
                : 'text-ink-muted hover:text-hc-brand-ink dark:text-hc-d-ink-mute'
            }`}
          >
            {WATCH_WINDOW_LABEL[k]}
          </button>
        );
      })}
    </div>
  );
}
