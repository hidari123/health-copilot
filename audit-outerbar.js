/** 外侧产品栏逐元素字号 + 层级（只读）。 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  const r = await page.evaluate(() => {
    const scope = document.querySelector('.hc-outer-toolbar');
    const leaves = [...scope.querySelectorAll('*')].filter(
      (x) => x.children.length === 0 && (x.textContent || '').trim(),
    );
    return leaves.map((x) => {
      const cs = getComputedStyle(x);
      const rr = x.getBoundingClientRect();
      return {
        t: (x.textContent || '').trim().slice(0, 22),
        f: Math.round(parseFloat(cs.fontSize)),
        w: cs.fontWeight,
        color: cs.color,
        h: Math.round(rr.height),
        cls: String(x.className).slice(0, 60),
      };
    });
  });

  console.log(`外侧产品栏 ${r.length} 个文本元素：\n`);
  r.forEach((x) =>
    console.log(
      `  ${String(x.f).padStart(2)}px w${String(x.w).padStart(3)} h${String(x.h).padStart(2)}  "${x.t}"\n      ${x.cls}`,
    ),
  );

  const sizes = {};
  r.forEach((x) => (sizes[x.f] = (sizes[x.f] || 0) + 1));
  console.log(`\n字号分布: ${Object.entries(sizes).map(([k, v]) => `${k}px×${v}`).join('  ')}`);

  const bolds = r.filter((x) => +x.w >= 600);
  console.log(`加粗的 ${bolds.length} 个: ${bolds.map((x) => `${x.f}px"${x.t}"`).join(' | ')}`);

  await b.close();
})();
