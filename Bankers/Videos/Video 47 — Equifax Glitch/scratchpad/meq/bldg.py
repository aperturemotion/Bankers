# V47 hook: buildings for the 3-D Midtown set — packed into the real TIGER blocks round the tower, aligned to the nearest street
import json, math, numpy as np
from PIL import Image, ImageDraw
rng = np.random.default_rng(47)
roads = json.load(open("downtown_roads.json"))
# dedupe identical geometry (TIGER lists a road once per route name)
seen = set(); R2 = []
for r in roads:
    k = (tuple(r["p"][0]), tuple(r["p"][-1]), len(r["p"]))
    if k in seen: continue
    seen.add(k); R2.append(r)
json.dump(R2, open("downtown_roads.json", "w"))
EXT = 1700; RES = 2.0; N = int(2 * EXT / RES)
WID = {0: 34, 1: 21, 2: 12}
mask = Image.new("L", (N, N), 0); dr = ImageDraw.Draw(mask)
P = lambda x, z: ((x + EXT) / RES, (z + EXT) / RES)
for r in R2:
    w = (WID[r["c"]] + 2 * 4.5) / RES
    pts = [P(*p) for p in r["p"]]
    dr.line(pts, fill=255, width=int(round(w)))
    for p in pts: dr.ellipse([p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2], fill=255)
# the tower's block + plaza, and the approach corridor kept clear/low
dr.rectangle([*P(-30, -26), *P(30, 48)], fill=255)
m = np.array(mask) > 0
occ = m.copy()
segs = []
for r in R2:
    for a, b in zip(r["p"][:-1], r["p"][1:]): segs.append((a[0], a[1], b[0], b[1]))
S = np.array(segs)
def nearest_angle(x, z):
    ax, az, bx, bz = S.T; dx, dz = bx - ax, bz - az; L2 = dx * dx + dz * dz + 1e-9
    t = np.clip(((x - ax) * dx + (z - az) * dz) / L2, 0, 1); px, pz = ax + t * dx, az + t * dz
    i = np.argmin((px - x) ** 2 + (pz - z) ** 2); return math.atan2(dz[i], dx[i])
def corridor(x, z):   # distance from the camera's approach line (x 34→16 over z 330→130), and above the tower
    if z < 120 or z > 420: return 1e9
    cx = 16 + (34 - 16) * (z - 130) / 200; return abs(x - cx)
B = []
cands = rng.uniform(-EXT + 30, EXT - 30, (60000, 2))
# nearer the tower first (denser, taller core), then outward
cands = cands[np.argsort(np.hypot(cands[:, 0], cands[:, 1]) + rng.uniform(0, 300, len(cands)))]
for x, z in cands:
    gi, gj = int((z + EXT) / RES), int((x + EXT) / RES)
    if occ[gi, gj]: continue
    ang = nearest_angle(x, z)
    dist = math.hypot(x, z)
    w = rng.uniform(16, 44) if dist < 900 else rng.uniform(12, 30); d = rng.uniform(16, 40) if dist < 900 else rng.uniform(10, 26)
    c, s = math.cos(ang), math.sin(ang)
    # the footprint's cells must all be free (a 2-m margin)
    ok = True; cells = []
    for u in np.arange(-w / 2 - 2, w / 2 + 2.01, RES):
        for v in np.arange(-d / 2 - 2, d / 2 + 2.01, RES):
            X, Z = x + u * c - v * s, z + u * s + v * c
            ii, jj = int((Z + EXT) / RES), int((X + EXT) / RES)
            if ii < 0 or jj < 0 or ii >= N or jj >= N or occ[ii, jj]: ok = False; break
            cells.append((ii, jj))
        if not ok: break
    if not ok:
        continue
    for ii, jj in cells: occ[ii, jj] = True
    # height: Midtown's towers along the Peachtree spine (x≈ 0…120), falling off outward; low-rise in the approach corridor
    spine = math.exp(-((x - 40) / 260) ** 2) * math.exp(-(dist / 1100) ** 2)
    hmax = 25 + 210 * spine + 40 * math.exp(-(dist / 700) ** 2)
    h = rng.uniform(0.25, 1.0) ** 1.6 * hmax + rng.uniform(9, 16)
    if corridor(x, z) < 40: h = min(h, rng.uniform(12, 34))
    # the sightline from the approach to the crown stays open, and the tower is the landmark of its own neighbourhood
    t = max(0.0, min(1.0, (z - 14) / (330 - 14))); lx = 0 + 34 * t
    if 14 < z < 360 and abs(x - lx) < 60 + 30 * t: h = min(h, rng.uniform(10, 30))
    if dist < 170: h = min(h, rng.uniform(14, 48))
    if dist < 420 and z > -40: h = min(h, rng.uniform(16, 58))
    if dist > 1200: h = min(h, rng.uniform(8, 40))
    style = int(rng.choice([0, 1, 2], p=[0.45, 0.35, 0.2] if h > 50 else [0.15, 0.45, 0.4]))
    B.append([round(x, 1), round(z, 1), round(w, 1), round(d, 1), round(h, 1), round(ang, 4), style, int(rng.integers(0, 1 << 20))])
print("buildings", len(B))
json.dump(B, open("downtown_bldg.json", "w"))
