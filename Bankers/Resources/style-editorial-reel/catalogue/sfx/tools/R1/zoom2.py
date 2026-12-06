# zoom2.py f0 f1 out.png  -- thumbnails, MID low (25-600, nfft4096), MID full, SIDE full, 5-ms band curves, beat grid
import sys, subprocess, numpy as np, csv
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
f0, f1, outp = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
N = f1 - f0 + 1; PXF = int(sys.argv[4]) if len(sys.argv) > 4 else 20
P, PH = 19.855, 10.8
raw = subprocess.run(["/home/user/ffbin/ffmpeg", "-v", "error", "-i", S + "/ref2/R1.mp4", "-vf", f"select='between(n\\,{f0}\\,{f1})',scale=64:36,format=rgb24", "-vsync", "0", "-f", "rawvideo", "-"], capture_output=True).stdout
th = np.frombuffer(raw, np.uint8).reshape(-1, 36, 64, 3)
SR, au = load(); a0 = int(max(0, (f0 - 1) / FPS) * SR); a1 = int((f1 + 2) / FPS * SR)
seg = au[a0:a1]; mid = (seg[:, 0] + seg[:, 1]) / 2; side = (seg[:, 0] - seg[:, 1]) / 2
HOP = 80
def lb(P_, nfft, lo, hi, nb):
    fr = np.fft.rfftfreq(nfft, 1 / SR); ed = np.geomspace(lo, hi, nb + 1); o = np.zeros((P_.shape[0], nb), np.float32)
    for k in range(nb):
        m = (fr >= ed[k]) & (fr < ed[k + 1])
        o[:, k] = P_[:, m].mean(1) if m.any() else P_[:, np.argmin(abs(fr - (ed[k] + ed[k + 1]) / 2))]
    return 10 * np.log10(o + 1e-12)
specs = [("MID 25-600", lb(stft(mid, 4096, HOP), 4096, 25, 600, 110), 150, (25, 600), (40, 60, 100, 200, 400)),
         ("MID 300-16k", lb(stft(mid, 1024, HOP), 1024, 300, 16000, 90), 110, (300, 16000), (1000, 3000, 8000)),
         ("SIDE 40-16k", lb(stft(side, 1024, HOP), 1024, 40, 16000, 110), 130, (40, 16000), (100, 300, 1000, 3000, 8000))]
GL = {"MID 25-600": None}
def col(v):
    v = np.clip(v, 0, 1)[..., None]
    return (np.concatenate([np.clip(v * 3 - 1.2, 0, 1), np.clip(v * 2 - 0.4, 0, 1), np.clip(v * 1.6, 0, 1)], -1) * 255).astype(np.uint8)
E = np.load(S + "/sfx/R1/tools/env5ms.npz")
rows = cuts()
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 10)
W = 64 + N * PXF; TH = max(24, PXF * 9 // 16 + 4); yS = TH + 14
H = yS + sum(s[2] + 3 for s in specs) + 10 + 150 + 16
img = Image.new("RGB", (W, H), (16, 16, 20)); d = ImageDraw.Draw(img)
for i in range(min(N, len(th))):
    img.paste(Image.fromarray(th[i]).resize((PXF - 1, TH - 2)), (64 + i * PXF, 1))
    f = f0 + i; R = rows[f]
    if float(R["diff"]) > 25 or float(R["negcorr"]) < -0.5:
        d.rectangle([64 + i * PXF, TH, 64 + i * PXF + 2, TH + 4], fill=(0, 255, 255) if float(R["negcorr"]) < -0.5 else (255, 60, 60))
    if f % 5 == 0: d.text((64 + i * PXF + 1, TH + 2), str(f), fill=(255, 255, 0) if f % 10 == 0 else (150, 150, 150), font=font)
y = yS
def xof(fr_): return 64 + (fr_ - f0) * PXF
for name, L, hh, (lo, hi), ticks in specs:
    cols = []
    for i in range(N * PXF):
        t = (f0 + (i + 0.5) / PXF) / FPS; k = int(round((t - a0 / SR) * SR / HOP)); cols.append(L[min(max(k, 0), len(L) - 1)])
    A = np.array(cols); rg = np.percentile(L, [35, 99.8])
    img.paste(Image.fromarray(col((A - rg[0]) / (rg[1] - rg[0]))[:, ::-1].transpose(1, 0, 2)).resize((N * PXF, hh), Image.NEAREST), (64, y))
    d.text((2, y + 1), name, fill="white", font=font)
    for fq in ticks:
        yy = y + int(hh * (1 - np.log(fq / lo) / np.log(hi / lo))); d.line([(58, yy), (63, yy)], fill="gray"); d.text((30, yy - 5), str(fq) if fq < 1000 else f"{fq//1000}k", fill=(170, 170, 170), font=font)
    y += hh + 3
# beat grid ticks
n0 = int(np.ceil((f0 - PH) / P)); 
for n in range(n0, n0 + 20):
    bf = PH + n * P
    if bf > f1 + 1: break
    x = xof(bf); d.line([(x, yS), (x, yS + 8)], fill=(255, 0, 255), width=2); d.line([(x, y + 2), (x, y + 10)], fill=(255, 0, 255), width=2)
y += 12
curves = [("m25-60", "m_s1", (255, 220, 0)), ("m60-120", "m_s2", (255, 140, 0)), ("m300-3k", "m_v", (220, 220, 220)), ("s300-3k", "s_v", (255, 90, 200)), ("s4-9k", "s_hi", (160, 120, 255)), ("m9-18k", "m_air", (0, 220, 255)), ("s9-18k", "s_air", (0, 255, 120))]
hh = 150; vmax = -5; vmin = -75
for name, key, c in curves:
    v = E[key]; pts = []
    for i in range(N * PXF // 3):
        t = (f0 + (i * 3 + 1.5) / PXF) / FPS; k = int(t / 0.005); vv = v[min(k, len(v) - 1)]
        pts.append((64 + i * 3, y + hh - int(hh * (np.clip(vv, vmin, vmax) - vmin) / (vmax - vmin))))
    d.line(pts, fill=c, width=1)
for k, (name, key, c) in enumerate(curves): d.text((2, y + 2 + 12 * k), name, fill=c, font=font)
for db in range(-70, 0, 10):
    yy = y + hh - int(hh * (db - vmin) / (vmax - vmin)); d.line([(60, yy), (W, yy)], fill=(40, 40, 40)); d.text((40, yy - 5), str(db), fill=(110, 110, 110), font=font)
for i in range(N + 1):
    x = 64 + i * PXF; d.line([(x, yS + 9), (x, yS + 12)], fill=(90, 90, 90))
    if (f0 + i) % 5 == 0: d.line([(x, y), (x, y + hh)], fill=(50, 50, 30))
img.save(outp); print(outp, img.size)
