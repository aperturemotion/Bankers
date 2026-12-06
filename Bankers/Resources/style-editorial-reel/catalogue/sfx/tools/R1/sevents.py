import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
E = np.load(S + "/sfx/R1/tools/env5ms.npz"); dt = 0.005; rows = cuts()
P, PH = 19.855, 10.8
key = sys.argv[1]; thr = float(sys.argv[2]); mingap = int(sys.argv[3]) if len(sys.argv) > 3 else 6
v = np.convolve(E[key], np.ones(3) / 3, mode="same")
on = v > thr; segs = []; i = 0
while i < len(v):
    if on[i]:
        j = i
        while j < len(v) and (on[j] or (j + mingap < len(v) and on[j:j + mingap].any())): j += 1
        segs.append((i, j)); i = j
    else: i += 1
def pic(f0, f1):
    out = []
    for f in range(max(0, f0 - 1), min(len(rows), f1 + 2)):
        R = rows[f]
        if float(R["negcorr"]) < -0.5: out.append(f"N{f}")
        elif float(R["diff"]) > 25: out.append(f"C{f}")
    return " ".join(out)
for a, b in segs:
    fa, fb = a * dt * FPS, b * dt * FPS; pk = a + np.argmax(v[a:b])
    ph = ((fa - PH) / P) % 1
    print(f"{fa:7.1f}-{fb:7.1f} len {fb-fa:5.1f}f peak {pk*dt*FPS:7.1f} {v[pk]:6.1f}dB  m_v {E['m_v'][a:b].max():6.1f} m_hi {E['m_hi'][a:b].max():6.1f} s_v {E['s_v'][a:b].max():6.1f} | beatphase {ph:.2f} | {pic(int(fa), int(fb))}")
