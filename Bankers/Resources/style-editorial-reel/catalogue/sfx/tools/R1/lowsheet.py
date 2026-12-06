# low-band MID spectrogram + SIDE spectrogram + picture strip, 4 px/frame, rows of 300 frames
import sys, numpy as np, csv
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
SR, au = load(); mid = (au[:, 0] + au[:, 1]) / 2; side = (au[:, 0] - au[:, 1]) / 2
HOP = 100
PmL = stft(mid, 4096, HOP); PsF = stft(side, 1024, HOP); PmF = stft(mid, 1024, HOP)
rows = cuts(); NF = len(rows)
PX = 4; RF = 300
def logbins(P, nfft, lo, hi, nb):
    fr = np.fft.rfftfreq(nfft, 1 / SR); ed = np.geomspace(lo, hi, nb + 1); o = np.zeros((P.shape[0], nb), np.float32)
    for k in range(nb):
        m = (fr >= ed[k]) & (fr < ed[k + 1])
        o[:, k] = P[:, m].mean(1) if m.any() else P[:, np.argmin(abs(fr - (ed[k] + ed[k + 1]) / 2))]
    return 10 * np.log10(o + 1e-12)
L1 = logbins(PmL, 4096, 25, 600, 120); L2 = logbins(PsF, 1024, 60, 16000, 100); L3 = logbins(PmF, 1024, 600, 16000, 60)
def col(v):
    v = np.clip(v, 0, 1)[..., None]
    return (np.concatenate([np.clip(v * 3 - 1.2, 0, 1), np.clip(v * 2 - 0.4, 0, 1), np.clip(v * 1.6, 0, 1)], -1) * 255).astype(np.uint8)
def colsfor(L, f0, f1):
    out = []
    for f in range(f0, f1):
        for q in range(PX):
            t = (f + (q + 0.5) / PX) / FPS; i = int(round(t * SR / HOP)); i = min(i, len(L) - 1); out.append(L[i])
    return np.array(out)
r1 = np.percentile(L1, [40, 99.7]); r2 = np.percentile(L2, [30, 99.7]); r3 = np.percentile(L3, [30, 99.7])
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 11)
H1, H2, H3 = 170, 110, 70
RH = H3 + H1 + H2 + 40 + 12
nrows = (NF + RF - 1) // RF
sheets = [list(range(0, 3)), list(range(3, nrows))]
for si, rr in enumerate(sheets):
    img = Image.new("RGB", (RF * PX + 50, RH * len(rr)), (16, 16, 20)); d = ImageDraw.Draw(img)
    for k, r in enumerate(rr):
        f0 = r * RF; f1 = min(NF, f0 + RF); y = k * RH
        for L, rg, hh, yy in ((L3, r3, H3, y), (L1, r1, H1, y + H3), (L2, r2, H2, y + H3 + H1 + 2)):
            a = colsfor(L, f0, f1); im = Image.fromarray(col((a - rg[0]) / (rg[1] - rg[0]))[:, ::-1].transpose(1, 0, 2)).resize((a.shape[0], hh), Image.NEAREST)
            img.paste(im, (50, yy))
        d.text((2, y + 2), "mid\n>600", fill="white", font=font); d.text((2, y + H3 + 2), "MID\n25-600", fill="white", font=font); d.text((2, y + H3 + H1 + 4), "SIDE\n60-16k", fill="white", font=font)
        for fq in (40, 60, 100, 200, 400):
            yy = y + H3 + int(H1 * (1 - np.log(fq / 25) / np.log(600 / 25))); d.line([(44, yy), (49, yy)], fill="gray"); d.text((22, yy - 6), str(fq), fill=(160, 160, 160), font=font)
        ys = y + H3 + H1 + H2 + 4
        for f in range(f0, f1):
            x = 50 + (f - f0) * PX; R = rows[f]
            c = (int(float(R["R"])), int(float(R["G"])), int(float(R["B"])))
            d.rectangle([x, ys, x + PX - 1, ys + 10], fill=c)
            df = float(R["diff"]); ng = float(R["negcorr"])
            if df > 25 or ng < -0.5:
                cc = (0, 255, 255) if ng < -0.5 else (255, 60, 60)
                d.line([(x, y), (x, ys)], fill=cc + (0,) if False else cc, width=1)
            if f % 10 == 0:
                d.line([(x, ys + 10), (x, ys + 14)], fill=(255, 255, 0)); d.text((x + 1, ys + 14), str(f), fill=(255, 255, 0) if f % 50 == 0 else (150, 150, 150), font=font)
    img.save(f"{S}/sfx/R1/z/low_{si}.png"); print(img.size)
