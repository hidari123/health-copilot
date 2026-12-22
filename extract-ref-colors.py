"""从车机参考照片里提取主色。

思路：量化成小图 → 统计像素颜色 → 按 HSV 分桶找出饱和度高、明度中等的
「强调色」簇；再单独采样几个已知区域（主按钮 / 卡片渐变 / 背景）。
"""
import sys
from collections import Counter
from pathlib import Path

from PIL import Image

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SRC = Path(sys.argv[1] if len(sys.argv) > 1 else r"C:\work\ref-car1.png")

im = Image.open(SRC).convert("RGB")
W, H = im.size
print(f"原图 {W}×{H}")

small = im.resize((160, int(160 * H / W)), Image.LANCZOS)
px = list(small.getdata())

# ── 1. 强调色：饱和度 > 0.35 且明度 0.25–0.85 ──
import colorsys

acc = Counter()
for r, g, b in px:
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    if s > 0.35 and 0.22 < l < 0.88:
        # 量化到 16 级
        acc[(r // 16 * 16, g // 16 * 16, b // 16 * 16)] += 1

print("\n════ 高饱和强调色簇（前 14）════")
for (r, g, b), n in acc.most_common(14):
    hh, ll, ss = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    print(
        f"  #{r:02X}{g:02X}{b:02X}  n={n:<5} 色相 {hh*360:5.1f}°  饱和 {ss:.2f}  明度 {ll:.2f}"
    )

# ── 2. 分区域采样 ──
def sample(name, x0, y0, x1, y1):
    region = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)))
    region = region.resize((30, 30), Image.LANCZOS)
    c = Counter(region.getdata())
    print(f"\n{name}:")
    for (r, g, b), n in c.most_common(4):
        print(f"    #{r:02X}{g:02X}{b:02X}  n={n}")


# 按目视位置估算区域（归一化坐标）
sample("顶部状态栏背景", 0.02, 0.00, 0.98, 0.06)
sample("整体屏幕底色（左侧空白）", 0.00, 0.10, 0.08, 0.90)
sample("左侧导航区底色", 0.02, 0.20, 0.20, 0.85)
sample("中间渐变卡片（左）", 0.25, 0.22, 0.50, 0.55)
sample("右上卡片区", 0.58, 0.20, 0.92, 0.40)
sample("底部图标栏", 0.30, 0.93, 0.90, 0.99)
sample("主按钮（全车版本更新）", 0.57, 0.44, 0.71, 0.53)
sample("次按钮（恢复出厂设置）", 0.72, 0.44, 0.90, 0.53)

# ── 3. 整体色彩倾向 ──
avg = tuple(sum(c[i] for c in px) // len(px) for i in range(3))
print(f"\n画面平均色: #{avg[0]:02X}{avg[1]:02X}{avg[2]:02X}")

# 冷暖倾向
warm = sum(1 for r, g, b in px if r > b + 12)
cool = sum(1 for r, g, b in px if b > r + 12)
tot = len(px)
print(f"冷色像素 {cool/tot*100:.1f}%   暖色像素 {warm/tot*100:.1f}%   其余 {(tot-cool-warm)/tot*100:.1f}%")

# 明度分布
ls = sorted(colorsys.rgb_to_hls(r / 255, g / 255, b / 255)[1] for r, g, b in px)
print(f"明度 p10={ls[len(ls)//10]:.2f}  p50={ls[len(ls)//2]:.2f}  p90={ls[len(ls)*9//10]:.2f}")
