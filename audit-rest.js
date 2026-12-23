/**
 * 补扫：外侧产品栏 + 弹窗 + 评审模式面板 + 深色模式（只读）。
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const fmt = (sizes) =>
  Object.entries(sizes)
    .sort((a, b) => b[0] - a[0])
    .map(([k, v]) => `${k}px×${v}`)
    .join(' ');

/** 抓一个容器内的字号分布 + 是否「徽标比标题大」 */
const grab = (sel, label) => {
  const scope = document.querySelector(sel);
  if (!scope) return null;
  const leaves = [...scope.querySelectorAll('*')].filter(
    (x) => x.children.length === 0 && (x.textContent || '').trim(),
  );
  const sizes = {};
  const bold = {};
  leaves.forEach((x) => {
    const cs = getComputedStyle(x);
    const f = Math.round(parseFloat(cs.fontSize));
    sizes[f] = (sizes[f] || 0) + 1;
    if (+cs.fontWeight >= 600) bold[f] = (bold[f] || 0) + 1;
  });
  return { label, n: leaves.length, sizes, bold };
};

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  // ── 1. 外侧产品栏 ──
  console.log('════ 1. 外侧产品栏（PresenterBar）════');
  const bar = await page.evaluate(() => {
    const scope = document.querySelector('.hc-outer-toolbar');
    if (!scope) return null;
    const leaves = [...scope.querySelectorAll('*')].filter(
      (x) => x.children.length === 0 && (x.textContent || '').trim(),
    );
    const sizes = {};
    const samples = {};
    leaves.forEach((x) => {
      const cs = getComputedStyle(x);
      const f = Math.round(parseFloat(cs.fontSize));
      sizes[f] = (sizes[f] || 0) + 1;
      (samples[f] = samples[f] || []).push((x.textContent || '').trim().slice(0, 14));
    });
    // 按「行」分组看层级
    const rows = [...scope.querySelectorAll('div')].filter((d) => {
      const r = d.getBoundingClientRect();
      return r.height > 10 && r.height < 60 && r.width > 200;
    });
    return {
      n: leaves.length,
      sizes,
      samples: Object.fromEntries(
        Object.entries(samples).map(([k, v]) => [k, v.slice(0, 5)]),
      ),
      rowCount: rows.length,
    };
  });
  if (bar) {
    console.log(`   ${bar.n} 个文本`);
    Object.entries(bar.sizes)
      .sort((a, b) => b[0] - a[0])
      .forEach(([k, v]) =>
        console.log(`   ${String(v).padStart(3)}×  ${k}px   ${bar.samples[k].join(' | ')}`),
      );
  }

  // ── 2. 弹窗 ──
  console.log('\n════ 2. 弹窗 ════');
  const modals = [
    { name: '健康报告文件导出', open: '生成健康报告文件' },
    { name: 'LLM 设置', title: '模型档位' },
  ];
  for (const m of modals) {
    const ok = await page.evaluate(
      ({ open, title }) => {
        const btns = [...document.querySelectorAll('button')];
        let b = null;
        if (open) b = btns.find((x) => (x.textContent || '').includes(open));
        if (title) b = btns.find((x) => (x.getAttribute('title') || '').includes(title));
        if (b) { b.click(); return true; }
        return false;
      },
      { open: m.open, title: m.title },
    );
    if (!ok) { console.log(`   ${m.name}: 未找到入口`); continue; }
    await page.waitForTimeout(1400);

    const r = await page.evaluate(() => {
      // 找最顶层的 fixed 浮层
      const layers = [...document.querySelectorAll('div')].filter((d) => {
        const cs = getComputedStyle(d);
        return cs.position === 'fixed' && d.getBoundingClientRect().width > 300;
      });
      if (!layers.length) return null;
      const scope = layers[layers.length - 1];
      const leaves = [...scope.querySelectorAll('*')].filter(
        (x) => x.children.length === 0 && (x.textContent || '').trim(),
      );
      const sizes = {};
      const samples = {};
      leaves.forEach((x) => {
        const cs = getComputedStyle(x);
        const f = Math.round(parseFloat(cs.fontSize));
        sizes[f] = (sizes[f] || 0) + 1;
        (samples[f] = samples[f] || []).push((x.textContent || '').trim().slice(0, 16));
      });
      return { n: leaves.length, sizes, samples };
    });

    if (r) {
      console.log(`\n   ── ${m.name}（${r.n} 个文本）`);
      Object.entries(r.sizes)
        .sort((a, b) => b[0] - a[0])
        .forEach(([k, v]) =>
          console.log(`      ${String(v).padStart(3)}×  ${k}px   ${r.samples[k].slice(0, 4).join(' | ')}`),
        );
    }
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);
  }

  // ── 3. 评审模式面板 ──
  console.log('\n════ 3. 评审模式面板 ════');
  const review = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')];
    const b = btns.find((x) => (x.textContent || '').includes('评审'));
    if (b) { b.click(); return true; }
    return false;
  });
  await page.waitForTimeout(1500);
  if (review) {
    const r = await page.evaluate(() => {
      // 评审面板通常是右侧抽屉
      const drawers = [...document.querySelectorAll('div')].filter((d) => {
        const cs = getComputedStyle(d);
        const rr = d.getBoundingClientRect();
        return (
          (cs.position === 'fixed' || cs.position === 'absolute') &&
          rr.width > 250 &&
          rr.height > 300
        );
      });
      if (!drawers.length) return null;
      const scope = drawers[drawers.length - 1];
      const leaves = [...scope.querySelectorAll('*')].filter(
        (x) => x.children.length === 0 && (x.textContent || '').trim(),
      );
      const sizes = {};
      const samples = {};
      leaves.forEach((x) => {
        const cs = getComputedStyle(x);
        const f = Math.round(parseFloat(cs.fontSize));
        sizes[f] = (sizes[f] || 0) + 1;
        (samples[f] = samples[f] || []).push((x.textContent || '').trim().slice(0, 16));
      });
      return { n: leaves.length, sizes, samples, cls: String(scope.className).slice(0, 50) };
    });
    if (r) {
      console.log(`   ${r.cls}`);
      console.log(`   ${r.n} 个文本`);
      Object.entries(r.sizes)
        .sort((a, b) => b[0] - a[0])
        .forEach(([k, v]) =>
          console.log(`      ${String(v).padStart(3)}×  ${k}px   ${r.samples[k].slice(0, 4).join(' | ')}`),
        );
    }
  } else {
    console.log('   未找到评审模式入口');
  }

  await b.close();
})();
