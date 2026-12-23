/** 真机模拟（iPhone 14 尺寸）实测：字号缩放 + 布局（只读）。 */
const { chromium, devices } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

  for (const name of ['iPhone 14', 'iPhone 14 landscape']) {
    const dev = devices[name];
    const ctx = await b.newContext({ ...dev, locale: 'zh-CN' });
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2800);

    const env = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return {
        fsDevice: cs.getPropertyValue('--fs-device').trim(),
        rootPx: +parseFloat(cs.fontSize).toFixed(2),
        w: window.innerWidth,
        h: window.innerHeight,
        // 真机判定逻辑复算
        isPhoneByCode: window.innerWidth <= 1200 && window.innerHeight <= 600,
      };
    });
    console.log(`════ ${name}（${env.w}×${env.h}）════`);
    console.log(
      `  --fs-device = ${env.fsDevice}   root = ${env.rootPx}px   ` +
        `代码判定 isPhone = ${env.isPhoneByCode} ${env.isPhoneByCode ? '' : '⚠️ 判为非手机 → 用车机字号'}`,
    );

    const typo = await page.evaluate(() => {
      const scope = document.querySelector('.hc-page') || document.body;
      const leaves = [...scope.querySelectorAll('*')].filter(
        (e) => e.children.length === 0 && (e.textContent || '').trim(),
      );
      const size = {};
      leaves.forEach((e) => {
        const f = Math.round(parseFloat(getComputedStyle(e).fontSize));
        size[f] = (size[f] || 0) + 1;
      });
      return {
        n: leaves.length,
        size: Object.entries(size).sort((a, b) => b[1] - a[1]),
      };
    });
    console.log(`  字号 ${typo.size.map(([k, v]) => `${k}px×${v}`).join('  ')}`);

    // 溢出视口
    const over = await page.evaluate(() => {
      const bad = [];
      document.querySelectorAll('body *').forEach((e) => {
        const r = e.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) return;
        const d = r.right - window.innerWidth;
        if (d > 1) {
          bad.push({
            d: Math.round(d),
            w: Math.round(r.width),
            t: (e.textContent || '').trim().slice(0, 22),
            cls: String(e.getAttribute('class') || '').slice(0, 50),
          });
        }
      });
      return bad.slice(0, 8);
    });
    console.log(`  溢出视口 ${over.length} 处`);
    over.forEach((o) => console.log(`    +${o.d}px w=${o.w} "${o.t}"  ${o.cls}`));

    // 截断
    const trunc = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('body *').forEach((e) => {
        if (e.children.length) return;
        const t = (e.textContent || '').trim();
        if (!t) return;
        const cs = getComputedStyle(e);
        const isTr = cs.textOverflow === 'ellipsis' || String(e.className).includes('truncate');
        if (!isTr) return;
        if (e.scrollWidth > e.clientWidth + 1) {
          out.push({ t: t.slice(0, 22), cut: e.scrollWidth - e.clientWidth, cls: String(e.className).slice(0, 45) });
        }
      });
      return out.slice(0, 10);
    });
    console.log(`  真被截断 ${trunc.length} 处`);
    trunc.forEach((t) => console.log(`    "${t.t}" 少 ${t.cut}px  ${t.cls}`));

    await page.screenshot({ path: `C:/work/shot-real-${name.replace(/\s/g, '-')}.png` });
    console.log('');
    await ctx.close();
  }

  await b.close();
})();
