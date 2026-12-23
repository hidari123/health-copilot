const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  for (const w of [1680, 1366, 1280]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, locale: 'zh-CN' });
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2200);
    const r = await page.evaluate(() => {
      const bar = document.querySelector('.hc-outer-toolbar');
      const row = bar.firstElementChild;
      const groups = [...row.children].map((g) => {
        const rr = g.getBoundingClientRect();
        return { cls: String(g.className).slice(0, 44), w: Math.round(rr.width) };
      });
      const all = [...bar.querySelectorAll('*')].filter((e) => e.children.length === 0 && (e.textContent||'').trim());
      const sizes = {};
      all.forEach((e) => { const f = Math.round(parseFloat(getComputedStyle(e).fontSize)); sizes[f] = (sizes[f]||0)+1; });
      const h1 = bar.querySelector('h1');
      return {
        scrollW: bar.scrollWidth, clientW: bar.clientWidth,
        groups,
        sizes,
        h1w: h1 ? Math.round(h1.getBoundingClientRect().width) : 0,
        h1f: h1 ? Math.round(parseFloat(getComputedStyle(h1).fontSize)) : 0,
      };
    });
    console.log(`\n════ ${w}px ════  scrollW=${r.scrollW} clientW=${r.clientW}`);
    console.log(`  分组宽: ${r.groups.map((g) => g.w + 'px').join(' + ')}`);
    console.log(`  h1: ${r.h1w}px @ ${r.h1f}px`);
    console.log(`  字号分布: ${Object.entries(r.sizes).sort((a,c)=>c[0]-a[0]).map(([k,v])=>k+'px×'+v).join('  ')}`);
    await ctx.close();
  }
  await b.close();
})();
