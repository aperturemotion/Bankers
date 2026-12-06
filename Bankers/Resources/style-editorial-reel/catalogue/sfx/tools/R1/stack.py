# stack.py band_lo band_hi pre post out.png f1 f2 ... : stacked L (red) / R (cyan) / M (white) envelopes (2.5 ms) around given frames
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
lo, hi, pre, post, outp = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
fr = [float(x) for x in sys.argv[6:]]
SR, au = load()
def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * ((f >= lo) & (f < hi)), len(x)).astype(np.float32)
W = 120
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 10)
PXF = 60; RH = 70; Wd = 60 + int((pre + post) * PXF)
img = Image.new("RGB", (Wd, RH * len(fr) + 20), (12, 12, 16)); d = ImageDraw.Draw(img)
for r, f in enumerate(fr):
    a = int((f - pre) / FPS * SR) - 24000; b = int((f + post) / FPS * SR) + 24000
    seg = au[max(0, a):b]; Lh, Rh = bp(seg[:, 0], lo, hi), bp(seg[:, 1], lo, hi); M = (Lh + Rh) / 2; Sd = (Lh - Rh) / 2
    s0 = int((f - pre) / FPS * SR) - max(0, a); n = int((pre + post) / FPS * SR) // W
    def e(x): return 10 * np.log10((x[s0:s0 + n * W].reshape(n, W) ** 2).mean(1) + 1e-12)
    y0 = 10 + r * RH
    for x, c in ((e(M), (200, 200, 200)), (e(Lh), (255, 80, 80)), (e(Rh), (0, 220, 255)), (e(Sd), (255, 200, 0))):
        pts = [(60 + i * W / SR * FPS * PXF, y0 + RH - 4 - (np.clip(v, -80, -10) + 80) / 70 * (RH - 8)) for i, v in enumerate(x)]
        d.line(pts, fill=c, width=1)
    for k in range(int(-pre), int(post) + 1):
        x = 60 + (k + pre) * PXF; d.line([(x, y0), (x, y0 + RH - 2)], fill=(80, 80, 0) if k else (255, 0, 255))
    d.text((2, y0 + 2), f"f{f:g}", fill="white", font=font)
d.text((60, RH * len(fr) + 6), f"{lo:g}-{hi:g} Hz  L red, R cyan, M grey, S yellow; -80..-10 dB; ticks = frames; magenta = given frame", fill="white", font=font)
img.save(outp); print(img.size)
