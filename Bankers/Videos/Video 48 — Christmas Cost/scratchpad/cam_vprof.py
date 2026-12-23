# CAM builder: per-frame image speed (as camsmooth) for a range, 12 per row, with the median flow direction (deg) and |D|
import json, sys, numpy as np
exec(open("scratchpad/camsmooth.py").read().split("cutset =")[0])
for r in range(A, B, 12):
    print(f"{r:5d} " + " ".join(f"{V[f]:5.1f}/{np.degrees(np.arctan2(D[f][1], D[f][0])):4.0f}/{np.linalg.norm(D[f]):4.1f}" for f in range(r, min(B, r + 12))))
