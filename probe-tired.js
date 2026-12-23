/**
 * 报告页「为什么看着累」的实测（只读）。
 *
 * 之前只测了 fontSize 和 gap，**没测 line-height**，
 * 也没测「长段落」和「重复元数据」—— 这两个才是「老人机」观感的来源。
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.textContent || '').trim() === '健康报告',
    );
    if (b) b.click();
  });
  await page.waitForTimeout(2200);

  const r = await page.evaluate(() => {
    const scope = document.querySelector('.hc-page');
    const leaves = [...scope.querySelectorAll('*')].filter(
      (e) => e.children.length === 0 && (e.textContent || '').trim(),
    );

    // 1) fontSize × lineHeight 联合分布
    const joint = {};
    const ratio = {};
    leaves.forEach((e) => {
      const cs = getComputedStyle(e);
      const f = Math.round(parseFloat(cs.fontSize));
      const lh = Math.round(parseFloat(cs.lineHeight));
      const k = `${f}px / lh ${lh}px`;
      joint[k] = (joint[k] || 0) + 1;
      const rr = (lh / f).toFixed(2);
      ratio[rr] = (ratio[rr] || 0) + 1;
    });

    // 2) 长段落：单块文本 ≥40 字
    const long = leaves
      .filter((e) => (e.textContent || '').trim().length >= 40)
      .map((e) => {
        const cs = getComputedStyle(e);
        const rect = e.getBoundingClientRect();
        return {
          len: (e.textContent || '').trim().length,
          f: Math.round(parseFloat(cs.fontSize)),
          lh: Math.round(parseFloat(cs.lineHeight)),
          h: Math.round(rect.height),
          lines: Math.round(rect.height / parseFloat(cs.lineHeight)),
          t: (e.textContent || '').trim().slice(0, 34),
        };
      })
      .sort((a, b) => b.len - a.len);

    // 3) 重复元数据：「来源：」出现次数
    const srcLines = leaves.filter((e) => (e.textContent || '').trim().startsWith('来源：'));
    const srcFiles = {};
    srcLines.forEach((e) => {
      const m = (e.textContent || '').match(/（([^）]+)）/);
      if (m) srcFiles[m[1]] = (srcFiles[m[1]] || 0) + 1;
    });

    // 4) 卡片 vs 画布 的实际色差
    const canvas = getComputedStyle(document.documentElement)
      .getPropertyValue('--hc-canvas')
      .trim();
    const card = getComputedStyle(document.documentElement)
      .getPropertyValue('--hc-card')
      .trim();
    const line = getComputedStyle(document.documentElement)
      .getPropertyValue('--hc-line')
      .trim();
    const shadow = getComputedStyle(document.documentElement)
      .getPropertyValue('--hc-shadow-card')
      .trim();

    // 5) 每张卡的文字量
    const cards = [...scope.querySelectorAll('section, [class*="rounded-card"]')].map((c) => {
      const txt = (c.textContent || '').trim();
      const rect = c.getBoundingClientRect();
      return { chars: txt.length, w: Math.round(rect.width), h: Math.round(rect.height) };
    });

    // 6) 全文总字数
    const total = (scope.textContent || '').replace(/\s+/g, '').length;

    return {
      n: leaves.length,
      joint: Object.entries(joint).sort((a, b) => b[1] - a[1]).slice(0, 10),
      ratio: Object.entries(ratio).sort((a, b) => b[1] - a[1]).slice(0, 8),
      long: long.slice(0, 12),
      longCount: long.length,
      srcCount: srcLines.length,
      srcFiles: Object.entries(srcFiles).sort((a, b) => b[1] - a[1]).slice(0, 6),
      colors: { canvas, card, line, shadow },
      cards: cards.filter((c) => c.chars > 30).sort((a, b) => b.chars - a.chars).slice(0, 8),
      total,
    };
  });

  console.log(`════ 文本叶子 ${r.n} 个 · 全文 ${r.total} 字 ════\n`);

  console.log('── 1. 字号 × 行高 联合分布 ──');
  r.joint.forEach(([k, v]) => console.log(`   ${String(v).padStart(4)}  ${k}`));

  console.log('\n── 2. 行高/字号 比值（正常 1.5–1.75）──');
  r.ratio.forEach(([k, v]) => console.log(`   ${String(v).padStart(4)}  ×${k}`));

  console.log(`\n── 3. 长段落（≥40 字）共 ${r.longCount} 处 ──`);
  r.long.forEach((l) =>
    console.log(
      `   ${String(l.len).padStart(3)}字 ${l.f}px/lh${l.lh} ${String(l.lines).padStart(2)}行  "${l.t}…"`,
    ),
  );

  console.log(`\n── 4. 「来源：」重复 ${r.srcCount} 处 ──`);
  r.srcFiles.forEach(([f, n]) => console.log(`   ${String(n).padStart(3)}×  ${f}`));

  console.log('\n── 5. 卡片 vs 画布 ──');
  console.log(`   canvas ${r.colors.canvas}`);
  console.log(`   card   ${r.colors.card}`);
  console.log(`   line   ${r.colors.line}`);
  console.log(`   shadow ${r.colors.shadow}`);

  console.log('\n── 6. 文字量最大的卡片 ──');
  r.cards.forEach((c) =>
    console.log(`   ${String(c.chars).padStart(4)}字  ${c.w}×${c.h}px  密度 ${(c.chars / (c.w * c.h / 1000)).toFixed(1)} 字/千px²`),
  );

  await b.close();
})();
