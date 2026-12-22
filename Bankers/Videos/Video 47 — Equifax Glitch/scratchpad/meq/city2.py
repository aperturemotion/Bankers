# V47 hook, city detail pass (integrator notes A1–A3): bakes for Midtown (±1700 m around the tower)
#  public/tex/map/city_light.png  — street-light pools on the ground (R: amber pool intensity, G: soft halo), 2048² (1.66 m/px)
#  public/tex/map/city_lots.png   — what the ground between the streets is (R: 0 plaza paving / 85 parking / 170 lawn / 255 park),
#                                   G: the nearest street's heading (0–255 → 0–π) for the parking stalls, B: footprint+street mask; 1024²
#  src/w3d/meq_bldx.json          — setbacks, crowns, rooftop plant, water tanks, masts; parked cars; street and park trees
import json, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC = "/dev/shm/m47/MAP/src/w3d/"; TEX = "/dev/shm/m47/MAP/public/tex/map/"
roads = json.load(open(SRC + "meq_roads.json")); bld = json.load(open(SRC + "meq_bldg.json"))
H = 1700.0; WID = {0: 34, 1: 21, 2: 12}; SIDE = 4.5; GAP = 32
rng = random.Random(47)
def px(x, z, N): return ((x + H) / (2 * H) * N, (z + H) / (2 * H) * N)

# ── lamps exactly as meq_city.lampList (head at the arm end) ──
lamps = []
for r in roads:
    p = r["p"]; cum = [0.0]
    for i in range(1, len(p)): cum.append(cum[-1] + math.hypot(p[i][0] - p[i-1][0], p[i][1] - p[i-1][1]))
    r["cum"] = cum; L = cum[-1]
    if L <= 4: continue
    W = WID[r["c"]] / 2 + 0.8
    def at(s):
        i = 1
        while i < len(cum) - 1 and cum[i] < s: i += 1
        a, b = p[i-1], p[i]; l = (cum[i] - cum[i-1]) or 1; t = max(0, min(1, (s - cum[i-1]) / l))
        return a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t, (b[0]-a[0])/l, (b[1]-a[1])/l
    r["at"] = at
    for side in (-1, 1):
        s = (0.5 if side > 0 else 0) * GAP
        while s < L:
            x, z, dx, dz = at(s); nx, nz = -dz, dx
            lx, lz = x + nx * W * side, z + nz * W * side
            lamps.append((lx - nx * side * 1.5, lz - nz * side * 1.5))
            s += GAP
print("lamps", len(lamps))
LOTL = []; mpp = 2 * H / 2048
k = 14
yy, xx = np.mgrid[-k:k+1, -k:k+1] * mpp
core = np.exp(-(xx**2 + yy**2) / (2 * 6.0**2)); soft = np.exp(-(xx**2 + yy**2) / (2 * 13.0**2))


# ── masks at 1024 (3.3 m/px): streets+sidewalks, building footprints ──
M = 1024; mm = 2 * H / M
road_m = Image.new("L", (M, M), 0); dr = ImageDraw.Draw(road_m)
ang_m = Image.new("L", (M, M), 0); da = ImageDraw.Draw(ang_m)
for r in roads:
    p = r["p"]; w = (WID[r["c"]] + 2 * SIDE) / mm
    pts = [px(x, z, M) for x, z in p]
    dr.line(pts, fill=255, width=max(1, int(round(w))))
    for i in range(1, len(p)):
        a = math.atan2(p[i][1] - p[i-1][1], p[i][0] - p[i-1][0]) % math.pi
        da.line([pts[i-1], pts[i]], fill=int(a / math.pi * 255), width=int(round(w + 60 / mm)))
foot = Image.new("L", (M, M), 0); dfp = ImageDraw.Draw(foot)
for b in bld:
    x, z, w, d, h, ang = b[:6]; c, s = math.cos(-ang), math.sin(-ang)
    cs = [(x + (u * c - v * s), z + (u * s + v * c)) for u, v in ((-w/2, -d/2), (w/2, -d/2), (w/2, d/2), (-w/2, d/2))]
    # (three's Euler y-rotation of -ang: x' = x cos + z sin, z' = -x sin + z cos)
    ca, sa = math.cos(-ang), math.sin(-ang)
    cs = [(x + u * ca + v * sa, z - u * sa + v * ca) for u, v in ((-w/2, -d/2), (w/2, -d/2), (w/2, d/2), (-w/2, d/2))]
    dfp.polygon([px(a, b2, M) for a, b2 in cs], fill=255)
# the heading map: spread the nearest street's heading into the blocks
for _ in range(4): ang_m = Image.fromarray(np.maximum(np.array(ang_m), np.array(ang_m.filter(ImageFilter.MaxFilter(9)))))
R = np.array(road_m) > 0; F = np.array(foot) > 0
# lot type by jittered 30-m cells
types = np.zeros((M, M), np.uint8)
cell = 30.0
gy, gx = np.mgrid[0:M, 0:M]; wx = gx * mm - H; wz = gy * mm - H
jx = np.floor(wx / cell); jz = np.floor(wz / cell)
hsh = (np.sin(jx * 127.1 + jz * 311.7) * 43758.5453) % 1.0
types[:] = np.where(hsh < 0.42, 85, np.where(hsh < 0.66, 0, np.where(hsh < 0.86, 170, 255)))
# the tower block is plaza; the Peachtree spine (tall towers) mostly plazas, the edges more lawns and parks
tb = (np.abs(wx) < 34) & (wz > -30) & (wz < 52); types[tb] = 0
lots = np.stack([types, np.array(ang_m), (R | F).astype(np.uint8) * 255], -1)
Image.fromarray(lots).save(TEX + "city_lots.png", optimize=True)

# ── the light map: street lamps + car-park poles + plaza lights ──
for cz in np.arange(-H + 40, H - 40, cell):
    for cx in np.arange(-H + 40, H - 40, cell):
        x, z = cx + cell / 2 + rng.uniform(-6, 6), cz + cell / 2 + rng.uniform(-6, 6)
        i, j = px(x, z, M); t = types[int(j), int(i)]
        if t == 85 or (t == 0 and rng.random() < 0.8) or (t == 255 and rng.random() < 0.35): LOTL.append((x, z))
for x, z in [(-20, 22), (20, 22), (-20, 40), (20, 40), (0, 46), (-26, 0), (26, 0), (0, 19)]: LOTL.append((x, z))
N = 2048; mpp = 2 * H / N
light = np.zeros((N, N), np.float32); halo = np.zeros((N, N), np.float32)
for (x, z) in lamps + LOTL:
    if abs(x) > H - 30 or abs(z) > H - 30: continue
    cx, cz = px(x, z, N); cx, cz = int(cx), int(cz)
    light[cz-k:cz+k+1, cx-k:cx+k+1] += core; halo[cz-k:cz+k+1, cx-k:cx+k+1] += soft
img = np.stack([np.clip(light / 1.6, 0, 1) ** 0.8 * 255, np.clip(halo / 2.2, 0, 1) ** 0.8 * 255, np.zeros_like(light)], -1).astype(np.uint8)
Image.fromarray(img).save(TEX + "city_light.png", optimize=True)
# ── parked cars in the parking cells (rows of 2.6 × 5.4 m stalls along the block's street heading) ──
cars = []
amap = np.array(ang_m)
def free(x, z, rad=2.8):
    i, j = px(x, z, M)
    i0, i1, j0, j1 = int(i - rad / mm), int(i + rad / mm) + 1, int(j - rad / mm), int(j + rad / mm) + 1
    if i0 < 0 or j0 < 0 or i1 >= M or j1 >= M: return False
    return not (R[j0:j1, i0:i1].any() or F[j0:j1, i0:i1].any())
for cz in np.arange(-H + 40, H - 40, cell):
    for cx in np.arange(-H + 40, H - 40, cell):
        ccx, ccz = cx + cell / 2, cz + cell / 2
        i, j = px(ccx, ccz, M)
        if types[int(j), int(i)] != 85: continue
        if math.hypot(ccx, ccz) > 1350: continue
        a = amap[int(j), int(i)] / 255 * math.pi
        ux, uz = math.cos(a), math.sin(a); vx, vz = -uz, ux
        for row in (-1, 0, 1):
            for k2 in range(-5, 6):
                x = ccx + ux * k2 * 2.6 + vx * row * 6.2; z = ccz + uz * k2 * 2.6 + vz * row * 6.2
                if rng.random() < 0.28: continue
                if not free(x, z): continue
                cars.append([round(x, 2), round(z, 2), round(a + math.pi / 2 + (math.pi if rng.random() < 0.5 else 0), 3), rng.randrange(6)])
print("cars", len(cars))

# ── trees: along the avenues' and streets' sidewalks (between the lamps), and scattered in the parks ──
trees = []
for r in roads:
    if r["c"] == 0 or "at" not in r: continue
    W = WID[r["c"]] / 2 + SIDE * 0.62
    for side in (-1, 1):
        s = 8.0 + (0 if side > 0 else 5.0)
        while s < r["cum"][-1]:
            x, z, dx, dz = r["at"](s); nx, nz = -dz, dx
            tx, tz = x + nx * W * side, z + nz * W * side
            if math.hypot(tx, tz) < 1450 and rng.random() < 0.8:
                i, j = px(tx, tz, M)
                if 0 <= i < M and 0 <= j < M and not F[int(j), int(i)]:
                    trees.append([round(tx, 2), round(tz, 2), round(rng.uniform(2.2, 3.4), 2), round(rng.uniform(6.5, 9.5), 2)])
            s += rng.uniform(10, 13)
for cz in np.arange(-H + 40, H - 40, 6.0):
    for cx in np.arange(-H + 40, H - 40, 6.0):
        x, z = cx + rng.uniform(-2.5, 2.5), cz + rng.uniform(-2.5, 2.5)
        if math.hypot(x, z) > 1400: continue
        i, j = px(x, z, M)
        t = types[int(j), int(i)]
        if t == 255 and rng.random() < 0.55 and free(x, z, 3.0):
            trees.append([round(x, 2), round(z, 2), round(rng.uniform(2.8, 4.6), 2), round(rng.uniform(7, 13), 2)])
        elif t == 170 and rng.random() < 0.05 and free(x, z, 3.0):
            trees.append([round(x, 2), round(z, 2), round(rng.uniform(2.5, 4), 2), round(rng.uniform(6, 10), 2)])
print("trees", len(trees))

# ── architecture: setbacks and crowns on the towers, rooftop plant, tanks, masts ──
sets, crowns, hvac, tanks, masts = [], [], [], [], []
for b in bld:
    x, z, w, d, h, ang, style, seed = b
    rr = random.Random(seed)
    top = h; tw, td = w, d
    if h > 55:
        k1 = rr.uniform(0.62, 0.8); h1 = h * rr.uniform(0.16, 0.3)
        sets.append([x, z, round(w * k1, 2), round(d * k1, 2), round(h1, 2), ang, style, (seed * 7) % 999983, round(h, 2)])
        top = h + h1; tw, td = w * k1, d * k1
        if h > 110 and rr.random() < 0.7:
            k2 = rr.uniform(0.6, 0.78); h2 = h * rr.uniform(0.1, 0.18)
            sets.append([x, z, round(tw * k2, 2), round(td * k2, 2), round(h2, 2), ang, style, (seed * 13) % 999983, round(top, 2)])
            top += h2; tw, td = tw * k2, td * k2
        if rr.random() < (0.55 if h > 100 else 0.25):
            crowns.append([x, z, round(min(tw, td) * 0.98, 2), round(min(tw, td) * rr.uniform(0.6, 1.3), 2), ang, round(top, 2), rr.randrange(2)])
            masts.append([x, round(top + min(tw, td) * 1.0, 2), z, round(rr.uniform(6, 14), 2)]) if rr.random() < 0.5 else None
            continue
        if rr.random() < 0.6: masts.append([x + rr.uniform(-0.25, 0.25) * tw, round(top, 2), z + rr.uniform(-0.25, 0.25) * td, round(rr.uniform(8, 22), 2)])
    ca, sa = math.cos(-ang), math.sin(-ang)
    n = 1 + int(tw * td / 220) if tw * td > 60 else 0
    for _ in range(min(n, 5)):
        u, v = rr.uniform(-0.32, 0.32) * tw, rr.uniform(-0.32, 0.32) * td
        hvac.append([round(x + u * ca + v * sa, 2), round(top, 2), round(z - u * sa + v * ca, 2), round(rr.uniform(2, 5.5), 2), round(rr.uniform(1.2, 2.6), 2), round(rr.uniform(2, 4.5), 2), ang])
    if 12 < h < 50 and rr.random() < 0.18:
        u, v = rr.uniform(-0.25, 0.25) * tw, rr.uniform(-0.25, 0.25) * td
        tanks.append([round(x + u * ca + v * sa, 2), round(top, 2), round(z - u * sa + v * ca, 2), round(rr.uniform(1.6, 2.6), 2), round(rr.uniform(3, 4.5), 2)])
print("sets", len(sets), "crowns", len(crowns), "hvac", len(hvac), "tanks", len(tanks), "masts", len(masts))
json.dump({"sets": sets, "crowns": crowns, "hvac": hvac, "tanks": tanks, "masts": masts, "cars": cars, "trees": trees}, open(SRC + "meq_bldx.json", "w"), separators=(",", ":"))
