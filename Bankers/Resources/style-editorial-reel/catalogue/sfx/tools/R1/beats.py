import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
E = np.load(S + "/sfx/R1/tools/env5ms.npz"); dt = 0.005
P, PH = 19.855, 10.8
def win(key, f0, f1, fn=np.max):
    a, b = int(f0 / FPS / dt), int(f1 / FPS / dt); return fn(E[key][max(0, a):max(a + 1, b)])
print(" beat  grid | m60-120 pk | m25-60 pk  tail(5-18f) | s60-120 pk | m25-60 offbeat(8-14f)")
for n in range(-1, 88):
    g = PH + n * P
    print(f"{n:4d} {g:7.1f} | {win('m_s2', g-3, g+4):6.1f} | {win('m_s1', g, g+8):6.1f} {win('m_s1', g+5, g+18, np.mean):6.1f} | {win('s_s2', g-3, g+4):6.1f} | {win('m_s2', g+7, g+15):6.1f}")
