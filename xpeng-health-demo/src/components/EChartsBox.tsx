import { useEffect, useMemo, useRef, useState } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import { usePrintMode } from '../design/print';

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
 * 深色 → 浅色（打印用）。
 *
 * 深色模式下的画布颜色（#0E1525 / #162033 / #F1F5F9 等）
 * 打印出来是墨块。这里把已知的深色系映射成浅色系。
 * 未命中的颜色保持原样 —— 宁可保留也不乱改。
 */
const DARK_TO_LIGHT: Record<string, string> = {
  '#0E1525': '#FFFFFF',
  '#162033': '#FFFFFF',
  '#0A1120': '#FFFFFF',
  '#24324B': '#E6E3DC',
  '#2B3A55': '#E6E3DC',
  '#F1F5F9': '#0F172A',
  '#E2E8F0': '#475569',
  '#94A3B8': '#5F6B7A',
  '#64748B': '#64748B',
  '#0D9488': '#0F766E',
  '#2DD4BF': '#0F766E',
  '#FBBF24': '#B45309',
  '#38BDF8': '#0369A1',
  '#F87171': '#B91C1C',
  '#C4B5FD': '#6D28D9',
  '#A78BFA': '#6D28D9',
};

function toLightOption(option: EChartsOption): EChartsOption {
  const walk = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(walk);
    if (node && typeof node === 'object') {
      const src = node as Record<string, unknown>;
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(src)) {
        if (typeof v === 'string' && DARK_TO_LIGHT[v.toUpperCase()]) {
          out[k] = DARK_TO_LIGHT[v.toUpperCase()];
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

  // 打印时强制浅色 —— 深底画布打印出来是墨块
  const isPrinting = usePrintMode();

  // 设备字号系数：车机 1，手机竖屏 0.8，横屏 0.9（与 CSS 的 --fs-device 保持一致）
  // 订阅变化 —— 切视口或转屏后要重算，不能只在挂载时读一次。
  const [factor, setFactor] = useState(1);
  useEffect(() => {
    const read = () => {
      const raw =
        typeof window === 'undefined'
          ? 1
          : getComputedStyle(document.documentElement).getPropertyValue('--fs-device').trim();
      const n = Number(raw);
      setFactor(Number.isFinite(n) && n > 0 ? n : 1);
    };
    read();
    // --fs-device 变化不触发 resize 事件，用 MutationObserver 盯 html 的 style
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    window.addEventListener('resize', read);
    return () => {
      mo.disconnect();
      window.removeEventListener('resize', read);
    };
  }, []);

  const scaledOption = useMemo(() => {
    const base = isPrinting ? toLightOption(option) : option;
    return scaleFontSizes(base, factor);
  }, [option, factor, isPrinting]);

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
