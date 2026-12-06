import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
E = np.load(S + "/sfx/R1/tools/env5ms.npz"); dt = 0.005
exec(open(__file__.rsplit("/", 1)[0] + "/kicks.py").read().split("for ch in")[0].split("E = np.load")[1].split("\n", 1)[1])
on = [k * dt * FPS for k, _, _ in onsets(E["m_s2"])] + [k * dt * FPS for k, _, _ in onsets(E["m_s1"])]
on = np.array(sorted(on))
best = None
for P in np.arange(19.5, 20.3, 0.005):
    for ph in np.arange(0, P, 0.1):
        r = (on - ph + P / 2) % P - P / 2
        sc = (np.abs(r) < 1.5).sum()
        if best is None or sc > best[0]: best = (sc, P, ph)
sc, P, ph = best
print("best period", P, "phase", ph, "hits", sc, "of", len(on), "BPM", 60 * FPS / P)
r = (on - ph + P / 2) % P - P / 2
for t, rr in zip(on, r):
    n = round((t - ph) / P)
    print(f"{t:7.1f} beat {n:3d} res {rr:+5.1f}", "*" if abs(rr) < 1.5 else "")
