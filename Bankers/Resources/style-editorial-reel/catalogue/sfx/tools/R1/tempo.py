import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
E = np.load(S + "/sfx/R1/tools/env5ms.npz"); dt = 0.005
def odf(x):
    x = np.convolve(x, np.ones(3) / 3, mode="same"); d = np.diff(x, prepend=x[0]); return np.clip(d, 0, None)
for ch in ("m_s1", "m_s2", "m_lo", "s_s2", "s_lo", "s_v", "s_hi", "s_air", "m_air", "m_hi"):
    o = odf(E[ch])
    res = []
    for w0 in np.arange(0, 58, 6.0):
        a, b = int(w0 / dt), int(min(58.1, w0 + 12) / dt)
        seg = o[a:b] - o[a:b].mean()
        ac = np.correlate(seg, seg, "full")[len(seg) - 1:]; ac /= ac[0] + 1e-9
        lags = np.arange(len(ac)) * dt
        m = (lags > 0.25) & (lags < 1.5)
        k = np.argmax(ac[m]); L = lags[m][k]
        res.append(f"{w0:4.0f}s:{L*FPS:5.1f}f({ac[m][k]:.2f})")
    print(ch, " ".join(res))
