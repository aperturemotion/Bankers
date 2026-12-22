# ★ V47 rev 3: solve the hook's time warp EXACTLY with camsmooth's own metric on the key path (world poses dumped at 0.02 f steps by
#   /dev/shm/tmp47/kdump.mjs): march g(F) so the image speed between F and F+1 equals one eased profile, then write WARP into meq_geo.ts.
import json, re, sys, numpy as np
K = np.array(json.load(open('/dev/shm/tmp47/kdump.json'))); G = K[:, 0]
rng = np.random.default_rng(1); cloud = rng.uniform(-1, 1, (40, 3))
def pose(g):
    i = np.clip(np.searchsorted(G, g) - 1, 0, len(G) - 2); t = (g - G[i]) / (G[i + 1] - G[i]); r = K[i] * (1 - t) + K[i + 1] * t
    return {"pos": r[1:4], "target": r[4:7], "fov": r[7]}
def proj(k, pts):
    P = np.array(k["pos"]); A = np.array(k["target"]); fwd = A - P; fwd /= np.linalg.norm(fwd)
    up0 = np.array([0.0, 1.0, 0.0]); right = np.cross(fwd, up0); right /= np.linalg.norm(right); up = np.cross(right, fwd)
    rel = pts - P; z = rel @ fwd; x = rel @ right; y = rel @ up
    th = np.tan(np.radians(k["fov"]) / 2); asp = 1080 / 1920
    return np.stack([(x / (z * th * asp)) * 540 + 540, 960 - (y / (z * th)) * 960], 1), z
def speed(g0, g1):
    k0, k1 = pose(g0), pose(g1); dist = np.linalg.norm(k0["pos"] - k0["target"]); pts = k0["target"] + cloud * dist * 0.35
    a, za = proj(k0, pts); b, zb = proj(k1, pts); ok = (za > 0.05) & (zb > 0.05)
    return float(np.median(np.linalg.norm(b[ok] - a[ok], axis=1)))
v0, Vp, T1, END = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3]), 94
G0 = float(sys.argv[4]) if len(sys.argv) > 4 else 0.0
def target(F, P):
    up = v0 + (Vp - v0) * (0.5 - 0.5 * np.cos(np.pi * min(F, T1) / T1))
    dn = 0.3 + (Vp - 0.3) * (0.5 + 0.5 * np.cos(np.pi * np.clip((F - P) / (END - P), 0, 1))) if F > P else Vp
    return min(up, dn)
def march(P):
    g = [G0]
    for F in range(END):
        vt = target(F + 0.5, P); lo, hi = g[-1], g[-1] + 6.0
        if speed(lo, hi) < vt: g.append(hi); continue
        for _ in range(30):
            m = (lo + hi) / 2
            if speed(g[-1], m) < vt: lo = m
            else: hi = m
        g.append((lo + hi) / 2)
    return g
lo, hi = 2.0, 93.0
for _ in range(18):
    P = (lo + hi) / 2; g = march(P)
    if g[-1] > END: hi = P
    else: lo = P
g = march(lo); print("P", round(lo, 3), "g94", round(g[-1], 3), {F: round(g[F], 2) for F in (14, 25, 30, 40, 45, 50, 53, 60, 64, 70, 80)})
g[END] = float(END); tab = [round(x, 5) for x in g]
p = 'src/w3d/meq_geo.ts'; t = open(p).read(); t = re.sub(r'const WARP = \[[^\]]*\];', 'const WARP = ' + json.dumps(tab) + ';', t); open(p, 'w').write(t)
