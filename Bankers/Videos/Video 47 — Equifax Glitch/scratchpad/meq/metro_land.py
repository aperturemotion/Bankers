# V47 hook (integrator note B5): the metro map's land — public/tex/map/metro_land.png (2048², ±60 km, 58.6 m/px)
#   R: moonlit hillshade from AWS Terrarium z11 elevation (128 = flat), G: water (TIGER 2023 AREAWATER: the Chattahoochee, Lake Lanier,
#   Allatoona, every pond), B: woodland density (where the street grid thins out: Georgia's suburbs are mostly forest)
import sys, glob, json, math, zipfile, io, os
sys.path.insert(0, "/dev/shm/m47/pylib")
import shapefile, numpy as np
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS = None
D = "/dev/shm/m47/dl"; OUT = "/dev/shm/m47/MAP/public/tex/map"
pv = json.load(open("/dev/shm/m47/MAP/scratchpad/meq/pivot.json")); LAT0, LON0, HALF = pv["lat0"], pv["lon0"], pv["half"]
R = 6371000.0
def nvec(lat, lon):
    la, lo = np.radians(lat), np.radians(lon); return np.stack([np.cos(la)*np.cos(lo), np.cos(la)*np.sin(lo), np.sin(la)], -1)
u0 = nvec(LAT0, LON0); lo0 = math.radians(LON0); e = np.array([-math.sin(lo0), math.cos(lo0), 0]); nn = np.cross(u0, e)
def loc(lat, lon):
    v = R*nvec(lat, lon) - R*u0; return np.stack([v@e, -(v@nn)], -1)
N = 2048
c = (np.arange(N) + 0.5) / N * 2 * HALF - HALF
X, Z = np.meshgrid(c, c)
lat = LAT0 - Z / 110950.0; lon = LON0 + X / (111320.0 * math.cos(math.radians(LAT0)))
# ── elevation mosaic ──
x0, y0, x1, y1 = map(int, open(D + "/t11/list.txt").read().split())
z = 11; n = 2 ** z
mos = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
for tx in range(x0, x1 + 1):
    for ty in range(y0, y1 + 1):
        a = np.array(Image.open(f"{D}/t11/{tx}_{ty}.png").convert("RGB")).astype(np.float32)
        mos[(ty - y0) * 256:(ty - y0 + 1) * 256, (tx - x0) * 256:(tx - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
gx = ((lon + 180) / 360 * n - x0) * 256
gy = ((1 - np.log(np.tan(np.radians(lat)) + 1 / np.cos(np.radians(lat))) / math.pi) / 2 * n - y0) * 256
ix = np.clip(gx.astype(int), 0, mos.shape[1] - 2); iy = np.clip(gy.astype(int), 0, mos.shape[0] - 2)
fx = gx - ix; fy = gy - iy
el = (mos[iy, ix] * (1 - fx) * (1 - fy) + mos[iy, ix + 1] * fx * (1 - fy) + mos[iy + 1, ix] * (1 - fx) * fy + mos[iy + 1, ix + 1] * fx * fy)
el = el.astype(np.float32)
mpp = 2 * HALF / N
dzdx = np.gradient(el, axis=1) / mpp; dzdz = np.gradient(el, axis=0) / mpp
ex = 3.0   # vertical exaggeration (the Piedmont is gentle)
nx, ny, nz = -dzdx * ex, np.ones_like(el), -dzdz * ex
l = np.sqrt(nx**2 + ny**2 + nz**2); nx, ny, nz = nx / l, ny / l, nz / l
moon = np.array([-0.62, 0.42, 0.18]); moon /= np.linalg.norm(moon)
hs = nx * moon[0] + ny * moon[1] + nz * moon[2]
flat = moon[1]
hsR = np.clip(128 + (hs - flat) * 420, 0, 255)
print("elev", el.min(), el.max())
# ── water ──
W4 = 4096; wimg = Image.new("L", (W4, W4), 0); dw = ImageDraw.Draw(wimg)
cnt = 0
for zf in sorted(glob.glob(D + "/water/aw_*.zip")):
    try:
        zp = zipfile.ZipFile(zf)
    except Exception:
        continue
    names = zp.namelist(); base = [x for x in names if x.endswith(".shp")][0][:-4]
    r = shapefile.Reader(shp=io.BytesIO(zp.read(base + ".shp")), dbf=io.BytesIO(zp.read(base + ".dbf")), shx=io.BytesIO(zp.read(base + ".shx")))
    for sh in r.shapes():
        pts = np.array(sh.points)
        if len(pts) < 3: continue
        q = loc(pts[:, 1], pts[:, 0])
        if np.abs(q).min(axis=0).max() > HALF: continue
        parts = list(sh.parts) + [len(pts)]
        for i in range(len(parts) - 1):
            seg = q[parts[i]:parts[i + 1]]
            pp = [((x + HALF) / (2 * HALF) * W4, (zz + HALF) / (2 * HALF) * W4) for x, zz in seg]
            if len(pp) >= 3: dw.polygon(pp, fill=255 if i == 0 else 0); cnt += 1
print("water polys", cnt)
water = np.array(wimg.resize((N, N), Image.BILINEAR)).astype(np.float32)
# ── woodland: where the street grid is thin ──
rd = Image.open(OUT + "/metro_roads.jpg").convert("L").resize((N, N), Image.BILINEAR)
dens = np.array(rd.filter(ImageFilter.GaussianBlur(5))).astype(np.float32) / 255
wood = np.clip(1.0 - dens * 4.5, 0, 1) * (1 - water / 255)
out = np.stack([hsR, water, wood * 255], -1).astype(np.uint8)
Image.fromarray(out).save(OUT + "/metro_land.png", optimize=True)
Image.fromarray(out[::4, ::4]).save("/dev/shm/m47/MAP/out/ref/chk_land.png")
print("ok")
