#!/usr/bin/env python3
# V48: re-encode the Studio's texture JPEGs at quality 86 where that saves > 25 % (Studio copy only; renders use public/tex untouched).
import os, io, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageFile; ImageFile.MAXBLOCK = 2 ** 24
R = "out/studio/public"; L = [os.path.join(a, f) for a, _, fs in os.walk(R) for f in fs if f.endswith(".jpg")]
def go(p):
    s = os.path.getsize(p); b = io.BytesIO(); im = Image.open(p)
    if im.mode not in ("RGB", "L"): return s, s
    im.save(b, "JPEG", quality=86, optimize=True, subsampling=0 if "nor" in p.lower() else 2)
    if len(b.getvalue()) < 0.75 * s: open(p, "wb").write(b.getvalue()); return s, len(b.getvalue())
    return s, s
with ThreadPoolExecutor(3) as e: r = list(e.map(go, L))
print(len(L), "jpg", sum(a for a, _ in r) // 10**6, "MB ->", sum(b for _, b in r) // 10**6, "MB")
