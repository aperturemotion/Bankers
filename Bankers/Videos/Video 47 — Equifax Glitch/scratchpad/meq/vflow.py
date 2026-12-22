# the VIRTUAL camera's image flow (what the viewer sees, scale-invariant): median motion of a cloud round the aim, and its change per frame
import json, sys, numpy as np
d = json.load(open(sys.argv[1])); C = d["v"]
rng = np.random.default_rng(1); cloud = rng.uniform(-1, 1, (60, 3))
def proj(k, pts):
    P = np.array(k["pos"], float); A = np.array(k["target"], float); fwd = A - P; fwd /= np.linalg.norm(fwd)
    right = np.cross(fwd, [0, 1, 0]); right /= np.linalg.norm(right); up = np.cross(right, fwd)
    rel = pts - P; z = rel @ fwd; x = rel @ right; y = rel @ up; th = np.tan(np.radians(k["fov"]) / 2)
    return np.stack([x / (z * th * 1080 / 1920) * 540 + 540, 960 - y / (z * th) * 960], 1), z
F = []
for f in range(len(C) - 1):
    k0, k1 = C[f], C[f + 1]; dist = np.linalg.norm(np.array(k0["pos"]) - np.array(k0["target"]))
    pts = np.array(k0["target"]) + cloud * dist * 0.35
    a, za = proj(k0, pts); b, zb = proj(k1, pts); ok = (za > 0) & (zb > 0)
    F.append(np.median(b[ok] - a[ok], axis=0))
F = np.array(F); A = np.linalg.norm(np.diff(F, axis=0), axis=1)
f0 = d["f0"]
print("max flow px/f", np.linalg.norm(F, axis=1).max().round(1), "max accel px/f2", A.max().round(1), "at", f0 + 1 + int(A.argmax()))
for i in range(0, len(F), int(sys.argv[2]) if len(sys.argv) > 2 else 4): print(f0 + i, F[i].round(1), "acc", (A[i].round(1) if i < len(A) else ""))
