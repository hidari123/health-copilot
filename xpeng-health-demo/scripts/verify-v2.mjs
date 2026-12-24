import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
console.log(`解析成功，${arr.length} 人`);
for (const p of arr) {
  const files = new Set(Object.values(p.sources).map(v => v.file));
  console.log(`  ${p.code} ${p.label.padEnd(13)} sources=${String(Object.keys(p.sources).length).padStart(2)}→文件${String(files.size).padStart(2)}  notes=${String(p.notes.length).padStart(2)}  unused=${p.unused.length}  extras=${String(p.extras.length).padStart(2)}  verdicts=${p.verdicts.length}  long=${p.longDaily.length}  dims=${p.dims.length}`);
}
const e = arr.find(x=>x.code==='E');
console.log('\nE.sources 样例:');
for (const k of Object.keys(e.sources).slice(0,3)) console.log('  ', k, '=', JSON.stringify(e.sources[k]));
console.log('\nA.verdicts.A 维度分:', arr[0].verdicts.A.dims.map(d=>`${d.title}=${d.score}`).join(' '));
console.log('F longDaily 首条:', JSON.stringify(arr.find(x=>x.code==='F').longDaily[0]));
console.log('F spanDays:', arr.find(x=>x.code==='F').spanDays);
