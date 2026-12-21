import json, os

base = r'D:\桌面\HealthCopilot_V1_80a44f0\_build\normalized'
for code in ['A', 'B', 'C', 'D']:
    d = json.load(open(os.path.join(base, code + '.report.json'), encoding='utf-8'))
    print('=' * 24, code, d['formatLabel'], 'grade=', d['grade'], 'period=', d['period'])
    for dim in d['dims']:
        rows = [(r.get('label'), r.get('value'), r.get('days')) for r in dim.get('rows', [])]
        print('  DIM %-14s status=%-12s rows=%s' % (dim['title'], dim['status'], rows))
    print('  EXCLUDED:', [(e['field'], e['reason'][:60]) for e in d['excluded']])
    print('  NOTES:', d['notes'])
    print('  EXTRA:', d['extra'])
    print('  ANOM:', [(a['field'], a['count'], a['issue'][:50]) for a in d['anomalies']])
