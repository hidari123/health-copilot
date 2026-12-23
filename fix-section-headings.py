"""
把残留的 **分区标题**（h2/h3 的 text-sm 24px）提到 text-verdict（30px）。

背景（第六阶段）：
  卡片三段式落地后，卡片标题是 text-emph（26px）。
  原来分区标题是 text-sm（24px）—— **比分层后的卡片标题还小**，
  层级反了：屏/区标题应该比它包含的卡片标题大。

  24px → 30px，比 26px 卡片标题大 15%，
  比正文的 20px 大 50%。

只改 h2/h3 标签上的 text-sm；不改：
  - 卡片内部的次级标题（本来就是 text-emph 了）
  - 表格/表头
"""
from pathlib import Path

BASE = Path(r"C:\work\healthcopilot\xpeng-health-demo\src\components")

# 这些文件的 h2/h3 text-sm 是**分区标题** → text-verdict
FILES = [
    "CrossTripPanel.tsx",
    "DriverHealthReport.tsx",
    "HealthReportPage.tsx",
    "LLMSettingsModal.tsx",
    "ReportModulesSection.tsx",
    "RfiConsistencySwitcher.tsx",
    "RfiModulesMatrix.tsx",
    "TechInspector.tsx",
    "TrendsSourcesPage.tsx",
]

total = 0
for f in FILES:
    p = BASE / f
    s = p.read_text(encoding="utf-8")
    lines = s.split("\n")
    n = 0
    for i, ln in enumerate(lines):
        # 只改紧跟着 <h2 / <h3 className="text-sm 的行
        st = ln.strip()
        if (st.startswith("<h2 ") or st.startswith("<h3 ")) and 'text-sm' in st:
            lines[i] = ln.replace("text-sm", "text-verdict")
            n += 1
    if n:
        p.write_text("\n".join(lines), encoding="utf-8")
        print(f"  {f}: {n} 处")
        total += n

print(f"合计 {total} 处分区标题 text-sm(24px) → text-verdict(30px)")
