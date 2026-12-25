#!/usr/bin/env python3
# fresh cold stills vs the decoded MP4 frames, worst 48-px tile per frame:  freshcmp47.py <stills dir> <decoded dir>
import sys, glob, re, os, numpy as np
from PIL import Image
S, D = sys.argv[1:3]; bad = 0
for p in sorted(glob.glob(f"{S}/f*.png"), key=lambda x: int(re.findall(r"f(\d+)\.png", x)[0])):
    f = int(re.findall(r"f(\d+)\.png", p)[0]); q = f"{D}/element-{f:04d}.jpeg"
    if not os.path.exists(q): print(f, "no MP4 frame yet"); continue
    a, b = (np.asarray(Image.open(x).convert("RGB"), np.float32) for x in (p, q))
    T = 48 * a.shape[1] // 1080; d = np.abs(a - b).mean(2)[:40 * T, :22 * T].reshape(40, T, 22, T).mean((1, 3)); y, x = np.unravel_index(d.argmax(), d.shape)
    bad += d.max() > 10; print(f"{f}: mean {d.mean():.2f}  worst tile {d.max():.1f} at x {x*48} y {y*48}" + ("  <-- LOOK" if d.max() > 10 else ""))
print("CLEAN" if not bad else f"LOOK at {bad}")
