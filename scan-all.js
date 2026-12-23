/**
 * 全量布局扫描（只读，不改代码）。
 *
 * 页面 × 视口 矩阵，检查 8 类问题，输出按严重度排序的表。
 *
 * 严重度：
 *   P0 功能/内容不可见 —— 溢出视口、截断、按钮压文字、竖排断裂
 *   P1 可读性 —— 行高 <1.5、每行 <8 字、卡片边界弱
 *   P2 层级 —— 20–24px 占比高、长段落多
 */
const { chromium, devices } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const VIEWPORTS = [
  { id: '1920', w: 1920, h: 1080 },
  { id: '1680', w: 1680, h: 1050 },
  { id: '1440', w: 1440, h: 900 },
  { id: '1280', w: 1280, h: 800 },
  { id: 'iP14竖', device: 'iPhone 14' },
  { id: 'iP14横', device: 'iPhone 14 landscape' },
];

// 页面：nav 走文本，outer bar 走 title 前缀
const PAGES = [
  { id: '总览', nav: '健康总览' },
  { id: '报告', nav: '健康报告' },
  { id: '趋势', nav: '趋势与多源' },
  { id: '问答', nav: '健康问答' },
  { id: '我', nav: '我' },
  { id: '行程', title: '行程报告' },
  { id: 'RFI', title: 'RFI 专项评测' },
];

/* ── 页内度量（在浏览器里跑）───────────────────────────── */
const measure = () => {
  const frame = document.querySelector('.hc-device-frame');
  const fr = frame ? frame.getBoundingClientRect() : null;
  // 参考右边界：真机用视口，演示框用设备框
  const refRight = fr && fr.width < window.innerWidth ? fr.right : window.innerWidth;
  const refLeft = fr && fr.width < window.innerWidth ? fr.left : 0;

  const scope = document.querySelector('.hc-page') || document.body;
  const leaves = [...scope.querySelectorAll('*')].filter(
    (e) => e.children.length === 0 && (e.textContent || '').trim(),
  );

  /* 1. 字号分布 */
  const size = {};
  let band = 0;
  leaves.forEach((e) => {
    const f = Math.round(parseFloat(getComputedStyle(e).fontSize));
    size[f] = (size[f] || 0) + 1;
    if (f >= 20 && f <= 24) band++;
  });

  /* 2. 行高 <1.5 */
  let tight = 0;
  const tightSamples = [];
  leaves.forEach((e) => {
    const cs = getComputedStyle(e);
    const f = parseFloat(cs.fontSize);
    const lh = parseFloat(cs.lineHeight);
    if (!f || !lh) return;
    const r = lh / f;
    if (r < 1.5) {
      tight++;
      if (tightSamples.length < 3) {
        tightSamples.push(
          `${Math.round(f)}px/lh${Math.round(lh)} "${(e.textContent || '').trim().slice(0, 14)}"`,
        );
      }
    }
  });

  /* 3. 长段落 ≥40 字 */
  const long = [];
  leaves.forEach((e) => {
    const t = (e.textContent || '').trim();
    if (t.length < 40) return;
    const cs = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
    long.push({
      len: t.length,
      lines: Math.round(r.height / lh),
      f: Math.round(parseFloat(cs.fontSize)),
      t: t.slice(0, 26),
    });
  });
  long.sort((a, b) => b.len - a.len);

  /* 4. 溢出参考右边界 */
  const over = [];
  scope.querySelectorAll('*').forEach((e) => {
    const r = e.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    const d = r.right - refRight;
    if (d > 1) {
      over.push({
        d: Math.round(d),
        w: Math.round(r.width),
        t: (e.textContent || '').trim().slice(0, 20),
        cls: String(e.getAttribute('class') || '').slice(0, 44),
      });
    }
  });
  over.sort((a, b) => b.d - a.d);

  /* 5. 真被 truncate */
  const trunc = [];
  scope.querySelectorAll('*').forEach((e) => {
    if (e.children.length) return;
    const t = (e.textContent || '').trim();
    if (!t) return;
    const cs = getComputedStyle(e);
    const isTr = cs.textOverflow === 'ellipsis' || String(e.className).includes('truncate');
    if (!isTr) return;
    if (e.scrollWidth > e.clientWidth + 1) {
      trunc.push({
        cut: e.scrollWidth - e.clientWidth,
        t: t.slice(0, 22),
        cls: String(e.className).slice(0, 44),
      });
    }
  });
  trunc.sort((a, b) => b.cut - a.cut);

  /* 6. 竖排断裂：每行放不下 2.4 字但高度 >1.7 行 */
  const squish = [];
  scope.querySelectorAll('*').forEach((e) => {
    if (e.children.length) return;
    const t = (e.textContent || '').trim();
    if (t.length < 2 || t.length > 16) return;
    const cs = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    const f = parseFloat(cs.fontSize);
    if (!f) return;
    const perLine = r.width / f;
    if (perLine < 2.4 && r.height > f * 1.7) {
      squish.push({
        t,
        perLine: +perLine.toFixed(1),
        w: Math.round(r.width),
        f: Math.round(f),
        cls: String(e.getAttribute('class') || '').slice(0, 50),
      });
    }
  });

  /* 7. 按钮压文字 */
  const overlaps = [];
  const btns = [...scope.querySelectorAll('button')].filter((b) => {
    const r = b.getBoundingClientRect();
    return r.width > 40 && r.height > 20;
  });
  btns.forEach((btn) => {
    const br = btn.getBoundingClientRect();
    leaves.forEach((e) => {
      if (btn.contains(e) || e.contains(btn)) return;
      const er = e.getBoundingClientRect();
      if (er.width < 10 || er.height < 8) return;
      const ox = Math.min(br.right, er.right) - Math.max(br.left, er.left);
      const oy = Math.min(br.bottom, er.bottom) - Math.max(br.top, er.top);
      if (ox > 14 && oy > 10) {
        overlaps.push({
          btn: (btn.textContent || '').trim().slice(0, 14),
          txt: (e.textContent || '').trim().slice(0, 20),
          ox: Math.round(ox),
          oy: Math.round(oy),
        });
      }
    });
  });

  /* 8. 窄栅格：每行 <8 字 */
  const narrow = [];
  scope.querySelectorAll('*').forEach((e) => {
    const cs = getComputedStyle(e);
    if (cs.display !== 'grid') return;
    const cols = cs.gridTemplateColumns;
    if (!cols || cols === 'none') return;
    const n = cols.split(' ').filter(Boolean).length;
    if (n < 2) return;
    const er = e.getBoundingClientRect();
    const colW = er.width / n;
    const inner = [...e.querySelectorAll('*')].filter(
      (x) => x.children.length === 0 && (x.textContent || '').trim().length > 12,
    );
    if (!inner.length) return;
    const f = parseFloat(getComputedStyle(inner[0]).fontSize);
    if (!f) return;
    const perLine = colW / f;
    if (perLine < 8) {
      narrow.push({
        cols: n,
        colW: Math.round(colW),
        f: Math.round(f),
        perLine: +perLine.toFixed(1),
        t: (inner[0].textContent || '').trim().slice(0, 24),
        cls: String(e.className).slice(0, 50),
      });
    }
  });

  /* 9. 卡片边界 */
  const root = getComputedStyle(document.documentElement);
  const canvas = root.getPropertyValue('--hc-canvas').trim();
  const card = root.getPropertyValue('--hc-card').trim();
  const shadow = root.getPropertyValue('--hc-shadow-card').trim();
  const hex2lum = (h) => {
    const s = h.replace('#', '');
    if (s.length < 6) return null;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
    const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const lc = hex2lum(canvas);
  const lk = hex2lum(card);
  const contrast =
    lc != null && lk != null
      ? +((Math.max(lc, lk) + 0.05) / (Math.min(lc, lk) + 0.05)).toFixed(2)
      : null;
  const shadowAlpha = (shadow.match(/rgba?\([^)]*?,\s*([\d.]+)\)/g) || [])
    .map((s) => parseFloat(s.replace(/.*,\s*/, '').replace(')', '')))
    .filter((n) => !isNaN(n));

  return {
    fsDevice: root.getPropertyValue('--fs-device').trim(),
    rootPx: +parseFloat(root.fontSize).toFixed(2),
    refW: Math.round(refRight - refLeft),
    n: leaves.length,
    chars: (scope.textContent || '').replace(/\s+/g, '').length,
    size: Object.entries(size).sort((a, b) => b[1] - a[1]).slice(0, 6),
    band,
    tight,
    tightSamples,
    long: long.slice(0, 4),
    longCount: long.length,
    over: over.slice(0, 4),
    overCount: over.length,
    trunc: trunc.slice(0, 4),
    truncCount: trunc.length,
    squish: squish.slice(0, 4),
    squishCount: squish.length,
    overlaps: overlaps.slice(0, 3),
    overlapCount: overlaps.length,
    narrow: narrow.slice(0, 3),
    narrowCount: narrow.length,
    contrast,
    shadowMaxAlpha: shadowAlpha.length ? Math.max(...shadowAlpha) : null,
  };
};

/* ── 主流程 ──────────────────────────────────────────── */
(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const rows = [];

  for (const vp of VIEWPORTS) {
    const ctx = await b.newContext(
      vp.device
        ? { ...devices[vp.device], locale: 'zh-CN' }
        : { viewport: { width: vp.w, height: vp.h }, locale: 'zh-CN' },
    );
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2600);

    for (const pg of PAGES) {
      const ok = await page.evaluate(
        ({ nav, title }) => {
          const btns = [...document.querySelectorAll('button')];
          let b = null;
          if (nav) b = btns.find((x) => (x.textContent || '').trim() === nav);
          if (title) {
            b = btns.find((x) => (x.getAttribute('title') || '').startsWith(title));
          }
          if (!b) return false;
          b.click();
          return true;
        },
        { nav: pg.nav, title: pg.title },
      );
      if (!ok) {
        rows.push({ vp: vp.id, pg: pg.id, skip: true });
        continue;
      }
      await page.waitForTimeout(1700);

      // 滚到底再回顶，让懒加载内容都进 DOM
      await page.evaluate(() => {
        let s = document.querySelector('.hc-page');
        while (s && s.scrollHeight <= s.clientHeight + 4) s = s.parentElement;
        if (s) {
          s.scrollTop = s.scrollHeight;
          s.scrollTop = 0;
        }
      });
      await page.waitForTimeout(700);

      const m = await page.evaluate(measure);
      rows.push({ vp: vp.id, pg: pg.id, ...m });
    }
    await ctx.close();
  }
  await b.close();

  /* ── 输出 ── */
  console.log('═══════════ 全量扫描结果 ═══════════\n');

  // 环境
  const envs = {};
  rows.forEach((r) => {
    if (r.skip) return;
    envs[r.vp] = `${r.fsDevice} / root ${r.rootPx}px / 宽 ${r.refW}`;
  });
  console.log('── 缩放环境 ──');
  Object.entries(envs).forEach(([k, v]) => console.log(`   ${k.padEnd(8)} ${v}`));

  /* P0：内容不可见 */
  console.log('\n═══ P0 · 内容不可见（溢出 / 截断 / 压字 / 竖排）═══');
  const p0 = rows.filter(
    (r) => !r.skip && (r.overCount || r.truncCount || r.overlapCount || r.squishCount),
  );
  if (!p0.length) console.log('   （无）');
  p0.forEach((r) => {
    const parts = [];
    if (r.overCount) parts.push(`溢出 ${r.overCount}`);
    if (r.truncCount) parts.push(`截断 ${r.truncCount}`);
    if (r.overlapCount) parts.push(`压字 ${r.overlapCount}`);
    if (r.squishCount) parts.push(`竖排 ${r.squishCount}`);
    console.log(`\n   ${r.vp} / ${r.pg}  →  ${parts.join(' · ')}`);
    r.over.slice(0, 2).forEach((o) => console.log(`      溢出 +${o.d}px w=${o.w} "${o.t}"`));
    r.trunc.slice(0, 2).forEach((t) => console.log(`      截断 少${t.cut}px "${t.t}"`));
    r.overlaps.slice(0, 2).forEach((o) =>
      console.log(`      压字 按钮"${o.btn}" 压 "${o.txt}" ${o.ox}×${o.oy}`),
    );
    r.squish.slice(0, 2).forEach((s) =>
      console.log(`      竖排 "${s.t}" 每行${s.perLine}字 ${s.w}px/${s.f}px`),
    );
  });

  /* P1：可读性 */
  console.log('\n═══ P1 · 可读性（行高 / 窄栅格 / 卡片边界）═══');
  console.log('   视口     页面    行高<1.5   窄栅格   卡片对比度  阴影α');
  rows
    .filter((r) => !r.skip)
    .forEach((r) => {
      const tightPct = Math.round((r.tight / r.n) * 100);
      const flag = tightPct >= 30 ? ' ⚠️' : '';
      console.log(
        `   ${r.vp.padEnd(8)} ${r.pg.padEnd(6)} ${String(r.tight).padStart(4)} (${String(tightPct).padStart(2)}%)${flag.padEnd(2)}  ${String(r.narrowCount).padStart(3)}      ${r.contrast ?? '—'}        ${r.shadowMaxAlpha ?? '—'}`,
      );
    });

  /* P2：层级 */
  console.log('\n═══ P2 · 层级（20–24px 占比 / 长段落）═══');
  console.log('   视口     页面    叶子   20-24px占比   长段落   全文');
  rows
    .filter((r) => !r.skip)
    .forEach((r) => {
      const pct = Math.round((r.band / r.n) * 100);
      const flag = pct >= 80 ? ' ⚠️' : '';
      console.log(
        `   ${r.vp.padEnd(8)} ${r.pg.padEnd(6)} ${String(r.n).padStart(4)}   ${String(pct).padStart(3)}%${flag.padEnd(3)}     ${String(r.longCount).padStart(3)}    ${r.chars}`,
      );
    });

  /* 字号分布明细 */
  console.log('\n═══ 字号分布（1680 桌面 + iP14 竖屏）═══');
  rows
    .filter((r) => !r.skip && (r.vp === '1680' || r.vp === 'iP14竖'))
    .forEach((r) => {
      console.log(
        `   ${r.vp.padEnd(8)} ${r.pg.padEnd(6)} ${r.size.map(([k, v]) => `${k}px×${v}`).join('  ')}`,
      );
    });

  /* 跳过的页面 */
  const skipped = rows.filter((r) => r.skip);
  if (skipped.length) {
    console.log('\n═══ 未找到入口 ════');
    const seen = new Set();
    skipped.forEach((r) => {
      const k = r.pg;
      if (seen.has(k)) return;
      seen.add(k);
      console.log(`   ${r.pg}`);
    });
  }

  console.log(`\n共扫描 ${rows.filter((r) => !r.skip).length} 个 页面×视口 组合`);
})();
