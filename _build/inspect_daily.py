import json, io

p = r'D:\桌面\HealthCopilot_V1_80a44f0\xpeng-health-demo\src\data\watchReports.ts'
s = io.open(p, encoding='utf-8').read()
i = s.index('\n[', s.index('WATCH_PERSON_REPORTS')) + 1
j = s.rindex(']') + 1
arr = json.loads(s[i:j])

FIELDS = ['rhr', 'hrAvg', 'steps', 'sleepMin', 'spo2Avg', 'spo2Min', 'respRate', 'sdnn', 'exerciseMin']
for d in arr:
    print('=' * 20, d['code'], d['label'], 'daily n=', len(d['daily']), d['period'])
    for f in FIELDS:
        vals = [pt[f] for pt in d['daily'] if pt.get(f) is not None]
        if not vals:
            print('   %-12s NONE' % f)
            continue
        print('   %-12s n=%-3d min=%-8.1f max=%-8.1f mean=%-8.1f' % (
            f, len(vals), min(vals), max(vals), sum(vals) / len(vals)))
    print('   first dates:', [pt['date'] for pt in d['daily'][:3]], '... last:', [pt['date'] for pt in d['daily'][-2:]])
    # dims keys
    print('   dims:', [(dm['key'], dm['status'], [r['field'] for r in dm['rows']]) for dm in d['dims']])
