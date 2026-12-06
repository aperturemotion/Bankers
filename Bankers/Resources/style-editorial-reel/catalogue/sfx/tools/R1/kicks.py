import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
E = np.load(S + "/sfx/R1/tools/env5ms.npz"); dt = 0.005
def sm(x, k=3): return np.convolve(x, np.ones(k) / k, mode="same")
def onsets(x, rise=8, gap=30, lag=6):
    x = sm(x, 3); d = x - np.concatenate([np.full(lag, x[0]), x[:-lag]])
    on = []
    i = 0
    while i < len(x):
        if d[i] > rise:
            j = i
            while j + 1 < len(x) and d[j + 1] >= d[j]: j += 1
            # onset = first hop where x rises 3 dB above the minimum in the lag window
            base = x[max(0, j - lag - 4): j + 1].min(); k = max(0, j - lag - 4)
            while x[k] < base + 3 and k < j: k += 1
            on.append((k, x[min(len(x) - 1, k + 6): min(len(x), k + 40)].max(), d[j]))
            i = j + gap
        else: i += 1
    return on
for ch in ("m_s1", "m_s2"):
    on = onsets(E[ch])
    print(ch, len(on))
    fr = [round(k * dt * FPS, 1) for k, _, _ in on]
    print(" ".join(f"{f}" for f in fr))
    iv = np.diff([k * dt * FPS for k, _, _ in on]); print("intervals(f):", " ".join(f"{v:.1f}" for v in iv))
