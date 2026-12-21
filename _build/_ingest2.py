# -*- coding: utf-8 -*-
"""阶段 2：脱敏副本 -> 四人同构的日粒度中间层 + 字段诊断。"""
import os, sys, csv, json, datetime, collections, statistics

DES = sys.argv[1]
NRM = sys.argv[2]
TZ = datetime.timezone(datetime.timedelta(hours=8))
os.makedirs(NRM, exist_ok=True)

def rd(p):
    with open(p, 'r', encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

def num(v):
    try:
        return float(v)
    except Exception:
        return None

def r1(v, n=1):
    return None if v is None else round(v, n)

def mean(xs):
    return statistics.fmean(xs) if xs else None

FIELDS = ['wearSamples', 'rhr', 'hrAvg', 'hrMin', 'hrMax', 'hrDay', 'hrNight',
          'steps', 'sleepMin', 'deepMin', 'lightMin', 'remMin', 'awakeMin', 'inBedMin',
          'napMin', 'sleepScore', 'sleepHrAvg', 'sleepSpo2Avg', 'sleepSpo2Min',
          'spo2Avg', 'spo2Min', 'respRate', 'sdnn', 'exerciseMin', 'activeKcal',
          'standHours', 'workoutCount', 'workoutMin', 'wristTempMin', 'wristTempMax',
          'stressAvg', 'stressRelaxMin', 'stressNormalMin', 'stressMiddleMin', 'stressHighMin']

BOUNDS = {'rhr': (30, 120), 'hrAvg': (30, 200), 'hrMin': (25, 200), 'hrMax': (30, 230),
          'spo2Avg': (70, 100), 'spo2Min': (60, 100), 'respRate': (5, 40), 'sdnn': (5, 300),
          'steps': (0, 100000), 'wristTempMin': (28, 42), 'wristTempMax': (28, 42),
          'sleepMin': (0, 960)}

class Person:
    def __init__(self, code, fmt, label):
        self.code, self.fmt, self.label = code, fmt, label
        self.days = {}
        self.notes = []
        self.anomalies = []
        self.excluded = []
        self.profile = {}
        self.extra = {}

    def d(self, date):
        return self.days.setdefault(date, {})

    def set(self, date, k, v):
        if v is None:
            return
        self.d(date)[k] = v

    def flag(self, date, field, value, issue):
        self.anomalies.append({'date': date, 'field': field, 'value': value, 'issue': issue})

# ---------------- A/B：逐条记录型 ----------------
def build_record(base, code, label):
    P = Person(code, 'record', label)
    rows = rd(os.path.join(base, 'resting_heart_rate.csv'))
    for r in rows:
        dt = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
        P.set(dt.strftime('%Y-%m-%d'), 'rhr', num(r['value']))

    hr = collections.defaultdict(list)
    for r in rd(os.path.join(base, 'heart_rate.csv')):
        dt = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
        v = num(r['value'])
        if v is not None:
            hr[dt.strftime('%Y-%m-%d')].append((dt.hour, v))
    for date, lst in hr.items():
        vals = [v for _, v in lst]
        P.set(date, 'wearSamples', len(lst))
        P.set(date, 'hrAvg', mean(vals))
        P.set(date, 'hrMin', min(vals))
        P.set(date, 'hrMax', max(vals))
        P.set(date, 'hrDay', mean([v for h, v in lst if 8 <= h < 20]))
        P.set(date, 'hrNight', mean([v for h, v in lst if h < 6]))

    # 步数：手表与手机可能同时记录，按来源分别求和后取最大，避免重复计数
    st = collections.defaultdict(lambda: collections.defaultdict(float))
    for r in rd(os.path.join(base, 'steps.csv')):
        dt = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
        v = num(r['value'])
        if v is not None:
            st[dt.strftime('%Y-%m-%d')][r.get('sourceName', '')] += v
    for date, bysrc in st.items():
        P.set(date, 'steps', max(bysrc.values()))
    P.notes.append('步数按来源分别求和后取最大值，避免手表与手机重复计数')
    P.extra['stepsSource'] = '全天步数（按来源去重）'

    # 睡眠：按夜归集（18:00 后归当日，12:00 前归前一夜，12–18 点记为小睡）
    nights = collections.defaultdict(lambda: collections.defaultdict(float))
    naps = collections.defaultdict(float)
    for r in rd(os.path.join(base, 'sleep.csv')):
        st_ = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
        en_ = datetime.datetime.strptime(r['endDate'][:19], '%Y-%m-%d %H:%M:%S')
        dur = (en_ - st_).total_seconds() / 60.0
        if dur <= 0:
            continue
        cat = r['value'].replace('HKCategoryValueSleepAnalysis', '')
        if 12 <= st_.hour < 18:
            naps[st_.strftime('%Y-%m-%d')] += dur
            continue
        nd = st_.date() if st_.hour >= 18 else st_.date() - datetime.timedelta(days=1)
        nights[nd.strftime('%Y-%m-%d')][cat] += dur
    has_inbed = False
    inbed_fallback = 0
    for date, c in nights.items():
        deep = c.get('AsleepDeep', 0.0); rem = c.get('AsleepREM', 0.0)
        core = c.get('AsleepCore', 0.0); awake = c.get('Awake', 0.0)
        inbed = c.get('InBed', 0.0)
        asleep = deep + rem + core + c.get('Asleep', 0.0)
        if inbed:
            has_inbed = True
        if asleep >= 120:
            P.set(date, 'sleepMin', asleep)
            P.set(date, 'deepMin', deep); P.set(date, 'remMin', rem)
            P.set(date, 'lightMin', core); P.set(date, 'awakeMin', awake)
            if inbed:
                P.set(date, 'inBedMin', inbed)
            P.extra.setdefault('sleepSource', {})[date] = 'stages'
        elif inbed >= 120:
            P.set(date, 'sleepMin', inbed)
            P.set(date, 'inBedMin', inbed)
            P.extra.setdefault('sleepSource', {})[date] = 'inbed'
            inbed_fallback += 1
            P.flag(date, 'sleepStages', round(asleep),
                   '该夜睡眠分期合计仅 %d 分钟，不足以分期；睡眠时长改用在床时长 %d 分钟，不出深睡与 REM 占比'
                   % (round(asleep), round(inbed)))
        else:
            P.flag(date, 'sleepMin', round(max(asleep, inbed)),
                   '睡眠记录不足 2 小时（分期 %d 分钟 / 在床 %d 分钟），判为片段，不计入周期统计'
                   % (round(asleep), round(inbed)))
    for date, m in naps.items():
        P.set(date, 'napMin', m)
    if not has_inbed:
        P.notes.append('睡眠导出无「在床」段，睡眠时长按分期合计，可能低估')
    if inbed_fallback:
        P.notes.append('有 %d 夜睡眠分期不足，睡眠时长改用在床时长替代（已在逐日诊断中标出）' % inbed_fallback)
    P.notes.append('睡眠按夜归集：18:00 后归当日、12:00 前归前一夜，12–18 点单列为小睡')

    sp = os.path.join(base, 'spo2.csv')
    if os.path.exists(sp):
        agg = collections.defaultdict(list)
        for r in rd(sp):
            dt = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
            v = num(r['value'])
            if v is None:
                continue
            if v <= 1.5:
                v = v * 100.0
                P.extra['spo2_scaled'] = True
            agg[dt.strftime('%Y-%m-%d')].append(v)
        for date, vs in agg.items():
            P.set(date, 'spo2Avg', mean(vs)); P.set(date, 'spo2Min', min(vs))
        if P.extra.get('spo2_scaled'):
            P.notes.append('血氧原始值为 0–1 比例，已 ×100 转为百分比')
    else:
        P.excluded.append({'field': 'spo2', 'reason': '该导出不含血氧文件'})

    rr = collections.defaultdict(list)
    for r in rd(os.path.join(base, 'respiratory_rate.csv')):
        dt = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
        v = num(r['value'])
        if v is not None:
            rr[dt.strftime('%Y-%m-%d')].append(v)
    for date, vs in rr.items():
        P.set(date, 'respRate', mean(vs))

    sd = collections.defaultdict(list)
    for r in rd(os.path.join(base, 'hrv_sdnn.csv')):
        dt = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
        v = num(r['value'])
        if v is not None:
            sd[dt.strftime('%Y-%m-%d')].append(v)
    for date, vs in sd.items():
        P.set(date, 'sdnn', mean(vs))
    P.notes.append('该导出只提供 SDNN，没有 RMSSD；报告统一使用 SDNN 口径')

    wk = collections.defaultdict(lambda: [0, 0.0])
    for r in rd(os.path.join(base, 'workouts.csv')):
        dt = datetime.datetime.strptime(r['startDate'][:19], '%Y-%m-%d %H:%M:%S')
        d = wk[dt.strftime('%Y-%m-%d')]
        d[0] += 1
        d[1] += num(r['duration']) or 0.0
    for date, (c, m) in wk.items():
        P.set(date, 'workoutCount', c); P.set(date, 'workoutMin', m)

    for r in rd(os.path.join(base, 'activity_summary.csv')):
        date = r['date']
        P.set(date, 'activeKcal', num(r['activeEnergyBurned']))
        P.set(date, 'exerciseMin', num(r['appleExerciseTime']))
        P.set(date, 'standHours', num(r['appleStandHours']))
    return P

# ---------------- C：数据库表型 ----------------
def dnum(s):
    s = str(s).strip()
    return '%s-%s-%s' % (s[:4], s[4:6], s[6:8]) if len(s) == 8 else None

def build_db(base, code, label):
    P = Person(code, 'dbtable', label)
    for r in rd(os.path.join(base, 'DBHeartRateDataStatTable.csv')):
        date = dnum(r['date'])
        for src, dst in [('average_hr', 'hrAvg'), ('max_hr', 'hrMax'), ('min_hr', 'hrMin'),
                         ('rest_hr', 'rhr'), ('walk_avg_hr', 'hrDay')]:
            v = num(r.get(src))
            if v in (None, 0):
                if v == 0:
                    P.flag(date, dst, 0, '原始值为 0，按缺失处理')
                continue
            P.set(date, dst, v)
    for r in rd(os.path.join(base, 'DBBloodOxygenSaturationDataStat.csv')):
        date = dnum(r['date'])
        P.set(date, 'spo2Avg', num(r['average_blood_oxygen_saturation']))
        P.set(date, 'spo2Min', num(r['min_blood_oxygen_saturation']))
    for r in rd(os.path.join(base, 'DBSleepDayStat.csv')):
        date = dnum(r['date'])
        tot = num(r['total_sleep_time'])
        try:
            span = (int(r['sleep_out_timestamp']) - int(r['sleep_in_timestamp'])) / 60000.0
        except Exception:
            span = None
        if tot is not None and tot >= 120:
            P.set(date, 'sleepMin', tot)
            P.set(date, 'deepMin', num(r['total_deep_sleep_time']))
            P.set(date, 'lightMin', num(r['total_lightly_sleep_time']))
            P.set(date, 'remMin', num(r['total_rem_time']))
            P.set(date, 'awakeMin', num(r['total_wake_up_time']))
        elif tot is not None:
            P.flag(date, 'sleepMin', tot, '睡眠记录仅 %s 分钟（与入睡/醒来时间戳差 %s 分钟一致），判为片段，不计入周期统计'
                   % (tot, round(span) if span else '—'))
    P.excluded.append({'field': '睡眠时长与分期',
                      'reason': '全部睡眠记录只有 15–36 分钟，是片段而非整夜，睡眠维度不出结论'})
    sh = rd(os.path.join(base, 'DBSleepHeartRateStat.csv'))
    if sh:
        P.excluded.append({'field': '睡眠期心率',
                          'reason': '同样来自 15–36 分钟片段，不作为夜间心率使用'})
    for r in rd(os.path.join(base, 'DBStressDataStatTable.csv')):
        date = dnum(r['date'])
        P.set(date, 'stressAvg', num(r['average_hr']))
        P.set(date, 'stressRelaxMin', num(r['relax_stress_total_time']))
        P.set(date, 'stressNormalMin', num(r['normal_stress_total_time']))
        P.set(date, 'stressMiddleMin', num(r['middle_stress_total_time']))
        P.set(date, 'stressHighMin', num(r['high_stress_total_time']))
    P.notes.append('压力表的 max_hr/min_hr/average_hr 三列实际是压力分值，不是心率，已按压力分处理')
    for r in rd(os.path.join(base, 'DBWristTemperatureStat.csv')):
        date = dnum(r['date'])
        lo, hi = num(r['min_value']), num(r['max_value'])
        if lo and hi:
            P.set(date, 'wristTempMin', lo / 100.0)
            P.set(date, 'wristTempMax', hi / 100.0)
    P.notes.append('腕温只给原始区间（已由 0.01℃ 换算为 ℃），缺少个人基线，因此不出「较基线偏移」')
    for r in rd(os.path.join(base, 'DBBreathRateStat.csv')):
        date = dnum(r['date'])
        v = num(r['min'])
        if v is not None:
            P.flag(date, 'respRate', v, '呼吸率原始值 %s 远超正常范围（12–20 次/分），疑似单位放大 10 倍，未确认前不采用' % v)
    P.excluded.append({'field': 'respRate', 'reason': '单位可疑（130–145），需向数据提供方确认后才能采用'})
    osa = rd(os.path.join(base, 'DBOsaResult.csv'))
    if osa:
        bad = [r for r in osa if num(r.get('invalid_spo2_ratio')) == 100 or num(r.get('osa_level')) == -1]
        if bad:
            P.excluded.append({'field': '睡眠呼吸筛查',
                              'reason': '%d/%d 条记录 osa_level=-1 且无效血氧占比 100%%，筛查结果不可用' % (len(bad), len(osa))})
    sn = rd(os.path.join(base, 'DBSnoreResult.csv'))
    if sn and all((num(r['snore_sum_num']) or 0) == 0 for r in sn):
        P.excluded.append({'field': '鼾声', 'reason': '全部记录鼾声次数与时长为 0，无法区分「无鼾声」与「未采集」'})
    seen = set()
    for r in rd(os.path.join(base, 'DBOneTimeSportStat.csv')):
        date = dnum(r['date'])
        key = (date, r['total_steps'], r['total_duration'])
        if key in seen:
            continue
        seen.add(key)
        P.set(date, 'workoutCount', P.d(date).get('workoutCount', 0) + 1)
        P.set(date, 'workoutMin', P.d(date).get('workoutMin', 0) + (num(r['total_duration']) or 0) / 60000.0)
        P.set(date, 'steps', max(P.d(date).get('steps', 0), num(r['total_steps']) or 0))
    P.notes.append('运动表存在同一时段的重复行（sport_mode 不同），已按日期+步数+时长去重')
    P.extra['stepsSource'] = '仅运动记录中的步数（该导出没有全天步数表）'
    ecg = rd(os.path.join(base, 'DBECGRecord.csv'))
    if ecg:
        P.extra['ecgRecordCount'] = len(ecg)
        P.notes.append('含 %d 条院外心电记录；波形与结论已在脱敏阶段清除，报告不解读心电' % len(ecg))
    return P

# ---------------- D：Key-Value 型 ----------------
def build_kv(base, code, label):
    P = Person(code, 'kv', label)
    for r in rd(os.path.join(base, 'aggregated_daily.csv')):
        if r['Tag'] != 'daily_report':
            continue
        date = datetime.datetime.fromtimestamp(int(r['Time']), TZ).strftime('%Y-%m-%d')
        try:
            v = json.loads(r['Value'])
        except Exception:
            continue
        k = r['Key']
        if k == 'steps':
            P.set(date, 'steps', num(v.get('steps')))
        elif k == 'spo2':
            P.set(date, 'spo2Avg', num(v.get('avg_spo2')))
            P.set(date, 'spo2Min', num(v.get('min_spo2')))
        elif k == 'heart_rate':
            P.set(date, 'hrAvg', num(v.get('avg_hr')))
            P.set(date, 'rhr', num(v.get('avg_rhr')))
            P.set(date, 'hrMax', num(v.get('max_hr')))
            P.set(date, 'hrMin', num(v.get('min_hr')))
        elif k == 'sleep':
            P.set(date, 'sleepMin', num(v.get('total_duration')))
            P.set(date, 'deepMin', num(v.get('sleep_deep_duration')))
            P.set(date, 'lightMin', num(v.get('sleep_light_duration')))
            P.set(date, 'remMin', num(v.get('sleep_rem_duration')))
            P.set(date, 'awakeMin', num(v.get('sleep_awake_duration')))
            P.set(date, 'sleepScore', num(v.get('sleep_score')))
            P.set(date, 'sleepHrAvg', num(v.get('avg_hr')))
            P.set(date, 'sleepSpo2Avg', num(v.get('avg_spo2')))
            P.set(date, 'sleepSpo2Min', num(v.get('min_spo2')))
            if (num(v.get('total_duration')) or 0) < 120:
                P.flag(date, 'sleepMin', v.get('total_duration'), '睡眠记录不足 2 小时，判为片段，不计入周期统计')
        elif k == 'calories':
            P.set(date, 'activeKcal', num(v.get('calories')))
        elif k == 'intensity':
            P.set(date, 'exerciseMin', num(v.get('duration')))
        elif k == 'valid_stand':
            P.set(date, 'standHours', num(v.get('count')))
    for r in rd(os.path.join(base, 'fitness_sleep_rhr.csv')):
        date = datetime.datetime.fromtimestamp(int(r['Time']), TZ).strftime('%Y-%m-%d')
        try:
            v = json.loads(r['Value'])
        except Exception:
            continue
        if r['Key'] == 'sleep':
            P.set(date, 'respRate', num(v.get('avg_breath')))
        elif r['Key'] == 'resting_heart_rate':
            P.set(date, 'rhr', num(v.get('bpm')))
    P.notes.append('呼吸率取自睡眠段的平均呼吸率，非全天')
    P.notes.append('睡眠时长与分期以平台日聚合为准，明细表只用于补呼吸率与静息心率')
    P.extra['stepsSource'] = '全天步数'
    for r in rd(os.path.join(base, 'sport_record.csv')):
        date = datetime.datetime.fromtimestamp(int(r['Time']), TZ).strftime('%Y-%m-%d')
        try:
            v = json.loads(r['Value'])
        except Exception:
            continue
        P.set(date, 'workoutCount', P.d(date).get('workoutCount', 0) + 1)
        P.set(date, 'workoutMin', P.d(date).get('workoutMin', 0) + (num(v.get('duration')) or 0) / 60.0)
    pr = rd(os.path.join(base, 'profile.csv'))
    if pr:
        P.profile = {k: pr[0][k] for k in ('Sex', 'Birth', 'Height', 'Weight')}
    P.excluded.append({'field': 'sdnn', 'reason': '该导出不含心率变异性数据'})
    return P

# ---------------- 汇总与诊断 ----------------
def finalize(P):
    dates = sorted(P.days.keys())
    daily = []
    for d in dates:
        rec = {'date': d}
        for f in FIELDS:
            v = P.days[d].get(f)
            rec[f] = r1(v, 0 if f in ('steps', 'wearSamples', 'workoutCount') else 1)
        daily.append(rec)
    # 越界检查
    for rec in daily:
        for f, (lo, hi) in BOUNDS.items():
            v = rec.get(f)
            if v is None:
                continue
            if v < lo or v > hi:
                P.flag(rec['date'], f, v, '超出合理范围 [%s, %s]' % (lo, hi))
    frag = {a['date'] for a in P.anomalies if a['field'] == 'sleepMin'}
    agg = {}
    for f in FIELDS:
        vals = [r[f] for r in daily if r.get(f) is not None and not (f.startswith('sleep') and r['date'] in frag)]
        if f == 'wearSamples':
            vals = [r[f] for r in daily if r.get(f) is not None]
        if not vals:
            continue
        agg[f] = {'days': len(vals), 'mean': r1(mean(vals), 1), 'min': r1(min(vals), 1),
                  'max': r1(max(vals), 1), 'p50': r1(statistics.median(vals), 1)}
    fields = {}
    for f in FIELDS:
        days = agg.get(f, {}).get('days', 0)
        status = 'ok' if days >= 7 else ('few' if days > 0 else 'missing')
        fields[f] = {'status': status, 'days': days}
    valid_days = sum(1 for r in daily if any(r.get(f) is not None for f in FIELDS if f != 'wearSamples'))
    out = {
        'code': P.code, 'format': P.fmt, 'formatLabel': P.label,
        'period': {'start': dates[0] if dates else None, 'end': dates[-1] if dates else None,
                   'days': len(dates), 'validDays': valid_days},
        'profile': P.profile,
        'daily': daily,
        'agg': agg,
        'diag': {'fields': fields, 'anomalies': P.anomalies, 'notes': P.notes,
                 'excluded': P.excluded, 'fragmentNights': sorted(frag), 'extra': P.extra},
    }
    return out

SPEC = [('A', 'record', '逐条记录型导出', 'A'), ('B', 'record', '逐条记录型导出', 'B'),
        ('C', 'dbtable', '数据库表型导出', 'C'), ('D', 'kv', 'Key-Value 型导出', 'D')]
summary = []
for code, fmt, label, sub in SPEC:
    base = os.path.join(DES, sub)
    if fmt == 'record':
        P = build_record(base, code, label)
    elif fmt == 'dbtable':
        P = build_db(base, code, label)
    else:
        P = build_kv(base, code, label)
    out = finalize(P)
    with open(os.path.join(NRM, code + '.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    summary.append(out)
    print('=== %s (%s) %s ~ %s  共 %d 天 / 有效 %d 天' %
          (code, label, out['period']['start'], out['period']['end'], out['period']['days'], out['period']['validDays']))
    for f in FIELDS:
        a = out['agg'].get(f)
        if a:
            print('    %-14s n=%-3d mean=%-8s min=%-8s max=%-8s' % (f, a['days'], a['mean'], a['min'], a['max']))
    print('    异常 %d 条 / 排除 %d 项 / 片段夜 %d 晚' %
          (len(out['diag']['anomalies']), len(out['diag']['excluded']), len(out['diag']['fragmentNights'])))
    for e in out['diag']['excluded']:
        print('      排除 %s：%s' % (e['field'], e['reason']))
    print()
