# V47 hook: NASA Black Marble (GIBS VIIRS_Black_Marble) + AWS Terrarium elevation → the earth shader's textures
import numpy as np, math, os
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
D = "/dev/shm/m47/dl"; OUT = "/dev/shm/m47/MAP/public/tex/map"; os.makedirs(OUT, exist_ok=True)
def lights_of(a):
    a = a[..., :3].astype(np.float32)
    L = np.clip(a[..., 0] - 0.55 * a[..., 2] - 4.0, 0, None) / 200.0
    return np.clip(L, 0, 1)
def base_of(a):
    a = a[..., :3].astype(np.float32); return np.clip(a[..., 2] / 90.0, 0, 1)   # the moonlit land/ocean shade (blue channel, lights excluded mostly)
def terr(z, lat, lon):
    n = 2 ** z; x = (lon + 180) / 360 * n
    la = np.radians(np.clip(lat, -85, 85)); y = (1 - np.log(np.tan(la) + 1 / np.cos(la)) / math.pi) / 2 * n
    tx, ty = np.floor(x).astype(int), np.floor(y).astype(int); px = ((x - tx) * 256).astype(int).clip(0, 255); py = ((y - ty) * 256).astype(int).clip(0, 255)
    out = np.zeros(lat.shape, np.float32); cache = {}
    for (i, j) in set(zip(tx.ravel().tolist(), ty.ravel().tolist())):
        f = f"{D}/terr/{z}_{i}_{j}.png"
        if not os.path.exists(f) or os.path.getsize(f) < 100: continue
        t = np.array(Image.open(f).convert("RGB")).astype(np.float32); h = t[..., 0] * 256 + t[..., 1] + t[..., 2] / 256 - 32768
        m = (tx == i) & (ty == j); out[m] = h[py[m], px[m]]
    return out
def land_tex(bm, W, H, lat1, lat0, lon0, lon1, z, name):
    lat = np.linspace(lat1, lat0, H)[:, None] * np.ones((1, W)); lon = np.ones((H, 1)) * np.linspace(lon0, lon1, W)[None, :]
    h = terr(z, lat, lon)
    from PIL import ImageFilter, ImageDraw
    import sys; sys.path.insert(0, "/dev/shm/m47/pylib"); import shapefile
    bimg = Image.fromarray(bm[..., 2]).resize((W, H), Image.BILINEAR).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(2))
    base = np.array(bimg).astype(np.float32) / 90.0
    lk = Image.new("L", (W, H), 0); dr = ImageDraw.Draw(lk)
    for sh in shapefile.Reader(D + "/tiger/ne_10m_lakes.shp").shapes():
        pts = sh.points; parts = list(sh.parts) + [len(pts)]
        for a, b in zip(parts[:-1], parts[1:]):
            P = [((x - lon0) / (lon1 - lon0) * W, (lat1 - y) / (lat1 - lat0) * H) for x, y in pts[a:b]]
            if len(P) > 2: dr.polygon(P, fill=255)
    water = np.maximum((h <= 0.5).astype(np.float32), np.array(lk).astype(np.float32) / 255)
    elev = np.clip(h / 4500.0, 0, 1) ** 0.6   # land height, compressed
    rgb = np.stack([elev * 255, np.clip(base, 0, 1) * 255, water * 255], -1).astype(np.uint8)
    Image.fromarray(rgb, "RGB").save(f"{OUT}/{name}_land.png", optimize=True)
    print(name, "land", rgb.shape, "water frac", water.mean())
us = np.array(Image.open(f"{D}/bm_us.png").convert("RGB"))
Image.fromarray((lights_of(us) ** 0.8 * 255).astype(np.uint8)).save(f"{OUT}/us_lights.jpg", quality=90)
land_tex(us, 4096, 1946, 56, 18, -135, -55, 6, "us")
g = np.array(Image.open(f"{D}/bm_glob.png").convert("RGB"))
Image.fromarray((lights_of(g) ** 0.8 * 255).astype(np.uint8)).save(f"{OUT}/glob_lights.jpg", quality=88)
land_tex(g, 2048, 1024, 90, -90, -180, 180, 3, "glob")
rg = np.array(Image.open(f"{D}/bm_reg.png").convert("RGB"))
Image.fromarray((lights_of(rg) ** 0.8 * 255).astype(np.uint8)).save(f"{OUT}/reg_lights.jpg", quality=92)
print("done")
