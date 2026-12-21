/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        medical: {
          blue: '#073A78',
          'blue-light': '#0E4F9E',
          teal: '#0D9488',
          'teal-soft': '#CCFBF1',
          canvas: '#F4F7FA',
          darkCanvas: '#0B1120',
          darkCard: '#131C31',
          darkBorder: '#1E293B',
        },
        // 文本语义色：日/夜两套色阶分别定义，替代低对比度的 slate-400 / slate-500
        ink: {
          DEFAULT: 'var(--cockpit-text)',
          muted: 'var(--cockpit-muted)',
          soft: 'var(--cockpit-soft)',
        },
        // 语义色：正常 / 需关注 / 建议就医。只有真正需要行动时才出现。
        hc: {
          canvas: 'var(--cockpit-canvas)',
          card: 'var(--cockpit-card)',
          brand: 'var(--cockpit-brand)',
          'brand-deep': 'var(--cockpit-brand-deep)',
          'brand-tint': 'var(--cockpit-brand-tint)',
          notice: 'var(--cockpit-notice)',
          'notice-tint': 'var(--cockpit-notice-tint)',
          risk: 'var(--cockpit-risk)',
          'risk-tint': 'var(--cockpit-risk-tint)',
          sunken: 'var(--cockpit-sunken)',
          line: 'var(--cockpit-line)',
        },
        // 数据色：日/夜两套不同。实线=本周，虚线=上周，填充带=基线带。
        // 不靠颜色单独承载信息 —— 灰度相邻差不足的组合靠线型区分。
        data: {
          1: 'var(--data-1)',
          2: 'var(--data-2)',
          3: 'var(--data-3)',
          4: 'var(--data-4)',
        },
      },
      fontSize: {
        /* 车机字号阶梯（2026-12-21 方案）：
           实测原阶梯正文 14px，车机建议 ≥28px —— 现状小一半。
           全部用 rem，随全局字号档位 --fs 等比缩放。
           手机视口由 index.css 的 --fs-device 缩到约 0.67 倍（正文 16px）。

           ⚠️ Tailwind 默认的 text-xs/sm/base/lg 等也一并重定义 ——
           项目里有大量默认档类名（text-sm 234 处、text-xs 若干），
           不改的话它们仍是 12/14/16px，达不到「无 <20px 文字」的目标。 */
        xs: ['1.25rem', { lineHeight: '1.45' }], // 20px 最小可读（下限）
        sm: ['1.375rem', { lineHeight: '1.5' }], // 22px
        base: ['1.5rem', { lineHeight: '1.55' }], // 24px 正文
        lg: ['1.75rem', { lineHeight: '1.35' }], // 28px
        xl: ['1.875rem', { lineHeight: '1.3' }], // 30px
        '2xl': ['2.25rem', { lineHeight: '1.25' }], // 36px
        '3xl': ['2.75rem', { lineHeight: '1.15' }], // 44px
        '4xl': ['3.25rem', { lineHeight: '1.1' }], // 52px
        '5xl': ['3.75rem', { lineHeight: '1.05' }], // 60px

        // 项目语义档
        tag: ['1.25rem', { lineHeight: '1.4' }], // 20px 标签 / 胶囊 / 来源
        note: ['1.375rem', { lineHeight: '1.5' }], // 22px 次要说明 / 口径注释
        body: ['1.5rem', { lineHeight: '1.55' }], // 24px 正文
        title: ['1.75rem', { lineHeight: '1.35' }], // 28px 卡片标题
        verdict: ['1.625rem', { lineHeight: '1.4' }], // 26px 卡片结论文字
        value: ['2.75rem', { lineHeight: '1.15' }], // 44px 卡片主数值
        hero: ['3.75rem', { lineHeight: '1.05' }], // 60px Hero 数值
      },
      borderRadius: {
        // 建议文档 2.2：圆角体系统一为 卡片 16 / 按钮 12 / 胶囊 999
        card: '16px',
        btn: '12px',
        pill: '999px',
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
        mono: ['"DIN Alternate"', 'Inter', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
