# -*- coding: utf-8 -*-
"""阶段 3：规则层。只做可复算的判定、趋势与异常摘要，不写文案。"""
import os, sys, json, statistics

NRM = sys.argv[1]

# 通用参考区间（非诊断标准，仅作关注提示）
REF = {
    'rhr': (60, 100, 'bpm', '成人静息心率常见区间'),
    'sleepMin': (420, 540, '分钟', '成人每晚常见建议区间 7–9 小时'),
    'spo2Avg': (95, 100, '%', '夜间平均血氧常见区间'),
    'spo2Min': (90, 100, '%', '夜间最低血氧关注线'),
    'steps': (6000, 100000, '步', '常见日活动量参考'),
    'respRate': (12, 20, '次/分', '成人静息呼吸率常见区间'),
}

def load(code):
    with open(os.path.join(NRM, code + '.json'), 'r', encoding='utf-8') as f:
        return json.load(f)

def series(P, field):
    return [(r['date'], r[field]) for r in P['daily'] if r.get(field) is not None]

def trend(P, field):
    s = series(P, field)
    if len(s) < 14:
        return {'status': 'insufficient', 'days': len(s)}
    h = len(s) // 2
    a = [v for _, v in s[:h]]
    b = [v for _, v in s[h:]]
    ma, mb = statistics.fmean(a), statistics.fmean(b)
    diff = mb - ma
    pct = diff / ma * 100 if ma else 0
    direction = 'up' if pct >= 5 else ('down' if pct <= -5 else 'flat')
    return {'status': 'ok', 'days': len(s), 'firstHalfMean': round(ma, 1),
            'secondHalfMean': round(mb, 1), 'diff': round(diff, 1), 'diffPct': round(pct, 1),
            'direction': direction, 'firstHalfRange': [s[0][0], s[h - 1][0]],
            'secondHalfRange': [s[h][0], s[-1][0]]}

def dim(key, title, P, fields, opts=None):
    opts = opts or {}
    rows = []
    status = 'ok'
    primary_days = None
    any_data = False
    for i, f in enumerate(fields):
        a = P['agg'].get(f)
        if not a:
            rows.append({'label': f, 'value': None, 'note': '本次未接入'})
            continue
        any_data = True
        if i == 0:
            primary_days = a['days']
        ref = REF.get(f)
        v = a['mean']
        note = ''
        if ref and not opts.get('noRef'):
            lo, hi, unit, desc = ref
            if v < lo:
                note = '低于%s（%s–%s %s）' % (desc, lo, hi, unit)
                status = 'notice' if f == 'rhr' else 'attention'
            elif v > hi:
                note = '高于%s（%s–%s %s）' % (desc, lo, hi, unit)
                status = 'attention'
            else:
                note = '在%s内（%s–%s %s）' % (desc, lo, hi, unit)
        rows.append({'label': f, 'value': a['mean'], 'days': a['days'],
                     'min': a['min'], 'max': a['max'], 'p50': a['p50'], 'note': note})
    if not any_data:
        status = 'missing'
    elif primary_days is not None and primary_days < 7:
        status = 'insufficient'
    if opts.get('forceNotJudged') and status in ('ok', 'attention', 'notice'):
        status = 'not_judged'
    return {'key': key, 'title': title, 'status': status, 'rows': rows,
            'trends': {f: trend(P, f) for f in fields if P['agg'].get(f)}}

def judge(P):
    diag = P['diag']
    extra = diag.get('extra', {})
    sleep_src = extra.get('sleepSource', {})
    inbed_nights = sum(1 for v in sleep_src.values() if v == 'inbed')
    stage_nights = sum(1 for v in sleep_src.values() if v == 'stages')
    steps_source = extra.get('stepsSource', '全天步数')

    dims = []
    dims.append(dim('cardio', '心血管与心率', P, ['rhr', 'hrAvg', 'hrMin', 'hrMax']))
    d = dim('sleep', '睡眠', P, ['sleepMin', 'deepMin', 'remMin', 'awakeMin'])
    if inbed_nights and stage_nights < 7:
        d['status'] = 'not_judged'
        d['reason'] = ('睡眠时长来自手机在床段（%d 夜），手表分期仅 %d 夜；'
                       '在床时长不等于睡眠时长，均值偏低更可能是记录不全，本维度不判定' % (inbed_nights, stage_nights))
    dims.append(d)
    dims.append(dim('spo2', '血氧', P, ['spo2Avg', 'spo2Min']))
    d = dim('activity', '活动与运动', P, ['steps', 'exerciseMin', 'workoutMin'])
    if steps_source != '全天步数' and steps_source != '全天步数（按来源去重）':
        d['status'] = 'not_judged'
        d['reason'] = '步数口径为「%s」，不等于全天活动量，本维度不判定' % steps_source
    dims.append(d)
    d = dim('hrv', '心率变异性', P, ['sdnn'], {'noRef': True})
    if d['status'] != 'missing':
        d['reason'] = '只做个人纵向比较，不给绝对参考区间'
    dims.append(d)
    dims.append(dim('respiration', '呼吸', P, ['respRate']))
    d = dim('temp', '体温', P, ['wristTempMin', 'wristTempMax'], {'noRef': True})
    if d['status'] != 'missing':
        d['reason'] = '仅有原始腕温区间，缺少个人基线，不出偏移判定'
    dims.append(d)
    d = dim('stress', '压力', P, ['stressAvg', 'stressRelaxMin', 'stressNormalMin'], {'noRef': True})
    if d['status'] != 'missing':
        d['reason'] = '无通用参考区间，只做纵向比较'
    dims.append(d)

    # 异常摘要：按字段聚合，不逐日罗列
    groups = {}
    for a in diag['anomalies']:
        g = groups.setdefault(a['field'], {'field': a['field'], 'count': 0,
                                           'firstDate': a['date'], 'lastDate': a['date'],
                                           'values': [], 'issues': {}})
        g['count'] += 1
        g['firstDate'] = min(g['firstDate'], a['date'])
        g['lastDate'] = max(g['lastDate'], a['date'])
        g['values'].append(a['value'])
        g['issues'][a['issue']] = g['issues'].get(a['issue'], 0) + 1
    anomalies = []
    GENERIC = {
        'sleepStages': '睡眠分期不足，睡眠时长改用在床时长替代，不出深睡与 REM 占比',
        'sleepMin': '睡眠记录为片段（不足 2 小时），不计入周期统计',
        'respRate': '呼吸率原始值远超合理范围，疑似单位放大 10 倍，未确认前不采用',
        'rhr': '原始值为 0，按缺失处理',
        'hrDay': '原始值为 0，按缺失处理',
    }
    for g in groups.values():
        vals = [v for v in g['values'] if isinstance(v, (int, float))]
        anomalies.append({'field': g['field'], 'count': g['count'],
                          'issue': GENERIC.get(g['field']) or max(g['issues'].items(), key=lambda kv: kv[1])[0],
                          'firstDate': g['firstDate'], 'lastDate': g['lastDate'],
                          'valueRange': [min(vals), max(vals)] if vals else None})
    anomalies.sort(key=lambda x: -x['count'])

    attention = [d for d in dims if d['status'] == 'attention']
    advice = []
    for d in attention[:3]:
        basis = [r for r in d['rows'] if r.get('note', '').startswith(('低于', '高于'))]
        advice.append({'dimension': d['key'], 'title': d['title'], 'kind': 'level', 'basis': basis[:2]})

    # 趋势型候选：维度未触发关注，但关键指标前后半段朝不利方向变化
    ADVERSE = {'rhr': 'up', 'sdnn': 'down', 'steps': 'down', 'spo2Min': 'down'}
    TREND_FIELDS = [('rhr', '静息心率', 'cardio'), ('sdnn', '心率变异性', 'hrv'),
                    ('steps', '日步数', 'activity'), ('spo2Min', '夜间最低血氧', 'spo2')]
    judged = {d['key']: d['status'] for d in dims}
    adverse_count = 0
    for f, label, dk in TREND_FIELDS:
        if judged.get(dk) in ('missing', 'insufficient', 'not_judged'):
            continue
        t = trend(P, f)
        if t['status'] != 'ok':
            continue
        if t['direction'] != ADVERSE[f]:
            continue
        adverse_count += 1
        if len(advice) >= 3:
            continue
        advice.append({'dimension': dk, 'title': label, 'kind': 'trend',
                       'basis': [{'label': f, 'value': t['secondHalfMean'],
                                  'note': '周期后半段均值 %.1f，较前半段 %.1f 变化 %+.1f%%'
                                          % (t['secondHalfMean'], t['firstHalfMean'], t['diffPct'])}]})

    n_attention = sum(1 for d in dims if d['status'] == 'attention')
    n_missing = sum(1 for d in dims if d['status'] in ('missing', 'not_judged', 'insufficient'))
    if n_attention:
        grade = 'attention'
    elif adverse_count:
        grade = 'notice'
    elif n_missing >= 4:
        grade = 'insufficient'
    else:
        grade = 'ok'
    return dims, anomalies, advice, grade

out_all = []
for code in ['A', 'B', 'C', 'D']:
    P = load(code)
    dims, anomalies, advice, grade = judge(P)
    rep = {'code': code, 'formatLabel': P['formatLabel'], 'period': P['period'],
           'grade': grade, 'profile': P['profile'], 'dims': dims, 'anomalies': anomalies,
           'adviceCandidates': advice, 'excluded': P['diag']['excluded'],
           'notes': P['diag']['notes'], 'extra': P['diag']['extra']}
    with open(os.path.join(NRM, code + '.report.json'), 'w', encoding='utf-8') as f:
        json.dump(rep, f, ensure_ascii=False, indent=1)
    out_all.append(rep)
    print('=== %s %s ~ %s  档位=%s' % (code, P['period']['start'], P['period']['end'], grade))
    for d in dims:
        vals = ', '.join('%s=%s' % (r['label'], r['value']) for r in d['rows'] if r.get('value') is not None)
        print('  [%-13s] %-10s %s' % (d['status'], d['title'], vals or '—'))
        if d.get('reason'):
            print('        口径：%s' % d['reason'])
        for f, t in d['trends'].items():
            if t['status'] == 'ok':
                print('        趋势 %s: %.1f → %.1f (%+.1f%%) %s' %
                      (f, t['firstHalfMean'], t['secondHalfMean'], t['diffPct'],
                       {'up': '上升', 'down': '下降', 'flat': '平稳'}[t['direction']]))
    print('  异常摘要：')
    for a in anomalies[:6]:
        print('    %s ×%d（%s~%s）%s' % (a['field'], a['count'], a['firstDate'], a['lastDate'], a['issue'][:40]))
    print('  排除项 %d；建议候选 %d' % (len(P['diag']['excluded']), len(advice)))
    print()
