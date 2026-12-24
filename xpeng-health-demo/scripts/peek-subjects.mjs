import fs from 'node:fs';
const s = fs.readFileSync('src/data/subjects.ts','utf8');
console.log(s.slice(0, 2600));
