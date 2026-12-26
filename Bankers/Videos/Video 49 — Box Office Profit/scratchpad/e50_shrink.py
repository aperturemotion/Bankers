# V49 builder E: after e50_carve.py, bring the maps that are never near the lens down to the size they are seen at (keeps the builder's files under 25 MB). Run once after e50_carve.py: python3 scratchpad/e50_shrink.py
from PIL import Image
import os
D = "/home/user/m49/E/public/tex/e50_carve/" if not os.path.isdir("public/tex/e50_carve") else "public/tex/e50_carve/"
for name, w in (("base", 1536), ("ped", 2048), ("pil", 448), ("floor", 1024), ("frieze", 2048)):
    for k in ("a", "c", "n", "orm"):
        p = f"{D}{name}_{k}.jpg"
        if not os.path.exists(p): continue
        im = Image.open(p)
        if im.size[0] <= w: continue
        im.resize((w, round(im.size[1] * w / im.size[0])), Image.LANCZOS).save(p, quality=88, subsampling=0)
        print(p, im.size, "->", w, os.path.getsize(p) // 1000, "kB")
