/**
 * 手机端补扫（只读）。
 *
 * 上次全量扫描在 iPhone 上只找到「我」页 —— 因为真机导航是底部 tab，
 * 文本是「总览 / 报告 / 趋势 / 问小P」而不是「健康总览 / 健康报告」。
 *
 * 同时修掉竖排检测的假阳性：短数字（92 / 6.8 / ms / 01）本来就该
 * 在窄容器里，不是断裂。真正的断裂是**多字中文词**被压成竖排。
 */
const { chromium, devices } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

// 真机底部 tab 文本 + 可能的其它入口
const MOBILE_PAGES = [
  { id: '总览', nav: ['总览', '健康总览'] },
  { id: '报告', nav: ['报告', '健康报告'] },
  { id: '趋势', nav: ['趋势', '趋势与多源'] },
  { id: '问小P', nav: ['问小P', '健康问答'] },
  { id: '我', nav: ['我'] },
];

const measure = () => {
  const refRight = window.innerWidth;
  const scope = document.querySelector('.hc-page') || document.body;
  const leaves = [...scope.querySelectorAll('*')].filter(
    (e) => e.children.length === 0 && (e.textContent || '').trim(),
  );

  /* 竖排断裂：只认**多字中文**（≥3 个汉字），排除纯数字/单位 */
  const squish = [];
  scope.querySelectorAll('*').forEach((e) => {
    if (e.children.length) return;
    const t = (e.textContent || '').trim();
    if (t.length < 3 || t.length > 16) return;
    // 必须含 ≥3 个汉字
    const han = (t.match(/[\u4e00-\u9fa5]/g) || []).length;
    if (han < 3) return;
    const cs = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    const f = parseFloat(cs.fontSize);
    if (!f) return;
    const perLine = r.width / f;
    if (perLine < 2.6 && r.height > f * 1.7) {
      squish.push({
        t,
        han,
        perLine: +perLine.toFixed(1),
        w: Math.round(r.width),
        h: Math.round(r.height),
        f: Math.round(f),
        cls: String(e.getAttribute('class') || '').slice(0, 60),
      });
    }
  });

  /* 溢出视口 */
  const over = [];
  scope.querySelectorAll('*').forEach((e) => {
    const r = e.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    const d = r.right - refRight;
    if (d > 1) {
      over.push({
        d: Math.round(d),
        w: Math.round(r.width),
        t: (e.textContent || '').trim().slice(0, 22),
        cls: String(e.getAttribute('class') || '').slice(0, 50),
      });
    }
  });
  over.sort((a, b) => b.d - a.d);

  /* 真截断 */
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
        t: t.slice(0, 24),
        cls: String(e.className).slice(0, 50),
      });
    }
  });
  trunc.sort((a, b) => b.cut - a.cut);

  /* 按钮压文字 */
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
          btn: (btn.textContent || '').trim().slice(0, 16),
          txt: (e.textContent || '').trim().slice(0, 24),
          ox: Math.round(ox),
          oy: Math.round(oy),
          btnCls: String(btn.className).slice(0, 50),
        });
      }
    });
  });

  /* 窄栅格 */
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
      (x) => x.children.length === 0 && (x.textContent || '').trim().length > 10,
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
        cls: String(e.className).slice(0, 55),
      });
    }
  });

  /* 行高 + 字号 */
  let tight = 0;
  const size = {};
  leaves.forEach((e) => {
    const cs = getComputedStyle(e);
    const f = Math.round(parseFloat(cs.fontSize));
    size[f] = (size[f] || 0) + 1;
    const lh = parseFloat(cs.lineHeight);
    if (f && lh && lh / f < 1.5) tight++;
  });

  const root = getComputedStyle(document.documentElement);
  return {
    fsDevice: root.getPropertyValue('--fs-device').trim(),
    rootPx: +parseFloat(root.fontSize).toFixed(2),
    vw: window.innerWidth,
    vh: window.innerHeight,
    n: leaves.length,
    chars: (scope.textContent || '').replace(/\s+/g, '').length,
    size: Object.entries(size).sort((a, b) => b[1] - a[1]).slice(0, 6),
    band: Object.entries(size)
      .filter(([k]) => +k >= 20 && +k <= 24)
      .reduce((s, [, v]) => s + v, 0),
    tight,
    squish,
    over: over.slice(0, 5),
    overCount: over.length,
    trunc: trunc.slice(0, 5),
    truncCount: trunc.length,
    overlaps: overlaps.slice(0, 5),
    overlapCount: overlaps.length,
    narrow: narrow.slice(0, 4),
    narrowCount: narrow.length,
  };
};

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

  for (const name of ['iPhone 14', 'iPhone 14 landscape']) {
    const ctx = await b.newContext({ ...devices[name], locale: 'zh-CN' });
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(2800);

    console.log(`\n═══════════ ${name} ═══════════`);

    // 先看有哪些 tab
    const tabs = await page.evaluate(() => {
      const nav = document.querySelector('nav');
      if (!nav) return [];
      return [...nav.querySelectorAll('button')].map((b) => (b.textContent || '').trim());
    });
    console.log(`底部 tab: ${JSON.stringify(tabs)}`);

    const env0 = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return {
        fsDevice: cs.getPropertyValue('--fs-device').trim(),
        rootPx: +parseFloat(cs.fontSize).toFixed(2),
        w: window.innerWidth,
        h: window.innerHeight,
      };
    });
    console.log(
      `环境: ${env0.w}×${env0.h}  --fs-device=${env0.fsDevice}  root=${env0.rootPx}px` +
        (env0.fsDevice === '1' ? '  ⚠️ 未缩放' : ''),
    );

    for (const pg of MOBILE_PAGES) {
      const ok = await page.evaluate((names) => {
        const btns = [...document.querySelectorAll('button')];
        for (const n of names) {
          const b = btns.find((x) => (x.textContent || '').trim() === n);
          if (b) {
            b.click();
            return n;
          }
        }
        return null;
      }, pg.nav);
      if (!ok) {
        console.log(`\n── ${pg.id}: 未找到入口 ──`);
        continue;
      }
      await page.waitForTimeout(1600);
      await page.evaluate(() => {
        let s = document.querySelector('.hc-page');
        while (s && s.scrollHeight <= s.clientHeight + 4) s = s.parentElement;
        if (s) {
          s.scrollTop = s.scrollHeight;
          s.scrollTop = 0;
        }
      });
      await page.waitForTimeout(600);

      const m = await page.evaluate(measure);
      const pct = Math.round((m.band / m.n) * 100);
      const tightPct = Math.round((m.tight / m.n) * 100);

      console.log(
        `\n── ${pg.id}（${m.n} 叶子 / ${m.chars} 字）`,
      );
      console.log(`   字号 ${m.size.map(([k, v]) => `${k}px×${v}`).join('  ')}`);
      console.log(`   20–24px ${pct}%   行高<1.5 ${m.tight} (${tightPct}%)`);

      if (m.overCount) {
        console.log(`   ⚠️ 溢出 ${m.overCount} 处`);
        m.over.forEach((o) => console.log(`      +${o.d}px w=${o.w} "${o.t}"  ${o.cls}`));
      }
      if (m.truncCount) {
        console.log(`   ⚠️ 截断 ${m.truncCount} 处`);
        m.trunc.forEach((t) => console.log(`      少${t.cut}px "${t.t}"  ${t.cls}`));
      }
      if (m.overlapCount) {
        console.log(`   ⚠️ 按钮压文字 ${m.overlapCount} 处`);
        m.overlaps.forEach((o) =>
          console.log(`      按钮"${o.btn}" 压 "${o.txt}" ${o.ox}×${o.oy}px`),
        );
      }
      if (m.squish.length) {
        console.log(`   ⚠️ 竖排断裂 ${m.squish.length} 处`);
        m.squish.forEach((s) =>
          console.log(`      "${s.t}" 每行${s.perLine}字 ${s.w}×${s.h}px/${s.f}px\n         ${s.cls}`),
        );
      }
      if (m.narrowCount) {
        console.log(`   ⚠️ 窄栅格 ${m.narrowCount} 处`);
        m.narrow.forEach((n) =>
          console.log(`      ${n.cols}列 ${n.colW}px/${n.f}px = 每行${n.perLine}字 "${n.t}…"`),
        );
      }
      if (!m.overCount && !m.truncCount && !m.overlapCount && !m.squish.length && !m.narrowCount) {
        console.log('   ✓ 无 P0 问题');
      }
    }

    await ctx.close();
  }

  await b.close();
})();
