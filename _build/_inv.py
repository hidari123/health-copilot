import os, sys, csv, io

root = sys.argv[1]
out = sys.argv[2]

def read_head(path, n=3):
    for enc in ('utf-8-sig', 'gbk', 'latin-1'):
        try:
            with open(path, 'r', encoding=enc, newline='') as f:
                rows = []
                for i, line in enumerate(f):
                    if i >= n:
                        break
                    rows.append(line.rstrip('\r\n'))
                return enc, rows
        except UnicodeDecodeError:
            continue
    return 'unknown', []

lines = []
for dirpath, dirnames, filenames in os.walk(root):
    dirnames.sort()
    for fn in sorted(filenames):
        if not fn.lower().endswith('.csv'):
            continue
        p = os.path.join(dirpath, fn)
        rel = os.path.relpath(p, root)
        size = os.path.getsize(p)
        with open(p, 'rb') as f:
            nrows = sum(1 for _ in f)
        enc, head = read_head(p)
        lines.append('### %s' % rel)
        lines.append('size=%d bytes  lines=%d  enc=%s' % (size, nrows, enc))
        for h in head:
            lines.append('  | ' + h[:400])
        lines.append('')

with open(out, 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines))
print('files=%d' % sum(1 for l in lines if l.startswith('### ')))
