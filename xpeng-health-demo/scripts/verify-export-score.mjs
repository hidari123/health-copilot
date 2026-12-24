// 直接调 buildWatchReportHtml，验证导出里的总分与屏内一致
import { buildWatchReportHtml } from './src/services/healthReportExport.ts';
import { buildDisplayScore } from './src/engine/watchScore.ts';
import { WATCH_PERSON_REPORTS } from './src/data/watchReportsV2.ts';

for (const p of WATCH_PERSON_REPORTS) {
  const s = buildDisplayScore(p, 'whole');
  const html = buildWatchReportHtml(p);
  // 从导出 HTML 里抠出总分环的数字
  const m = html.match(/class="score-num">(\d+)/) || html.match(/ring[^>]*>[\s\S]{0,400}?<text[^>]*>(\d+)/);
  const exportScore = m ? m[1] : '(未找到)';
  const same = String(s.total) === exportScore;
  console.log(`${p.code} ${p.label.padEnd(14)} 屏内=${String(s.total).padStart(4)}  导出=${String(exportScore).padStart(4)}  ${same ? '✓ 一致' : '✗ 不一致'}`);
}
