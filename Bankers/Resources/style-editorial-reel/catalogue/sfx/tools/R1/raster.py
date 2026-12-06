# beat raster: rows = beats, columns = 5-ms hops within a beat (starting 1/4 beat before the grid point)
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
E = np.load(S + "/sfx/R1/tools/env5ms.npz"); rows = cuts()
P, PH = 19.855, 10.8; dt = 0.005
bands = [("m25-60", "m_s1"), ("m60-120", "m_s2"), ("m120-400", "m_lo"), ("s60-120", "s_s2"), ("s120-400", "s_lo"), ("s300-3k", "s_v"), ("s4-9k", "s_hi"), ("s9-18k", "s_air"), ("m9-18k", "m_air")]
BW = int(round(P / FPS / dt)) + 1  # hops per beat
RH = 5
nb = int((1741 - PH) / P) + 2
img = Image.new("RGB", (60 + (BW + 6) * (len(bands) + 1), 30 + RH * (nb + 1)), (10, 10, 12)); d = ImageDraw.Draw(img)
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 10)
def col(v):
    v = np.clip(v, 0, 1)
    return (int(255 * min(1, max(0, v * 3 - 1.2))), int(255 * min(1, max(0, v * 2 - 0.4))), int(255 * min(1, v * 1.6)))
for bi, (name, key) in enumerate(bands):
    v = E[key]; lo, hi = np.percentile(v, [30, 99.5])
    x0 = 60 + bi * (BW + 6); d.text((x0, 2), name, fill="white", font=font)
    A = np.zeros((nb, BW, 3), np.uint8)
    for n in range(-1, nb - 1):
        t0 = (PH + (n - 0.25) * P) / FPS
        for j in range(BW):
            k = int(t0 / dt) + j
            if 0 <= k < len(v): A[n + 1, j] = col((v[k] - lo) / (hi - lo))
    img.paste(Image.fromarray(A).resize((BW, RH * nb), Image.NEAREST), (x0, 20))
# picture events column
x0 = 60 + len(bands) * (BW + 6); d.text((x0, 2), "picture", fill="white", font=font)
for n in range(-1, nb - 1):
    for j in range(BW):
        t = (PH + (n - 0.25) * P) / FPS + j * dt; f = int(t * FPS)
        if 0 <= f < len(rows):
            R = rows[f]; c = (int(float(R["R"])), int(float(R["G"])), int(float(R["B"])))
            if float(R["negcorr"]) < -0.5: c = (0, 255, 255)
            elif float(R["diff"]) > 25: c = (255, 40, 40)
            d.line([(x0 + j, 20 + (n + 1) * RH), (x0 + j, 20 + (n + 1) * RH + RH - 2)], fill=c)
for n in range(-1, nb - 1):
    if n % 4 == 0: d.text((2, 20 + (n + 1) * RH - 3), f"b{n} f{PH+n*P:.0f}", fill=(200, 200, 0), font=font)
for bi in range(len(bands) + 1):
    x = 60 + bi * (BW + 6) + int(0.25 * P / FPS / dt); d.line([(x, 14), (x, 19)], fill=(255, 0, 255))
img.save(S + "/sfx/R1/z/raster.png"); print(img.size, BW)
