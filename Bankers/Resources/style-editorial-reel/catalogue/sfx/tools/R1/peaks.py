# peaks.py lo hi chan(S|M|L|R) win0 win1 f1 f2...: transient peaks (2.5 ms env) within [f+win0, f+win1] frames, with onset (first rise > 10 dB above pre-floor)
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
lo, hi, ch, w0, w1 = float(sys.argv[1]), float(sys.argv[2]), sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
SR, au = load()
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float32)
x = {"S": (au[:, 0] - au[:, 1]) / 2, "M": (au[:, 0] + au[:, 1]) / 2, "L": au[:, 0], "R": au[:, 1]}[ch]
y = bp(x, lo, hi); W = 120; n = len(y) // W; e = 10 * np.log10((y[:n * W].reshape(n, W) ** 2).mean(1) + 1e-12)
dt = W / SR
for f in [float(v) for v in sys.argv[6:]]:
    a, b = int((f + w0) / FPS / dt), int((f + w1) / FPS / dt)
    seg = e[a:b]; k = a + np.argmax(seg)
    # local transients: peaks that rise > 8 dB within 10 ms
    pk = [i for i in range(a + 4, b) if e[i] == e[max(0, i - 4):i + 5].max() and e[i] - e[i - 4:i].min() > 8]
    desc = " ".join(f"{i*dt*FPS - f:+.2f}f({e[i]:.0f})" for i in pk)
    print(f"f{f:g}: max {k*dt*FPS - f:+.2f}f {e[k]:.1f} dB | transients: {desc}")
