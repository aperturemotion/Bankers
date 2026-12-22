# ★ V47 rev 3: window shimmer proof. For consecutive frames f-1, f, f+1 the camera moves smoothly, so after aligning f-1 and f+1 to f
#   (best integer shift, per 64-px block, within ±12 px) a static lit window changes only by that motion. A blinking/aliasing window
#   leaves a residual that the neighbours on BOTH sides don't explain. Reports per-frame the worst block residual (mean |Δ| in the block,
#   0–255) and its location; the Equifax tower's crown/face block can be excluded with --mask x0,y0,x1,y1 (at the frames' size).
import sys, glob, numpy as np
from PIL import Image
fs = sorted(glob.glob(sys.argv[1] + "/f*.png"), key=lambda p: int(p.split("/f")[-1][:-4]))
mask = [int(v) for v in sys.argv[3].split(",")] if len(sys.argv) > 3 and sys.argv[2] == "--mask" else None
I = [np.asarray(Image.open(p).convert("L"), np.float32) for p in fs]
B, SH = 32, 12
def best(a, b, y, x):
    blk = a[y:y + 2 * B, x:x + 2 * B]; r = 1e9
    for dy in range(-SH, SH + 1, 1):
        for dx in range(-SH, SH + 1, 1):
            yy, xx = y + dy, x + dx
            if yy < 0 or xx < 0 or yy + 2 * B > b.shape[0] or xx + 2 * B > b.shape[1]: continue
            r = min(r, np.abs(blk - b[yy:yy + 2 * B, xx:xx + 2 * B]).mean())
    return r
for k in range(1, len(I) - 1):
    a = I[k]; H, W = a.shape; worst = (0, 0, 0)
    for y in range(0, H - 2 * B, 2 * B):
        for x in range(0, W - 2 * B, 2 * B):
            if mask and mask[0] <= x <= mask[2] and mask[1] <= y <= mask[3]: continue
            if a[y:y + 2 * B, x:x + 2 * B].std() < 4: continue
            r = min(best(a, I[k - 1], y, x), best(a, I[k + 1], y, x))
            if r > worst[0]: worst = (r, x, y)
    print(f"{fs[k].split('/')[-1]}  worst unexplained block residual {worst[0]:.2f} at ({worst[1]},{worst[2]})")
