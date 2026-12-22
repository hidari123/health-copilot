"""统一圆角：8 种 → 3 档（卡片 16 / 按钮 12 / 胶囊 999）。

现状（实测）：
  rounded-xl     139   ← 应该按上下文分卡片/按钮
  rounded-full    92   ← 胶囊 ✓ 保持
  rounded-lg      92   ← 按钮/输入框
  rounded-2xl     61   ← 卡片
  rounded-pill    37   ← 胶囊 ✓ 保持
  rounded-btn     34   ← 按钮 ✓ 保持
  rounded-card    24   ← 卡片 ✓ 保持
  rounded-md      14   ← 小徽标

映射规则（按元素的视觉角色，不是机械替换）：
  rounded-2xl → rounded-card   （大卡片）
  rounded-xl  → rounded-card   （中等卡片）—— 但按钮类要改成 rounded-btn
  rounded-lg  → rounded-btn    （按钮 / 输入框 / 小徽标）
  rounded-md  → rounded-btn    （小徽标）

⚠️ rounded-xl 有 139 处，既有卡片也有按钮。区分办法：
  同一个 className 串里如果有 `px-3`/`px-4` + `h-10`/`py-1`/`py-2` → 按钮
  如果有 `p-4`/`p-3` + `border` + 内容块 → 卡片
  工具栏/导航等紧凑控件 → 按钮

先做无争议的：
  rounded-2xl → rounded-card
  rounded-md  → rounded-btn
  rounded-full 保持（胶囊）
  rounded-pill / rounded-btn / rounded-card 保持

rounded-xl / rounded-lg 需要看上下文，分两步。
"""

import re
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

# 无争议映射
SIMPLE = {
    "rounded-2xl": "rounded-card",
    "rounded-md": "rounded-btn",
    "rounded-3xl": "rounded-card",
}

counts = Counter()
for p in sorted(list(ROOT.rglob("*.tsx"))):
    s = orig = p.read_text(encoding="utf-8")
    for old, new in SIMPLE.items():
        n = len(re.findall(rf"\b{re.escape(old)}\b", s))
        if n:
            s = re.sub(rf"\b{re.escape(old)}\b", new, s)
            counts[f"{old} → {new}"] += n
    if s != orig:
        p.write_text(s, encoding="utf-8")

print("════ 第一步：无争议映射 ════")
for k, v in counts.most_common():
    print(f"  {v:>4}  {k}")
