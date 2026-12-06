# same2.py lo hi chan dur_ms maxlag_ms t1 t2 ...: like same.py but searches a wide lag range by FFT xcorr
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
lo, hi, ch, dur, ml = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
ts = [float(v) for v in sys.argv[6:]]
SR, au = load()
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float64)
x = {"S": (au[:, 0] - au[:, 1]) / 2, "M": (au[:, 0] + au[:, 1]) / 2, "L": au[:, 0], "R": au[:, 1]}[ch]
y = bp(x, lo, hi); n = int(dur / 1000 * SR); L = int(ml / 1000 * SR)
N = len(ts); C = np.zeros((N, N)); LG = np.zeros((N, N))
for i in range(N):
    a = y[int(ts[i] / FPS * SR): int(ts[i] / FPS * SR) + n]
    for j in range(N):
        s = int(ts[j] / FPS * SR) - L; b = y[s: s + n + 2 * L]
        NF = 1 << int(np.ceil(np.log2(len(b) + n)))
        c = np.fft.irfft(np.fft.rfft(b, NF) * np.conj(np.fft.rfft(a, NF)), NF)[:len(b) - n + 1]
        e = np.concatenate([[0], np.cumsum(b * b)]); en = e[n:] - e[:-n]
        nc = c / np.sqrt(en[:len(c)] * (a * a).sum() + 1e-20)
        k = np.argmax(nc); C[i, j] = nc[k]; LG[i, j] = (k - L) / SR * FPS
print("      " + " ".join(f"{t:8.1f}" for t in ts))
for i in range(N): print(f"{ts[i]:7.1f} " + " ".join(f"{C[i,j]:4.2f}{LG[i,j]:+4.1f}" for j in range(N)))
