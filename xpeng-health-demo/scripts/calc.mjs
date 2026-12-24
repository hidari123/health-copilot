// 复算一遍 buildDisplayScore 的逻辑
import fs from 'node:fs';
const t = fs.readFileSync('src/data/watchReportsV2.ts','utf8');
const i = t.indexOf('export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ');
const arr = JSON.parse(t.slice(i + 'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = '.length).replace(/;\s*$/, ''));
const a = arr[0];
const DIM_WEIGHTS = { cardio:.24, sleep:.2, activity:.16, hrv:.14, spo2:.1, respiration:.08, stress:.05, temp:.03 };
const v = a.verdicts.A;
const modelScores = {};
for (const d of v.dims) modelScores[d.key] = d.score ?? null;
const counted = Object.entries(modelScores).filter(([,s]) => s != null);
console.log('counted dims:', counted.map(([k,s])=>`${k}=${s}`).join(' '));
let sum=0, wsum=0;
for (const [k,s] of counted) { const w = DIM_WEIGHTS[k] ?? 0; sum += s*w; wsum += w; }
console.log('weighted sum', sum.toFixed(2), 'weight sum', wsum.toFixed(2), '=> total', Math.round(sum/wsum));
console.log('\n期望 79（参考站 A 的总分）');
