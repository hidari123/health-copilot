# -*- coding: utf-8 -*-
"""把 xpeng-health-demo/src 里的健康设备厂商品牌词中性化为「品类 + 标准协议」表述。
平台/协议名（安卓、Android Health Connect、iOS、HealthKit、BLE、OAuth2）保留。
"""
import io
import os
import sys

SRC = r"D:\桌面\HealthCopilot_V1_80a44f0\xpeng-health-demo\src"

# 通用替换：健康设备品牌 -> 品类
GENERIC = "华为手表"

# 精确替换（每条必须恰好命中 1 次）
EXACT = {
    "data\\rfiMatrix.ts": [
        ("requiredSources: ['华为 / Apple 等智能手表']",
         "requiredSources: ['智能手表（安卓 / iOS）']"),
        ("id: 'huawei_watch'", "id: 'android_watch'"),
        ("name: '华为手表（WATCH GT / D 系列）'", "name: '安卓智能手表（已联调机型）'"),
        ("protocol: '华为运动健康授权导出 / JSON 结构化解析'",
         "protocol: '厂商运动健康 App 授权导出 / JSON 结构化解析'"),
        ("id: 'apple_watch'", "id: 'ios_watch'"),
        ("name: 'Apple Watch'", "name: 'iOS 智能手表'"),
        ("statusLabel: 'HealthKit 可扩展'", "statusLabel: '系统健康数据可扩展'"),
        ("protocol: 'iOS XP 车主 APP → Apple HealthKit 授权同步'",
         "protocol: 'iOS XP 车主 APP → HealthKit 授权同步'"),
        ("id: 'xiaomi_watch'", "id: 'android_band'"),
        ("name: '小米手表 / 手环'", "name: '安卓手表 / 手环'"),
        ("protocol: 'Android Health Connect / 小米运动健康授权接口'",
         "protocol: 'Android Health Connect / 厂商运动健康 App 授权接口'"),
        ("id: 'vivo_watch'", "id: 'android_wearable_other'"),
        ("name: 'vivo 手表'", "name: '安卓可穿戴（其他厂商）'"),
        ("id: 'oura_ring'", "id: 'smart_ring'"),
        ("name: 'Oura Ring'", "name: '智能戒指'"),
        ("protocol: 'Oura Cloud OAuth2 / 手机端中转加密同步至车机'",
         "protocol: '开放 API OAuth2 / 手机端中转加密同步至车机'"),
        ("name: '家用上臂袖带血压计（欧姆龙 / 鱼跃等）'",
         "name: '家用上臂袖带血压计（主流机型）'"),
        ("name: '家用血糖仪 / CGM（硅基 / 雅培等）'",
         "name: '家用血糖仪 / CGM（主流机型）'"),
    ],
    "data\\scenarios.ts": [
        ("deviceName: 'HUAWEI WATCH GT 5 Pro（已授权导出）'",
         "deviceName: '安卓智能手表（已授权导出）'"),
        ("deviceName: 'HUAWEI WATCH D2 + 家庭袖带血压计'",
         "deviceName: '智能手表（血压款）+ 家庭袖带血压计'"),
    ],
    "engine\\consistencyScorer.ts": [
        ("'接入华为等安卓可穿戴导出数据后，自动补齐夜间睡眠时长与 24 小时昼夜心率节律。'",
         "'接入安卓可穿戴设备导出数据后，自动补齐夜间睡眠时长与 24 小时昼夜心率节律。'"),
    ],
}

GENERIC_FILES = [
    "App.tsx",
    "engine\\consistencyScorer.ts",
    "services\\llmService.ts",
    "data\\scenarios.ts",
    "types\\health.ts",
    "components\\TrendsSourcesPage.tsx",
]

errors = []
report = []

for rel in sorted(set(GENERIC_FILES) | set(EXACT.keys())):
    path = os.path.join(SRC, rel)
    with io.open(path, "r", encoding="utf-8", newline="") as f:
        text = f.read()
    original = text

    if rel in GENERIC_FILES:
        n = text.count(GENERIC)
        if n:
            text = text.replace(GENERIC, "智能手表")
        report.append(f"{rel}: 通用替换 {GENERIC}->智能手表 x{n}")

    for old, new in EXACT.get(rel, []):
        c = text.count(old)
        if c != 1:
            errors.append(f"{rel}: 期望命中 1 次，实际 {c} 次 -> {old!r}")
            continue
        text = text.replace(old, new)
        report.append(f"{rel}: 精确替换 ok -> {new[:28]}")

    if text != original:
        with io.open(path, "w", encoding="utf-8", newline="") as f:
            f.write(text)

print("\n".join(report))
if errors:
    print("\nERRORS:")
    print("\n".join(errors))
    sys.exit(1)
print("\nALL REPLACEMENTS APPLIED")
