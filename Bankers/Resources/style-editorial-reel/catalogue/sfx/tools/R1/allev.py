import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/",1)[0]); from common import *
E = np.load(S+"/sfx/R1/tools/env5ms.npz"); H = 0.005; N = len(E["s_hi"])
rows = cuts(); nf = len(rows)
diff = np.array([float(r["diff"]) for r in rows]); neg = np.array([float(r["negcorr"]) for r in rows]); lum = np.array([float(r["luma"]) for r in rows])
cutf = [i for i in range(1, nf) if diff[i] > 25]
negf = [i for i in range(nf) if neg[i] < -0.5]
def fr(k): return k*H*FPS
sh = E["s_hi"]; mh = E["m_hi"]
# running local background (median over 3 s)
w = int(3/H); bg = np.array([np.median(sh[max(0,i-w//2):i+w//2]) for i in range(0, N, 20)]); bg = np.repeat(bg, 20)[:N]
on = (sh > bg + 15) & (sh - mh > -30) & (sh > -52)
# merge into events with gap < 30 ms
ev = []; i = 0
while i < N:
    if on[i]:
        j = i
        while j < N and (on[j] or (j+6 < N and on[j:j+6].any())): j += 1
        ev.append((i, j)); i = j
    else: i += 1
grid = lambda f: ((f - 10.8) / 19.855) % 1
print(len(ev), "events")
for a, b in ev:
    k = a + int(np.argmax(sh[a:b])); f = fr(k)
    nc = min(cutf, key=lambda c: abs(c - fr(a))); nn = min(negf, key=lambda c: abs(c - fr(a)))
    print(f"on {fr(a):7.1f} pk {f:7.1f} end {fr(b):7.1f} dur {fr(b)-fr(a):4.1f}f  s_hi {sh[k]:5.1f} s-m {sh[k]-mh[k]:5.1f} air {E['s_air'][k]:5.1f} rise {sh[k]-bg[k]:4.1f}  grid {grid(fr(a)):.2f}  cut {nc}({fr(a)-nc:+.1f}) neg {nn}({fr(a)-nn:+.1f})")
