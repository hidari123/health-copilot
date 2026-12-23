const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 386, height: 816 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2600);
  await page.evaluate(() => { const b=[...document.querySelectorAll('button')].find((x)=>(x.textContent||'').includes('主驾')); if(b) b.click(); });
  await page.waitForTimeout(2000);
  const r = await page.evaluate(() => {
    const px=(n)=>Math.round(n*10)/10;
    const out=[];
    // 找出所有右边距超出 386 的元素
    document.querySelectorAll('*').forEach((e)=>{
      const rr=e.getBoundingClientRect();
      if (rr.right > 386.5 && rr.width > 20 && rr.height > 5) {
        out.push({ right:px(rr.right), w:px(rr.width), h:px(rr.height), x:px(rr.left),
          cls:String(e.className).slice(0,50), tag:e.tagName.toLowerCase(),
          t:(e.textContent||'').trim().slice(0,22) });
      }
    });
    return out.sort((a,b)=>b.right-a.right).slice(0,14);
  });
  console.log('════ 右边缘超出 386px 的元素 ════');
  r.forEach((x)=>console.log(`  right=${x.right} ${x.w}×${x.h} @x=${x.x} <${x.tag}> "${x.t}"\n      ${x.cls}`));
  await b.close();
})();
