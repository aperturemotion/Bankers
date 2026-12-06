import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
SR, au = load(); mid = (au[:, 0] + au[:, 1]) / 2; side = (au[:, 0] - au[:, 1]) / 2
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    g = ((f >= lo) & (f < hi)).astype(np.float32)
    # soft edges
    return np.fft.irfft(X * g, len(x)).astype(np.float32)
H = 240  # 5 ms
def env(y):
    n = len(y) // H; return 10 * np.log10((y[:n * H].reshape(n, H) ** 2).mean(1) + 1e-12)
out = {}
for name, x, lo, hi in (("m_s1", mid, 25, 60), ("m_s2", mid, 60, 120), ("m_lo", mid, 120, 400), ("m_v", mid, 300, 3000), ("m_hi", mid, 4000, 9000), ("m_air", mid, 9000, 18000),
                        ("s_s1", side, 25, 60), ("s_s2", side, 60, 120), ("s_lo", side, 120, 400), ("s_v", side, 300, 3000), ("s_hi", side, 4000, 9000), ("s_air", side, 9000, 18000)):
    out[name] = env(bp(x, lo, hi))
np.savez_compressed(S + "/sfx/R1/tools/env5ms.npz", **out)
print({k: (v.shape, float(np.percentile(v, 50)), float(np.percentile(v, 95))) for k, v in out.items()})
