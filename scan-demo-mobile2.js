/**
 * 演示框手机排版实测 v2 —— 修正 scope（只读）。
 *
 * 上次 scope 用了 document.querySelector('.hc-page')，
 * 抓到的是整个页面（含 1680px 宽的外侧产品栏），所以「溢出 48 处」是误报。
 * 这次严格限定在设备框内。
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const PAGES = ['总览', '报告', '趋势', '问小P', '我'];

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) =>
      (x.getAttribute('title') || '').includes('显示设置'),
    );
    if (b) b.click();
  });
  await page.waitForTimeout(800);
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.textContent || '').trim() === '手机',
    );
    if (b) b.click();
  });
  await page.waitForTimeout(1500);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);

  const env = await page.evaluate(() => {
    const frame = document.querySelector('.hc-device-frame');
    const fr = frame.getBoundingClientRect();
    const root = getComputedStyle(document.documentElement);
    return {
      fsDevice: root.getPropertyValue('--fs-device').trim(),
      rootPx: +parseFloat(root.fontSize).toFixed(2),
      frameW: Math.round(fr.width),
      frameH: Math.round(fr.height),
      // 设备框内的 .hc-page
      pageInFrame: !!frame.querySelector('.hc-page'),
    };
  });
  console.log('════ 演示框环境 ════');
  console.log(
    `  设备框 ${env.frameW}×${env.frameH}  --fs-device=${env.fsDevice}  root=${env.rootPx}px  框内有 .hc-page=${env.pageInFrame}`,
  );

  for (const pg of PAGES) {
    const ok = await page.evaluate((t) => {
      const b = [...document.querySelectorAll('button')].find(
        (x) => (x.textContent || '').trim() === t,
      );
      if (b) { b.click(); return true; }
      return false;
    }, pg);
    if (!ok) { console.log(`\n── ${pg}: 未找到入口`); continue; }
    await page.waitForTimeout(1600);

    const r = await page.evaluate(() => {
      const frame = document.querySelector('.hc-device-frame');
      const fr = frame.getBoundingClientRect();
      // 严格限定在设备框内
      const scope = frame.querySelector('.hc-page') || frame;
      const leaves = [...scope.querySelectorAll('*')].filter(
        (e) => e.children.length === 0 && (e.textContent || '').trim(),
      );

      /* 溢出设备框 */
      const over = [];
      scope.querySelectorAll('*').forEach((e) => {
        const er = e.getBoundingClientRect();
        if (er.width < 4 || er.height < 4) return;
        const d = er.right - fr.right;
        if (d > 1) {
          over.push({
            d: Math.round(d),
            w: Math.round(er.width),
            t: (e.textContent || '').trim().slice(0, 22),
            cls: String(e.getAttribute('class') || '').slice(0, 46),
          });
        }
      });
      over.sort((a, b) => b.d - a.d);

      /* 宽度被压到 0 或极小（标题被挤没）
         ⚠️ 第六阶段修正：原判定 `width < 单行所需宽度 × 0.45` 是**假阳性** ——
            多行段落（自动换行）的 width 天然远小于「单行排完」的宽度，
            于是正常段落全被误报（实测报告页 7 处「宽度被压」全是正常段落）。
            真正的「被压」是**内容被截断**：文本没有排完就被容器裁掉。
            正确判据：元素有 overflow:hidden 且 scrollWidth > clientWidth，
            或高度只够 1 行但文字明显排不下。
            这里改用「实际渲染行数 × 每行可容纳字数」来估算真正需要的宽度。 */
      const crushed = [];
      scope.querySelectorAll('*').forEach((e) => {
        if (e.children.length) return;
        const t = (e.textContent || '').trim();
        if (t.length < 2) return;
        const er = e.getBoundingClientRect();
        const cs = getComputedStyle(e);
        const f = parseFloat(cs.fontSize);
        const lh = parseFloat(cs.lineHeight) || f * 1.5;
        if (er.height < 4) return; // 隐藏的
        // 实际渲染了几行
        const lines = Math.max(1, Math.round(er.height / lh));
        // 每行实际能排多少字（用实际宽度反推单字宽）
        const perLine = Math.max(1, Math.floor(er.width / (f * 0.95)));
        // 真正需要的行数
        const needLines = Math.ceil(t.length / perLine);
        // 内容排不下（行数不够）且高度被容器限制 → 真的被压
        // ⚠️ 第六阶段再修正：还要**真的被裁掉**（scrollWidth > clientWidth）
        //    才有意义 —— 否则「受试者 A」这种短文本（80px 宽、需 60px）
        //    会被误报成「被压」。真正被压 = 文字排不下 + 内容被裁。
        const actuallyClipped = e.scrollWidth > e.clientWidth + 1;
        const clipped = cs.overflow === 'hidden' && er.height < needLines * lh * 0.9;
        if (clipped && lines < needLines && actuallyClipped) {
          crushed.push({
            t: t.slice(0, 20),
            w: Math.round(er.width),
            h: Math.round(er.height),
            f: Math.round(f),
            need: Math.round(needLines * lh),
            cls: String(e.getAttribute('class') || '').slice(0, 50),
          });
        }
      });

      /* 被截断 */
      const trunc = [];
      scope.querySelectorAll('*').forEach((e) => {
        if (e.children.length) return;
        const t = (e.textContent || '').trim();
        if (!t) return;
        const cs = getComputedStyle(e);
        const isTr = cs.textOverflow === 'ellipsis' || String(e.className).includes('truncate');
        if (!isTr) return;
        if (e.scrollWidth > e.clientWidth + 1) {
          trunc.push({ cut: e.scrollWidth - e.clientWidth, t: t.slice(0, 24), cls: String(e.className).slice(0, 46) });
        }
      });
      trunc.sort((a, b) => b.cut - a.cut);

      /* 竖排断裂 */
      const squish = [];
      scope.querySelectorAll('*').forEach((e) => {
        if (e.children.length) return;
        const t = (e.textContent || '').trim();
        if (t.length < 3 || t.length > 16) return;
        if ((t.match(/[\u4e00-\u9fa5]/g) || []).length < 3) return;
        const cs = getComputedStyle(e);
        const er = e.getBoundingClientRect();
        const f = parseFloat(cs.fontSize);
        if (!f || er.height < 4) return;
        const perLine = er.width / f;
        if (perLine < 2.6 && er.height > f * 1.7) {
          squish.push({ t, perLine: +perLine.toFixed(1), w: Math.round(er.width), h: Math.round(er.height), f: Math.round(f), cls: String(e.getAttribute('class') || '').slice(0, 46) });
        }
      });

      /* 标题换行 */
      const wrapped = [];
      scope.querySelectorAll('h1,h2,h3,h4,h5').forEach((e) => {
        const cs = getComputedStyle(e);
        const er = e.getBoundingClientRect();
        if (er.height < 4) return;
        const f = parseFloat(cs.fontSize);
        const lh = parseFloat(cs.lineHeight) || f * 1.5;
        const lines = Math.round(er.height / lh);
        if (lines > 1) {
          wrapped.push({ t: (e.textContent || '').trim().slice(0, 22), lines, w: Math.round(er.width), f: Math.round(f) });
        }
      });

      /* 字号 + 行高 */
      const size = {};
      let tight = 0;
      leaves.forEach((e) => {
        const cs = getComputedStyle(e);
        const f = Math.round(parseFloat(cs.fontSize));
        size[f] = (size[f] || 0) + 1;
        const lh = parseFloat(cs.lineHeight);
        if (f && lh && lh / f < 1.5) tight++;
      });

      return {
        n: leaves.length,
        chars: (scope.textContent || '').replace(/\s+/g, '').length,
        size: Object.entries(size).sort((a, b) => b[1] - a[1]).slice(0, 6),
        band: Object.entries(size).filter(([k]) => +k >= 20 && +k <= 24).reduce((s, [, v]) => s + v, 0),
        tight,
        over: over.slice(0, 6),
        overCount: over.length,
        crushed: crushed.slice(0, 8),
        crushedCount: crushed.length,
        trunc: trunc.slice(0, 6),
        truncCount: trunc.length,
        squish,
        wrapped,
      };
    });

    const pct = Math.round((r.band / r.n) * 100);
    const tightPct = Math.round((r.tight / r.n) * 100);
    console.log(`\n════ ${pg}（${r.n} 叶子 / ${r.chars} 字）════`);
    console.log(`   字号 ${r.size.map(([k, v]) => `${k}px×${v}`).join('  ')}`);
    console.log(`   20–24px ${pct}%   行高<1.5 ${r.tight} (${tightPct}%)`);

    if (r.crushedCount) {
      console.log(`   ⚠️ 宽度被压 ${r.crushedCount} 处`);
      r.crushed.forEach((c) =>
        console.log(`      "${c.t}" 宽${c.w}px 高${c.h}px ${c.f}px字 需≥${c.need}px\n         ${c.cls}`),
      );
    }
    if (r.overCount) {
      console.log(`   ⚠️ 溢出设备框 ${r.overCount} 处`);
      r.over.forEach((o) => console.log(`      +${o.d}px w=${o.w} "${o.t}"  ${o.cls}`));
    }
    if (r.truncCount) {
      console.log(`   ⚠️ 截断 ${r.truncCount} 处`);
      r.trunc.forEach((t) => console.log(`      少${t.cut}px "${t.t}"  ${t.cls}`));
    }
    if (r.squish.length) {
      console.log(`   ⚠️ 竖排断裂 ${r.squish.length} 处`);
      r.squish.forEach((s) => console.log(`      "${s.t}" 每行${s.perLine}字 ${s.w}×${s.h}px/${s.f}px`));
    }
    if (r.wrapped.length) {
      console.log(`   ⚠️ 标题换行 ${r.wrapped.length} 处`);
      r.wrapped.forEach((w) => console.log(`      "${w.t}" ${w.lines}行 ${w.w}px/${w.f}px`));
    }
    if (!r.overCount && !r.truncCount && !r.squish.length && !r.wrapped.length && !r.crushedCount) {
      console.log('   ✓ 无 P0 排版问题');
    }
  }

  await b.close();
})();
