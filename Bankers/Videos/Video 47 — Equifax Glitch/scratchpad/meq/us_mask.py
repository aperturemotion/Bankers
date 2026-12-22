# V47 hook (integrator note C7): public/tex/map/us_mask.png — the United States (Natural Earth 10m admin-0, public domain) in the
# us_lights bbox (lat 18–56, lon −135…−55), 2048 × 973, so the red stays inside the US and Canada/Mexico keep their warm lights
import sys, zipfile, io
sys.path.insert(0, "/dev/shm/m47/pylib")
import shapefile
from PIL import Image, ImageDraw, ImageFilter
zp = zipfile.ZipFile("/dev/shm/m47/dl/ne/admin0.zip"); b = "ne_10m_admin_0_countries"
r = shapefile.Reader(shp=io.BytesIO(zp.read(b + ".shp")), dbf=io.BytesIO(zp.read(b + ".dbf")), shx=io.BytesIO(zp.read(b + ".shx")))
W, H = 2048, 973
im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im)
for sr in r.iterShapeRecords():
    if sr.record["ADM0_A3"] != "USA": continue
    pts = sr.shape.points; parts = list(sr.shape.parts) + [len(pts)]
    for i in range(len(parts) - 1):
        seg = [((lo + 135) / 80 * W, (56 - la) / 38 * H) for lo, la in pts[parts[i]:parts[i + 1]]]
        if len(seg) >= 3: d.polygon(seg, fill=255)
im = im.filter(ImageFilter.GaussianBlur(1.2))
im.save("/dev/shm/m47/MAP/public/tex/map/us_mask.png", optimize=True); im.resize((512, 243)).save("/dev/shm/m47/MAP/out/ref/chk_us.png"); print("ok")
