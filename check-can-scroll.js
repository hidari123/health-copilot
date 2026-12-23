/** 决定性验证：报告页手机上到底能不能滚（只读）。 */
const { chromium, devices } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ ...devices['iPhone 14'], locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2800);

  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(
      (x) => (x.textContent || '').trim() === '报告',
    );
    if (b) b.click();
  });
  await page.waitForTimeout(1800);

  // 当前可见文本
  const snapshot = () =>
    page.evaluate(() => {
      const scope = document.querySelector('.hc-page') || document.body;
      const leaves = [...scope.querySelectorAll('*')].filter((e) => {
        if (e.children.length) return false;
        const t = (e.textContent || '').trim();
        if (!t) return false;
        const r = e.getBoundingClientRect();
        return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < window.innerHeight;
      });
      return {
        n: leaves.length,
        texts: leaves.map((e) => (e.textContent || '').trim().slice(0, 18)),
      };
    });

  const before = await snapshot();
  console.log(`滚之前可见 ${before.n} 个文本`);
  console.log('  ' + before.texts.slice(0, 10).join(' | '));

  // 列出所有能滚的元素 + 它们的实际可滚量
  const scrollers = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('*').forEach((e) => {
      const room = e.scrollHeight - e.clientHeight;
      if (room > 4) {
        const cs = getComputedStyle(e);
        out.push({
          tag: e.tagName.toLowerCase(),
          cls: String(e.className).slice(0, 50),
          room,
          clientH: e.clientHeight,
          scrollH: e.scrollHeight,
          overflowY: cs.overflowY,
          canScroll: cs.overflowY === 'auto' || cs.overflowY === 'scroll' || cs.overflowY === 'overlay',
        });
      }
    });
    return out;
  });
  console.log(`\n有滚动余量的元素 ${scrollers.length} 个`);
  scrollers.forEach((s) =>
    console.log(
      `   ${s.tag}.${s.cls}\n      余量 ${s.room}px  clientH=${s.clientH} scrollH=${s.scrollH} overflowY=${s.overflowY} ${s.canScroll ? '✓可滚' : '✗不可滚'}`,
    ),
  );

  // 真的滚：所有可滚的都滚到底
  await page.evaluate(() => {
    document.querySelectorAll('*').forEach((e) => {
      const cs = getComputedStyle(e);
      if (
        (cs.overflowY === 'auto' || cs.overflowY === 'scroll') &&
        e.scrollHeight > e.clientHeight + 4
      ) {
        e.scrollTop = e.scrollHeight;
      }
    });
  });
  await page.waitForTimeout(900);

  const after = await snapshot();
  console.log(`\n滚到底后可见 ${after.n} 个文本`);
  console.log('  ' + after.texts.slice(0, 10).join(' | '));

  const changed = JSON.stringify(before.texts) !== JSON.stringify(after.texts);
  console.log(`\n内容是否变化: ${changed ? '✓ 能滚' : '✗ 滚不动'}`);

  // 用鼠标滚轮再试一次（真实用户操作）
  await page.mouse.move(195, 400);
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(900);
  const wheel = await snapshot();
  const wheelChanged = JSON.stringify(after.texts) !== JSON.stringify(wheel.texts);
  console.log(`滚轮操作后内容是否变化: ${wheelChanged ? '✓ 能滚' : '✗ 滚不动'}`);
  console.log('  ' + wheel.texts.slice(0, 10).join(' | '));

  await page.screenshot({ path: 'C:/work/shot-report-scrolled.png' });
  await b.close();
})();
