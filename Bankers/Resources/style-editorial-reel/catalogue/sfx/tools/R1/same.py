# same.py lo hi chan dur_ms t1 t2 ... (times in frames, fractional): pairwise max normalized xcorr (±maxlag ms) of the event waveforms
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
lo, hi, ch, dur = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3], float(sys.argv[4])
ts = [float(v) for v in sys.argv[5:]]
SR, au = load()
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float32)
x = {"S": (au[:, 0] - au[:, 1]) / 2, "M": (au[:, 0] + au[:, 1]) / 2, "L": au[:, 0], "R": au[:, 1]}[ch]
y = bp(x, lo, hi)
n = int(dur / 1000 * SR); pre = int(0.004 * SR); ML = int(0.006 * SR)
segs = [y[int(t / FPS * SR) - pre: int(t / FPS * SR) - pre + n] for t in ts]
big = [y[int(t / FPS * SR) - pre - ML: int(t / FPS * SR) - pre + n + ML] for t in ts]
N = len(ts); C = np.zeros((N, N)); LAG = np.zeros((N, N))
for i in range(N):
    for j in range(N):
        a = segs[i]; best = (-2, 0)
        for l in range(0, 2 * ML + 1, 2):
            b = big[j][l:l + n]; c = (a * b).sum() / np.sqrt((a * a).sum() * (b * b).sum() + 1e-20)
            if c > best[0]: best = (c, l - ML)
        C[i, j], LAG[i, j] = best
print("      " + " ".join(f"{t:7.1f}" for t in ts))
for i in range(N): print(f"{ts[i]:7.1f} " + " ".join(f"{C[i,j]:7.2f}" for j in range(N)))
off = C[~np.eye(N, dtype=bool)]; print("offdiag median %.2f min %.2f max %.2f" % (np.median(off), off.min(), off.max()))
print("rms dB:", " ".join(f"{10*np.log10((s**2).mean()+1e-12):.1f}" for s in segs))
