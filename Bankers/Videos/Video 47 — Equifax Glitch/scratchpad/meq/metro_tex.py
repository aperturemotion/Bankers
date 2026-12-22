import numpy as np, json, math
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
OUT = "/dev/shm/m47/MAP/public/tex/map"; D = "/dev/shm/m47/dl"
pv = json.load(open("pivot.json")); LAT0, LON0, HALF = pv["lat0"], pv["lon0"], pv["half"]
raw = Image.open(D + "/metro_lum_raw.png")
# roads: a sharp core + a soft halo (street lights bleed into the air), 8192
core = np.array(raw).astype(np.float32) / 255
halo = np.array(raw.filter(ImageFilter.GaussianBlur(3))).astype(np.float32) / 255
r = np.clip(core * 0.85 + halo * 0.9, 0, 1)
Image.fromarray((r ** 0.85 * 255).astype(np.uint8)).save(OUT + "/metro_roads.jpg", quality=88)
# Black Marble glow resampled into the local square (2048)
bm = np.array(Image.open(D + "/bm_metro.png").convert("RGB")).astype(np.float32)
L = np.clip(bm[..., 0] - 0.55 * bm[..., 2] - 4, 0, None) / 200
N = 2048; c = (np.arange(N) + 0.5) / N * 2 * HALF - HALF
X, Z = np.meshgrid(c, c)
lat = LAT0 - Z / 110950.0; lon = LON0 + X / (111320.0 * math.cos(math.radians(LAT0)))
# bm_metro bbox 33.25..34.33, -84.98..-83.79, 2048 x 2048
u = (lon + 84.98) / (84.98 - 83.79) * 2048; v = (34.33 - lat) / (34.33 - 33.25) * 2048
ok = (u >= 0) & (u < 2047) & (v >= 0) & (v < 2047)
s = np.zeros((N, N), np.float32); s[ok] = L[v[ok].astype(int), u[ok].astype(int)]
s = np.array(Image.fromarray((np.clip(s, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5)))
Image.fromarray(s).save(OUT + "/metro_bm.jpg", quality=90)
Image.fromarray((r[::8, ::8] * 255).astype(np.uint8)).save("/dev/shm/m47/MAP/out/ref/chk_roads.png")
Image.fromarray(s[::2, ::2]).save("/dev/shm/m47/MAP/out/ref/chk_bm.png")
print("ok")
