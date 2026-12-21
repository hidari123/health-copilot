import json, os, sys
d = sys.argv[1]
for code in ['A','B','C','D']:
    P = json.load(open(os.path.join(d, code + '.json'), encoding='utf-8'))
    R = json.load(open(os.path.join(d, code + '.report.json'), encoding='utf-8'))
    print('#####', code, P['period'], P['formatLabel'])
    for dim in R['dims']:
        print(' [%s] %s' % (dim['status'], dim['title']))
        for r in dim['rows']:
            if r.get('value') is not None:
                print('    %-12s mean=%-8s min=%-8s max=%-8s days=%-3s %s' % (r['label'], r['value'], r['min'], r['max'], r['days'], r.get('note','')))
        for f, t in dim['trends'].items():
            if t['status'] == 'ok':
                print('    trend %-12s %.1f -> %.1f (%+.1f%%) %s' % (f, t['firstHalfMean'], t['secondHalfMean'], t['diffPct'], t['direction']))
    print(' advice:', json.dumps(R['adviceCandidates'], ensure_ascii=False))
    print(' excluded:', json.dumps(R['excluded'], ensure_ascii=False))
    print(' notes:', json.dumps(R['notes'], ensure_ascii=False))
    print(' extra:', json.dumps({k: (v if not isinstance(v, dict) else len(v)) for k, v in R['extra'].items()}, ensure_ascii=False))
    print()
