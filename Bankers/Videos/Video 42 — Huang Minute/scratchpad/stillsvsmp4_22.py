#!/usr/bin/env python3
# V42 rev 22 — fresh stills vs the MP4: stills22.mjs writes <stillsDir>/fNNNN.jpg at --scale 0.25 (270×480) from the FINAL bundle;
# the MP4's own frames are decoded to <framesDir>/element-NNNN.jpeg at 270×480. For each still: the worst 12-px tile (= 48 px at full
# size) of the mean-abs difference, and the whole-frame mean. Anything the render drew differently shows as a big tile.
#   python3 -I scratchpad/stillsvsmp4_22.py <stillsDir> <framesDir>
import os, re, sys
import numpy as np
from PIL import Image

sd, fd = sys.argv[1], sys.argv[2]
T = 12
rows = []
for n in sorted(os.listdir(sd)):
    m = re.match(r"f(\d+)\.jpg$", n)
    if not m: continue
    f = int(m.group(1))
    a = np.asarray(Image.open(os.path.join(sd, n)).convert("RGB").resize((270, 480)), dtype=np.float32)
    p = os.path.join(fd, f"element-{f:04d}.jpeg")
    if not os.path.exists(p): print(f"{f}: no MP4 frame"); continue
    b = np.asarray(Image.open(p).convert("RGB"), dtype=np.float32)
    d = np.abs(a - b).mean(axis=2)
    H, W = d.shape
    tiles = d[: H // T * T, : W // T * T].reshape(H // T, T, W // T, T).mean(axis=(1, 3))
    ty, tx = np.unravel_index(tiles.argmax(), tiles.shape)
    rows.append((f, float(d.mean()), float(tiles.max()), int(tx * T * 4), int(ty * T * 4)))
for f, mean, worst, x, y in rows:
    print(f"{f:5d}  mean {mean:5.2f}  worst tile {worst:5.1f} at ({x},{y})")
if rows:
    w = max(rows, key=lambda r: r[2])
    print(f"stills {len(rows)}  worst tile {w[2]:.1f} at frame {w[0]}  median mean {np.median([r[1] for r in rows]):.2f}")
