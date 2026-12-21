// 导出服务离线自检：把四人的健康报告 HTML 生成到 _build/export_preview/
import fs from 'node:fs';
import path from 'node:path';
import { WATCH_PERSON_REPORTS } from '../xpeng-health-demo/src/data/watchReports';
import {
  buildWatchReportHtml,
  watchReportFileName,
} from '../xpeng-health-demo/src/services/healthReportExport';

const outDir = 'D:/桌面/HealthCopilot_V1_80a44f0/_build/export_preview';
fs.mkdirSync(outDir, { recursive: true });

for (const p of WATCH_PERSON_REPORTS) {
  const html = buildWatchReportHtml(p);
  const file = path.join(outDir, watchReportFileName(p));
  fs.writeFileSync(file, html, 'utf8');
  const svgCount = (html.match(/<svg/g) ?? []).length;
  console.log(`${p.code} -> ${path.basename(file)}  bytes=${Buffer.byteLength(html, 'utf8')}  svg=${svgCount}`);
}
