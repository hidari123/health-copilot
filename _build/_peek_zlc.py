import csv, json, sys
p = sys.argv[1]
want = {'steps','spo2','heart_rate','sleep','calories','intensity','valid_stand'}
seen = set()
with open(p, encoding='utf-8-sig', newline='') as f:
    for r in csv.DictReader(f):
        if r['Tag'] != 'daily_report' or r['Key'] not in want or r['Key'] in seen:
            continue
        seen.add(r['Key'])
        print('==== %s  Time=%s' % (r['Key'], r['Time']))
        try:
            v = json.loads(r['Value'])
            print(json.dumps(v, ensure_ascii=False, indent=1)[:1800])
        except Exception as e:
            print('RAW', r['Value'][:800])
        if len(seen) == len(want):
            break
