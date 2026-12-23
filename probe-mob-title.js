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
    // 找「自主神经与压力」标题，回溯整张卡的结构
    let title=null;
    document.querySelectorAll('*').forEach((e)=>{ if(!title && e.children.length===0 && (e.textContent||'').trim()==='自主神经与压力') title=e; });
    if(!title) return {err:'nf'};
    let card=title;
    while(card && card!==document.body){ const cs=getComputedStyle(card); const rr=card.getBoundingClientRect();
      if(cs.borderRadius!=='0px' && rr.width>100 && rr.height>200) break; card=card.parentElement; }
    const cr=card.getBoundingClientRect();
    const rows=[];
    const blocks=[...card.querySelectorAll('*')].filter((e)=>{const t=(e.textContent||'').trim(); if(!t) return false;
      return ![...e.children].some((c)=>(c.textContent||'').trim()); }).map((e)=>{const cs=getComputedStyle(e);const rr=e.getBoundingClientRect();
      return {t:(e.textContent||'').trim().slice(0,22), f:Math.round(parseFloat(cs.fontSize)), w:cs.fontWeight,
        x:px(rr.left-cr.left), y:px(rr.top-cr.top), wpx:px(rr.width), hpx:px(rr.height), cls:String(e.className).slice(0,40)};})
      .sort((a,b)=>a.y-b.y||a.x-b.x);
    // 标题的父链
    const chain=[]; let e=title;
    while(e && e!==card){ const rr=e.getBoundingClientRect(); const cs=getComputedStyle(e);
      chain.push({tag:e.tagName.toLowerCase(), cls:String(e.className).slice(0,44), w:px(rr.width), h:px(rr.height), disp:cs.display, flex:cs.flex}); e=e.parentElement; }
    return { cardW:px(cr.width), cardH:px(cr.height), blocks, chain };
  });
  if(r.err){console.log('ERR',r.err);await b.close();return;}
  console.log(`卡片 ${r.cardW}×${r.cardH}px\n`);
  console.log('── 标题的父链（为什么被挤到 37.9px）──');
  r.chain.forEach((c,i)=>console.log(`  ${i}. <${c.tag}> ${c.w}×${c.h} ${c.disp} flex:${c.flex}  ${c.cls}`));
  console.log('\n── 卡内元素 ──');
  r.blocks.forEach((b)=>console.log(`  y=${String(b.y).padStart(6)} x=${String(b.x).padStart(5)} ${String(b.f).padStart(2)}px w${String(b.w).padStart(3)} 宽${String(b.wpx).padStart(5)} 高${String(b.hpx).padStart(5)}  "${b.t}"`));
  await b.close();
})();
