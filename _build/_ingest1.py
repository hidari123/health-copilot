# -*- coding: utf-8 -*-
"""脱敏 + 归一化：1220 收到的 4 人手表数据 -> 统一日粒度中间层。

阶段 1  源 CSV -> _build/desensitized/<代号>/   （去姓名 / 设备 / ID / 心电波形）
阶段 2  脱敏副本 -> _build/normalized/<代号>.json （四人同构的日粒度序列 + 诊断）

源文件只读，不回写。
"""
import os, sys, csv, json, hashlib, datetime, collections

SRC = sys.argv[1]
OUT = sys.argv[2]          # _build
DES = os.path.join(OUT, 'desensitized')
NRM = os.path.join(OUT, 'normalized')
TZ = datetime.timezone(datetime.timedelta(hours=8))

PEOPLE = [
    {'code': 'A', 'dir': os.path.join('数据', '健康数据分析', 'mg-2025-04', 'extract_2025-04'),
     'format': 'record', 'label': '逐条记录型导出'},
    {'code': 'B', 'dir': os.path.join('数据', '健康数据分析', 'zzh-2026-09', 'extract_2026-09'),
     'format': 'record', 'label': '逐条记录型导出'},
    {'code': 'C', 'dir': os.path.join('数据', '健康数据分析', 'tm-2026-09', 'tm-2026-09'),
     'format': 'dbtable', 'label': '数据库表型导出'},
    {'code': 'D', 'dir': os.path.join('数据', '健康数据分析', 'zlc-2026-09', 'MiFitness_c3_data'),
     'format': 'kv', 'label': 'Key-Value 型导出'},
]

# ---------- 通用 ----------
def sha256(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''):
            h.update(b)
    return h.hexdigest()

def rd(p):
    with open(p, 'r', encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

def wr(path, rows, fields):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=fields, extrasaction='ignore')
        w.writeheader()
        for r in rows:
            w.writerow(r)

def anon(v, salt):
    if not v:
        return ''
    return 'anon-' + hashlib.sha1((salt + v).encode('utf-8')).hexdigest()[:10]

def parse_dt(s):
    # "2025-04-01 08:19:50 +0800"
    return datetime.datetime.strptime(s[:19], '%Y-%m-%d %H:%M:%S').replace(tzinfo=TZ)

def dstr(d):
    return d.strftime('%Y-%m-%d')

manifest = []

# ---------- 阶段 1：脱敏 ----------
KEEP_RECORD = ['resting_heart_rate', 'heart_rate', 'steps', 'sleep', 'spo2', 'respiratory_rate',
               'hrv_sdnn', 'workouts', 'activity_summary', 'vo2max']
KEEP_DB = ['DBHeartRateDataStatTable', 'DBBloodOxygenSaturationDataStat', 'DBSleepDayStat',
           'DBSleepHeartRateStat', 'DBStressDataStatTable', 'DBWristTemperatureStat',
           'DBBreathRateStat', 'DBOsaResult', 'DBSnoreResult', 'DBOneTimeSportStat', 'DBECGRecord']
ECG_DROP = ['data', 'ppg_data', 'aac_data', 'ecg_result_name', 'expert_interpretation',
            'algorithmsAnalyzeResult', 'symptoms', 'user_info', 'reportId', 'serviceApplyId',
            'ecg_result_id', 'personState']

def desens_record(p, base, code):
    kept, dropped = [], []
    for fn in sorted(os.listdir(base)):
        if not fn.endswith('.csv'):
            continue
        name = fn[:-4]
        if name not in KEEP_RECORD:
            dropped.append({'file': fn, 'reason': '与健康报告无关（能量/距离/噪音/步态/洗手等）或已有替代字段'})
            continue
        rows = rd(os.path.join(base, fn))
        if not rows:
            dropped.append({'file': fn, 'reason': '空表'})
            continue
        out = []
        for r in rows:
            r = dict(r)
            if 'sourceName' in r:
                r['sourceName'] = '手表' if 'Watch' in r['sourceName'] else '手机'
            r.pop('device', None)          # 含型号/硬件/序列号
            r.pop('sourceVersion', None)
            out.append(r)
        fields = [c for c in rows[0].keys() if c != 'device' and c != 'sourceVersion']
        wr(os.path.join(DES, code, fn), out, fields)
        kept.append({'file': fn, 'rows': len(out), 'src_sha256': sha256(os.path.join(base, fn))})
    return kept, dropped

import re
B64 = re.compile(r'^[A-Za-z0-9+/=]+$')
ID_KEYS = {'ssoid', 'deviceuniqueid', 'device_unique_id', 'data_client', 'client_data_id',
           'dataclient', 'clientdataid', 'snore_file_id_list'}
BLANK_KEYS = {'client_model', 'device_name', 'device_type', 'devicename', 'clientmodel'}

def is_blob(s):
    return isinstance(s, str) and (s.startswith('H4sI') or (len(s) > 120 and bool(B64.match(s))))

def clean_obj(o, code):
    if isinstance(o, dict):
        out = {}
        for k, v in o.items():
            kl = k.lower()
            if kl in ID_KEYS:
                out[k] = anon(v, code) if isinstance(v, str) else v
            elif kl in BLANK_KEYS:
                out[k] = ''
            elif is_blob(v):
                out[k] = ''
            else:
                out[k] = clean_obj(v, code)
        return out
    if isinstance(o, list):
        return [clean_obj(x, code) for x in o]
    if is_blob(o):
        return ''
    return o

def clean_cell(v, code):
    if not isinstance(v, str) or not v:
        return v
    s = v.strip()
    if s[:1] in '[{':
        try:
            return json.dumps(clean_obj(json.loads(s), code), ensure_ascii=False)
        except Exception:
            return '' if is_blob(s) else v
    return '' if is_blob(s) else v

def desens_db(p, base, code):
    kept, dropped = [], []
    for fn in sorted(os.listdir(base)):
        if not fn.endswith('.csv'):
            continue
        name = fn[:-4]
        if name not in KEEP_DB:
            dropped.append({'file': fn, 'reason': '空表或含加密路径/设备标识，不进报告'})
            continue
        rows = rd(os.path.join(base, fn))
        if not rows:
            dropped.append({'file': fn, 'reason': '空表'})
            continue
        out = []
        for r in rows:
            r = dict(r)
            for k in list(r.keys()):
                kl = k.lower()
                if kl in ID_KEYS:
                    r[k] = anon(r[k], code)
                elif kl in BLANK_KEYS:
                    r[k] = ''
                else:
                    r[k] = clean_cell(r[k], code)
            if name == 'DBECGRecord':
                for k in ECG_DROP:
                    if k in r:
                        r[k] = ''
                r['waveform_removed'] = '1'
            out.append(r)
        wr(os.path.join(DES, code, fn), out, list(rows[0].keys()))
        kept.append({'file': fn, 'rows': len(out), 'src_sha256': sha256(os.path.join(base, fn))})
    return kept, dropped

def strip_ids(o):
    if isinstance(o, dict):
        return {k: strip_ids(v) for k, v in o.items()
                if k.lower() not in ('sid', 'uid', 'did', 'dbkey', 'ssoid')}
    if isinstance(o, list):
        return [strip_ids(x) for x in o]
    return o

def desens_kv(p, base, code):
    kept, dropped = [], []
    pref = '20261217_1480162102_MiFitness_'
    for fn in sorted(os.listdir(base)):
        if not fn.endswith('.csv'):
            continue
        short = fn[len(pref):-4] if fn.startswith(pref) else fn[:-4]
        if short == 'hlth_center_aggregated_fitness_data':
            rows = rd(os.path.join(base, fn))
            out = []
            for r in rows:
                r = dict(r)
                r['Uid'] = anon(r['Uid'], code)
                r['Sid'] = anon(r['Sid'], code)
                try:
                    r['Value'] = json.dumps(strip_ids(json.loads(r['Value'])), ensure_ascii=False)
                except Exception:
                    pass
                out.append(r)
            wr(os.path.join(DES, code, 'aggregated_daily.csv'), out, list(rows[0].keys()))
            kept.append({'file': fn, 'rows': len(out), 'src_sha256': sha256(os.path.join(base, fn))})
        elif short == 'hlth_center_fitness_data':
            # 13.8 MB 明细只保留睡眠与静息心率两类（呼吸率只在睡眠段里）
            keep_keys = {'sleep', 'resting_heart_rate'}
            out = []
            with open(os.path.join(base, fn), 'r', encoding='utf-8-sig', newline='') as f:
                for r in csv.DictReader(f):
                    if r['Key'] not in keep_keys:
                        continue
                    r = dict(r)
                    r['Uid'] = anon(r['Uid'], code)
                    r['Sid'] = anon(r['Sid'], code)
                    try:
                        r['Value'] = json.dumps(strip_ids(json.loads(r['Value'])), ensure_ascii=False)
                    except Exception:
                        pass
                    out.append(r)
            wr(os.path.join(DES, code, 'fitness_sleep_rhr.csv'), out, ['Uid', 'Sid', 'Key', 'Time', 'Value', 'UpdateTime'])
            kept.append({'file': fn, 'rows_kept': len(out), 'note': '仅保留 sleep / resting_heart_rate 两类 Key',
                         'src_sha256': sha256(os.path.join(base, fn))})
        elif short == 'user_member_profile':
            rows = rd(os.path.join(base, fn))
            out = [{'Sex': r['Sex'], 'Birth': r['Birth'], 'Height': r['Height'], 'Weight': r['Weight']} for r in rows]
            wr(os.path.join(DES, code, 'profile.csv'), out, ['Sex', 'Birth', 'Height', 'Weight'])
            kept.append({'file': fn, 'rows': len(out), 'note': '仅保留性别/出生/身高/体重，删除昵称与账号',
                         'src_sha256': sha256(os.path.join(base, fn))})
        elif short == 'hlth_center_sport_record':
            rows = rd(os.path.join(base, fn))
            out = []
            for r in rows:
                r = dict(r)
                r['Uid'] = anon(r['Uid'], code)
                r['Sid'] = anon(r['Sid'], code)
                try:
                    r['Value'] = json.dumps(strip_ids(json.loads(r['Value'])), ensure_ascii=False)
                except Exception:
                    pass
                out.append(r)
            wr(os.path.join(DES, code, 'sport_record.csv'), out, list(rows[0].keys()))
            kept.append({'file': fn, 'rows': len(out), 'src_sha256': sha256(os.path.join(base, fn))})
        else:
            dropped.append({'file': fn, 'reason': '与健康报告无关（计划/饮食/课程/对战/隐私设置/设备清单等）或为空表'})
    return kept, dropped

for p in PEOPLE:
    base = os.path.join(SRC, p['dir'])
    if p['format'] == 'record':
        kept, dropped = desens_record(p, base, p['code'])
    elif p['format'] == 'dbtable':
        kept, dropped = desens_db(p, base, p['code'])
    else:
        kept, dropped = desens_kv(p, base, p['code'])
    manifest.append({'code': p['code'], 'format': p['format'], 'label': p['label'],
                     'src_dir': p['dir'], 'kept': kept, 'dropped': dropped})
    print('脱敏 %s: 保留 %d 表, 排除 %d 表' % (p['code'], len(kept), len(dropped)))

os.makedirs(NRM, exist_ok=True)
with open(os.path.join(DES, 'manifest.json'), 'w', encoding='utf-8') as f:
    json.dump(manifest, f, ensure_ascii=False, indent=1)
print('manifest ->', os.path.join(DES, 'manifest.json'))
