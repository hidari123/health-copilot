const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  await page.evaluate(() => { const b=[...document.querySelectorAll('button')].find((x)=>(x.textContent||'').trim()==='健康报告'); if(b) b.click(); });
  await page.waitForTimeout(1800);
  const r = await page.evaluate(() => {
    const scope = document.querySelector('.hc-page');
    let card=null;
    scope.querySelectorAll('div').forEach((e)=>{ if(card) return; const t=(e.textContent||'').trim();
      if(t.startsWith('血氧')&&t.includes('平均血氧')){const cs=getComputedStyle(e);const rr=e.getBoundingClientRect();
        if(cs.borderRadius!=='0px'&&rr.width>400&&rr.height>300) card=e;}});
    if(!card) return {err:'nf'};
    const px=(n)=>Math.round(n*10)/10;
    const cr=card.getBoundingClientRect();
    const out=[];
    // 取所有含文本的最内层元素
    [...card.querySelectorAll('*')].forEach((e)=>{
      const t=(e.textContent||'').trim(); if(!t) return;
      if([...e.children].some((c)=>(c.textContent||'').trim())) return;
      const cs=getComputedStyle(e); const rr=e.getBoundingClientRect();
      out.push({ t:t.slice(0,26), f:Math.round(parseFloat(cs.fontSize)), w:cs.fontWeight,
        lh:cs.lineHeight, color:cs.color, y:px(rr.top-cr.top), h:px(rr.height), x:px(rr.left-cr.left), wpx:px(rr.width) });
    });
    // 评分环区域
    const ring = card.querySelector('svg')?.parentElement;
    const ringInfo = ring ? { w:px(ring.getBoundingClientRect().width), h:px(ring.getBoundingClientRect().height),
      y:px(ring.getBoundingClientRect().top-cr.top), x:px(ring.getBoundingClientRect().left-cr.left) } : null;
    return { rows: out.sort((a,b)=>a.y-b.y||a.x-b.x), ring: ringInfo, cardH: px(cr.height) };
  });
  if (r.err) { console.log('ERR'); await b.close(); return; }
  console.log(`卡片高 ${r.cardH}px`);
  console.log(`评分环: ${JSON.stringify(r.ring)}\n`);
  console.log('   y     字号  字重  行高        颜色                宽     文本');
  r.rows.forEach((x)=>console.log(`${String(x.y).padStart(6)}  ${String(x.f).padStart(2)}px  ${String(x.w).padStart(3)}  ${String(x.lh).padStart(9)}  ${x.color.padEnd(20)} ${String(x.wpx).padStart(5)}  "${x.t}"`));
  await b.close();
})();
