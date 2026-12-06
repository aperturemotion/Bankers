# trans.py lo hi chan minlevel rise : all transients over the reel (2.5-ms env), with L/R balance and nearest picture events
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
lo, hi, ch, minl, rise = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
SR, au = load()
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float32)
Lh, Rh = bp(au[:, 0], lo, hi), bp(au[:, 1], lo, hi)
x = {"S": (Lh - Rh) / 2, "M": (Lh + Rh) / 2, "L": Lh, "R": Rh}[ch]
W = 120; n = len(x) // W; dt = W / SR
def env(z): return 10 * np.log10((z[:n * W].reshape(n, W) ** 2).mean(1) + 1e-12)
e = env(x); eL, eR, eM = env(Lh), env(Rh), env((Lh + Rh) / 2)
rows = cuts()
pk = [i for i in range(8, n - 4) if e[i] == e[i - 4:i + 5].max() and e[i] > minl and e[i] - e[i - 8:i].min() > rise]
for i in pk:
    f = i * dt * FPS
    pics = []
    for ff in range(int(f) - 2, int(f) + 2):
        if 0 <= ff < len(rows):
            if float(rows[ff]["negcorr"]) < -0.5: pics.append(f"N{ff}")
            elif float(rows[ff]["diff"]) > 25: pics.append(f"C{ff}")
    print(f"f{f:7.2f} {e[i]:6.1f} dB rise {e[i]-e[i-8:i].min():4.1f} lr {eL[i]-eR[i]:+5.1f} M {eM[i]:6.1f}  {' '.join(pics)}")
