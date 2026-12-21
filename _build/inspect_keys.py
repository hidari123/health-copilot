import json, os

base = r'D:\桌面\HealthCopilot_V1_80a44f0\_build\normalized'
for code in ['A', 'B', 'C', 'D']:
    d = json.load(open(os.path.join(base, code + '.report.json'), encoding='utf-8'))
    print(code, [(dim['key'], dim['title'], dim['status']) for dim in d['dims']])
    print('   trends fields:', sorted({t['field'] for dim in d['dims'] for t in dim.get('trends', [])}))
    print('   adviceCandidates:', [(a['dimension'], a['title'], a['kind']) for a in d['adviceCandidates']])
