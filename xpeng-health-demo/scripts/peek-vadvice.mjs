import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
const a = arr.find(p=>p.code==='A');
console.log('A 的 model verdict advice:');
console.log(JSON.stringify(a.verdicts.A.advice ?? a.verdicts.A.verdict?.advice ?? '(无)', null, 1).slice(0, 1200));
console.log('\nverdict 顶层键:', Object.keys(a.verdicts.A).join(', '));
