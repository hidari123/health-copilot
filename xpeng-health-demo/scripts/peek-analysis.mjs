import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
for (const p of arr) {
  const v = p.verdicts[p.code];
  if (!v) { console.log(`${p.code} 无 verdict`); continue; }
  console.log(`\n──── ${p.code} ${p.label} ────`);
  console.log('overall:', v.overall?.summary?.slice(0,120));
  console.log('highlights:', JSON.stringify(v.analysis?.highlights));
  console.log('concerns:', JSON.stringify(v.analysis?.concerns));
  console.log('trend:', v.analysis?.trend?.slice(0,100));
}
