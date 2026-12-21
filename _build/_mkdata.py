# -*- coding: utf-8 -*-
"""生成 src/data/watchReports.ts（数据 + 固化文案），并校验文案中的每个数字都能在规则层输出里找到。"""
import os, sys, json, re

NRM = sys.argv[1]
OUT = sys.argv[2]

LABEL = {
    'rhr': '静息心率 (bpm)', 'hrAvg': '日均心率 (bpm)', 'hrMin': '日最低心率 (bpm)',
    'hrMax': '日最高心率 (bpm)', 'hrDay': '日间心率 (bpm)', 'hrNight': '夜间心率 (bpm)',
    'steps': '日步数 (步)', 'sleepMin': '睡眠时长 (分钟)', 'deepMin': '深睡 (分钟)',
    'remMin': 'REM 睡眠 (分钟)', 'lightMin': '浅睡 (分钟)', 'awakeMin': '睡眠中清醒 (分钟)',
    'inBedMin': '在床时长 (分钟)', 'napMin': '小睡 (分钟)', 'sleepScore': '睡眠评分',
    'sleepHrAvg': '睡眠期心率 (bpm)', 'sleepSpo2Avg': '睡眠期血氧 (%)',
    'sleepSpo2Min': '睡眠期最低血氧 (%)', 'spo2Avg': '平均血氧 (%)', 'spo2Min': '最低血氧 (%)',
    'respRate': '呼吸率 (次/分)', 'sdnn': 'SDNN (ms)', 'exerciseMin': '锻炼时长 (分钟)',
    'activeKcal': '活动热量 (kcal)', 'standHours': '站立小时', 'workoutCount': '运动次数',
    'workoutMin': '运动时长 (分钟)', 'wristTempMin': '腕温下限 (℃)', 'wristTempMax': '腕温上限 (℃)',
    'stressAvg': '压力均值 (分)', 'stressRelaxMin': '放松时长 (分钟)',
    'stressNormalMin': '正常压力时长 (分钟)', 'stressMiddleMin': '中等压力时长 (分钟)',
    'stressHighMin': '高压力时长 (分钟)', 'wearSamples': '有效采样条数',
    'sleepStages': '睡眠分期', 'hrDay0': '日间心率',
}

# 每人固化文案（由模型撰写，数字全部来自规则层输出）
COPY = {
    'A': {
        'headline': '本周期静息心率后半段较前半段上升 11.7%，心率变异性同期下降 10.4%；睡眠与血氧因数据口径不足不作判定。',
        'summary': [
            '静息心率：前半段均值 59.7 bpm，后半段 66.7 bpm（+11.7%），20 天有效。',
            '心率变异性 SDNN：前半段 53.6 ms，后半段 48.1 ms（−10.4%），21 天有效；仅作个人纵向比较。',
            '睡眠：31 夜记录中 29 夜睡眠分期不足，时长改用在床时长（均值 284.3 分钟），本维度不判定。',
            '血氧：该导出不含血氧数据，本次未接入。',
        ],
        'advice': [
            {'title': '连续复测静息心率', 'text': '固定每日晨起时段测量并记录静息心率，连续 7 天，观察是否回落到周期前半段水平。',
             'basis': '静息心率后半段均值 66.7 bpm，较前半段 59.7 bpm 上升 11.7%', 'actionLabel': '设定每日提醒'},
            {'title': '补全睡眠记录', 'text': '睡眠时佩戴手表并开启睡眠分期，使后续周期能给出深睡与 REM 占比。',
             'basis': '31 夜中 29 夜睡眠分期不足，睡眠时长只能用「在床时长」替代', 'actionLabel': '查看佩戴说明'},
        ],
        'boundary': [
            '本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。',
            '穿戴设备的心率变异性与血氧不等同医疗级测量；SDNN 只作个人纵向比较，不对标心电图常模。',
            '睡眠时长为「在床时长」，不等于实际睡眠时长，本周期不出深睡与 REM 占比。',
            '各受试者数据周期不同，不可横向比较。',
        ],
        'sourceNote': '数据来源：穿戴设备导出（逐条记录型），周期 2025-03-31 至 2025-04-30，共 31 天。',
    },
    'B': {
        'headline': '睡眠时长均值 405.2 分钟（6.8 小时），低于常见建议区间；其余维度在常见区间内。',
        'summary': [
            '睡眠：16 夜有效，均值 405.2 分钟，低于 7–9 小时常见建议区间；深睡 56.1 分钟，REM 114.4 分钟。',
            '夜间最低血氧：均值 93.5%，单日最低 89.0%，27 天有效。',
            '活动量：日均 7249.5 步；后半段 6761.8 步，较前半段下降 12.6%。',
            '该导出的睡眠无「在床」段，时长按分期合计，可能低估。',
        ],
        'advice': [
            {'title': '把睡眠时长补到 7 小时以上', 'text': '先连续 7 天固定入睡与起床时间，再看睡眠时长是否稳定回到 420 分钟以上。',
             'basis': '睡眠时长均值 405.2 分钟，低于 420–540 分钟的常见建议区间（16 夜有效）', 'actionLabel': '设定作息提醒'},
            {'title': '恢复日均活动量', 'text': '后半段日均步数较前半段下降 12.6%，建议先恢复到前半段的 7737.1 步水平。',
             'basis': '日步数后半段均值 6761.8，较前半段 7737.1 下降 12.6%', 'actionLabel': '设定每日步数目标'},
            {'title': '记录夜间最低血氧', 'text': '单日最低血氧曾到 89.0%；若反复出现或伴日间嗜睡，建议携带记录咨询医生。',
             'basis': '夜间最低血氧均值 93.5%，单日最低 89.0%（27 天有效）', 'actionLabel': '查看血氧趋势'},
        ],
        'boundary': [
            '本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。',
            '穿戴设备血氧不等同医疗级测量，单次低值可能受佩戴松动或体位影响。',
            '睡眠时长按分期合计、缺少在床段，可能低估。',
            '各受试者数据周期不同，不可横向比较。',
        ],
        'sourceNote': '数据来源：穿戴设备导出（逐条记录型），周期 2026-09-01 至 2026-09-30，共 30 天。',
    },
    'C': {
        'headline': '本周期可判定维度有限：静息心率均值 53.6 bpm 低于常见区间（提示）；睡眠、呼吸与活动量因数据口径不足不作判定。',
        'summary': [
            '静息心率：24 天有效，均值 53.6 bpm，低于 60–100 bpm 常见区间；规律运动人群常见，若无不适通常不代表异常。',
            '睡眠：14 条记录均为 15–36 分钟片段，不是整夜睡眠，本维度不出结论。',
            '呼吸率：原始值 130–145，疑似单位放大 10 倍，确认前不采用。',
            '睡眠呼吸筛查：14 条记录全部无效血氧占比 100%，筛查结果不可用。',
            '活动量：只有运动记录中的步数（23 天，均值 4288.8 步），不等于全天步数，本维度不判定。',
        ],
        'advice': [
            {'title': '确认呼吸率字段单位', 'text': '向数据提供方确认呼吸率单位；确认后本报告可补出呼吸维度结论。',
             'basis': '呼吸率原始值 130–145，远超 12–20 次/分的常见区间', 'actionLabel': '查看待确认项'},
            {'title': '补充整夜睡眠与全天步数', 'text': '本周期睡眠只有 15–36 分钟片段、步数只有运动记录，补充后可重出睡眠与活动量结论。',
             'basis': '14 条睡眠记录均为片段；步数口径为「仅运动记录中的步数」', 'actionLabel': '查看数据缺口'},
            {'title': '保持现有运动习惯', 'text': '静息心率偏慢在规律运动人群常见，若无头晕乏力等不适，继续保持当前运动量即可。',
             'basis': '静息心率均值 53.6 bpm，低于 60–100 bpm 常见区间（24 天有效）', 'actionLabel': '查看心率趋势'},
        ],
        'boundary': [
            '本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。',
            '本周期含 1 条院外心电记录，报告不解读心电，也不引用其结论。',
            '睡眠呼吸筛查与鼾声数据全部为无效或零值，无法区分「无异常」与「未采集」。',
            '各受试者数据周期不同，不可横向比较。',
        ],
        'sourceNote': '数据来源：穿戴设备导出（数据库表型），周期 2026-09-01 至 2026-09-30，共 30 天。',
    },
    'D': {
        'headline': '睡眠时长均值 370.1 分钟（6.2 小时）、日均 4727.2 步，均低于常见参考；静息心率后半段下降 10.8%。',
        'summary': [
            '睡眠：27 夜有效，均值 370.1 分钟，低于 7–9 小时常见建议区间；深睡 111.9 分钟，REM 85.9 分钟。',
            '活动量：日均 4727.2 步，低于常见参考；后半段 4391.9 步，较前半段下降 13.2%。',
            '静息心率：前半段 68.2 bpm，后半段 60.9 bpm（−10.8%），30 天有效。',
            '夜间最低血氧：均值 92.5%，单日最低 90.0%。',
        ],
        'advice': [
            {'title': '把睡眠时长补到 7 小时以上', 'text': '先连续 7 天固定入睡与起床时间，再看睡眠时长是否稳定回到 420 分钟以上。',
             'basis': '睡眠时长均值 370.1 分钟，低于 420–540 分钟的常见建议区间（27 夜有效）', 'actionLabel': '设定作息提醒'},
            {'title': '把日均步数提到常见参考以上', 'text': '后半段日均 4391.9 步，建议先稳定到每日 6000 步以上。',
             'basis': '日均 4727.2 步，低于 6000 步的常见日活动量参考', 'actionLabel': '设定每日步数目标'},
            {'title': '观察静息心率下降', 'text': '静息心率后半段下降 10.8%，若同时出现乏力或头晕，建议记录并咨询医生。',
             'basis': '静息心率后半段均值 60.9 bpm，较前半段 68.2 bpm 下降 10.8%', 'actionLabel': '查看心率趋势'},
        ],
        'boundary': [
            '本报告由穿戴设备导出的周期数据生成，仅作健康趋势参考，不构成临床诊断。',
            '该导出不含心率变异性数据，本次未接入自主神经维度。',
            '呼吸率取自睡眠段的平均呼吸率，不是全天呼吸率。',
            '各受试者数据周期不同，不可横向比较。',
        ],
        'sourceNote': '数据来源：穿戴设备导出（Key-Value 型），周期 2025-09-01 至 2025-09-30，共 30 天。',
    },
}

PERSON_LABEL = {'A': '受试者 A', 'B': '受试者 B', 'C': '受试者 C', 'D': '受试者 D'}
DAILY_FIELDS = ['rhr', 'hrAvg', 'steps', 'sleepMin', 'spo2Avg', 'spo2Min', 'respRate', 'sdnn', 'exerciseMin']

def collect_numbers(obj, acc):
    if isinstance(obj, dict):
        for v in obj.values():
            collect_numbers(v, acc)
    elif isinstance(obj, list):
        for v in obj:
            collect_numbers(v, acc)
    elif isinstance(obj, bool):
        pass
    elif isinstance(obj, (int, float)):
        acc.add(round(float(obj), 4))
    elif isinstance(obj, str):
        for m in re.findall(r'\d+(?:\.\d+)?', obj):
            acc.add(round(float(m), 4))

def check_copy(code, copy, allowed):
    bad = []
    texts = [copy['headline']] + copy['summary'] + [a['title'] + a['text'] + a['basis'] for a in copy['advice']] \
            + copy['boundary'] + [copy['sourceNote']]
    for t in texts:
        for m in re.findall(r'\d+(?:\.\d+)?', t):
            v = round(float(m), 4)
            if v in allowed:
                continue
            # 允许 1 位小数的四舍五入写法
            if round(v, 1) in allowed or round(v) in allowed:
                continue
            bad.append((t[:28], m))
    return bad

out = []
violations = {}
for code in ['A', 'B', 'C', 'D']:
    P = json.load(open(os.path.join(NRM, code + '.json'), encoding='utf-8'))
    R = json.load(open(os.path.join(NRM, code + '.report.json'), encoding='utf-8'))
    allowed = set()
    collect_numbers(P, allowed)
    collect_numbers(R, allowed)
    allowed |= {7, 9, 60, 100, 6000, 12, 20, 10, 95, 90, 420, 540, 0.01, 1, 2, 3}
    bad = check_copy(code, COPY[code], allowed)
    if bad:
        violations[code] = bad

    dims = []
    for d in R['dims']:
        rows = []
        for r in d['rows']:
            note = r.get('note', '')
            if d['status'] in ('not_judged', 'insufficient', 'missing'):
                note = ''
                # 不判定/数据不足的维度，只保留有效天数 ≥7 的指标，避免与口径说明矛盾
                if r.get('value') is not None and (r.get('days') or 0) < 7:
                    continue
            row = {'field': r['label'], 'label': LABEL.get(r['label'], r['label']),
                   'value': r.get('value')}
            for k in ('days', 'min', 'max'):
                if r.get(k) is not None:
                    row[k] = r[k]
            if note:
                row['note'] = note
            rows.append(row)
        trends = []
        for f, t in d['trends'].items():
            if t['status'] != 'ok':
                continue
            trends.append({'field': f, 'label': LABEL.get(f, f), 'first': t['firstHalfMean'],
                           'second': t['secondHalfMean'], 'diffPct': t['diffPct'],
                           'direction': t['direction'], 'firstRange': t['firstHalfRange'],
                           'secondRange': t['secondHalfRange']})
        dim_obj = {'key': d['key'], 'title': d['title'], 'status': d['status'],
                   'rows': rows, 'trends': trends}
        if d.get('reason'):
            dim_obj['reason'] = d['reason']
        dims.append(dim_obj)
    anomalies = []
    for a in R['anomalies']:
        item = {'field': a['field'], 'label': LABEL.get(a['field'], a['field']), 'count': a['count'],
                'issue': a['issue'], 'firstDate': a['firstDate'], 'lastDate': a['lastDate']}
        # 睡眠分期不足属于「无数据」而非「数值异常」，不展示取值范围
        if a['field'] != 'sleepStages':
            item['valueRange'] = a['valueRange']
        anomalies.append(item)
    daily = [{'date': r['date'], **{f: r.get(f) for f in DAILY_FIELDS}} for r in P['daily']]
    out.append({
        'code': code, 'label': PERSON_LABEL[code], 'formatLabel': R['formatLabel'], 'grade': R['grade'],
        'period': R['period'], 'dims': dims, 'anomalies': anomalies,
        'excluded': R['excluded'], 'notes': R['notes'], 'daily': daily, 'copy': COPY[code],
    })

ts = ['// 本文件由 _build/_mkdata.py 自动生成，请勿手改。',
      '// 数据为脱敏后的周期聚合结果；文案为离线生成并固化，数字均来自规则层输出。',
      "import type { WatchPersonReport } from '../types/watchReport';",
      '',
      'export const WATCH_PERSON_REPORTS: WatchPersonReport[] = ',
      json.dumps(out, ensure_ascii=False, indent=1),
      ';',
      '']
with open(OUT, 'w', encoding='utf-8') as f:
    f.write('\n'.join(ts))

print('写入', OUT, os.path.getsize(OUT), 'bytes')
if violations:
    print('!! 文案数字未匹配：')
    for c, bad in violations.items():
        for t, m in bad:
            print('   %s  「%s…」 数字 %s' % (c, t, m))
else:
    print('文案数字校验通过')
