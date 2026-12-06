# tsearch.py lo hi chan t_template(frames) dur_ms thr : normalized xcorr of a template over the whole reel; prints peaks
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
lo, hi, ch, tt, dur, thr = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3], float(sys.argv[4]), float(sys.argv[5]), float(sys.argv[6])
SR, au = load()
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float64)
x = {"S": (au[:, 0] - au[:, 1]) / 2, "M": (au[:, 0] + au[:, 1]) / 2, "L": au[:, 0], "R": au[:, 1]}[ch]
y = bp(x, lo, hi); n = int(dur / 1000 * SR); s0 = int(tt / FPS * SR) - int(0.004 * SR)
T = y[s0:s0 + n]; T = T - T.mean()
NF = 1 << int(np.ceil(np.log2(len(y) + n)))
c = np.fft.irfft(np.fft.rfft(y, NF) * np.conj(np.fft.rfft(T, NF)), NF)[:len(y)]
e = np.concatenate([[0], np.cumsum(y * y)]); en = e[n:] - e[:-n]; en = np.concatenate([en, np.full(len(y) - len(en), 1e-12)])
nc = c / np.sqrt(en * (T * T).sum() + 1e-20)
rows = cuts()
hop = int(0.01 * SR); best = []
i = 0
while i < len(nc):
    j = min(len(nc), i + hop); k = i + np.argmax(nc[i:j])
    if nc[k] > thr: best.append(k)
    i = j
# merge within 20 ms
out = []
for k in best:
    if out and k - out[-1] < 0.02 * SR:
        if nc[k] > nc[out[-1]]: out[-1] = k
    else: out.append(k)
for k in out:
    t = (k + int(0.004 * SR)) / SR; f = t * FPS
    rms = 10 * np.log10((y[k:k + n] ** 2).mean() + 1e-12)
    pics = []
    for ff in range(int(f) - 2, int(f) + 2):
        if 0 <= ff < len(rows):
            if float(rows[ff]["negcorr"]) < -0.5: pics.append(f"N{ff}")
            elif float(rows[ff]["diff"]) > 25: pics.append(f"C{ff}")
    print(f"f{f:7.2f} r={nc[k]:.2f} rms {rms:6.1f}  {' '.join(pics)}")
