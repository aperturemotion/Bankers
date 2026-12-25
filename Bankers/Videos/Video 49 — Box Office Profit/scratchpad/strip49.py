#!/usr/bin/env python3
# strip49.py out.png width f1 f2 …  or a-b[/step] : consecutive decoded frames side by side, each with its number (from /dev/shm/m49f)
import sys
from PIL import Image, ImageDraw
o, w = sys.argv[1], int(sys.argv[2]); L = []
rows = " ".join(sys.argv[3:]).split(","); R = []
for r in rows:
    L = []
    for t in r.split():
        if "-" in t:
            a, b = t.split("-"); s = 1
            if "/" in b: b, s = b.split("/")
            L += range(int(a), int(b) + 1, int(s))
        else: L.append(int(t))
    R.append(L)
h = w * 16 // 9; S = Image.new("RGB", (w * max(map(len, R)), (h + 14) * len(R))); d = ImageDraw.Draw(S)
for j, L in enumerate(R):
    for i, f in enumerate(L):
        S.paste(Image.open(f"/dev/shm/m49f/element-{f:04d}.jpeg").resize((w, h), Image.LANCZOS), (i * w, j * (h + 14) + 14)); d.text((i * w + 3, j * (h + 14) + 1), str(f), fill="white")
S.save(o)
