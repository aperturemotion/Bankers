# V47 hook (builder MAP): TIGER roads → local metres around the Equifax tower pivot; network distance from the tower; downtown JSON + metro rasters
import sys, glob, json, math, heapq
sys.path.insert(0, "/dev/shm/m47/pylib")
import shapefile, numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = "/dev/shm/m47/dl/tiger"; OUT = "/dev/shm/m47/MAP/public/tex/map"; import os; os.makedirs(OUT, exist_ok=True)
R = 6371000.0
LAT0, LON0 = float(sys.argv[1]) if len(sys.argv) > 1 else 33.7905, float(sys.argv[2]) if len(sys.argv) > 2 else -84.38825
def nvec(lat, lon):
    la, lo = np.radians(lat), np.radians(lon); return np.stack([np.cos(la)*np.cos(lo), np.cos(la)*np.sin(lo), np.sin(la)], -1)
u0 = nvec(LAT0, LON0); lo0 = math.radians(LON0); e = np.array([-math.sin(lo0), math.cos(lo0), 0]); nn = np.cross(u0, e)
def loc(lat, lon):   # → x east, z south (metres on the tangent plane)
    v = R*nvec(lat, lon) - R*u0; return np.stack([v@e, -(v@nn)], -1)
CLS = {"S1100": 0, "S1200": 1, "S1400": 2, "S1630": 1, "S1640": 2}   # interstate, arterial (incl. ramps), local
lines = []   # (cls, pts[n,2], name)
for f in sorted(glob.glob(D + "/tl_2023_13*_roads.shp")) + [D + "/tl_2023_us_primaryroads.shp"]:
    r = shapefile.Reader(f)
    prim = "primaryroads" in f
    for sr in r.iterShapeRecords():
        m = sr.record["MTFCC"]
        if m not in CLS: continue
        p = np.array(sr.shape.points)
        if prim:   # the national file: only what lies outside the 17 metro counties' reach (within 200 km)
            if np.abs(p[:, 1] - LAT0).min() > 1.8 or np.abs(p[:, 0] - LON0).min() > 2.2: continue
        q = loc(p[:, 1], p[:, 0])
        lines.append((CLS[m], q, sr.record["FULLNAME"] or "", prim))
print("lines", len(lines))
# ── graph + Dijkstra from the tower's front kerb ──
key = lambda p: (round(p[0] / 2), round(p[1] / 2))
adj = {}
for c, q, nm, prim in lines:
    w = 1.0 if c == 0 else 1.0
    for i in range(len(q) - 1):
        a, b = key(q[i]), key(q[i+1]); d = float(np.hypot(*(q[i+1] - q[i])))
        adj.setdefault(a, []).append((b, d)); adj.setdefault(b, []).append((a, d))
nodes = list(adj.keys()); arr = np.array(nodes, float) * 2
start = nodes[int(np.argmin(np.hypot(arr[:, 0] - 0, arr[:, 1] - 40)))]
dist = {start: 0.0}; pq = [(0.0, start)]
while pq:
    d, u = heapq.heappop(pq)
    if d > dist.get(u, 1e18): continue
    for v, w in adj[u]:
        nd = d + w
        if nd < dist.get(v, 1e18): dist[v] = nd; heapq.heappush(pq, (nd, v))
print("reached", len(dist), "of", len(nodes), "start", start)
def dof(p):
    k = key(p); return dist.get(k, None)
# ── downtown JSON: roads within 1600 m, with per-vertex network distance ──
RD = 1700
dt = []
for c, q, nm, prim in lines:
    if prim: continue
    if np.abs(q).max(axis=1).min() > RD: continue
    ds = [dof(p) for p in q]
    if any(x is None for x in ds):
        ds = [float(np.hypot(*p)) * 1.35 for p in q]
    dt.append({"c": c, "n": nm, "p": [[round(float(a), 2), round(float(b), 2)] for a, b in q], "d": [round(x, 1) for x in ds]})
json.dump(dt, open("/dev/shm/m47/MAP/scratchpad/meq/downtown_roads.json", "w"))
print("downtown roads", len(dt))
# ── metro rasters: ±HALF metres, lights (8192) and network distance (4096) ──
HALF = 60000.0
def rast(N, draw_fn, mode, bg):
    im = Image.new(mode, (N, N), bg); dr = ImageDraw.Draw(im); draw_fn(dr, N); return im
def px(q, N): return [((x + HALF) / (2*HALF) * N, (z + HALF) / (2*HALF) * N) for x, z in q]
NL = 8192
WID = {0: 5, 1: 2, 2: 1}; LUM = {0: 255, 1: 200, 2: 120}
def dl(dr, N):
    for c in (2, 1, 0):
        for cc, q, nm, prim in lines:
            if cc != c: continue
            if np.abs(q).min(axis=0).max() > HALF: continue
            dr.line(px(q, N), fill=LUM[c], width=WID[c])
lum = rast(NL, dl, "L", 0)
lum.save("/dev/shm/m47/dl/metro_lum_raw.png")
ND = 4096
def dd(dr, N):
    for c in (2, 1, 0):
        for cc, q, nm, prim in lines:
            if cc != c: continue
            if np.abs(q).min(axis=0).max() > HALF: continue
            ds = [dof(p) for p in q]
            if any(x is None for x in ds): ds = [float(np.hypot(*p)) * 1.35 for p in q]
            P = px(q, N)
            for i in range(len(P) - 1):
                v = int(min(65000, (ds[i] + ds[i+1]) / 2 / 2.0))
                dr.line([P[i], P[i+1]], fill=v, width=3 if c == 0 else 2)
dim = rast(ND, dd, "I", 65535)
a = np.array(dim, dtype=np.int64)
# dilate the road distances into their surroundings (so the glow around a lit street flips with it): repeated min filter
im = Image.fromarray(a.astype(np.int32), "I")
for k in range(3): im = im.filter(ImageFilter.MinFilter(5))
a = np.array(im, dtype=np.int64)
# where still empty: euclidean × 1.35 (2-m units)
yy, xx = np.mgrid[0:ND, 0:ND]; eu = np.hypot((xx + 0.5) / ND * 2*HALF - HALF, (yy + 0.5) / ND * 2*HALF - HALF) * 1.35 / 2.0
a = np.where(a >= 65535, eu, a).clip(0, 65535).astype(np.uint32)
rgb = np.stack([(a >> 8) & 255, a & 255, np.zeros_like(a)], -1).astype(np.uint8)
Image.fromarray(rgb, "RGB").save(OUT + "/metro_dist.png", optimize=True)
json.dump({"lat0": LAT0, "lon0": LON0, "half": HALF, "start": list(start)}, open("/dev/shm/m47/MAP/scratchpad/meq/pivot.json", "w"))
print("ok")
