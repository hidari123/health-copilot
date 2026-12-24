import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
const a = arr.find(p=>p.code==='A');
console.log('── copy.advice[] (A) ──');
a.copy.advice.forEach(x => console.log(`  title="${x.title}"  action="${x.actionLabel}"`));
console.log('\n── 模型分析 concerns (A) ──');
a.verdicts.A.analysis.concerns.forEach(x => console.log('  ' + x));
