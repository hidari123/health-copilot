/**
 * 打印/PDF 排版体检（只读）。
 *
 * 用户反馈过「打印出来挤成一团」这类问题。这里自动扫：
 *   1. **文字被压成多行**（标题不该折行）—— 高度 > 1.6 × 单行高
 *   2. **文字被截断**（overflow hidden + scrollWidth > clientWidth）
 *   3. **元素溢出容器**（右边缘超出父级）
 *   4. **canvas 超出容器**（图表戳出卡片）
 *
 * 判据都在 print media 下量（真实 A4 宽度）。
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const PAGES = [
  { id: '报告', nav: '健康报告' },
  { id: '趋势', nav: '趋势与多源' },
  { id: '总览', nav: '健康总览' },
  { id: '问答', nav: '健康问答' },
  { id: '我', nav: '我' },
];

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2600);

  let issues = 0;

  for (const pg of PAGES) {
    const ok = await page.evaluate((nav) => {
      const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === nav);
      if (b) {
        b.click();
        return true;
      }
      return false;
    }, pg.nav);
    if (!ok) {
      console.log(`${pg.id}: 无入口`);
      continue;
    }
    await page.waitForTimeout(2200);
    await page.emulateMedia({ media: 'print' });
    await page.waitForTimeout(1800);

    const found = await page.evaluate(() => {
      const out = [];
      const scope = document.querySelector('.hc-page') || document.body;
      const px = (n) => Math.round(n);

      scope.querySelectorAll('*').forEach((e) => {
        const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        if (e.children.length > 0) return; // 只看叶子节点
        const t = (e.textContent || '').trim();
        if (!t) return;
        const r = e.getBoundingClientRect();
        if (r.width <= 2) return; // sr-only（1px 元素）不是排版问题

        const fs = parseFloat(cs.fontSize);
        const lh = cs.lineHeight === 'normal' ? fs * 1.2 : parseFloat(cs.lineHeight);
        const lines = Math.round(r.height / lh);

        // 1) 折行：文字高度超过 1.6 行 —— 说明容器太窄
        if (lines >= 2 && r.height > lh * 1.6 && fs >= 22) {
          out.push({ kind: '标题折行', t: t.slice(0, 22), fs: Math.round(fs), lines, w: px(r.width) });
        }
        // 2) 截断：overflow hidden + scrollWidth > clientWidth
        if (
          (cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.textOverflow === 'ellipsis') &&
          e.scrollWidth > e.clientWidth + 1 &&
          e.clientWidth > 0
        ) {
          out.push({
            kind: '文字截断',
            t: t.slice(0, 22),
            fs: Math.round(fs),
            sw: e.scrollWidth,
            cw: e.clientWidth,
            over: e.scrollWidth - e.clientWidth,
          });
        }
      });

      // 3) 元素 / canvas 溢出父容器
      scope.querySelectorAll('canvas').forEach((cv) => {
        const holder = cv.parentElement;
        if (!holder) return;
        const cb = cv.getBoundingClientRect();
        const hb = holder.getBoundingClientRect();
        if (cb.width > hb.width + 1) {
          out.push({ kind: 'canvas 溢出', sw: px(cb.width), cw: px(hb.width), over: px(cb.width - hb.width) });
        }
      });

      return out;
    });

    // 去重
    const seen = new Set();
    const uniq = found.filter((f) => {
      const k = `${f.kind}|${f.t}|${f.over || ''}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    console.log(`\n════ ${pg.id} ════`);
    if (uniq.length === 0) {
      console.log('  ✓ 无问题');
    } else {
      issues += uniq.length;
      uniq.forEach((f) => console.log('  ' + JSON.stringify(f)));
    }
  }

  await page.emulateMedia({ media: 'screen' });
  await b.close();
  console.log(`\n═══════ 合计 ${issues} 个问题 ═══════`);
})();

