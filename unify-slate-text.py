"""把 slate 文字色统一到新色板的语义 token。

现在的问题（实测）：
  报告页 86 处 `rgb(15,23,42)` = #0F172A（Tailwind 的 slate-900，**旧色**）
  新色板 L1 是 #101828 —— 两者视觉几乎一样，但代码不一致，
  造成「同层级文字用了两个几乎一样的深色」。

映射：
  text-slate-900  #0F172A → text-hc-ink       #101828  L1 主
  text-slate-700  #334155 → text-hc-ink-soft  #344054  L2 正文
  text-slate-600  #475569 → text-hc-ink-soft  #344054  L2 正文
  text-slate-500  #64748B → text-hc-ink-mute  #667085  L3 次要
  text-slate-400  #94A3B8 → text-hc-ink-mute  #667085  L3 次要

⚠️ 但 **深色模式**下 slate-900 是深底上的深字（不可读），
   原代码普遍写成 `text-slate-900 dark:text-white`。
   换成 `text-hc-ink` 后，深色模式需要 `dark:text-hc-d-ink`。

所以替换时：
  - `text-slate-900` → `text-hc-ink dark:text-hc-d-ink`
    （但如果后面已经跟了 `dark:text-*`，就不加 dark 版）
  - 其余同理
"""

import re
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

# 类名 → (新类名, 深色版类名)
MAP = {
    "text-slate-900": ("text-hc-ink", "text-hc-d-ink"),
    "text-slate-700": ("text-hc-ink-soft", "text-hc-d-ink-soft"),
    "text-slate-600": ("text-hc-ink-soft", "text-hc-d-ink-soft"),
    "text-slate-500": ("text-hc-ink-mute", "text-hc-d-ink-mute"),
    "text-slate-400": ("text-hc-ink-mute", "text-hc-d-ink-mute"),
}

counts = Counter()

for p in sorted(list(ROOT.rglob("*.tsx")) + list(ROOT.rglob("*.ts"))):
    s = orig = p.read_text(encoding="utf-8")
    for old, (new, dark) in MAP.items():
        # 找出所有出现位置，看后面 30 字符内有没有已有的 dark: 版本
        out = []
        pos = 0
        for m in re.finditer(rf"\b{re.escape(old)}\b", s):
            tail = s[m.end() : m.end() + 40]
            has_dark = "dark:text-" in tail
            out.append(s[pos : m.start()])
            out.append(new if has_dark else f"{new} dark:{dark}")
            pos = m.end()
            counts[f"{old} → {new}"] += 1
        if out:
            out.append(s[pos:])
            s = "".join(out)
    if s != orig:
        p.write_text(s, encoding="utf-8")

print("════ 替换统计 ════")
for k, v in counts.most_common():
    print(f"  {v:>4}  {k}")
print(f"\n共 {sum(counts.values())} 处")
