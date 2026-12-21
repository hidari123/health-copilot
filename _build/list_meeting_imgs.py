import zipfile, re, os

f = r'D:\桌面\HealthCopilot_V1_80a44f0\1220\数据\周五会议.docx'
out = r'D:\桌面\HealthCopilot_V1_80a44f0\_build\meeting_imgs'
z = zipfile.ZipFile(f)
x = z.read('word/document.xml').decode('utf-8')
rels = z.read('word/_rels/document.xml.rels').decode('utf-8')
m = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="(media/image\d+\.png)"', rels))
order = re.findall(r'r:embed="(rId\d+)"', x)
seq = [m[r] for r in order]
print('ORDER=')
for i, n in enumerate(seq, 1):
    p = os.path.join(out, os.path.basename(n))
    print(i, n, os.path.getsize(p) if os.path.exists(p) else 'MISSING')
