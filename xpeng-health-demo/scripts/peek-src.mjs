import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
const e = arr.find(p=>p.code==='E');
console.log('sources 类型:', Array.isArray(e.sources) ? 'array' : typeof e.sources);
console.log('sources 内容:', JSON.stringify(e.sources).slice(0, 700));
