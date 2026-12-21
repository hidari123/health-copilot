import os, sys, csv, json, datetime, collections

root = sys.argv[1]
out = sys.argv[2]
L = []
def w(s=''):
    L.append(s)

def dt(ts):
    return datetime.datetime.fromtimestamp(ts, datetime.timezone(datetime.timedelta(hours=8))).strftime('%Y-%m-%d %H:%M')

# ---------- Apple 类导出 ----------
def apple(person, base):
    w('===== %s (Apple 类导出) =====' % person)
    def rows(fn):
        p = os.path.join(base, fn)
        if not os.path.exists(p):
            return None
        with open(p, 'r', encoding='utf-8-sig', newline='') as f:
            return list(csv.DictReader(f))
    for fn in ['resting_heart_rate.csv', 'respiratory_rate.csv', 'hrv_sdnn.csv', 'spo2.csv',
               'heart_rate.csv', 'steps.csv', 'sleep.csv', 'workouts.csv', 'vo2max.csv',
               'activity_summary.csv', 'six_min_walk.csv', 'applewalkingsteadiness.csv']:
        r = rows(fn)
        if r is None:
            w('  %-28s 缺失' % fn)
            continue
        if not r:
            w('  %-28s 0 行' % fn)
            continue
        if 'startDate' in r[0]:
            dates = [x['startDate'][:10] for x in r]
            vals = []
            for x in r:
                try:
                    vals.append(float(x['value']))
                except Exception:
                    pass
            extra = ''
            if vals:
                extra = ' value[min=%.2f max=%.2f n=%d]' % (min(vals), max(vals), len(vals))
            cats = collections.Counter(x.get('value', '') for x in r) if fn == 'sleep.csv' else None
            w('  %-28s 行=%-6d 日期 %s~%s 共 %d 天%s' % (fn, len(r), min(dates), max(dates), len(set(dates)), extra))
            if cats:
                w('      sleep 取值分布: %s' % dict(cats))
            if fn == 'workouts.csv':
                acts = collections.Counter(x['activityType'].replace('HKWorkoutActivityType', '') for x in r)
                w('      workout 类型: %s' % dict(acts))
        else:
            dates = [x.get('date', '') for x in r]
            w('  %-28s 行=%-6d 日期 %s~%s 共 %d 天' % (fn, len(r), min(dates), max(dates), len(set(dates))))
    w()

# ---------- tm: DB 表 ----------
def tm(base):
    w('===== tm (DB 表导出) =====')
    def rows(fn):
        p = os.path.join(base, fn)
        with open(p, 'r', encoding='utf-8-sig', newline='') as f:
            return list(csv.DictReader(f))
    def num(r, k):
        v = r.get(k, '')
        try:
            return float(v)
        except Exception:
            return None
    def show(fn, cols, datekey='date'):
        r = rows(fn)
        if not r:
            w('  %-34s 0 行' % fn)
            return
        dates = sorted(set(x.get(datekey, '') for x in r))
        parts = []
        for c in cols:
            vs = [num(x, c) for x in r]
            vs = [v for v in vs if v is not None]
            if vs:
                parts.append('%s[%g~%g]' % (c, min(vs), max(vs)))
        w('  %-34s 行=%-4d 日期 %s~%s 共 %d 天' % (fn, len(r), dates[0], dates[-1], len(dates)))
        w('      ' + '  '.join(parts))
    show('DBHeartRateDataStatTable.csv', ['max_hr', 'min_hr', 'average_hr', 'rest_hr', 'walk_avg_hr', 'sleep_base_hr'])
    show('DBBloodOxygenSaturationDataStat.csv', ['max_blood_oxygen_saturation', 'min_blood_oxygen_saturation', 'average_blood_oxygen_saturation'])
    show('DBBreathRateStat.csv', ['min', 'max'])
    show('DBSleepDayStat.csv', ['total_sleep_time', 'total_deep_sleep_time', 'total_lightly_sleep_time', 'total_rem_time', 'total_wake_up_time', 'wake_count'])
    show('DBSleepHeartRateStat.csv', ['min_hr', 'max_hr', 'avg_sleep_heart_rate'])
    show('DBStressDataStatTable.csv', ['max_hr', 'min_hr', 'average_hr', 'relax_stress_total_time', 'normal_stress_total_time', 'middle_stress_total_time', 'high_stress_total_time'])
    show('DBWristTemperatureStat.csv', ['day_baseline_value', 'value', 'min_value', 'max_value'])
    show('DBSnoreResult.csv', ['snore_mean_db', 'snore_max_db', 'snore_sum_time', 'snore_sum_num'])
    show('DBOsaResult.csv', ['osa_level', 'ahi'])
    show('DBOneTimeSportStat.csv', ['total_steps', 'total_distance', 'total_calories', 'total_duration'])
    # 睡眠时长与时间戳一致性
    r = rows('DBSleepDayStat.csv')
    w('  -- 睡眠记录逐条（total_sleep_time 与时间戳差对比） --')
    for x in r[:20]:
        try:
            a = int(x['sleep_in_timestamp']); b = int(x['sleep_out_timestamp'])
            span = (b - a) / 60000.0
        except Exception:
            span = -1
        w('     date=%s total_sleep_time=%s  span=%.0f 分钟' % (x['date'], x['total_sleep_time'], span))
    w('  -- DBOsaResult 关键列 --')
    for x in rows('DBOsaResult.csv')[:3]:
        w('     date=%s osa_level=%s ahi=%s snore_ratio=%s invalid_spo2_ratio=%s' % (x['date'], x['osa_level'], x.get('ahi'), x.get('snore_ratio'), x.get('invalid_spo2_ratio')))
    w('  -- DBECGRecord --')
    for x in rows('DBECGRecord.csv'):
        w('     start=%s avg_hr=%s max_hr=%s result=%s' % (dt(int(x['start_time_stamp']) / 1000), x.get('avg_heart_rate'), x.get('max_heart_rate'), x.get('ecg_result_name')))
    w()

# ---------- zlc ----------
def zlc(base):
    w('===== zlc (MiFitness 导出) =====')
    p = os.path.join(base, '20261217_1480162102_MiFitness_hlth_center_fitness_data.csv')
    cnt = collections.Counter(); tmin = {}; tmax = {}; sample = {}
    with open(p, 'r', encoding='utf-8-sig', newline='') as f:
        for x in csv.DictReader(f):
            k = x['Key']
            cnt[k] += 1
            t = int(x['Time'])
            tmin[k] = min(tmin.get(k, t), t)
            tmax[k] = max(tmax.get(k, t), t)
            if k not in sample:
                sample[k] = x['Value'][:200]
    w('  hlth_center_fitness_data.csv  Key 清单（行数 / 时间范围 / 样例）:')
    for k, c in cnt.most_common():
        w('   %-30s n=%-7d %s ~ %s' % (k, c, dt(tmin[k]), dt(tmax[k])))
        w('        %s' % sample[k])
    p2 = os.path.join(base, '20261217_1480162102_MiFitness_hlth_center_aggregated_fitness_data.csv')
    cnt2 = collections.Counter(); s2 = {}
    with open(p2, 'r', encoding='utf-8-sig', newline='') as f:
        for x in csv.DictReader(f):
            key = (x['Tag'], x['Key'])
            cnt2[key] += 1
            if key not in s2:
                s2[key] = x['Value'][:160]
    w('  aggregated_fitness_data.csv  Tag/Key 清单:')
    for k, c in cnt2.most_common():
        w('   %-14s %-28s n=%-5d  %s' % (k[0], k[1], c, s2[k]))
    p3 = os.path.join(base, '20261217_1480162102_MiFitness_user_fitness_data_records.csv')
    w('  user_fitness_data_records.csv  tag/key 清单:')
    c3 = collections.Counter()
    with open(p3, 'r', encoding='utf-8-sig', newline='') as f:
        for x in csv.DictReader(f):
            c3[(x['tag'], x['key'])] += 1
    for k, c in c3.most_common():
        w('   %-22s %-32s n=%d' % (k[0], k[1], c))
    w()

apple('mg', os.path.join(root, '数据', '健康数据分析', 'mg-2025-04', 'extract_2025-04'))
apple('zzh', os.path.join(root, '数据', '健康数据分析', 'zzh-2026-09', 'extract_2026-09'))
tm(os.path.join(root, '数据', '健康数据分析', 'tm-2026-09', 'tm-2026-09'))
zlc(os.path.join(root, '数据', '健康数据分析', 'zlc-2026-09', 'MiFitness_c3_data'))

with open(out, 'w', encoding='utf-8') as f:
    f.write('\n'.join(L))
print('lines=%d' % len(L))
