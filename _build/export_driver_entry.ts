// 主驾（车端演示）报告导出离线自检
import fs from 'node:fs';
import path from 'node:path';
import { DEMO_SCENARIOS } from '../xpeng-health-demo/src/data/scenarios';
import { processSignals } from '../xpeng-health-demo/src/engine/signalProcessor';
import { buildHealthModuleCards, computeDualTrackScore } from '../xpeng-health-demo/src/engine/consistencyScorer';
import { buildCoachVerdict } from '../xpeng-health-demo/src/engine/coachVerdict';
import {
  buildDriverReportHtml,
  driverReportFileName,
} from '../xpeng-health-demo/src/services/healthReportExport';

const outDir = 'D:/桌面/HealthCopilot_V1_80a44f0/_build/export_preview';
fs.mkdirSync(outDir, { recursive: true });

for (const id of ['S1', 'S2', 'S4'] as const) {
  const sc = DEMO_SCENARIOS[id];
  const processed = processSignals(sc.signals);
  const user = sc.user;
  const hasMedical = user.medicalHistory.length > 0;
  const score = computeDualTrackScore({
    user,
    signalReport: processed.report,
    watchConnected: user.watchConnected,
    watchOfflineDays: 0,
    hasMedicalHistory: hasMedical,
  });
  const modules = buildHealthModuleCards(user, processed.report, score, user.watchConnected, hasMedical);
  const verdict = buildCoachVerdict(score, modules);
  const html = buildDriverReportHtml({
    scenario: sc,
    score,
    verdict,
    activeReport: sc.aiReportTemplates['10B_STANDARD'],
    signalReport: processed.report,
  });
  const file = path.join(outDir, driverReportFileName(sc));
  fs.writeFileSync(file, html, 'utf8');
  console.log(`${id} -> ${path.basename(file)}  bytes=${Buffer.byteLength(html, 'utf8')}  svg=${(html.match(/<svg/g) ?? []).length}`);
}
