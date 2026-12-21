import json, os

base = r'D:\桌面\HealthCopilot_V1_80a44f0\_build\normalized'
for code in ['A', 'B', 'C', 'D']:
    p = os.path.join(base, code + '.report.json')
    d = json.load(open(p, encoding='utf-8'))
    print('=' * 20, code, 'top keys:', list(d.keys()))
    for k, v in d.items():
        if isinstance(v, list):
            print('  LIST', k, len(v))
            if v and isinstance(v[0], dict):
                print('     item keys:', list(v[0].keys()))
        elif isinstance(v, dict):
            print('  DICT', k, list(v.keys())[:12])
        else:
            print('  VAL ', k, repr(v)[:80])
