const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  for (const target of ['心率','呼吸频率','PRV (RMSSD)']) {
    const ctx = await b.newContext({ viewport: { width: 386, height: 816 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'zh-CN' });
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2800);
    await page.evaluate(() => { const b=[...document.querySelectorAll('button')].find((x)=>(x.textContent||'').trim()==='趋势'); if(b) b.click(); });
    await page.waitForTimeout(2000);
    await page.evaluate((t)=>{const b=[...document.querySelectorAll('button')].find((x)=>(x.textContent||'').trim()===t); if(b)b.click();}, target);
    await page.waitForTimeout(1200);
    const r = await page.evaluate(() => {
      const px=(n)=>Math.round(n*10)/10;
      const bs=[...document.querySelectorAll('button')];
      const hr=bs.find((x)=>(x.textContent||'').trim()==='心率');
      if(!hr) return {err:'nf'};
      const row=hr.parentElement; const rr=row.getBoundingClientRect();
      return {
        rowW:px(rr.width), rowH:px(rr.height),
        items:[...row.children].map((c)=>{const b=c.getBoundingClientRect();
          return {t:(c.textContent||'').trim().slice(0,10), x:px(b.left-rr.left), y:px(b.top-rr.top), w:px(b.width)};}),
      };
    });
    console.log(`选中「${target}」: rowW=${r.rowW} rowH=${r.rowH}  → 行数=${new Set(r.items.map(i=>i.y)).size}`);
    r.items.forEach((i)=>console.log(`   y=${i.y} x=${i.x} w=${i.w}  "${i.t}"`));
    await ctx.close();
  }
  await b.close();
})();
