/**
 * 排版 / 配色 / 间距 实测（只读）。
 *
 * 用户反馈：
 *   1. 首页颜色没区别、评分环小、排版不好看、老人机
 *   2. 模块卡挤、字体没区别
 *   3. 维度卡挤、字体没区别、看不出重点
 *   4. 维度状态卡「上下两条线很丑」
 *   5. 维度明细颜色显示有问题吗
 *   6. 整体：字体一样大、间距窄、看不出重点
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const dist = (arr) => {
  const m = {};
  arr.forEach((v) => (m[v] = (m[v] || 0) + 1));
  return Object.entries(m)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([k, v]) => `${k}×${v}`)
    .join('  ');
};

const measure = () => {
  const dist = (arr) => {
    const m = {};
    arr.forEach((v) => (m[v] = (m[v] || 0) + 1));
    return Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([k, v]) => `${k}×${v}`)
      .join('  ');
  };
  const scope = document.querySelector('.hc-page') || document.body;
  const leaves = [...scope.querySelectorAll('*')].filter(
    (e) => e.children.length === 0 && (e.textContent || '').trim(),
  );
  const fonts = [],
    colors = [],
    weights = [];
  leaves.forEach((e) => {
    const cs = getComputedStyle(e);
    fonts.push(Math.round(parseFloat(cs.fontSize)));
    colors.push(cs.color);
    weights.push(cs.fontWeight);
  });

  const gaps = [],
    pads = [];
  [...scope.querySelectorAll('*')].forEach((e) => {
    const cs = getComputedStyle(e);
    if (e.children.length > 1) {
      const g = cs.gap && cs.gap !== 'normal' ? cs.gap : null;
      if (g) gaps.push(g);
    }
    if (cs.padding && cs.padding !== '0px') pads.push(cs.padding);
  });

  return {
    total: leaves.length,
    fonts: dist(fonts),
    colors: dist(colors),
    weights: dist(weights),
    gaps: dist(gaps),
    pads: dist(pads.slice(0, 400)),
  };
};

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  // ── 总览页 ──
  console.log('════ 1. 总览页（用户第一眼）════');
  console.log(JSON.stringify(await page.evaluate(measure), null, 1));

  const ring = await page.evaluate(() => {
    const r = document.querySelector('[role="img"]');
    if (!r) return null;
    const b = r.getBoundingClientRect();
    return { w: Math.round(b.width), h: Math.round(b.height), scale: '含 134% 缩放' };
  });
  console.log('评分环:', JSON.stringify(ring));

  // ── 健康报告页 ──
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.textContent || '').trim() === '健康报告',
    );
    if (b) b.click();
  });
  await page.waitForTimeout(2000);
  console.log('\n════ 2. 健康报告页 ════');
  console.log(JSON.stringify(await page.evaluate(measure), null, 1));

  // 模块卡解剖
  const mod = await page.evaluate(() => {
    const el = [...document.querySelectorAll('*')].find(
      (e) => (e.textContent || '').trim() === '心血管稳态' && e.children.length === 0,
    );
    if (!el) return null;
    let card = el;
    for (let i = 0; i < 7 && card.parentElement; i++) {
      card = card.parentElement;
      if (card.getBoundingClientRect().height > 200) break;
    }
    const cb = card.getBoundingClientRect();
    const leaves = [...card.querySelectorAll('*')].filter(
      (e) => e.children.length === 0 && (e.textContent || '').trim(),
    );
    return {
      size: `${Math.round(cb.width)}×${Math.round(cb.height)}`,
      padding: getComputedStyle(card).padding,
      gap: getComputedStyle(card).gap,
      lines: leaves.map((e) => {
        const cs = getComputedStyle(e);
        return {
          t: (e.textContent || '').trim().slice(0, 20),
          f: Math.round(parseFloat(cs.fontSize)),
          w: cs.fontWeight,
          c: cs.color,
          top: Math.round(e.getBoundingClientRect().top - cb.top),
        };
      }),
    };
  });
  console.log('\n── 模块卡解剖（心血管稳态）──');
  if (mod) {
    console.log(`  卡 ${mod.size}  padding ${mod.padding}  gap ${mod.gap}`);
    mod.lines.forEach((l) =>
      console.log(
        `    top=${String(l.top).padStart(3)} ${String(l.f).padStart(2)}px w${String(l.w).padEnd(4)} ${l.c.padEnd(20)} "${l.t}"`,
      ),
    );
  }

  // 维度状态卡的「上下两条线」
  const lines = await page.evaluate(() => {
    const el = [...document.querySelectorAll('*')].find(
      (e) => (e.textContent || '').trim() === '心血管与心率' && e.children.length === 0,
    );
    if (!el) return null;
    let card = el;
    for (let i = 0; i < 7 && card.parentElement; i++) {
      card = card.parentElement;
      if (card.getBoundingClientRect().height > 60) break;
    }
    const cb = card.getBoundingClientRect();
    const kids = [...card.querySelectorAll('*')].map((e) => {
      const cs = getComputedStyle(e);
      const r = e.getBoundingClientRect();
      return {
        cls: String(e.getAttribute('class') || '').slice(0, 60),
        h: Math.round(r.height),
        top: Math.round(r.top - cb.top),
        bt: cs.borderTopWidth,
        bb: cs.borderBottomWidth,
        bc: cs.borderTopColor,
        bg: cs.backgroundColor,
      };
    });
    return {
      size: `${Math.round(cb.width)}×${Math.round(cb.height)}`,
      border: getComputedStyle(card).border,
      kids: kids.filter((k) => k.h > 0 && k.h < 20),
    };
  });
  console.log('\n── 维度状态卡「上下两条线」──');
  if (lines) {
    console.log(`  卡 ${lines.size}  border ${lines.border}`);
    lines.kids.forEach((k) =>
      console.log(
        `    top=${String(k.top).padStart(3)} h=${String(k.h).padStart(2)} bt=${k.bt} bb=${k.bb} bg=${k.bg} ${k.cls}`,
      ),
    );
  }

  // 睡眠结构条的颜色
  const sleepBar = await page.evaluate(() => {
    const el = [...document.querySelectorAll('*')].find(
      (e) => (e.textContent || '').includes('睡眠结构') && e.children.length <= 3,
    );
    if (!el) return null;
    let box = el;
    for (let i = 0; i < 5 && box.parentElement; i++) {
      box = box.parentElement;
      if (box.getBoundingClientRect().height > 60) break;
    }
    const segs = [...box.querySelectorAll('*')]
      .map((e) => {
        const cs = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        return { bg: cs.backgroundColor, w: Math.round(r.width), h: Math.round(r.height) };
      })
      .filter((s) => s.h >= 6 && s.h <= 24 && s.w > 8);
    return { segs };
  });
  console.log('\n── 睡眠结构条各段颜色 ──');
  if (sleepBar) console.log('  ' + JSON.stringify(sleepBar.segs));

  // 100/78 小环颜色
  const miniRing = await page.evaluate(() => {
    const els = [...document.querySelectorAll('*')].filter(
      (e) => /^(100|78)$/.test((e.textContent || '').trim()) && e.children.length === 0,
    );
    return els.slice(0, 2).map((e) => {
      let p = e.parentElement;
      for (let i = 0; i < 4 && p; i++) {
        const svg = p.querySelector('svg');
        if (svg) {
          const circles = [...svg.querySelectorAll('circle')].map((c) => ({
            stroke: c.getAttribute('stroke'),
            sw: c.getAttribute('stroke-width'),
          }));
          return { num: (e.textContent || '').trim(), circles };
        }
        p = p.parentElement;
      }
      return { num: (e.textContent || '').trim(), circles: null };
    });
  });
  console.log('\n── 维度明细小环（100 / 78）──');
  console.log('  ' + JSON.stringify(miniRing));

  await b.close();
})();
