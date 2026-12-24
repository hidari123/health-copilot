import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
for (const p of arr) {
  const adv = p.copy?.advice ?? [];
  console.log(`${p.code} ${p.label.padEnd(14)} advice=${adv.length}  ${adv.slice(0,3).map(a=>a.actionLabel||a.title).join(' | ')}`);
}
