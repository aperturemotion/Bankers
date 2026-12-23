#!/usr/bin/env python3
# THE CHUNK-SEAM STEP CHECK (V45, 2026-12-18): a surface that is steady before and after a chunk seam but STEPS in brightness exactly at
# it was rendered from two different states (V45: a room's envfix had changed shared brass materials, so a chunk rendered after that
# room showed brighter brass than the next chunk, rendered cold: −17 levels in one frame on the gauge's pedestal at 959/960).
# flash.py (whole-frame mean), tabflicker.py and popscan.py do not see it.
#   python3 scratchpad/seamstep.py [dir=out/sw] [chunk=240] [total=2098]     (decoded frames element-NNNN.jpeg at 540x960)
# Prints, per seam, the number of 24-px (full-size) tiles that are steady (< 1.2 levels) on both sides and step > 5 levels at the seam.
# 0–5 tiles = moving edges; more = look at the frames. Controls at mid-chunk frames are printed for scale.
import sys, numpy as np
from PIL import Image
D = sys.argv[1] if len(sys.argv) > 1 else "out/sw"; C = int(sys.argv[2]) if len(sys.argv) > 2 else 240; T = int(sys.argv[3]) if len(sys.argv) > 3 else 2098
def tm(f, n=12):
    a = np.asarray(Image.open(f"{D}/element-{f:04d}.jpeg").convert("L"), np.float32); h, w = a.shape
    return a[: h - h % n, : w - w % n].reshape(h // n, n, w // n, n).mean(axis=(1, 3))
def steps(s):
    m = [tm(f) for f in (s - 3, s - 2, s - 1, s, s + 1, s + 2)]
    pre = np.maximum(abs(m[1] - m[0]), abs(m[2] - m[1])); post = np.maximum(abs(m[4] - m[3]), abs(m[5] - m[4])); st = m[3] - m[2]
    bad = (abs(st) > 5) & (pre < 1.2) & (post < 1.2)
    if not bad.any(): return 0, 0.0, None
    ys, xs = np.where(bad); return int(bad.sum()), round(float(st[bad].mean()), 1), (int(xs.min() * 24), int(ys.min() * 24), int(xs.max() * 24 + 24), int(ys.max() * 24 + 24))
worst = 0
for s in range(C, T - 3, C):
    n, mean, box = steps(s); worst = max(worst, n); print(f"seam {s - 1}/{s}: {n} tile(s), mean step {mean}, box {box}")
for s in range(C // 2, T - 3, C): print(f"  control {s}: {steps(s)[0]} tile(s)")
print("CLEAN" if worst <= 5 else f"LOOK — a seam has {worst} stepping tiles")
