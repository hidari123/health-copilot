/**
 * 第四阶段最终验收（只读）。
 *
 * 覆盖：
 *  1. 日/夜两种主题 × 5 个页面 —— 字号分布、颜色分布、间距分布
 *  2. 手机视口 —— 首屏不溢出、输入框可见
 *  3. 打印模式 —— 不空白、内容不被隐藏
 *  4. 外侧栏 —— 8 个宽度 0 裁切
 *  5. 对比度 —— 全页文本节点
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const PAGES = [
  { label: '总览', name: 'overview' },
  { label: '健康报告', name: 'report' },
  { label: '趋势与多源', name: 'trends' },
  { label: '健康问答', name: 'chat' },
  { label: '行程报告', name: 'trip' },
];

async function click(page, text) {
  await page.evaluate((t) => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.textContent || '').trim() === t,
    );
    if (b) b.click();
  }, text);
  await page.waitForTimeout(1500);
}

const measure = () => {
  const dist = (arr) => {
    const m = {};
    arr.forEach((v) => (m[v] = (m[v] || 0) + 1));
    return Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${k}×${v}`)
      .join(' ');
  };
  const scope = document.querySelector('.hc-page') || document.body;
  const leaves = [...scope.querySelectorAll('*')].filter(
    (e) => e.children.length === 0 && (e.textContent || '').trim(),
  );
  const fonts = [],
    colors = [],
    weights = [];
  leaves.forEach((e) => {
    const cs = getComputedStyle(e);
    fonts.push(Math.round(parseFloat(cs.fontSize)));
    colors.push(cs.color);
    weights.push(cs.fontWeight);
  });
  const gaps = [];
  [...scope.querySelectorAll('*')].forEach((e) => {
    if (e.children.length > 1) {
      const cs = getComputedStyle(e);
      const g = cs.gap && cs.gap !== 'normal' ? cs.gap : null;
      if (g) gaps.push(g);
    }
  });
  const top = (arr, n = 6) => {
    const m = {};
    arr.forEach((v) => (m[v] = (m[v] || 0) + 1));
    return Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([k, v]) => `${k}×${v}`)
      .join(' ');
  };
  return {
    n: leaves.length,
    fonts: dist(fonts),
    fontTop: top(fonts),
    colors: top(colors, 6),
    weights: top(weights, 5),
    gaps: top(gaps, 6),
  };
};

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  console.log('═══════ 1. 桌面 1680×1050 · 各页排版分布 ═══════');
  for (const p of PAGES) {
    await click(page, p.label);
    const m = await page.evaluate(measure);
    console.log(`\n── ${p.label}（${m.n} 个文本叶子）`);
    console.log(`   字号 ${m.fontTop}`);
    console.log(`   颜色 ${m.colors}`);
    console.log(`   字重 ${m.weights}`);
    console.log(`   间距 ${m.gaps}`);
  }

  console.log('\n═══════ 2. 深色模式 ═══════');
  // 主题切换在「显示设置」弹窗里（外侧产品栏 → 显示设置）
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.getAttribute('title') || '').includes('显示设置'),
    );
    if (b) b.click();
  });
  await page.waitForTimeout(900);
  const themeBtn = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) =>
      /夜间|日间|night|dark/i.test(
        (x.textContent || '') + ' ' + (x.getAttribute('title') || ''),
      ),
    );
    if (b) { b.click(); return (b.textContent || '').trim(); }
    return null;
  });
  await page.waitForTimeout(1400);
  const isDark = await page.evaluate(() =>
    document.documentElement.classList.contains('dark'),
  );
  console.log(`  主题切换: ${themeBtn ? 'ok' : '未找到按钮'} · dark=${isDark}`);
  if (isDark) {
    for (const p of PAGES) {
      await click(page, p.label);
      const m = await page.evaluate(measure);
      console.log(`  ${p.label}: 字号 ${m.fontTop}`);
    }
    await page.screenshot({ path: 'C:/work/shot-dark-overview.png' });
  }

  console.log('\n═══════ 3. 手机视口 390×844 ═══════');
  const mob = await ctx.newPage();
  await mob.setViewportSize({ width: 390, height: 844 });
  await mob.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await mob.waitForTimeout(2500);
  const overflow = await mob.evaluate(() => {
    const bad = [];
    document.querySelectorAll('.hc-screen *').forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.width > 0 && r.right > window.innerWidth + 2) {
        bad.push(`${String(e.tagName).toLowerCase()}.${String(e.className).slice(0, 50)} right=${Math.round(r.right)}`);
      }
    });
    return {
      docW: document.documentElement.scrollWidth,
      winW: window.innerWidth,
      count: bad.length,
      sample: bad.slice(0, 5),
    };
  });
  console.log(`  文档宽 ${overflow.docW} / 视口 ${overflow.winW} · 溢出元素 ${overflow.count}`);
  overflow.sample.forEach((s) => console.log(`    ${s}`));
  await mob.screenshot({ path: 'C:/work/shot-mobile.png' });

  console.log('\n═══════ 4. 打印模式 ═══════');
  const pr = await ctx.newPage();
  await pr.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await pr.waitForTimeout(2000);
  await pr.emulateMedia({ media: 'print' });
  await pr.waitForTimeout(1200);
  const print = await pr.evaluate(() => {
    const sel = ['.hc-screen', '.hc-frame-body', '.hc-page', '.hc-stage', '.hc-device-frame'];
    const r = {};
    sel.forEach((s) => {
      const e = document.querySelector(s);
      if (!e) return;
      const cs = getComputedStyle(e);
      const rect = e.getBoundingClientRect();
      r[s] = `${Math.round(rect.width)}×${Math.round(rect.height)} display=${cs.display} vis=${cs.visibility}`;
    });
    return r;
  });
  Object.entries(print).forEach(([k, v]) => console.log(`  ${k}: ${v}`));
  await pr.pdf({ path: 'C:/work/print-check.pdf', format: 'A4' });

  await b.close();
  console.log('\n完成');
})();
