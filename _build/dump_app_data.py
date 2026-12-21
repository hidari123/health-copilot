import json, re, io

p = r'D:\桌面\HealthCopilot_V1_80a44f0\xpeng-health-demo\src\data\watchReports.ts'
s = io.open(p, encoding='utf-8').read()
i = s.index('\n[', s.index('WATCH_PERSON_REPORTS')) + 1
j = s.rindex(']') + 1
arr = json.loads(s[i:j])
print('PERSONS=', len(arr))
for d in arr:
    print('=' * 26, d['code'], d['label'], d['formatLabel'], 'grade=', d['grade'], d['period'])
    for dim in d['dims']:
        rows = [(r['field'], r['label'], r['value'], r.get('days'), r.get('note')) for r in dim['rows']]
        print('  %-8s %-8s %-12s %s' % (dim['key'], dim['title'], dim['status'], rows))
        for t in dim['trends']:
            print('      TREND %-12s %s %.1f -> %.1f (%+.1f%%, %s)' % (t['field'], t['label'], t['first'], t['second'], t['diffPct'], t['direction']))
    print('  ANOM:', [(a['field'], a['label'], a['count'], a['issue'][:60]) for a in d['anomalies']])
    print('  EXCL:', [(e['field'], e['reason'][:70]) for e in d['excluded']])
    print('  NOTES:', d['notes'])
    print('  COPY.headline:', d['copy']['headline'])
    print('  COPY.summary:', d['copy']['summary'])
    print('  COPY.advice:', [(a['title'], a['actionLabel'], a['basis'][:50]) for a in d['copy']['advice']])
    print('  COPY.boundary:', d['copy']['boundary'])
    print('  COPY.sourceNote:', d['copy']['sourceNote'])
    print('  DAILY n=', len(d['daily']), 'fields=', sorted({k for pt in d['daily'] for k, v in pt.items() if v is not None}))
