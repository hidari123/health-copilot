"""把残留的旧色统一到新色板。

映射分两类：

**A. 语义色**（表示「需关注」「提示」这类状态）→ 新色板的语义 token
   #D97706 → #B54708   需关注（旧琥珀 → 新橙）
   #0284C7 → #1A6089   提示（旧深蓝 → 新青）
   #F59E0B → #B54708   同上（仅在语义上下文里）

**B. 数据系列色**（图表里的第 N 条线 / 柱）→ 新色板的数据三色 + 装饰紫
   #0EA5E9 → #208EB6   天蓝 → 数据青
   #6366F1 → #7B6FE8   靛蓝 → 装饰紫（数据第 3 色）
   #4F46E5 → #1A6089   靛蓝紫 → 深青

**C. 分类色**（睡眠结构条里的「深睡 / REM / 其余 / 清醒」）
   → 同色相递进四档，橙色不参与（橙色只做「需关注」语义）
   #4F46E5 → #1A6089   深睡   深青
   #0EA5E9 → #208EB6   REM    青
   #F59E0B → #8FB8D4   清醒   浅青
   #66748B → #C6D2DE   其余   灰蓝
"""

import re
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

# 全局映射（语义色 + 常见数据色）
GLOBAL = {
    "#D97706": "#B54708",  # 需关注
    "#0284C7": "#1A6089",  # 提示
    "#0EA5E9": "#208EB6",  # 数据青
    "#6366F1": "#7B6FE8",  # 装饰紫
    "#4F46E5": "#1A6089",  # 深青
}

# 分类色：只在 ReportVisuals.tsx 的睡眠结构条里替换
SLEEP_ONLY = {
    "components/ReportVisuals.tsx": {
        "#F59E0B": "#8FB8D4",  # 睡眠中清醒 → 浅青
    },
}

counts = Counter()

for p in sorted(list(ROOT.rglob("*.tsx")) + list(ROOT.rglob("*.ts"))):
    rel = p.relative_to(ROOT).as_posix()
    s = orig = p.read_text(encoding="utf-8")
    mapping = dict(GLOBAL)
    mapping.update(SLEEP_ONLY.get(rel, {}))

    for old, new in mapping.items():
        pat = re.compile(re.escape(old), re.I)
        n = len(pat.findall(s))
        if n:
            s = pat.sub(new, s)
            counts[f"{rel}: {old} → {new}"] += n

    if s != orig:
        p.write_text(s, encoding="utf-8")

print("════ 替换统计 ════")
for k, v in counts.most_common():
    print(f"  {v:>3}  {k}")
print(f"\n共 {sum(counts.values())} 处")
