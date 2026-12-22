"""给所有卡片表面变量加 shadow-card。

卡片表面（card / cardSurface / surface / sectionCard）是「卡片长什么样」的
唯一来源 —— 21 个组件都从这里取 class。改这一处，全站卡片统一有阴影。

为什么用阴影而不是边框定义边界：
  改之前全库 border 960 处 vs shadow-sm 71 处 —— 几乎全靠 1px 描边，
  页面看着「平」「挤」。卡片应该**浮**起来一点。

⚠️ 深色模式下阴影几乎看不见（深底上本来就分不出层次），
   但保留无害（且 .dark 的 shadow-card 值更重一点）。
"""

import re
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

# 形如：const card = isDark\n ? '...'\n : '...';
PAT = re.compile(
    r"(const (?:card|cardSurface|surface|sectionCard) = isDark\s*\n\s*\?\s*'[^']*'\s*\n\s*:\s*')([^']*)(')",
    re.M,
)

counts = Counter()
for p in sorted(list(ROOT.rglob("*.tsx"))):
    s = orig = p.read_text(encoding="utf-8")

    def repl(m):
        body = m.group(2)
        if "shadow-card" in body:
            return m.group(0)
        counts[p.name] += 1
        return m.group(1) + body + " shadow-card" + m.group(3)

    s = PAT.sub(repl, s)
    if s != orig:
        p.write_text(s, encoding="utf-8")

print("════ 加 shadow-card 的文件 ════")
for k, v in counts.most_common():
    print(f"  {k:<32} {v}")
print(f"  合计 {sum(counts.values())}")
