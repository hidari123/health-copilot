"""统计全库硬编码颜色的分布，为迁移做映射表。

只读：输出统计，不改代码。
"""

import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

# 需要迁移的旧色 → 语义
MAPPING = {
    "#073A78": "主色（旧医疗蓝）",
    "#0E4F9E": "主色深",
    "#0F766E": "品牌青（旧）",
    "#115E59": "品牌青深",
    "#0B7C72": "强调青",
    "#0D9488": "青绿",
    "#B45309": "需关注橙",
    "#B91C1C": "风险红",
    "#F7F6F2": "画布（暖米）",
    "#EFEDE7": "下沉面",
    "#F3F1EC": "浅底",
    "#FAF9F6": "浅底",
    "#E6E3DC": "边框",
    "#0F172A": "文字主",
    "#475569": "文字次要",
    "#5F6B7A": "文字弱化",
    "#64748B": "文字弱化",
    "#94A3B8": "文字弱化",
    "#E2E8F0": "浅底",
    "#F1F5F9": "浅底",
    "#0E1525": "深色画布",
    "#162033": "深色卡片",
    "#24324B": "深色边框",
    "#2B3A55": "深色边框",
    "#0A1120": "深色下沉",
    "#0F172A ": "",
}

print("════ 全库硬编码颜色统计（src/**/*.tsx + *.ts + *.css）════")
total = Counter()
byfile = defaultdict(Counter)

for p in sorted(list(ROOT.rglob("*.tsx")) + list(ROOT.rglob("*.ts")) + list(ROOT.rglob("*.css"))):
    s = p.read_text(encoding="utf-8")
    for m in re.finditer(r"#([0-9A-Fa-f]{6})\b", s):
        c = "#" + m.group(1).upper()
        total[c] += 1
        byfile[p.name][c] += 1

print(f"\n总出现 {sum(total.values())} 次，{len(total)} 种颜色\n")
print(f"{'色值':<10}{'次数':>6}  {'说明'}")
for c, n in total.most_common():
    note = MAPPING.get(c, "")
    print(f"{c:<10}{n:>6}  {note}")

print("\n════ Top 12 文件的颜色用量 ════")
for f, c in sorted(byfile.items(), key=lambda kv: -sum(kv[1].values()))[:12]:
    top = ", ".join(f"{k}×{v}" for k, v in c.most_common(5))
    print(f"  {f:<28} {sum(c.values()):>4}  {top}")
