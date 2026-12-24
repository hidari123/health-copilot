import { describe, it } from 'vitest';
import { WATCH_PERSON_REPORTS, WATCH_BATCH_INFO } from '../data/watchReportsV2';

describe('peek', () => {
  it('dump', () => {
    console.log('BATCH_INFO:', JSON.stringify(WATCH_BATCH_INFO, null, 1));
    for (const p of WATCH_PERSON_REPORTS) {
      console.log(
        `\n${p.code}: sources=${Object.keys(p.sources ?? {}).length} notes=${p.notes?.length ?? 0}`,
      );
      console.log('  sourceNote:', p.copy?.sourceNote);
    }
  });
});
