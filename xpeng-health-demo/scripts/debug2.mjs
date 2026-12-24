import fs from 'node:fs';
const text = fs.readFileSync('C:/work/newsite/交付_周期健康评分站点源码/subjects-viz/src/defaultVerdicts.ts','utf8');
const body = text.slice(text.indexOf('{', text.indexOf('DEFAULT_VERDICTS')));
const re = /"([A-G](?:@d\d+)?)"\s*:\s*\{/g;
let m; re.exec(body);
let i = re.lastIndex, depth = 1;
while (i < body.length && depth > 0) { const ch = body[i]; if (ch==='{') depth++; else if (ch==='}') depth--; i++; }
const raw = body.slice(re.lastIndex, i-1);
console.log('raw len', raw.length, 'first 60:', JSON.stringify(raw.slice(0,60)));
console.log('last 80:', JSON.stringify(raw.slice(-80)));
try { JSON.parse(raw); console.log('✓ parse ok'); }
catch(e){ console.log('✗ parse err:', e.message);
  // 定位出错位置
  const mm = /position (\d+)/.exec(e.message);
  if (mm) { const p = +mm[1]; console.log('near:', JSON.stringify(raw.slice(p-120, p+60))); }
}
