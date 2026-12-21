import sys
from docx import Document
d = Document(sys.argv[1])
lines = []
for p in d.paragraphs:
    t = p.text.strip()
    if t:
        lines.append(t)
for i, tb in enumerate(d.tables):
    lines.append(f"--- TABLE {i+1} ---")
    for row in tb.rows:
        cells = [c.text.strip().replace("\n", " ") for c in row.cells]
        lines.append(" | ".join(cells))
open(sys.argv[2], "w", encoding="utf-8").write("\n".join(lines))
print("PARAS", len(d.paragraphs), "TABLES", len(d.tables), "CHARS", sum(len(x) for x in lines))