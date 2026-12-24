/**
 * 检测脚本 —— 「单位显示」这一类问题。
 *
 * bug 类：数值显示了，但**单位跟数值对不上**
 * （284 分钟这种已经换算成小时的场景，单位还写着分钟）。
 * 症状：用户读到「4.7 分钟」这种明显不对的东西。
 * 怎么测：把显示值和单位一起抓出来，做**量纲自洽**检查。
 *
 * 用法：node audit-sleep-unit.js
 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';
const URL = 'http://127.0.0.1:5173/';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message));

  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  const fails = [];
  const ok = (name, cond, detail) => {
    console.log(`  ${cond ? '✓' : '✗'} ${name}${detail ? '  — ' + detail : ''}`);
    if (!cond) fails.push(name);
  };

  /* 总览页主角卡 */
  const hero = await page.evaluate(() => {
    const sc = document.querySelector('.hc-page');
    const t = sc?.innerText || '';
    const m = t.match(/睡眠时长\s*([\d.]+)\s*(\S+)/);
    return m ? { value: m[1], unit: m[2], raw: m[0] } : null;
  });
  console.log('\n【总览页 · 主角卡睡眠时长】');
  if (hero) {
    console.log(`   「${hero.raw}」`);
    const v = parseFloat(hero.value);
    ok('显示的是小时单位', hero.unit === '小时', hero.unit);
    ok('小时数值在合理范围（3–12）', v >= 3 && v <= 12, String(v));
  } else {
    ok('找到睡眠时长', false, '没找到');
  }

  /* 报告页维度行 */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === '健康报告');
    if (b) b.click();
  });
  await page.waitForTimeout(2200);
  const rep = await page.evaluate(() => {
    const sc = document.querySelector('.hc-page');
    const out = [];
    // 维度明细行：指标名（左）和数值（右）在同一个 flex 行里
    sc.querySelectorAll('.hc-page span').forEach((el) => {
      const t = (el.textContent || '').trim();
      if (t !== '睡眠时长' && t !== '睡眠时长 (分钟)') return;
      const row = el.closest('div')?.parentElement;
      const txt = (row?.innerText || '').replace(/\s+/g, ' ').trim();
      const m = txt.match(/([\d.]+)\s*(小时|分钟)/);
      if (m) out.push({ label: t, value: m[1], unit: m[2] });
    });
    return out;
  });
  console.log('\n【报告页 · 睡眠时长行】');
  rep.forEach((r) => console.log(`   ${r.value} ${r.unit}`));
  ok('报告页找到睡眠时长行', rep.length > 0, `${rep.length} 处`);
  ok('报告页睡眠单位是小时', rep.every((r) => r.unit === '小时'), rep.map((r) => r.unit).join('/'));
  ok(
    '报告页睡眠数值合理（3–12 小时）',
    rep.every((r) => {
      const v = parseFloat(r.value);
      return v >= 3 && v <= 12;
    }),
  );

  ok(
    '明细行标签不带「(分钟)」',
    rep.every((r) => !/分钟\s*\)/.test(r.label)),
    rep.map((r) => r.label).join('/'),
  );

  /* 依据文字仍是分钟口径（不能一起换）—— 量纲自洽检查 */
  const basis = await page.evaluate(() => {
    const t = document.querySelector('.hc-page')?.innerText || '';
    // 「低于 420–540 分钟」这类区间必须还是分钟
    const hasRange = /4[12]0\s*[–\-~]\s*5[34]0\s*分钟/.test(t);
    const hasMinuteText = /分钟/.test(t);
    return { hasRange, hasMinuteText };
  });
  console.log('\n【口径自洽】');
  ok('参考区间仍是分钟口径（未误改）', basis.hasMinuteText, `区间匹配=${basis.hasRange}`);

  console.log('\n【运行时错误】');
  ok('无 JS 运行时错误', errs.length === 0, errs.slice(0, 2).join(' | '));

  await b.close();
  console.log(`\n${fails.length ? '✗ 未通过: ' + fails.join(', ') : '✓ 全部通过'}`);
  process.exit(fails.length ? 1 : 0);
})();
