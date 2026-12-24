import fs from 'node:fs';
const text = fs.readFileSync('C:/work/newsite/交付_周期健康评分站点源码/subjects-viz/src/defaultVerdicts.ts','utf8');
const start = text.indexOf('DEFAULT_VERDICTS');
console.log('start idx', start);
const body = text.slice(text.indexOf('{', start));
console.log('body[0..80]:', JSON.stringify(body.slice(0,80)));
const re = /"([A-G](?:@d\d+)?)"\s*:\s*\{/g;
let m, n=0;
while ((m = re.exec(body)) && n < 4) {
  console.log('match key=', m[1], 'at', m.index);
  const raw = body.slice(re.lastIndex, re.lastIndex+80);
  console.log('  after:', JSON.stringify(raw));
  n++;
}
console.log('total matches:', (body.match(/"[A-G](?:@d\d+)?"\s*:\s*\{/g)||[]).length);
