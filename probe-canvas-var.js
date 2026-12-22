/** 验证 ECharts/canvas 是否认 CSS 变量（只读）。 */
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2000);

  const r = await page.evaluate(() => {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 4;
    const g = c.getContext('2d');

    const probe = (style) => {
      g.clearRect(0, 0, 4, 4);
      g.fillStyle = '#000';
      g.fillStyle = style; // 非法值会被忽略，保留上一个
      g.fillRect(0, 0, 4, 4);
      const d = g.getImageData(0, 0, 1, 1).data;
      return `rgba(${d[0]},${d[1]},${d[2]},${d[3]})`;
    };

    return {
      '硬编码 #1D6EA5': probe('#1D6EA5'),
      'var(--hc-brand)': probe('var(--hc-brand)'),
      'var(--hc-card)': probe('var(--hc-card)'),
      'var(--hc-sunken)': probe('var(--hc-sunken)'),
      'color-mix': probe('color-mix(in srgb, #1D6EA5 50%, transparent)'),
    };
  });

  console.log('════ canvas fillStyle 对各种颜色写法的实际结果 ════');
  Object.entries(r).forEach(([k, v]) => console.log(`  ${k.padEnd(24)} → ${v}`));
  console.log('\n（rgba(0,0,0,255) = 解析失败，保留了上一次的黑色）');

  await b.close();
})();
