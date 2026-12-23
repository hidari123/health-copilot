const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';
const PAGES = [{id:'总览',nav:'总览'},{id:'报告',nav:'报告'},{id:'趋势',nav:'趋势'},{id:'问答',nav:'问小P'},{id:'我',nav:'我'}];
const VPS = [{n:'手机竖屏 386',w:386,h:816,m:true},{n:'手机横屏 816',w:816,h:386,m:true},{n:'桌面 1680',w:1680,h:1050,m:false}];

async function run(page) {
  const out=[];
  for (const pg of PAGES) {
    const ok = await page.evaluate((nav)=>{const b=[...document.querySelectorAll('button')].find((x)=>(x.textContent||'').trim()===nav); if(b){b.click();return true;} return false;}, pg.nav);
    if(!ok) continue;
    await page.waitForTimeout(2000);
    const charts = await page.evaluate(() => {
      const arr = window.__HC_ECHARTS__ || [];
      return arr.map((inst) => {
        if(!inst||inst.isDisposed()) return {err:'disposed'};
        try {
          const opt = inst.getOption();
          const ax = (opt.xAxis||[])[0]||{};
          const data = (ax.data||[]).map(String);
          const al = ax.axisLabel||{};
          const grid = opt.grid||{};
          // 绘图区宽度（像素）
          const w = inst.getWidth();
          const left = typeof grid.left==='number'?grid.left:(parseFloat(grid.left)||0);
          const right = typeof grid.right==='number'?grid.right:(parseFloat(grid.right)||0);
          const plotW = w - left - right;
          const fs = al.fontSize||16;
          // 每个标签需要多少 px（中文/数字按 0.6 em 估）
          const need = data.map((d)=>d.length*fs*0.6);
          const maxNeed = Math.max(0,...need);
          // 每个类别槽位宽度
          const slot = data.length ? plotW/data.length : 0;
          return {
            nData: data.length, plotW: Math.round(plotW), slot: Math.round(slot),
            maxNeed: Math.round(maxNeed), fs,
            interval: al.interval, hideOverlap: al.hideOverlap, rotate: al.rotate,
            sample: data.slice(0,4), longest: data.reduce((a,b)=>b.length>a.length?b:a,''),
            nLong: data.filter(d=>d.length*fs*0.6>slot).length,
          };
        } catch(e){ return {err:String(e).slice(0,100)}; }
      });
    });
    charts.forEach((c,i)=>out.push({pg:pg.id,i,...c}));
  }
  return out;
}

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  let bad=0,total=0;
  for(const vp of VPS){
    const ctx = await b.newContext({viewport:{width:vp.w,height:vp.h}, isMobile:vp.m, hasTouch:vp.m, deviceScaleFactor:2, locale:'zh-CN'});
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:5173/',{waitUntil:'networkidle',timeout:60000});
    await page.waitForTimeout(2800);
    console.log(`\n======== ${vp.n} ========`);
    const res = await run(page);
    res.forEach(c=>{
      total++;
      if(c.err){console.log(`  ? [${c.pg}] #${c.i} ${c.err}`);return;}
      // 判定：标签需要的宽度 > 槽位宽度 → 会重叠（除非 hideOverlap 且 interval auto）
      const fits = c.maxNeed <= c.slot;
      const protectedBy = c.hideOverlap === true && (c.interval === 'auto' || c.interval === undefined);
      const isBad = !fits && !protectedBy;
      if(isBad) bad++;
      console.log(`${isBad?'❌':'✓ '} [${c.pg}] #${c.i} 数据 ${c.nData}  绘图区 ${c.plotW}px  槽位 ${c.slot}px  最长标签需 ${c.maxNeed}px  超宽 ${c.nLong} 个`);
      console.log(`     interval=${JSON.stringify(c.interval)} hideOverlap=${c.hideOverlap} rotate=${c.rotate} fs=${c.fs}  最长="${c.longest}"`);
    });
    await ctx.close();
  }
  await b.close();
  console.log(`\n======= 合计 ${total} 个，重叠风险 ${bad} 个 =======`);
})();
