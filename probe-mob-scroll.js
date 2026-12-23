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
    const out={ scrollers:[], charts:[] };
    // 所有真实出现滚动条的容器（overflow 非 visible 且内容溢出）
    document.querySelectorAll('*').forEach((e)=>{
      const cs=getComputedStyle(e);
      const ox=cs.overflowX, oy=cs.overflowY;
      const hOver = e.scrollWidth > e.clientWidth + 1;
      const vOver = e.scrollHeight > e.clientHeight + 1;
      if ((ox!=='visible' && hOver) || (oy!=='visible' && vOver)) {
        out.scrollers.push({ cls:String(e.className).slice(0,42), ox, oy,
          sw:e.scrollWidth, cw:e.clientWidth, sh:e.scrollHeight, ch:e.clientHeight,
          hOver, vOver });
      }
    });
    // canvas 图表
    document.querySelectorAll('canvas').forEach((c)=>{
      const rr=c.getBoundingClientRect();
      out.charts.push({ w:px(rr.width), h:px(rr.height), x:px(rr.left), y:px(rr.top) });
    });
    return out;
  });
  console.log(`════ 出现滚动条的容器（${r.scrollers.length}）════`);
  r.scrollers.forEach((s)=>console.log(`  ${s.hOver?'横':'  '}${s.vOver?'纵':'  '} ox=${s.ox} oy=${s.oy}  ${s.sw}×${s.sh} / ${s.cw}×${s.ch}  ${s.cls}`));
  console.log(`\n════ canvas 图表（${r.charts.length}）════`);
  r.charts.forEach((c)=>console.log(`  ${c.w}×${c.h} @ (${c.x},${c.y})`));
  await b.close();
})();
