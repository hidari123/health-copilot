import { useEffect, useMemo, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';

interface EChartsBoxProps {
  option: EChartsOption;
  className?: string;
}

/**
 * ECharts 里的文字不走 Tailwind —— 字号直接写在 option 里，
 * 不受 Tailwind fontSize 阶梯与 --fs / --fs-device 缩放影响。
 *
 * 所以这里统一按设备系数缩放：车机 1，手机 0.8。
 * 不在每个 option 里手写系数 —— 那样漏一处就会有一处字号不对。
 */
function scaleFontSizes(option: EChartsOption, factor: number): EChartsOption {
  if (factor === 1) return option;
  const walk = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(walk);
    if (node && typeof node === 'object') {
      const src = node as Record<string, unknown>;
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(src)) {
        if (k === 'fontSize' && typeof v === 'number') {
          out[k] = Math.round(v * factor);
        } else {
          out[k] = walk(v);
        }
      }
      return out;
    }
    return node;
  };
  return walk(option) as EChartsOption;
}

/**
 * 封装 ECharts 容器组件：挂载 ResizeObserver，
 * 在车机横屏 / 手机竖屏切换或抽屉展开收起时自动平滑 resize，杜绝图表裁切与文字重叠。
 */
export function EChartsBox({ option, className = 'h-64 w-full' }: EChartsBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);

  // 设备字号系数：车机 1，手机 0.8（与 CSS 的 --fs-device 保持一致）
  const factor = useMemo(() => {
    const raw =
      typeof window === 'undefined'
        ? 1
        : getComputedStyle(document.documentElement).getPropertyValue('--fs-device').trim();
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : 1;
  }, []);

  const scaledOption = useMemo(() => scaleFontSizes(option, factor), [option, factor]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chart = echarts.init(el, undefined, { renderer: 'canvas' });
    chartRef.current = chart;

    const observer = new ResizeObserver(() => {
      if (chartRef.current && !chartRef.current.isDisposed()) {
        chartRef.current.resize();
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || chart.isDisposed()) return;
    chart.setOption(scaledOption, { notMerge: true, lazyUpdate: false });
    // 切换视口或数据源后微延迟再校正一次尺寸
    const raf = requestAnimationFrame(() => {
      if (chartRef.current && !chartRef.current.isDisposed()) {
        chartRef.current.resize();
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [scaledOption]);

  return <div ref={containerRef} className={className} />;
}
