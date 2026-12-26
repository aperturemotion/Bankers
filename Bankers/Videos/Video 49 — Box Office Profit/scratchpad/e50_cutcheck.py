# V49 builder E — is the cut out of the giant screen into the booth invisible? Compares the last stadium still with the first booth still (python3 scratchpad/e50_cutcheck.py a.png b.png)
import sys, numpy as np
from PIL import Image
a, b = [np.asarray(Image.open(p).convert("RGB")).astype(float) for p in sys.argv[1:3]]; h, w = a.shape[:2]; c = (slice(int(h * .15), int(h * .70)), slice(int(w * .15), int(w * .85)))
print("mean difference, middle of the frame: %.2f levels; whole frame %.2f" % (np.abs(a[c] - b[c]).mean(), np.abs(a - b).mean())); print("mean level", a[c].mean().round(1), b[c].mean().round(1), "whole", a.mean().round(1), b.mean().round(1))
best = min(((np.abs(a[c] - np.roll(b, (dy, dx), (0, 1))[c]).mean(), dy, dx) for dy in range(-6, 7) for dx in range(-6, 7))); print("best shift dy %d dx %d px (%.2f levels)" % (best[1], best[2], best[0]))
