import sys, zipfile, os
z = zipfile.ZipFile(sys.argv[1])
os.makedirs(sys.argv[2], exist_ok=True)
media = [n for n in z.namelist() if n.startswith('word/media/')]
for n in media:
    data = z.read(n)
    out = os.path.join(sys.argv[2], os.path.basename(n))
    open(out, 'wb').write(data)
    print(os.path.basename(n), len(data))
print('COUNT', len(media))