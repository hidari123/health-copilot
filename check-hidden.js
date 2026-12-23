/** 报告页手机上 270 个文本元素去哪了（只读）。 */
const { chromium, devices } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ ...devices['iPhone 14'], locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2800);

  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.textContent || '').trim() === '报告',
    );
    if (b) b.click();
  });
  await page.waitForTimeout(1800);

  const r = await page.evaluate(() => {
    const scope = document.querySelector('.hc-page') || document.body;
    const leaves = [...scope.querySelectorAll('*')].filter(
      (e) => e.children.length === 0 && (e.textContent || '').trim(),
    );

    const buckets = {
      inView: 0,
      aboveView: 0,
      belowView: 0,
      zeroSize: 0,
      displayNone: 0,
      visibilityHidden: 0,
      clipped: 0,
    };
    const samples = { clipped: [], zeroSize: [], displayNone: [] };

    leaves.forEach((e) => {
      const cs = getComputedStyle(e);
      const r = e.getBoundingClientRect();

      if (cs.display === 'none') {
        buckets.displayNone++;
        if (samples.displayNone.length < 4)
          samples.displayNone.push((e.textContent || '').trim().slice(0, 20));
        return;
      }
      if (cs.visibility === 'hidden') {
        buckets.visibilityHidden++;
        return;
      }
      if (r.width < 1 || r.height < 1) {
        buckets.zeroSize++;
        if (samples.zeroSize.length < 4)
          samples.zeroSize.push((e.textContent || '').trim().slice(0, 20));
        return;
      }
      if (r.bottom <= 0) {
        buckets.aboveView++;
        return;
      }
      if (r.top >= window.innerHeight) {
        buckets.belowView++;
        return;
      }
      // 在视口范围内 —— 但可能被祖先 overflow:hidden 裁掉
      // 判断：元素中心点是否可见（elementFromPoint）
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const hit = document.elementFromPoint(cx, cy);
      const visible = hit && (hit === e || e.contains(hit) || hit.contains(e));
      if (!visible) {
        buckets.clipped++;
        if (samples.clipped.length < 6)
          samples.clipped.push({
            t: (e.textContent || '').trim().slice(0, 20),
            rect: `${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}×${Math.round(r.height)}`,
            hit: hit ? `${hit.tagName.toLowerCase()}.${String(hit.className).slice(0, 30)}` : null,
          });
        return;
      }
      buckets.inView++;
    });

    // 祖先链上的 overflow
    const chains = [];
    const seen = new Set();
    leaves.slice(0, 400).forEach((e) => {
      let p = e.parentElement;
      let depth = 0;
      while (p && depth < 12) {
        const cs = getComputedStyle(p);
        if (cs.overflow !== 'visible' || cs.overflowY !== 'visible') {
          const k = `${p.tagName}.${String(p.className).slice(0, 40)}|${cs.overflow}|${cs.overflowY}`;
          if (!seen.has(k)) {
            seen.add(k);
            chains.push({
              el: `${p.tagName.toLowerCase()}.${String(p.className).slice(0, 44)}`,
              overflow: cs.overflow,
              overflowY: cs.overflowY,
              h: Math.round(p.getBoundingClientRect().height),
              scrollH: p.scrollHeight,
              clientH: p.clientHeight,
            });
          }
        }
        p = p.parentElement;
        depth++;
      }
    });

    return {
      total: leaves.length,
      buckets,
      samples,
      chains: chains.slice(0, 14),
      winH: window.innerHeight,
      winW: window.innerWidth,
    };
  });

  console.log(`════ 报告页（iPhone 14 竖屏 ${r.winW}×${r.winH}）════`);
  console.log(`文本叶子 ${r.total} 个\n`);
  console.log('── 去向 ──');
  Object.entries(r.buckets).forEach(([k, v]) => {
    if (v) console.log(`   ${String(v).padStart(4)}  ${k}`);
  });

  console.log('\n── 被裁掉的样本 ──');
  r.samples.clipped.forEach((s) =>
    console.log(`   "${s.t}"  @${s.rect}  命中 ${s.hit}`),
  );
  console.log('\n── 尺寸为 0 的样本 ──');
  r.samples.zeroSize.forEach((s) => console.log(`   "${s}"`));
  console.log('\n── display:none 的样本 ──');
  r.samples.displayNone.forEach((s) => console.log(`   "${s}"`));

  console.log('\n── 祖先链上的 overflow 容器 ──');
  r.chains.forEach((c) =>
    console.log(
      `   ${c.el}\n      overflow=${c.overflow} overflowY=${c.overflowY}  高${c.h} scrollH=${c.scrollH} clientH=${c.clientH}`,
    ),
  );

  await b.close();
})();
