import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/",1)[0]); from common import *
E = np.load(S+"/sfx/R1/tools/env5ms.npz"); H = 0.005
def ix(f): return int(round(f/FPS/H))
cands = [float(v) for v in sys.argv[1:]]
print(" f      s_hi   m_hi  s-m   s_air m_air  bg_s_hi  rise  s_v   m_v  dur>bg+10(f)")
for f in cands:
    a, b = ix(f-1.5), ix(f+2.5)
    k = a + int(np.argmax(E["s_hi"][a:b]))
    bg = np.median(E["s_hi"][ix(f-30):ix(f+30)])
    sh = E["s_hi"][k]; mh = E["m_hi"][k]
    # duration above bg+10
    j0 = k
    while j0 > 0 and E["s_hi"][j0] > bg + 10: j0 -= 1
    j1 = k
    while j1 < len(E["s_hi"]) - 1 and E["s_hi"][j1] > bg + 10: j1 += 1
    print(f"{k*H*FPS:7.2f} {sh:6.1f} {mh:6.1f} {sh-mh:5.1f} {E['s_air'][k]:6.1f} {E['m_air'][k]:6.1f} {bg:7.1f} {sh-bg:6.1f} {E['s_v'][k]:6.1f} {E['m_v'][k]:6.1f}  {j0*H*FPS:.1f}-{j1*H*FPS:.1f}")
