import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
E = np.load(S + "/sfx/R1/tools/env5ms.npz"); dt = 0.005
for a, b in (("m_v", "s_v"), ("m_hi", "s_hi"), ("m_air", "s_air"), ("m_lo", "s_lo"), ("m_s2", "s_s2"), ("m_s1", "s_s1")):
    m, s = E[a], E[b]; act = m > np.percentile(m, 60)
    dd = s[act] - m[act]
    print(a, b, "side-mid when mid loud: p10 %.1f p50 %.1f p90 %.1f" % tuple(np.percentile(dd, [10, 50, 90])))
# voice reference level
v = E["m_v"]; print("voice m_v p50 %.1f p75 %.1f p90 %.1f p95 %.1f" % tuple(np.percentile(v, [50, 75, 90, 95])))
