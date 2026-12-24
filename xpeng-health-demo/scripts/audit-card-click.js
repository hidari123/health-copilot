/**
 * 检测脚本 —— 「指标卡点不动」这一类回归。
 *
 * bug 类：卡片有数据、有 hover 态，但**没有点击行为**。
 * 症状：用户点了没反应；自动化测不出来（因为不报错）。
 * 怎么测：点它，看**有没有发生导航**（不是看有没有报错）。
 *
 * 用法：node audit-card-click.js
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

  // 总览页的 4 张指标卡
  const cards = await page.evaluate(() => {
    const sc = document.querySelector('.hc-page');
    if (!sc) return [];
    // HcMetricCard 的根是 div[role=button]（有 onClick 时）
    return [...sc.querySelectorAll('[role="button"]')].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        label: el.innerText.split('\n')[0].trim(),
        w: Math.round(r.width),
        h: Math.round(r.height),
        cursor: getComputedStyle(el).cursor,
        hasTab: el.getAttribute('tabindex'),
      };
    });
  });
  console.log(`\n【总览页可点元素】${cards.length} 个`);
  cards.forEach((c) => console.log(`   ${c.label}  ${c.w}×${c.h}  cursor=${c.cursor}  tabindex=${c.hasTab}`));

  ok('总览页有 4 张可点指标卡', cards.length === 4, `${cards.length} 个`);
  ok('指标卡 cursor 是 pointer', cards.every((c) => c.cursor === 'pointer'));
  ok('指标卡可聚焦（tabindex=0）', cards.every((c) => c.hasTab === '0'));

  // 点第 1 张卡 → 应该跳到健康报告页
  const before = await page.evaluate(() => document.querySelector('.hc-page')?.innerText?.slice(0, 60) ?? '');
  const first = await page.$('.hc-page [role="button"]');
  if (first) {
    await first.click();
    await page.waitForTimeout(1800);
  }
  const after = await page.evaluate(() => {
    const t = document.querySelector('.hc-page')?.innerText ?? '';
    return { head: t.split('\n')[0]?.trim() ?? '', isReport: /健康报告|11 个健康维度/.test(t.slice(0, 200)) };
  });
  console.log(`\n【点第 1 张卡后】${before.replace(/\n/g, ' ').slice(0, 40)}  →  ${after.head}`);
  ok('点指标卡发生导航（到健康报告）', after.isReport, after.head);

  // 键盘可达性：Tab 到卡片按回车
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2200);
  const kb = await page.evaluate(() => {
    const el = document.querySelector('.hc-page [role="button"]');
    if (!el) return { found: false };
    el.focus();
    return { found: true, focused: document.activeElement === el };
  });
  ok('指标卡可以 focus', kb.found && kb.focused);

  console.log('\n【运行时错误】');
  ok('无 JS 运行时错误', errs.length === 0, errs.slice(0, 2).join(' | '));

  await b.close();
  console.log(`\n${fails.length ? '✗ 未通过: ' + fails.join(', ') : '✓ 全部通过'}`);
  process.exit(fails.length ? 1 : 0);
})();
