import sys, zipfile, re
z = zipfile.ZipFile(sys.argv[1])
doc = z.read('word/document.xml').decode('utf-8', 'ignore')
rels = z.read('word/_rels/document.xml.rels').decode('utf-8', 'ignore')
m = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
order = re.findall(r'r:embed="([^"]+)"', doc)
seq = [m.get(i, '?' + i) for i in order]
for i, s in enumerate(seq, 1):
    print(i, s)