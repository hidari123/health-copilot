/** 截「健康模块」网格 + 解剖模块卡（只读）。 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  // 「健康模块」网格在**主驾**视角（OverviewPage），默认是受试者视角
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.textContent || '').trim() === '主驾',
    );
    if (b) b.click();
  });
  await page.waitForTimeout(2000);

  // 滚到「健康模块」区 —— 页面内容在 .hc-screen 容器里，要滚它而不是 window
  await page.evaluate(() => {
    const el = [...document.querySelectorAll('h3')].find((e) =>
      (e.textContent || '').includes('健康模块'),
    );
    if (!el) return;
    const scroller =
      el.closest('.hc-screen') || el.closest('.hc-frame-body') || el.closest('.hc-page');
    if (scroller) {
      scroller.scrollTop =
        el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 40;
    } else el.scrollIntoView({ block: 'start' });
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'C:/work/shot-modules.png' });

  // 解剖第一张已接入模块卡
  const anat = await page.evaluate(() => {
    const el = [...document.querySelectorAll('h4')].find(
      (e) => (e.textContent || '').trim() === '心血管稳态',
    );
    if (!el) return { none: true };
    let card = el;
    for (let i = 0; i < 6 && card.parentElement; i++) {
      card = card.parentElement;
      if (card.getBoundingClientRect().height > 150) break;
    }
    const cb = card.getBoundingClientRect();
    const leaves = [...card.querySelectorAll('*')].filter(
      (e) => e.children.length === 0 && (e.textContent || '').trim(),
    );
    return {
      size: `${Math.round(cb.width)}×${Math.round(cb.height)}`,
      pad: getComputedStyle(card).padding,
      lines: leaves.map((e) => {
        const cs = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        return {
          t: (e.textContent || '').trim().slice(0, 24),
          f: Math.round(parseFloat(cs.fontSize)),
          w: cs.fontWeight,
          c: cs.color,
          top: Math.round(r.top - cb.top),
          left: Math.round(r.left - cb.left),
        };
      }),
    };
  });
  console.log('════ 模块卡解剖 ════');
  if (anat.none) {
    console.log('  未找到「心血管稳态」');
  } else {
    console.log(`  卡 ${anat.size}  padding ${anat.pad}`);
    anat.lines.forEach((l) =>
      console.log(
        `    top=${String(l.top).padStart(3)} left=${String(l.left).padStart(3)} ${String(l.f).padStart(2)}px w${String(l.w).padEnd(4)} ${l.c.padEnd(20)} "${l.t}"`,
      ),
    );
  }

  await b.close();
})();
