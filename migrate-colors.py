"""把硬编码色迁移到 CSS 变量（青蓝新色板）。

策略：只做**机械等价替换**，不改变任何结构。
  Tailwind 任意值：bg-[#073A78] → bg-[var(--hc-brand)]
  原生 CSS / style 对象：'#073A78' → 'var(--hc-brand)'

注意：深色模式下的同色硬编码不能简单替换成同一个 var ——
因为浅/深两套值不同。处理办法：
  在 index.css 里为「浅色值」和「深色值」各定义一个变量，
  TSX 里的条件表达式（isDark ? 深 : 浅）保持结构不变，
  只把色值换成对应变量。

所以这里按「浅色版」和「深色版」两组分别映射。
"""

import re
from pathlib import Path

ROOT = Path(r"C:\work\healthcopilot\xpeng-health-demo\src")

# ── 浅色版映射（旧色 → 新变量名）────────────────────────────
LIGHT = {
    "#073A78": "--hc-brand",       # 旧医疗蓝 → 新青蓝主色
    "#0E4F9E": "--hc-brand-hover",  # 主色深
    "#0F766E": "--hc-vital",        # 品牌青 → 正常色（青）
    "#115E59": "--hc-brand-hover",
    "#0B7C72": "--hc-brand-ink",
    "#0D9488": "--hc-data-1",
    "#B45309": "--hc-notice",
    "#B91C1C": "--hc-risk",
    "#DC2626": "--hc-risk",
    "#F7F6F2": "--hc-canvas",
    "#EFEDE7": "--hc-sunken",
    "#F3F1EC": "--hc-sunken",
    "#FAF9F6": "--hc-sunken",
    "#E6E3DC": "--hc-line",
    "#0F172A": "--hc-ink",
    "#101828": "--hc-ink",
    "#475569": "--hc-ink-soft",
    "#344054": "--hc-ink-soft",
    "#5F6B7A": "--hc-ink-mute",
    "#667085": "--hc-ink-mute",
    "#64748B": "--hc-ink-mute",
    "#94A3B8": "--hc-ink-mute",
    "#E2E8F0": "--hc-sunken",
    "#F1F5F9": "--hc-sunken",
    "#F8FAFC": "--hc-sunken",
    "#EEF1F5": "--hc-sunken",
    "#F5F9FD": "--hc-sunken",
    "#F4F5F7": "--hc-sunken",
    "#F8F7F4": "--hc-canvas",
    "#F7F8FA": "--hc-canvas",
    "#F4F6F8": "--hc-canvas",
    "#F5F7FA": "--hc-canvas",
    "#F4F6FB": "--hc-canvas",
    "#F5F7F7": "--hc-canvas",
    "#FFFFFF": "--hc-card",
}

# ── 深色版映射 ────────────────────────────────────────────
DARK = {
    "#24324B": "--hc-line",
    "#2B3A55": "--hc-line",
    "#1E2B44": "--hc-line",
    "#14253B": "--hc-line",
    "#132939": "--hc-line",
    "#121D33": "--hc-line",
    "#162033": "--hc-card",
    "#0E1525": "--hc-canvas",
    "#0F172A": "--hc-ink",
    "#F1F5F9": "--hc-ink",
    "#CBD5E1": "--hc-ink-soft",
    "#C3CBD8": "--hc-ink-soft",
    "#94A3B8": "--hc-ink-mute",
    "#A8B4C7": "--hc-ink-mute",
    "#8C9AAE": "--hc-ink-mute",
    "#2DD4BF": "--hc-data-1",
    "#5EEAD4": "--hc-brand-ink",
    "#14B8A6": "--hc-vital",
    "#38BDF8": "--hc-brand",
    "#5B8DEF": "--hc-brand-blue",
    "#FBBF24": "--hc-notice",
    "#F87171": "--hc-risk",
    "#A78BFA": "--hc-violet-decor",
    "#C4B5FD": "--hc-violet-decor",
    "#0A1120": "--hc-sunken",
}

# 深色专用变量名（避免和浅色同名冲突）
DARK_VARS = {
    v: v.replace("--hc-", "--hc-d-")
    for v in set(DARK.values())
}


def migrate(path: Path) -> tuple[int, int]:
    """返回 (替换次数, 未识别色数)。"""
    s = orig = path.read_text(encoding="utf-8")
    n = 0

    # 归一化：映射表的键统一大写，且去掉 # 前缀以便和正则捕获的 hexv 对齐
    light = {k.upper().lstrip("#"): v for k, v in LIGHT.items()}
    dark = {k.upper().lstrip("#"): v for k, v in DARK.items()}
    dark_vars = {k.upper().lstrip("#"): DARK_VARS[v] for k, v in DARK.items()}

    # 1) Tailwind 任意值：bg-[#073A78] / border-[#E6E3DC] / text-[#...]
    def repl_tailwind(m):
        nonlocal n
        prefix, hexv = m.group(1), m.group(2).upper()
        if hexv in light:
            n += 1
            return f"{prefix}[var({light[hexv]})]"
        if hexv in dark_vars:
            n += 1
            return f"{prefix}[var({dark_vars[hexv]})]"
        return m.group(0)

    s = re.sub(r"([a-zA-Z-]+)-\[#([0-9A-Fa-f]{6})\]", repl_tailwind, s)

    # 2) 十六进制字符串（style 对象 / 内联样式）
    def repl_str(m):
        nonlocal n
        hexv = m.group(1).upper()
        if hexv in light:
            n += 1
            return f"var({light[hexv]})"
        return m.group(0)

    s = re.sub(r"#([0-9A-Fa-f]{6})\b", repl_str, s)

    if s != orig:
        path.write_text(s, encoding="utf-8")
    return n, 0


total = 0
changed = []
for p in sorted(list(ROOT.rglob("*.tsx")) + list(ROOT.rglob("*.ts"))):
    n, _ = migrate(p)
    if n:
        total += n
        changed.append((p.name, n))

print(f"共替换 {total} 处，涉及 {len(changed)} 个文件")
for f, n in changed:
    print(f"  {f:<30} {n}")

# ── 追加深色变量定义到 index.css ──────────────────────────
css = ROOT / "index.css"
s = css.read_text(encoding="utf-8")
if "--hc-d-" not in s:
    block = "\n  /* ── 深色专用变量（供 TSX 里的 isDark ? 深 : 浅 条件表达式使用）── */\n"
    for v in sorted(set(DARK_VARS.values())):
        src = v.replace("--hc-d-", "--hc-")
        block += f"  {v}: var({src});\n"
    # 插到浅色根块末尾（第一处 "}" 之前不好定位，改为追加到 :root 块后）
    idx = s.find("\n}\n\n.dark {")
    if idx > 0:
        s = s[:idx] + block + s[idx:]
        css.write_text(s, encoding="utf-8")
        print(f"\n已追加 {len(DARK_VARS)} 个深色变量到 :root")
    else:
        print("\n⚠️ 未找到 :root 块末尾，需手动插入深色变量")
