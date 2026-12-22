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
        /* ══ 语义色命名空间 ══════════════════════════════════════
           ★ 第四阶段新色板：青蓝为主，紫色仅装饰。

           为什么用 theme.colors 而不是 `bg-[var(--hc-x)]` 任意值：
           Tailwind 3.x 对任意值里的 CSS 变量需要写 `bg-[color:var(--x)]`，
           而**内容扫描阶段提取不出带冒号的类名** —— 实测产物里
           一条都没生成（静默失效，颜色全部丢失）。
           注册进 theme.colors 后用普通类名 `bg-hc-brand`，原生支持 var()。

           ⚠️ 不能同时存在嵌套 `hc: { brand }` 和扁平 `'hc-brand'` ——
           两者都生成 `hc-brand`，后者被静默丢弃。统一用嵌套写法。

           深色版用 `hc-d-*`（值定义在 .dark 块里，浅色下未定义 → 不生成规则，
           正好避免深浅混用）。 */
        hc: {
          /* ── 主色阶：青→蓝。紫色完全不参与。 ── */
          brand: 'var(--hc-brand)',
          'brand-hover': 'var(--hc-brand-hover)',
          'brand-blue': 'var(--hc-brand-blue)',
          'brand-ink': 'var(--hc-brand-ink)',
          'brand-tint': 'var(--hc-brand-tint)',
          /* ── 紫色 —— 纯装饰 ──
             ⛔ 禁作文字色（#7B6FE8 白底仅 3.5:1）
             ⛔ 禁作按钮底（医疗感过重）
             ⛔ 禁作数据主色（只能排第三） */
          'violet-decor': 'var(--hc-violet-decor)',
          'violet-soft': 'var(--hc-violet-soft)',
          'violet-tint': 'var(--hc-violet-tint)',
          /* ── 表面 ── */
          canvas: 'var(--hc-canvas)',
          card: 'var(--hc-card)',
          sunken: 'var(--hc-sunken)',
          line: 'var(--hc-line)',
          /* ── 文字 3 档 ── */
          ink: 'var(--hc-ink)',
          'ink-soft': 'var(--hc-ink-soft)',
          'ink-mute': 'var(--hc-ink-mute)',
          /* ── 语义色 ── */
          vital: 'var(--hc-vital)',
          notice: 'var(--hc-notice)',
          'notice-tint': 'var(--hc-notice-tint)',
          risk: 'var(--hc-risk)',
          'risk-tint': 'var(--hc-risk-tint)',
          /* ── 图表数据色（紫排第三） ── */
          'data-1': 'var(--hc-data-1)',
          'data-2': 'var(--hc-data-2)',
          'data-3': 'var(--hc-data-3)',
          /* ── 深色版（仅 .dark 下有定义） ── */
          'd-brand': 'var(--hc-d-brand)',
          'd-brand-blue': 'var(--hc-d-brand-blue)',
          'd-brand-ink': 'var(--hc-d-brand-ink)',
          'd-canvas': 'var(--hc-d-canvas)',
          'd-card': 'var(--hc-d-card)',
          'd-ink': 'var(--hc-d-ink)',
          'd-ink-soft': 'var(--hc-d-ink-soft)',
          'd-ink-mute': 'var(--hc-d-ink-mute)',
          'd-line': 'var(--hc-d-line)',
          'd-sunken': 'var(--hc-d-sunken)',
          'd-vital': 'var(--hc-d-vital)',
          'd-notice': 'var(--hc-d-notice)',
          'd-risk': 'var(--hc-d-risk)',
          'd-violet-decor': 'var(--hc-d-violet-decor)',
          'd-data-1': 'var(--hc-d-data-1)',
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
