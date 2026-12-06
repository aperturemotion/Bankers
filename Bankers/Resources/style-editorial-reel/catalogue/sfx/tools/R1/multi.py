# multi.py out.png c1 c2 ... : compact zooms (center frame c, 18 frames each) tiled 3 per row
import sys, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
outp = sys.argv[1]; cs = [float(v) for v in sys.argv[2:]]
SR, au = load(); MID = (au[:, 0] + au[:, 1]) / 2; SID = (au[:, 0] - au[:, 1]) / 2
rows = cuts(); PXF = 22; NFR = 18; HOP = 80
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 10)
def lb(P_, nfft, lo, hi, nb):
    fr = np.fft.rfftfreq(nfft, 1 / SR); ed = np.geomspace(lo, hi, nb + 1); o = np.zeros((P_.shape[0], nb), np.float32)
    for k in range(nb):
        m = (fr >= ed[k]) & (fr < ed[k + 1])
        o[:, k] = P_[:, m].mean(1) if m.any() else P_[:, np.argmin(abs(fr - (ed[k] + ed[k + 1]) / 2))]
    return 10 * np.log10(o + 1e-12) - 20 * np.log10(nfft / 4)
def col(v):
    v = np.clip(v, 0, 1)[..., None]
    return (np.concatenate([np.clip(v * 3 - 1.2, 0, 1), np.clip(v * 2 - 0.4, 0, 1), np.clip(v * 1.6, 0, 1)], -1) * 255).astype(np.uint8)
tiles = []
for c in cs:
    f0 = int(round(c)) - NFR // 2; f1 = f0 + NFR - 1
    raw = subprocess.run(["/home/user/ffbin/ffmpeg", "-v", "error", "-i", S + "/ref2/R1.mp4", "-vf", f"select='between(n\\,{f0}\\,{f1})',scale=48:27,format=rgb24", "-vsync", "0", "-f", "rawvideo", "-"], capture_output=True).stdout
    th = np.frombuffer(raw, np.uint8).reshape(-1, 27, 48, 3)
    a0 = int((f0 - 1) / FPS * SR); a1 = int((f1 + 2) / FPS * SR)
    specs = [(lb(stft(MID[a0:a1], 1024, HOP), 1024, 300, 16000, 70), 80, (300, 16000), np.array([-75, -20])),
             (lb(stft(SID[a0:a1], 1024, HOP), 1024, 60, 16000, 80), 90, (60, 16000), np.array([-85, -35])),
             (lb(stft(MID[a0:a1], 4096, HOP), 4096, 25, 500, 60), 60, (25, 500), np.array([-70, -5]))]
    W = 30 + NFR * PXF; H = 16 + 14 + sum(s[1] + 2 for s in specs)
    im = Image.new("RGB", (W, H), (14, 14, 18)); d = ImageDraw.Draw(im)
    for i in range(min(NFR, len(th))):
        im.paste(Image.fromarray(th[i]).resize((PXF - 1, 14)), (30 + i * PXF, 1))
        f = f0 + i; R = rows[f]
        if float(R["negcorr"]) < -0.5: d.rectangle([30 + i * PXF, 15, 30 + i * PXF + 4, 18], fill=(0, 255, 255))
        elif float(R["diff"]) > 25: d.rectangle([30 + i * PXF, 15, 30 + i * PXF + 4, 18], fill=(255, 50, 50))
        if f % 2 == 0: d.text((30 + i * PXF + 1, 17), str(f), fill=(255, 255, 0) if f % 10 == 0 else (160, 160, 160), font=font)
    y = 30
    for L, hh, (lo, hi), rg in specs:
        cols = []
        for i in range(NFR * PXF):
            t = (f0 + (i + 0.5) / PXF) / FPS; k = int(round((t - a0 / SR) * SR / HOP)); cols.append(L[min(max(k, 0), len(L) - 1)])
        A = np.array(cols)
        im.paste(Image.fromarray(col((A - rg[0]) / (rg[1] - rg[0]))[:, ::-1].transpose(1, 0, 2)).resize((NFR * PXF, hh), Image.NEAREST), (30, y))
        y += hh + 2
    d.text((1, 32), "M", fill="white", font=font); d.text((1, 32 + 82), "S", fill="white", font=font); d.text((1, 32 + 174), "Mlo", fill="white", font=font)
    tiles.append(im)
per = 3; W = tiles[0].width; H = tiles[0].height
out = Image.new("RGB", (W * per + 6 * (per - 1), (H + 6) * ((len(tiles) + per - 1) // per)), (60, 60, 60))
for k, t in enumerate(tiles): out.paste(t, ((k % per) * (W + 6), (k // per) * (H + 6)))
out.save(outp); print(out.size)
