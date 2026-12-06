# fine.py f0 f1 out.png : 1-ms envelopes of side/mid in several bands + waveform, cut markers, px per frame 40
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
f0, f1, outp = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]; PXF = int(sys.argv[4]) if len(sys.argv) > 4 else 36
SR, au = load(); a0 = int(f0 / FPS * SR); a1 = int((f1 + 1) / FPS * SR)
pad = 4800; seg = au[max(0, a0 - pad):a1 + pad]
mid = (seg[:, 0] + seg[:, 1]) / 2; side = (seg[:, 0] - seg[:, 1]) / 2
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x))
H = 48
def env(y): n = len(y) // H; return 10 * np.log10((y[:n * H].reshape(n, H) ** 2).mean(1) + 1e-12)
cur = [("S 2-16k", side, 2000, 16000, (180, 120, 255)), ("M 2-16k", mid, 2000, 16000, (230, 230, 230)), ("S 200-2k", side, 200, 2000, (255, 90, 200)), ("M 25-120", mid, 25, 120, (255, 200, 0)), ("S 25-200", side, 25, 200, (0, 220, 120))]
rows = cuts(); N = f1 - f0 + 1; W = 70 + N * PXF; HH = 360
img = Image.new("RGB", (W, HH + 40), (14, 14, 18)); d = ImageDraw.Draw(img); font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 10)
off = (a0 - max(0, a0 - pad)) // H
vmin, vmax = -80, -5
for k, (nm, x, lo, hi, c) in enumerate(cur):
    e = env(bp(x, lo, hi))[off: off + int((a1 - a0) / H)]
    pts = [(70 + i * PXF * H / (SR / FPS), 20 + HH - (np.clip(v, vmin, vmax) - vmin) / (vmax - vmin) * HH) for i, v in enumerate(e)]
    d.line(pts, fill=c, width=1); d.text((2, 20 + 12 * k), nm, fill=c, font=font)
for f in range(f0, f1 + 1):
    x = 70 + (f - f0) * PXF; R = rows[f]
    cc = (60, 60, 60)
    if float(R["negcorr"]) < -0.5: cc = (0, 200, 255)
    elif float(R["diff"]) > 25: cc = (255, 50, 50)
    d.line([(x, 14), (x, HH + 20)], fill=cc, width=1 if cc == (60, 60, 60) else 2)
    lum = int(float(R["luma"])); d.rectangle([x + 1, 2, x + PXF - 1, 12], fill=(lum, lum, lum))
    if f % 2 == 0: d.text((x + 2, HH + 24), str(f), fill=(255, 255, 0), font=font)
for db in range(-80, 0, 10):
    y = 20 + HH - (db - vmin) / (vmax - vmin) * HH; d.text((44, y - 5), str(db), fill=(100, 100, 100), font=font)
img.save(outp); print(img.size)
