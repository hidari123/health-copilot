"""列出所有「canvas 上下文」里的 var() 颜色（需要改成硬编码 hex）。

判断依据：
- `c.fillStyle = 'var(...)'` / `c.strokeStyle = 'var(...)'` → canvas 2D → 必须改
- ECharts option 里的 color（`axisLabel` / `splitLine` / `lineStyle` / `itemStyle` /
  `areaStyle` / `backgroundColor` / `textStyle` / `borderColor`）→ canvas 2D → 必须改
- HTML 字符串里的 CSS（`style="...var(...)"`）、SVG 属性（`fill=` / `stroke=`）→ 有效 → 不用改
"""

import re
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

# canvas 直接赋值
CANVAS_ASSIGN = re.compile(r"\b(c\.(?:fillStyle|strokeStyle))\s*=\s*'var\((--[a-z0-9-]+)\)'")

# ECharts option 里的颜色键
ECHARTS_COLOR_KEYS = (
    "color",
    "backgroundColor",
    "borderColor",
    "textStyle",
    "lineStyle",
    "itemStyle",
    "areaStyle",
    "axisLabel",
    "axisLine",
    "splitLine",
    "axisName",
    "nameTextStyle",
    "emphasis",
    "label",
)

print("════ canvas 2D 直接赋值（必须改）════")
for p in sorted(list(ROOT.rglob("*.ts")) + list(ROOT.rglob("*.tsx"))):
    s = p.read_text(encoding="utf-8")
    hits = CANVAS_ASSIGN.findall(s)
    if hits:
        print(f"  {p.relative_to(ROOT)}: {len(hits)} 处")
        for lhs, var in hits[:6]:
            print(f"      {lhs} = var({var})")

print("\n════ ECharts option 里的 var() ════")
for p in sorted(list(ROOT.rglob("*.ts")) + list(ROOT.rglob("*.tsx"))):
    s = p.read_text(encoding="utf-8")
    hits = []
    for m in re.finditer(r"var\((--[a-z0-9-]+)\)", s):
        # 取前 120 字符上下文，判断是不是 ECharts 上下文
        ctx = s[max(0, m.start() - 120) : m.start()]
        if any(k in ctx for k in ECHARTS_COLOR_KEYS):
            hits.append((m.group(1), ctx[-60:].strip().replace("\n", " ")))
    if hits:
        print(f"  {p.relative_to(ROOT)}: {len(hits)} 处")
        seen = set()
        for var, ctx in hits:
            if var in seen:
                continue
            seen.add(var)
            print(f"      var({var})   ← …{ctx}")

print("\n════ HTML/SVG 上下文（var() 有效，不用改）════")
for p in sorted(list(ROOT.rglob("*.ts")) + list(ROOT.rglob("*.tsx"))):
    s = p.read_text(encoding="utf-8")
    html_hits = len(re.findall(r'style="[^"]*var\(--', s))
    svg_hits = len(re.findall(r'(?:fill|stroke)="var\(', s))
    if html_hits or svg_hits:
        print(f"  {p.relative_to(ROOT)}: html {html_hits} · svg {svg_hits}")
