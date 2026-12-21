/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{ts,tsx}',
    // 只读复用现有应用里的可视化组件，类名需要一并扫描
    '../xpeng-health-demo/src/components/ReportVisuals.tsx',
  ],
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
        ink: {
          DEFAULT: 'var(--cockpit-text)',
          muted: 'var(--cockpit-muted)',
          soft: 'var(--cockpit-muted-soft)',
        },
      },
      fontSize: {
        // 与现有应用一致的紧凑阶梯：标签与来源 13px、正文 14px、结论 17px、数值 30px；13px 为硬性下限
        xs: ['0.8125rem', { lineHeight: '1.45' }],
        tag: ['0.8125rem', { lineHeight: '1.4' }],
        note: ['0.875rem', { lineHeight: '1.5' }],
        body: ['0.875rem', { lineHeight: '1.55' }],
        title: ['1.125rem', { lineHeight: '1.35' }],
        verdict: ['1.0625rem', { lineHeight: '1.4' }],
        value: ['1.875rem', { lineHeight: '1.15' }],
        hero: ['2.75rem', { lineHeight: '1.05' }],
      },
      borderRadius: {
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
