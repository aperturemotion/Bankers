# ★ V47 rev 3 (Timur, 2026-12-22): "camera movements should be smooth without any shakiness and too fast movements … one smooth movement,
# not moving by point". Per frame image speed v (median px/f at 1080x1920 of a cloud round the aim, as fastmoves.py), NOT smoothed.
#   python3 scratchpad/camsmooth.py out/cam_s.json [a b]
# Reports, per shot (hard cuts split shots):
#   FAST    v > 30 px/f anywhere                                   (too fast: limit 30)
#   STEP    a dip: v falls to < 60 % of the lower of the two peaks around it, between two peaks > 3 px/f  ("moves by point")
#   SHAKE   |v(f+1) - 2v(f) + v(f-1)| > 1.5 px/f^2 or direction flip of image motion with v > 1.5  (jitter)
# PASS = no FAST, STEP or SHAKE lines. Exit 1 on any.
import json, sys, numpy as np
exec(open("scratchpad/camflow.py").read().split("def flow")[0])
C = d["cam"]; N = len(C)
A = int(sys.argv[2]) if len(sys.argv) > 2 else 0; B = int(sys.argv[3]) if len(sys.argv) > 3 else N - 1
V = np.zeros(N); D = np.zeros((N, 2))
for f in range(N - 1):
    k0, k1 = C[f], C[f + 1]
    dist = np.linalg.norm(np.array(k0["pos"]) - np.array(k0["target"]))
    pts = np.array(k0["target"]) + cloud * dist * 0.35
    a, za = proj(k0, pts); b, zb = proj(k1, pts); ok = (za > 0.05) & (zb > 0.05)
    if ok.sum() >= 5:
        m = b[ok] - a[ok]; V[f] = np.median(np.linalg.norm(m, axis=1)); D[f] = np.median(m, axis=0)
    else: V[f] = 9999   # the next frame's camera looks somewhere else entirely: a hard cut
cutset = set(c for c in cuts if c > 0) | set(f + 1 for f in range(N - 1) if V[f] > 300)   # a camera jump of > 300 px/f is a cut
print(" ".join(f"{f}:{V[f]:.1f}" for f in range(A,B,4))); bad = 0
shots = []; s = A
for f in range(A + 1, B + 1):
    if f in cutset: shots.append((s, f - 1)); s = f
shots.append((s, B))
for (a, b) in shots:
    b = b - 1 if b - 1 > a and (b + 1) in cutset else b
    v = V[a:b]  # last frame of a shot jumps into the cut: excluded
    if len(v) < 5: continue
    for f in range(a, b):
        if V[f] > 30: print(f"FAST  {f} ({f/30:.2f}s) {V[f]:.1f} px/f"); bad += 1; break
    # STEP: local minima between two higher peaks
    for f in range(a + 2, b - 2):
        if V[f] <= V[f - 1] and V[f] <= V[f + 1]:
            l = V[a:f].max(); r = V[f:b].max()
            if min(l, r) > 3 and V[f] < 0.6 * min(l, r):
                print(f"STEP  {f} ({f/30:.2f}s) dips to {V[f]:.1f} between peaks {l:.1f}/{r:.1f} px/f"); bad += 1; break
    for f in range(a + 1, b - 1):
        j = abs(V[f + 1] - 2 * V[f] + V[f - 1])
        flip = V[f] > 1.5 and V[f + 1] > 1.5 and np.dot(D[f], D[f + 1]) < -0.2 * np.linalg.norm(D[f]) * np.linalg.norm(D[f + 1])
        if j > 1.5 or flip:
            print(f"SHAKE {f} ({f/30:.2f}s) jerk {j:.2f} px/f^2{' flip' if flip else ''}"); bad += 1; break
print(f"shots {len(shots)}  max speed {V[A:B].max():.1f} px/f  {'PASS' if bad == 0 else f'FAIL ({bad})'}")
sys.exit(1 if bad else 0)
