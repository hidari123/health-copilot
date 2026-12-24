import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const marker = 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ';
const i = t.indexOf(marker);
let j = i + marker.length;
let depth = 0, end = j;
for (; end < t.length; end++) {
  const ch = t[end];
  if (ch === '[') depth++;
  else if (ch === ']') { depth--; if (depth === 0) break; }
}
const arr = JSON.parse(t.slice(j, end + 1));
for (const p of arr) {
  console.log(`\n──── ${p.code} ${p.label} ────`);
  p.copy.advice.forEach(x => console.log(`  title="${x.title}" | action="${x.actionLabel}" | basis="${(x.basis||'').slice(0,50)}"`));
}
