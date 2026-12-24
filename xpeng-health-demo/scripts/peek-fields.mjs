import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
for (const p of arr) {
  console.log(`${p.code} ${p.label.padEnd(14)} sources=${Array.isArray(p.sources)?p.sources.length:'MISSING'} unused=${Array.isArray(p.unused)?p.unused.length:'MISSING'} extras=${Array.isArray(p.extras)?p.extras.length:'MISSING'} notes=${p.notes?.length ?? 'MISSING'} longDaily=${p.longDaily?.length ?? 'MISSING'}`);
}
console.log('\nE 的键:', Object.keys(arr.find(p=>p.code==='E')).join(', '));
