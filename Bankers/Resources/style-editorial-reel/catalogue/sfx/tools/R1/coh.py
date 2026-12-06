import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
SR, au = load(); L, R = au[:, 0], au[:, 1]
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float32)
lo, hi = float(sys.argv[1]), float(sys.argv[2])
Lh, Rh = bp(L, lo, hi), bp(R, lo, hi)
M, Sd = (Lh + Rh) / 2, (Lh - Rh) / 2
W = 480  # 10 ms
n = len(M) // W
m2 = (M[:n * W].reshape(n, W) ** 2).mean(1); s2 = (Sd[:n * W].reshape(n, W) ** 2).mean(1)
ms = (M[:n * W].reshape(n, W) * Sd[:n * W].reshape(n, W)).mean(1)
corr = ms / np.sqrt(m2 * s2 + 1e-20)
lr = 10 * np.log10(((Lh[:n*W].reshape(n, W))**2).mean(1) + 1e-12) - 10 * np.log10(((Rh[:n*W].reshape(n, W))**2).mean(1) + 1e-12)
np.savez_compressed(S + f"/sfx/R1/tools/coh_{int(lo)}_{int(hi)}.npz", m=10*np.log10(m2+1e-12), s=10*np.log10(s2+1e-12), corr=corr, lr=lr)
loud = 10 * np.log10(m2 + 1e-12) > np.percentile(10 * np.log10(m2 + 1e-12), 70)
print("global L/R balance (dB, loud windows) p10/50/90:", np.percentile(lr[loud], [10, 50, 90]))
print("corr(mid,side) loud p10/50/90:", np.percentile(corr[loud], [10, 50, 90]))
for f in [int(x) for x in sys.argv[3:]]:
    k0 = int(f / FPS * SR / W); ks = range(k0 - 3, k0 + 7)
    print(f, " ".join(f"[{10*np.log10(m2[k]+1e-12):5.1f}/{10*np.log10(s2[k]+1e-12):5.1f} c{corr[k]:+.2f} lr{lr[k]:+.1f}]" for k in ks))
