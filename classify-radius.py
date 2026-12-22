"""把 rounded-xl / rounded-lg 按元素角色分成 卡片(16) / 按钮(12)。

判据（看同一个 className 串）：
  按钮：  有 px-2/px-2.5/px-3/px-3.5/px-4 且有 py-0.5/py-1/py-1.5/py-2
          或有 h-8/h-9/h-10
  卡片：  有 p-2/p-2.5/p-3/p-3.5/p-4 且**没有** h-* 固定高度
  徽标：  有 px-1/px-1.5/px-2 且 py-0.5
  其余：  保持原样（不改）

只改 className 串（同一对引号或同一对反引号内），
所以不会跨元素误伤。
"""

import re
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

BTN = re.compile(r"(px-(2|2\.5|3|3\.5|4)[^`\"]*py-(0\.5|1|1\.5|2)|h-(8|9|10|11|12))")
CARD = re.compile(r"\bp-(2|2\.5|3|3\.5|4)\b")
BADGE = re.compile(r"px-(1|1\.5|2)[^`\"]*py-0\.5")

CLASSNAME = re.compile(r"className=(?:\"([^\"]*)\"|`([^`]*)`)")


def pick(seg: str) -> str | None:
    if BADGE.search(seg):
        return "rounded-btn"
    if BTN.search(seg):
        return "rounded-btn"
    if CARD.search(seg):
        return "rounded-card"
    return None


counts = Counter()
samples = Counter()

for p in sorted(list(ROOT.rglob("*.tsx"))):
    s = orig = p.read_text(encoding="utf-8")
    out = []
    pos = 0
    for m in CLASSNAME.finditer(s):
        seg = m.group(1) or m.group(2) or ""
        if "rounded-xl" not in seg and "rounded-lg" not in seg:
            continue
        new = pick(seg)
        if not new:
            continue
        seg2 = seg.replace("rounded-xl", new).replace("rounded-lg", new)
        if seg2 == seg:
            continue
        counts[new] += 1
        samples[(seg[:70], new)] += 1
        out.append(s[pos : m.start()])
        out.append(f'className="{seg2}"' if m.group(1) is not None else f"className=`{seg2}`")
        pos = m.end()
    if out:
        out.append(s[pos:])
        p.write_text("".join(out), encoding="utf-8")

print("════ 第二步：按角色分档 ════")
for k, v in counts.most_common():
    print(f"  {v:>4}  → {k}")
print()
print("════ 样本 ════")
for (seg, new), v in samples.most_common(12):
    print(f"  {v:>3} → {new:<13} {seg}")
