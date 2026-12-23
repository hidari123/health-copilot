/**
 * 逐卡片层级审计（只读）。
 *
 * 页面级字号分布会骗人：一页可以有很多 20px，但只要每张卡内部有
 * 标题 32 / 强调 26 / 正文 20 的层级，视觉就是清楚的。
 *
 * 真正的问题是：**某张卡内部，所有文字都是同一个字号** ——
 * 标题、正文、说明、来源全一样大，看不出重点。
 *
 * 这个脚本找出所有「卡内层级不足」的容器。
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

const PAGES = [
  { id: '总览', nav: '健康总览' },
  { id: '报告', nav: '健康报告' },
  { id: '趋势', nav: '趋势与多源' },
  { id: '问答', nav: '健康问答' },
  { id: '我', nav: '我' },
  { id: '行程', title: '行程报告' },
  { id: 'RFI', title: 'RFI 专项评测' },
];

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  const all = [];

  for (const pg of PAGES) {
    const ok = await page.evaluate(
      ({ nav, title }) => {
        const btns = [...document.querySelectorAll('button')];
        let b = null;
        if (nav) b = btns.find((x) => (x.textContent || '').trim() === nav);
        if (title) b = btns.find((x) => (x.getAttribute('title') || '').startsWith(title));
        if (b) { b.click(); return true; }
        return false;
      },
      { nav: pg.nav, title: pg.title },
    );
    if (!ok) { console.log(`${pg.id}: 未找到入口`); continue; }
    await page.waitForTimeout(1700);

    const cards = await page.evaluate(() => {
      const scope = document.querySelector('.hc-page') || document.body;

      // 候选卡片：有圆角 + 边框/背景 + 至少 3 个文本叶子
      // ⚠️ 第六阶段：只认**自己有表面**的容器（圆角 / 边框 / 非透明背景）。
      //    裸的 flex 行（只是排版容器，没有自己的表面）不算卡 ——
      //    否则它会被当成一张「卡」单独评估，
      //    报出「3 个文本全 20px」的假阳性（比如 RFI 的标题行、
      //    报告的生成链路条），而真正的卡片是有层级的。
      const cands = [...scope.querySelectorAll('div, section, article, li')].filter((e) => {
        const cs = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        if (r.width < 120 || r.height < 60) return false;
        const hasOwnSurface =
          cs.borderRadius !== '0px' ||
          cs.borderTopWidth !== '0px' ||
          cs.backgroundColor !== 'rgba(0, 0, 0, 0)';
        if (!hasOwnSurface) return false;
        const leaves = [...e.querySelectorAll('*')].filter(
          (x) => x.children.length === 0 && (x.textContent || '').trim(),
        );
        return leaves.length >= 3;
      });

      // ⚠️ 第六阶段：取**最外层**的卡（有自己的表面且包含其它卡），
      //    不是最内层。
      //    原因：最内层往往是「标题行 + 正文」的裸 flex 容器，
      //    它自己只有 3 个文本叶子，会被单独评估成「单一字号」，
      //    但真正的层级在**父卡**的标题上（26px）+ 内层的说明（20px）。
      //    取最外层 = 评估整张卡的完整层级，才是用户看到的东西。
      const outermost = cands.filter(
        (e) => !cands.some((o) => o !== e && o.contains(e)),
      );

      return outermost.map((e) => {
        const leaves = [...e.querySelectorAll('*')].filter(
          (x) => x.children.length === 0 && (x.textContent || '').trim(),
        );
        const sizes = {};
        const items = [];
        leaves.forEach((x) => {
          const cs = getComputedStyle(x);
          const f = Math.round(parseFloat(cs.fontSize));
          const t = (x.textContent || '').trim();
          sizes[f] = (sizes[f] || 0) + 1;
          items.push({
            f,
            w: cs.fontWeight,
            color: cs.color,
            t: t.slice(0, 18),
          });
        });
        const distinct = Object.keys(sizes).map(Number).sort((a, c) => c - a);
        const max = distinct[0];
        const min = distinct[distinct.length - 1];
        // 最大字号里有没有加粗的（标题特征）
        const maxBold = items.some((i) => i.f === max && +i.w >= 600);
        // 加粗的最大字号
        const boldSizes = items.filter((i) => +i.w >= 600).map((i) => i.f);
        const boldMax = boldSizes.length ? Math.max(...boldSizes) : 0;

        return {
          cls: String(e.className).slice(0, 50),
          n: leaves.length,
          distinct: distinct.length,
          sizes: Object.entries(sizes)
            .sort((a, c) => c[0] - a[0])
            .map(([k, v]) => `${k}px×${v}`)
            .join(' '),
          max,
          min,
          ratio: +(max / min).toFixed(2),
          boldMax,
          maxIsBold: maxBold,
          // 层级强度：最大字号 / 加粗最大字号（>1 说明有比粗体更大的字号）
          hierarchy: boldMax ? +(max / boldMax).toFixed(2) : 0,
          sample: items.slice(0, 4).map((i) => `${i.f}px${+i.w >= 600 ? 'B' : ''}"${i.t}"`).join(' | '),
        };
      });
    });

    all.push({ pg: pg.id, cards });
  }

  await b.close();

  // ── 输出 ──
  console.log('═══════════ 逐卡片层级审计 ═══════════\n');

  for (const { pg, cards } of all) {
    const flat = cards.filter((c) => c.distinct === 1);
    const weak = cards.filter((c) => c.distinct === 2 && c.ratio < 1.25);
    console.log(`\n── ${pg}（${cards.length} 张卡）`);
    console.log(`   单一字号（完全没层级）: ${flat.length} 张`);
    console.log(`   弱层级（2 档且差 <25%）: ${weak.length} 张`);

    if (flat.length) {
      console.log('   ┌ 单一字号的卡:');
      flat.slice(0, 8).forEach((c) =>
        console.log(`   │  ${c.n}个文本 全${c.max}px  ${c.cls}\n   │     ${c.sample}`),
      );
      if (flat.length > 8) console.log(`   │  …还有 ${flat.length - 8} 张`);
    }
    if (weak.length) {
      console.log('   ┌ 弱层级的卡:');
      weak.slice(0, 6).forEach((c) =>
        console.log(
          `   │  ${c.distinct}档 ${c.max}/${c.min}px (×${c.ratio})  ${c.cls}\n   │     ${c.sample}`,
        ),
      );
      if (weak.length > 6) console.log(`   │  …还有 ${weak.length - 6} 张`);
    }
  }

  // 全局汇总
  const allCards = all.flatMap((a) => a.cards.map((c) => ({ ...c, pg: a.pg })));
  const flatAll = allCards.filter((c) => c.distinct === 1);
  const weakAll = allCards.filter((c) => c.distinct === 2 && c.ratio < 1.25);
  console.log(`\n\n═══════ 汇总 ═══════`);
  console.log(`总卡片 ${allCards.length} 张`);
  console.log(`  单一字号（无层级）  ${flatAll.length} 张 = ${Math.round((flatAll.length / allCards.length) * 100)}%`);
  console.log(`  弱层级（<25% 差）   ${weakAll.length} 张 = ${Math.round((weakAll.length / allCards.length) * 100)}%`);
  console.log(`  有明确层级          ${allCards.length - flatAll.length - weakAll.length} 张`);

  // 按卡片类名归组
  const byCls = {};
  flatAll.concat(weakAll).forEach((c) => {
    const k = c.cls.replace(/\s+/g, ' ').slice(0, 40);
    (byCls[k] = byCls[k] || []).push(c);
  });
  console.log(`\n── 问题卡片按类名归组（top 10）──`);
  Object.entries(byCls)
    .sort((a, c) => c[1].length - a[1].length)
    .slice(0, 10)
    .forEach(([k, v]) => {
      const pages = [...new Set(v.map((x) => x.pg))].join('/');
      console.log(`   ${String(v.length).padStart(3)}×  [${pages}]  ${k}`);
      console.log(`        ${v[0].sizes}  例: ${v[0].sample.slice(0, 90)}`);
    });
})();
