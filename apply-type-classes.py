"""把 text-xs 按语义重分类（最终版）。

前提：text-xs 已从 20px 提到 24px（正文档）。
所以**绝大多数 text-xs 用法不需要动** —— 它们本来就该是 24px。

只挑两类明确的改：

  1. 强元数据 → text-meta (20px)
     特征（宁可漏掉也不能误判 —— 漏掉的只是没变小，不会层级错乱）：
       · 文字含「来源：」「口径：」「数据源」「截至」「共 N 天」「周期 YYYY」
       · className 含 font-mono（文件名 / 刻度值）

  2. 药丸 / 徽标 → text-tag (22px)
     特征：同一 className 串里有 rounded-pill / rounded-full + px-2 + py-0.5

其余 text-xs 保持不动（现在是 24px 正文档）。
"""

import re
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

STRONG_META = re.compile(
    r"(来源[:：]|口径[:：]|数据源|截至|共 \d+ 天|周期\s*\d{4}|有效\s*\d+\s*天)"
)
MONO = re.compile(r"font-mono")
PILL = re.compile(r"rounded-(pill|full)[^`\"]*px-2[^`\"]*py-0\.5")

counts = Counter()

for p in sorted(list(ROOT.rglob("*.tsx"))):
    s = orig = p.read_text(encoding="utf-8")
    out = []
    pos = 0
    for m in re.finditer(r"text-xs", s):
        seg = s[max(0, m.start() - 100) : m.start() + 130]
        if PILL.search(seg):
            new = "text-tag"
            kind = "tag"
        elif STRONG_META.search(seg) or MONO.search(seg):
            new = "text-meta"
            kind = "meta"
        else:
            continue
        counts[kind] += 1
        out.append(s[pos : m.start()])
        out.append(new)
        pos = m.end()
    if out:
        out.append(s[pos:])
        p.write_text("".join(out), encoding="utf-8")

print("════ 改写统计 ════")
for k, v in counts.most_common():
    print(f"  {k:<8} {v:>4}")
print(f"  {'合计':<8} {sum(counts.values()):>4}")
print("\n其余 text-xs 保持不动（现在是 24px 正文档）")
