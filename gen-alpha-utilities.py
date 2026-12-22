"""为 Tailwind 不支持的 `hc-*` 透明度修饰符生成 color-mix 工具类。

背景：Tailwind 3.x 的 `/NN` 修饰符靠 `<alpha-value>` 占位符替换，
对 `var()` 颜色**静默不生成规则**（实测产物里一条都没有）。
解法：用原生 color-mix() 自己实现，同名类覆盖。

生成到 index.css 的 @layer utilities 块里（替换掉手写的那一版）。
"""

import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")
CSS = ROOT / "index.css"

PREFIXES = (
    "bg|text|border|ring|from|via|to|divide|outline|fill|stroke|"
    "border-t|border-b|border-l|border-r|ring-offset|placeholder|decoration"
)

# 前缀 → CSS 属性
PROP = {
    "bg": "background-color",
    "text": "color",
    "border": "border-color",
    "border-t": "border-top-color",
    "border-b": "border-bottom-color",
    "border-l": "border-left-color",
    "border-r": "border-right-color",
    "ring": "--tw-ring-color",
    "ring-offset": "--tw-ring-offset-color",
    "from": "--tw-gradient-from",
    "via": "--tw-gradient-via",
    "to": "--tw-gradient-to",
    "divide": "--tw-divide-opacity",
    "outline": "outline-color",
    "fill": "fill",
    "stroke": "stroke",
    "placeholder": "--tw-placeholder-color",
    "decoration": "text-decoration-color",
}

# 类名 → CSS 变量
def var_of(cls: str) -> str:
    """bg-hc-brand → --hc-brand ; bg-hc-d-card → --hc-d-card
    注意：类名里 hc- 后面接的 key 要**补回 hc- 前缀**，
    否则会生成 var(--brand) 这种不存在的变量（实测导致背景全透明）。"""
    m = re.match(r"^[a-z-]+-(hc-[a-z0-9-]+)$", cls)
    if not m:
        return "--" + cls
    return "--" + m.group(1)


combo = defaultdict(int)
for p in sorted(list(ROOT.rglob("*.tsx")) + list(ROOT.rglob("*.ts"))):
    s = p.read_text(encoding="utf-8")
    for m in re.finditer(r"\b((?:" + PREFIXES + r")-hc-[a-z0-9-]+)/(\d+)\b", s):
        combo[(m.group(1), m.group(2))] += 1

lines = []
lines.append("""/* ══════════════════════════════════════════════════════════════
   Tailwind 透明度修饰符的替代方案（自动生成 · 请勿手改）

   ⚠️ Tailwind 3.x 的 `/NN` 修饰符（bg-hc-brand/10）**不适用于 var() 颜色** ——
   它靠 `<alpha-value>` 占位符替换，var() 里没有占位符可替换，
   所以规则**静默不生成**（实测产物里一条 `bg-hc-brand/12` 都没有）。
   表现是：元素背景变透明 / 继承到别处的底色。

   解法：用原生 CSS 的 color-mix() 自己实现，同名类覆盖 Tailwind 的空缺。
   浏览器支持：Chrome 111+ / Safari 16.2+ / Firefox 113+
   （车机是 Chromium 内核，实测 1234 版，满足）。

   本块由 scripts/gen-alpha-utilities.py 生成。
   ══════════════════════════════════════════════════════════════ */

@layer utilities {""")

for key_tuple, _count in sorted(combo.items()):
    cls, pct = key_tuple
    # cls 来自正则的捕获组 1，**不含斜杠**（斜杠在组 2 之前被分隔）。
    # 完整类名 = f"{cls}/{pct}"
    full_cls = f"{cls}/{pct}"
    m = re.match(r"^([a-z-]+)-(hc-[a-z0-9-]+)$", cls)
    prefix = m.group(1)
    prop = PROP.get(prefix)
    if prop is None:
        print(f"⚠️ 未知前缀 {prefix}（{full_cls}），跳过")
        continue
    var = var_of(cls)
    pctn = pct if pct.endswith("%") else f"{pct}%"
    val = f"color-mix(in srgb, var({var}) {pctn}, transparent)"
    # 类名里的 / 在 CSS 选择器中要转义成 \/（和 Tailwind 自己生成的一样）
    css_cls = full_cls.replace("/", "\\/")
    lines.append(f"  .{css_cls} {{\n    {prop}: {val};\n  }}")

lines.append("}")
block = "\n".join(lines)

# 替换 index.css 里现有的 @layer utilities 块（如果有）
s = CSS.read_text(encoding="utf-8")
start = s.find("/* ══════════════════════════════════════════════════════════════\n   Tailwind 透明度修饰符的替代方案")
if start >= 0:
    end = s.find("\n@layer base {", start)
    if end < 0:
        print("⚠️ 未找到 @layer utilities 块结尾，手动检查")
    else:
        s = s[:start] + block + s[end:]
        CSS.write_text(s, encoding="utf-8")
        print(f"已写入 {len(combo)} 个工具类到 index.css")
else:
    print("⚠️ 未找到已有块，追加到文件末尾")
    CSS.write_text(s + "\n" + block + "\n", encoding="utf-8")
