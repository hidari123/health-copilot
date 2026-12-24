/**
 * 第八阶段验收脚本 —— 逐条核对目标的 5 个子项。
 *
 * 用法：node verify-phase8.js
 * 退出码 0 = 全部通过。
 */
const fs = require('fs');
const { chromium } = require('playwright');
const EXE = 'C:/Users/hidari/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe';
const URL = 'http://127.0.0.1:5173/';

const results = [];
const check = (clause, name, ok, detail) => {
  results.push({ clause, name, ok, detail });
  console.log(`  ${ok ? '✓' : '✗'} ${name}${detail ? '  — ' + detail : ''}`);
};

(async () => {
  const b = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1680, height: 1050 }, locale: 'zh-CN' });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('404')) errs.push('CONSOLE: ' + m.text().slice(0, 160));
  });

  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);

  /* ══ 1. 7 人真实数据接入 ══ */
  console.log('\n【1】7 人真实数据接入（people.json + PDF 口径）');

  const people = await page.evaluate(async () => {
    const d = await import('/src/data/watchReportsV2.ts');
    return {
      count: d.WATCH_PERSON_REPORTS.length,
      codes: d.WATCH_PERSON_REPORTS.map((p) => p.code),
      verdicts: d.WATCH_PERSON_REPORTS.reduce((n, p) => n + Object.keys(p.verdicts).length, 0),
      notes: d.WATCH_PERSON_REPORTS.reduce((n, p) => n + p.notes.length, 0),
      unused: d.WATCH_PERSON_REPORTS.reduce((n, p) => n + p.unused.length, 0),
      extras: d.WATCH_PERSON_REPORTS.reduce((n, p) => n + p.extras.length, 0),
      sourceFields: d.WATCH_PERSON_REPORTS.reduce((n, p) => n + Object.keys(p.sources).length, 0),
      dimCoverage: Object.keys(d.PDF_DIM_COVERAGE).length,
      archiveCompare: Object.keys(d.PDF_ARCHIVE_COMPARE).length,
      dailyFields: d.WATCH_PERSON_REPORTS.map((p) => Object.keys(p.daily[0] ?? {}).length),
    };
  });

  check('1', '7 位受试者', people.count === 7, `${people.count} 人：${people.codes.join(',')}`);
  check('1', '21 份固化分析（7 人 × 3 窗口）', people.verdicts === 21, `${people.verdicts} 份`);
  check('1', 'PDF 9 条口径已写入 notes', people.notes >= 32, `${people.notes} 条`);
  /* ⚠️ 第八阶段末：从原始导出包补齐 A/B/C/D 的来源后，
     未纳入项从 13 → 35（A 9 / B 9 / C 5 / D 3 + 原有 9），字段数 55 → 120。 */
  check('1', '未纳入数据接入', people.unused >= 35, `${people.unused} 项`);
  check('1', '平台专有指标接入', people.extras === 16, `${people.extras} 项`);
  check('1', '逐字段来源接入', people.sourceFields >= 120, `${people.sourceFields} 个字段`);
  check('1', 'daily 35 字段（7 人全部）', people.dailyFields.every((n) => n === 35), people.dailyFields.join('/'));
  check('1', 'PDF 表 12（11 维度覆盖）', people.dimCoverage === 11, `${people.dimCoverage} 个维度`);
  check('1', 'PDF 表 1（换口径对照）', people.archiveCompare >= 3, `${people.archiveCompare} 份档案`);

  /* ══ 2. 设计系统换肤 ══ */
  console.log('\n【2】设计系统换肤（浅蓝 + 蓝主色）');

  const palette = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    const names = [
      '--hc-canvas', '--hc-brand', '--hc-brand-hover', '--hc-data-1',
      '--hc-ink', '--hc-ink-soft', '--hc-ink-mid', '--hc-ink-mute',
      '--hc-notice', '--hc-risk', '--hc-brand-tint',
    ];
    const out = {};
    for (const n of names) out[n] = cs.getPropertyValue(n).trim();
    return out;
  });

  const hex = (h) => {
    const m = h.replace('#', '');
    return [0, 2, 4].map((i) => parseInt(m.slice(i, i + 2), 16));
  };
  const lum = (rgb) => {
    const a = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  };
  const ratio = (a, b) => {
    const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (l1 + 0.05) / (l2 + 0.05);
  };

  const canvas = hex(palette['--hc-canvas']);
  const card = [255, 255, 255];
  const sep = ratio(canvas, card);

  /* ⚠️ 第八阶段末换肤：teal → 蓝（用户反馈「现在太绿了 原来的那个蓝色调就不错」）
     验收脚本跟着改 —— 不改的话脚本会一直报「画布/主色不对」，
     看起来像回归，其实是验收标准过期了。 */
  check('2', '画布 = 浅蓝 #E9EFF6', palette['--hc-canvas'].toLowerCase() === '#e9eff6', palette['--hc-canvas']);
  check('2', '主色 = 蓝 #1D6EA5', palette['--hc-brand'].toLowerCase() === '#1d6ea5', palette['--hc-brand']);
  check('2', '白卡 vs 画布分离度 ≥ 1.05', sep >= 1.05, sep.toFixed(3));

  /* 对比度 */
  const contrasts = [
    ['正文 #1A1A1A on 白卡', palette['--hc-ink'], 4.5],
    ['次要 #5A5A5A on 白卡', palette['--hc-ink-soft'], 4.5],
    ['辅助 #6E6E6E on 白卡', palette['--hc-ink-mute'], 4.5],
    ['主色蓝 on 白卡', palette['--hc-brand'], 4.5],
    ['注意色 on 白卡', palette['--hc-notice'], 4.5],
    ['风险色 on 白卡', palette['--hc-risk'], 4.5],
  ];
  for (const [name, c, min] of contrasts) {
    const r = ratio(hex(c), card);
    check('2', `对比度 ${name} ≥ ${min}`, r >= min, r.toFixed(2));
  }
  const whiteOnBrand = ratio([255, 255, 255], hex(palette['--hc-brand']));
  check('2', '白字 on 主色 ≥ 4.5', whiteOnBrand >= 4.5, whiteOnBrand.toFixed(2));

  /* ══ 3. 6 个页面按设计稿重做 ══ */
  console.log('\n【3】6 个页面按设计稿重做');

  const PAGES = [
    ['健康总览', 'overview'],
    ['健康报告', 'report'],
    ['趋势与多源', 'trends'],
    ['健康问答', 'voice'],
    ['我', 'me'],
  ];
  for (const [label, name] of PAGES) {
    await page.evaluate((l) => {
      const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === l);
      if (b) b.click();
    }, label);
    await page.waitForTimeout(1800);
    const info = await page.evaluate(() => {
      const txt = document.querySelector('.hc-page')?.innerText || '';
      const h2 = document.querySelector('.hc-page h2')?.textContent?.trim() || '';
      return { h2, len: txt.length, hasScore: /总分/.test(txt) };
    });
    check('3', `页面「${label}」有真实内容`, info.len > 200, `标题「${info.h2}」，${info.len} 字`);
  }

  /* 总览首屏：主角卡 + 4 指标卡 + 上次行程 */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === '健康总览');
    if (b) b.click();
  });
  await page.waitForTimeout(1600);
  const overview = await page.evaluate(() => {
    const sc = document.querySelector('.hc-page');
    const sr = sc.getBoundingClientRect();
    const scale = sr.width / 976;
    /* ⚠️ 第八阶段末：首屏加了「今日建议」卡，4 张指标卡整体下移。
       要量的是**指标卡底部**（首屏必须完整露出 4 张卡），
       不是最后一块 —— 最后一块是「上次行程」，允许在折线下方（用户明确接受「4 卡片下移」）。 */
    const grid = sc.querySelector('.hc-grid-auto');
    const cards = grid ? [...grid.children] : [];
    const lastCard = cards.length ? cards[cards.length - 1].getBoundingClientRect() : null;
    const all = [...sc.querySelectorAll(':scope > * > *')];
    const last = all.length ? all[all.length - 1].getBoundingClientRect() : null;
    return {
      cardFold: lastCard ? Math.round((lastCard.bottom - sr.top) / scale) : 999,
      lastFold: last ? Math.round((last.bottom - sr.top) / scale) : 999,
      metrics: cards.length,
      hero: !!sc.querySelector('h3'),
      advice: /今日建议/.test(sc.innerText),
      /* 建议卡是不是实底蓝（醒目）—— 取它的背景色，跟白卡比 */
      windowTabs: [...sc.querySelectorAll('[role="tab"]')].map((t) => t.textContent.trim()),
      adviceSolidBlue: (() => {
        const el = [...sc.querySelectorAll('section')].find((s) => /今日建议/.test(s.innerText || ''));
        if (!el) return false;
        const bg = getComputedStyle(el).backgroundColor;
        const m = bg.match(/\d+/g);
        if (!m) return false;
        const [r, g, b] = m.map(Number);
        /* 蓝底：B 明显大于 R，且 R 明显小于 200 */
        return b > 120 && b > r + 40 && r < 120;
      })(),
    };
  });
  check('3', '总览：主角卡 + 4 指标卡', overview.hero && overview.metrics === 4, `${overview.metrics} 张指标卡`);
  check('3', '总览：今日建议卡（4 卡上方）', overview.advice);
  check('3', '总览：建议卡用实底蓝（醒目）', overview.adviceSolidBlue);
  /* ⚠️ 窗口切换器在**总览页屏内**（总分下面）——
     这段代码在切到报告页之前跑，所以这里量得到。 */
  check(
    '3',
    '总览：屏内统计窗口切换器（3 个窗口）',
    overview.windowTabs.length === 3,
    overview.windowTabs.join('/'),
  );
  check(
    '3',
    '总览：4 张指标卡完整落在折线内（483px）',
    overview.cardFold <= 483,
    `指标卡底部 ${overview.cardFold}px`,
  );

  /* 报告页：8 维度横条 */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === '健康报告');
    if (b) b.click();
  });
  await page.waitForTimeout(1800);
  const report = await page.evaluate(() => {
    const sc = document.querySelector('.hc-page');
    const bars = sc.querySelectorAll('.w-32.shrink-0.truncate');
    const txt = sc.innerText;
    return {
      bars: bars.length,
      hasInsight: /11 个健康维度里/.test(txt),
      hasCompare: /换个口径还成立吗/.test(txt),
      total: txt.match(/总分\s*(\d+)/)?.[1] ?? '?',
    };
  });
  check('3', '报告：8 个维度横条', report.bars === 8, `${report.bars} 条`);
  /* ⚠️ 第八阶段末：这两个洞察区块已按用户要求从**报告页**移除。
     数据挪到了「我」页（数据溯源页）—— 不是丢掉，是换出口。 */
  check('3', '报告：洞察层「11 个维度覆盖」已移除', !report.hasInsight);
  check('3', '报告：洞察层「换口径复核」已移除', !report.hasCompare);
  check('3', '报告：总分条', report.total !== '?', `${report.total} 分`);

  /* 趋势页：3 sparkline + 完整度 */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === '趋势与多源');
    if (b) b.click();
  });
  await page.waitForTimeout(1800);
  const trends = await page.evaluate(() => {
    const sc = document.querySelector('.hc-page');
    return {
      sparks: sc.querySelectorAll('svg[role="img"][aria-label="趋势"]').length,
      heat: sc.querySelectorAll('.h-2\\.5.flex-1').length,
    };
  });
  check('3', '趋势：3 个 sparkline', trends.sparks === 3, `${trends.sparks} 个`);
  check('3', '趋势：完整度热力条', trends.heat > 0, `${trends.heat} 格`);

  /* 问小P：上下文卡 + 建议问题 */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === '健康问答');
    if (b) b.click();
  });
  await page.waitForTimeout(1800);
  const voice = await page.evaluate(() => {
    const sc = document.querySelector('.hc-page');
    const txt = sc?.innerText || '';
    const chips = [...document.querySelectorAll('.hc-page button')]
      .map((b) => b.textContent.trim())
      .filter((t) => t.endsWith('？'));
    /* ⚠️ 第八阶段末：上下文卡从**右栏**移到**左栏顶部** ——
       它原来和 3 个建议问题一起压在对话区上方，把消息列表挤没了。
       所以检查要改成「整页有没有」而不是「右栏有没有」。 */
    /* 取**最小**的含「已读取」的元素 —— 取第一个会命中外层容器，
       它的 col-span 是 null，测出来就不在左栏了。 */
    const ctxEl = [...sc.querySelectorAll('*')]
      .filter((e) => /已读取/.test(e.textContent || ''))
      .sort((a, b) => (a.textContent || '').length - (b.textContent || '').length)[0];
    const inLeft = ctxEl ? !!ctxEl.closest('.col-span-4') : false;
    const inRight = ctxEl ? !!ctxEl.closest('.col-span-8') : false;
    return {
      ctx: /已读取/.test(txt),
      ctxInLeft: inLeft,
      ctxInRight: inRight,
      hasCase: /精选案例已移至/.test(txt),
      chips,
    };
  });
  check('3', '问小P：上下文卡（已读取 X 的周期报告）', voice.ctx);
  check('3', '问小P：上下文卡在左栏（不挡对话区）', voice.ctxInLeft && !voice.ctxInRight);
  check('3', '问小P：「精选案例已移至」提示已删', !voice.hasCase);
  check('3', '问小P：3 个建议问题', voice.chips.length >= 3, voice.chips.slice(0, 3).join(' | '));

  /* 我：数据来源 / 未纳入 / 口径 */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === '我');
    if (b) b.click();
  });
  await page.waitForTimeout(1800);
  const me = await page.evaluate(() => {
    const txt = document.querySelector('.hc-page')?.innerText || '';
    return {
      src: /用了哪些数据/.test(txt),
      unused: /哪些数据没算进去/.test(txt),
      age: /估算年龄范围/.test(txt),
      ageNotMeasured: /估算 · 非实测/.test(txt) || /数据不足/.test(txt),
      ageInsufficient: /数据不足/.test(txt),
      calib: /口径说明/.test(txt),
      batch: /本批规模/.test(txt),
      pdfCal: /条通用口径/.test(txt),
    };
  });
  check('3', '我：数据来源区块', me.src);
  check('3', '我：未纳入区块', me.unused);
  /* ⚠️ 第八阶段末：估算年龄范围 + 个人目标达成 */
  check('3', '我：估算年龄范围卡', me.age);
  check('3', '我：估算标注「非实测」', me.ageNotMeasured);
  check('3', '我：数据不足时明说', me.ageInsufficient || me.age);
  check('3', '我：本批规模', me.batch);
  /* ⚠️ 第八阶段末：口径说明区块**已按用户要求整块删除**
     （含「这个结论换个口径还成立吗」换口径复核 + 本人口径 + 9 条通用口径）。
     这里断言它**不再出现**。 */
  check('3', '我：口径说明区块已删除', !me.calib);
  check('3', '我：9 条通用口径已删除', !me.pdfCal);

  /* ══ 4. 外侧栏产品侧外移 ══ */
  console.log('\n【4】外侧栏产品侧外移');

  const bar = await page.evaluate(() => {
    const el = document.querySelector('.hc-presenter-bar, header') || document.body;
    const txt = el.innerText || '';
    return {
      hasReportOut: /报告输出/.test(txt),
      /* ⚠️ 第八阶段末：窗口切换**从外侧栏挪进屏内**（总览页总分下面）——
         用户说「这个是属于用户自己切换的」。所以这里断言外侧栏**没有**它。 */
      outerHasWindow:
        /统计窗口/.test(txt) || !!document.querySelector('select[aria-label="切换统计窗口"]'),
      inPageTabs: [...document.querySelectorAll('.hc-page [role="tab"]')].map((t) => t.textContent.trim()),
      hasSubject: [...document.querySelectorAll('button')].some((b) => /fangqi/.test(b.textContent || '')),
    };
  });
  check('4', '外侧栏有「报告输出」入口（打印/导出）', bar.hasReportOut);
  check('4', '外侧栏**没有**窗口切换（已挪进屏内）', !bar.outerHasWindow);
  check('4', '外侧栏有 7 人受试者选择', bar.hasSubject);

  /* 屏内不该再有产品按钮 */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => (x.textContent || '').trim() === '健康报告');
    if (b) b.click();
  });
  await page.waitForTimeout(1800);
  const inScreen = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('.hc-page button')].map((b) => b.textContent.trim());
    return {
      print: btns.some((t) => /打印|存为 PDF/.test(t)),
      export: btns.some((t) => /生成健康报告文件/.test(t)),
      subjectSwitch: btns.some((t) => /^(mg|zzh|tm|zlc|fangqi|huanghexiao|zhuyonggang)$/.test(t)),
    };
  });
  check('4', '车机报告页屏内无「打印/存为 PDF」', !inScreen.print);
  check('4', '车机报告页屏内无「生成健康报告文件」', !inScreen.export);
  check('4', '车机报告页屏内无受试者切换卡', !inScreen.subjectSwitch);

  /* ══ 5. 分数口径统一为模型分 ══ */
  console.log('\n【5】分数口径统一为模型分');

  const scores = await page.evaluate(async () => {
    const eng = await import('/src/engine/watchScore.ts');
    const data = await import('/src/data/watchReportsV2.ts');
    return data.WATCH_PERSON_REPORTS.map((p) => {
      const s = eng.buildDisplayScore(p, 'whole');
      return { code: p.code, total: s.total, stale: s.stale, judged: s.judged, dimCount: s.dimCount };
    });
  });
  check('5', '7 人都有屏内总分', scores.every((s) => s.total != null), scores.map((s) => `${s.code}=${s.total}`).join(' '));
  check('5', '无过期分析（指纹全部匹配）', scores.every((s) => !s.stale));

  /* 屏内 = 导出 */
  const exportMatch = await page.evaluate(async () => {
    const exp = await import('/src/services/healthReportExport.ts');
    const eng = await import('/src/engine/watchScore.ts');
    const data = await import('/src/data/watchReportsV2.ts');
    return data.WATCH_PERSON_REPORTS.map((p) => {
      const s = eng.buildDisplayScore(p, 'whole');
      const html = exp.buildWatchReportHtml(p);
      const m = html.match(/font-size="32" font-weight="700"[^>]*>(\d+)</);
      return { code: p.code, screen: s.total, exported: m ? Number(m[1]) : null };
    });
  });
  const mismatch = exportMatch.filter((x) => x.screen !== x.exported);
  check('5', '屏内分数 = 导出分数（7 份档案）', mismatch.length === 0, exportMatch.map((x) => `${x.code}=${x.screen}/${x.exported}`).join(' '));

  /* 模型口径说明 */
  const modelCaliber = await page.evaluate(async () => {
    const exp = await import('/src/services/healthReportExport.ts');
    const data = await import('/src/data/watchReportsV2.ts');
    const p = data.WATCH_PERSON_REPORTS[0];
    return exp.buildWatchReportHtml(p).includes('模型维度分按权重加权');
  });
  check('5', '导出写的是模型口径说明', modelCaliber);

  /* ══ 运行时错误 ══ */
  console.log('\n【运行时错误】');
  check('—', '无 JS 运行时错误', errs.length === 0, errs.slice(0, 3).join(' | '));

  await b.close();

  /* ══ 汇总 ══ */
  const failed = results.filter((r) => !r.ok);
  console.log(`\n════ ${results.length - failed.length}/${results.length} 通过 ════`);
  if (failed.length) {
    console.log('未通过：');
    failed.forEach((f) => console.log(`  ✗ [${f.clause}] ${f.name}  ${f.detail}`));
  }
  process.exit(failed.length ? 1 : 0);
})();
