# list panned (L/R imbalanced) events per band, 5-ms windows
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
SR, au = load(); L, R = au[:, 0], au[:, 1]
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float32)
lo, hi, thr = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3])
Lh, Rh = bp(L, lo, hi), bp(R, lo, hi)
W = 240; n = len(Lh) // W
eL = 10 * np.log10((Lh[:n * W].reshape(n, W) ** 2).mean(1) + 1e-12); eR = 10 * np.log10((Rh[:n * W].reshape(n, W) ** 2).mean(1) + 1e-12)
lr = eL - eR; lvl = np.maximum(eL, eR)
np.savez_compressed(S + f"/sfx/R1/tools/pan_{int(lo)}_{int(hi)}.npz", eL=eL, eR=eR)
rows = cuts()
flag = (np.abs(lr) > thr) & (lvl > np.percentile(lvl, 40))
i = 0; ev = []
while i < n:
    if flag[i]:
        j = i
        while j < n and flag[j:j + 3].any(): j += 1
        ev.append((i, j)); i = j
    else: i += 1
for a, b in ev:
    fa, fb = a * W / SR * FPS, b * W / SR * FPS
    k = a + np.argmax(lvl[a:b])
    side = "R" if np.median(lr[a:b]) < 0 else "L"
    pics = []
    for f in range(int(fa) - 1, int(fb) + 2):
        if 0 <= f < len(rows):
            if float(rows[f]["negcorr"]) < -0.5: pics.append(f"N{f}")
            elif float(rows[f]["diff"]) > 25: pics.append(f"C{f}")
    print(f"{fa:7.1f}-{fb:7.1f} ({fb-fa:4.1f}f) {side} lr {np.median(lr[a:b]):+5.1f} peak {k*W/SR*FPS:7.1f} {lvl[k]:6.1f} dB  {' '.join(pics)}")
