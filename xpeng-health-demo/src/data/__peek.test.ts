import { describe, it } from 'vitest';
import { WATCH_PERSON_REPORTS } from '../data/watchReportsV2';
import { buildDisplayScore, WATCH_WINDOW_LABEL } from '../engine/watchScore';

describe('windows', () => {
  it('dump', () => {
    const a = WATCH_PERSON_REPORTS.find((p) => p.code === 'A')!;
    for (const k of Object.keys(a.verdicts)) {
      const v = a.verdicts[k];
      const dims = v.dims.map((d) => `${d.key}=${d.score ?? 'null'}`).join(' ');
      console.log(`  ${k.padEnd(8)} stale? ${v.dataFingerprint !== 'x'}  dims: ${dims}`);
    }
    console.log('\n窗口分：');
    for (const w of ['whole', 'd14', 'd7'] as const) {
      const s = buildDisplayScore(a, w);
      console.log(
        `  ${WATCH_WINDOW_LABEL[w].padEnd(6)} total=${s.total} judged=${s.judged}/${s.dimCount} stale=${s.stale}`,
      );
    }
  });
});
