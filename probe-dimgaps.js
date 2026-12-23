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
    const pick = (start) => {
      let c = null;
      scope.querySelectorAll('div').forEach((e) => {
        if (c) return;
        const t = (e.textContent||'').trim();
        if (t.startsWith(start)) {
          const cs = getComputedStyle(e); const rr = e.getBoundingClientRect();
          if (cs.borderRadius !== '0px' && rr.width > 400 && rr.height > 200) c = e;
        }
      });
      return c;
    };
    const analyze = (card, name) => {
      if (!card) return { name, err: 'nf' };
      const cr = card.getBoundingClientRect();
      const px = (n) => Math.round(n*10)/10;
      // 所有文本（包含有子元素的，按 innerText 取整块）
      const blocks = [...card.querySelectorAll('span, div, p')].filter((e) => {
        const t = (e.textContent||'').trim();
        if (!t) return false;
        // 只取直接持有文本的（父元素也含文本但我们只想要最内层块）
        const hasTextChild = [...e.children].some((c) => (c.textContent||'').trim());
        return !hasTextChild;
      }).map((e) => {
        const cs = getComputedStyle(e); const rr = e.getBoundingClientRect();
        return { t:(e.textContent||'').trim().slice(0,34), f:Math.round(parseFloat(cs.fontSize)), w:cs.fontWeight,
                 y:px(rr.top-cr.top), b:px(rr.bottom-cr.top), h:px(rr.height), wpx:px(rr.width),
                 x:px(rr.left-cr.left), tag:e.tagName.toLowerCase() };
      }).sort((a,b)=>a.y-b.y||a.x-b.x);
      // 垂直间距
      const rows = [];
      let cur = null;
      blocks.forEach((bl) => {
        if (cur && bl.y < cur.b - 4) { cur.items.push(bl); cur.b = Math.max(cur.b, bl.b); }
        else { cur = { y: bl.y, b: bl.b, items: [bl] }; rows.push(cur); }
      });
      const gaps = rows.map((rw, i) => i === 0 ? null : px(rw.y - rows[i-1].b));
      return { name, h: px(cr.height), w: px(cr.width), rows: rows.map((rw,i)=>({
        y: rw.y, h: px(rw.b-rw.y), gap: gaps[i],
        items: rw.items.map((it)=>`${it.f}px/w${it.w}"${it.t}"`).join(' + '),
      })) };
    };
    return [analyze(pick('血氧'), '血氧'), analyze(pick('活动与运动'), '活动与运动'), analyze(pick('心血管与心率'), '心血管与心率')];
  });
  r.forEach((c) => {
    if (c.err) { console.log(c.name, 'ERR'); return; }
    console.log(`\n════ ${c.name}  ${c.w}×${c.h}px ════`);
    c.rows.forEach((rw, i) => {
      const g = rw.gap == null ? '  —  ' : `${String(rw.gap).padStart(5)}px`;
      console.log(`  间距${g} │ h=${String(rw.h).padStart(5)} │ ${rw.items}`);
    });
  });
  await b.close();
})();
