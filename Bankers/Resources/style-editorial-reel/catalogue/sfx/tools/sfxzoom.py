#!/usr/bin/env python3
"""sfxzoom.py <video> <st.wav> <fps> <f0> <f1> <out.png>
Zoomed view of frames f0..f1: a thumbnail of EVERY frame on top, then MID and SIDE linear-ish
spectrograms (30 Hz-16 kHz, log axis) at 12 px per frame, then per-frame band levels (dB) for
mid sub / mid air / side total, so an effect's onset, length and band can be read frame by frame."""
import sys, subprocess, wave, numpy as np
from PIL import Image, ImageDraw, ImageFont
vid, wavp, FPS, f0, f1, outp = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
FF = "/home/user/ffbin/ffmpeg"; N = f1 - f0 + 1; PXF = 24  # px per frame
TW, TH = PXF, int(PXF * 9 / 16) if True else 0
raw = subprocess.run([FF, "-v", "error", "-ss", f"{max(0,(f0-2))/FPS:.4f}", "-i", vid, "-frames:v", str(N + 6),
                      "-vf", f"scale=96:54,format=rgb24", "-f", "rawvideo", "-"], capture_output=True).stdout
thumbs = np.frombuffer(raw, np.uint8).reshape(-1, 54, 96, 3)
# align: find which decoded index corresponds to f0 (seek lands on f0-2 approximately)
off = min(2, len(thumbs) - 1) if f0 >= 2 else f0
w = wave.open(wavp); SR = w.getframerate(); n = w.getnframes()
s0 = int(max(0, f0 / FPS - 0.05) * SR); w.setpos(s0)
au = np.frombuffer(w.readframes(int((N / FPS + 0.1) * SR)), np.int16).reshape(-1, 2).astype(np.float32) / 32768
mid = (au[:, 0] + au[:, 1]) / 2; side = (au[:, 0] - au[:, 1]) / 2
HOP = int(SR / FPS / 6); NFFT = 2048; win = np.hanning(NFFT)
def spec(x):
    x = np.concatenate([np.zeros(NFFT // 2), x, np.zeros(NFFT)])
    nfr = (len(x) - NFFT) // HOP
    idx = np.arange(NFFT)[None, :] + HOP * np.arange(nfr)[:, None]
    return np.abs(np.fft.rfft(x[idx] * win, axis=1)) ** 2
Pm, Ps = spec(mid), spec(side); fr = np.fft.rfftfreq(NFFT, 1 / SR)
NB = 180; ed = np.geomspace(30, 16000, NB + 1)
def lg(P):
    o = np.zeros((P.shape[0], NB))
    for k in range(NB):
        m = (fr >= ed[k]) & (fr < ed[k + 1])
        o[:, k] = P[:, m].mean(1) if m.any() else P[:, np.argmin(abs(fr - ed[k]))]
    return 10 * np.log10(o + 1e-12)
Lm, Ls = lg(Pm), lg(Ps)
lead = int(0.05 * SR / HOP) if f0 / FPS >= 0.05 else int(f0 / FPS * SR / HOP)
def col(v):
    v = np.clip(v, 0, 1)[..., None]
    return (np.concatenate([np.clip(v * 3 - 1.2, 0, 1), np.clip(v * 2 - 0.4, 0, 1), np.clip(v * 1.6, 0, 1)], -1) * 255).astype(np.uint8)
lo_m, hi_m = np.percentile(Lm, [25, 99.8]); lo_s, hi_s = np.percentile(Ls, [25, 99.8])
hpf = SR / FPS / HOP  # hops per frame (~6)
Wd = 70 + N * PXF; Hh = 60 + 220 + 8 + 160 + 8 + 130 + 24
img = Image.new("RGB", (Wd, Hh), (18, 18, 22)); d = ImageDraw.Draw(img)
try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 11)
except Exception: font = ImageFont.load_default()
for i in range(N):
    j = i + off
    if j < len(thumbs):
        t = Image.fromarray(thumbs[j]).resize((PXF - 1, 54 * (PXF - 1) // 96 * 2 // 2 * 2 if False else 42))
        img.paste(t, (70 + i * PXF, 2))
    if (f0 + i) % 5 == 0:
        d.text((70 + i * PXF, 46), str(f0 + i), fill=(255, 255, 0), font=font)
def put(L, lo, hi, y, h):
    a = L[lead: lead + int(N * hpf)]
    im = Image.fromarray(col((a - lo) / (hi - lo))[:, ::-1].transpose(1, 0, 2)).resize((N * PXF, h), Image.NEAREST)
    img.paste(im, (70, y))
put(Lm, lo_m, hi_m, 60, 220); put(Ls, lo_s, hi_s, 288, 160)
d.text((2, 62), "MID", fill="white", font=font); d.text((2, 290), "SIDE", fill="white", font=font)
for fq in (50, 100, 300, 1000, 3000, 8000):
    for y, h in ((60, 220), (288, 160)):
        yy = y + int(h * (1 - np.log(fq / 30) / np.log(16000 / 30)))
        d.text((30, yy - 6), str(fq) if fq < 1000 else f"{fq//1000}k", fill=(170, 170, 170), font=font)
# per-frame band levels
def bandf(P, lo, hi):
    m = (fr >= lo) & (fr < hi); e = P[:, m].sum(1)
    out = []
    for i in range(N):
        a0 = lead + int(i * hpf); a1 = lead + int((i + 1) * hpf); out.append(10 * np.log10(e[a0:a1].mean() + 1e-12))
    return np.array(out)
curves = [("m.sub<110", bandf(Pm, 25, 110), (255, 220, 0)), ("m.air>9k", bandf(Pm, 9000, 18000), (0, 220, 255)),
          ("side", bandf(Ps, 25, 18000), (255, 90, 200)), ("m.all", bandf(Pm, 25, 18000), (200, 200, 200))]
y0 = 456; hh = 130
allv = np.concatenate([c[1] for c in curves]); vmax = np.nanmax(allv); vmin = vmax - 60
for name, v, c in curves:
    pts = [(70 + i * PXF + PXF // 2, y0 + hh - int(hh * (np.clip(v[i], vmin, vmax) - vmin) / 60)) for i in range(N)]
    d.line(pts, fill=c, width=2)
for k, (name, v, c) in enumerate(curves):
    d.text((2, y0 + 4 + 14 * k), name, fill=c, font=font)
for db in range(0, 61, 10):
    yy = y0 + int(hh * db / 60); d.line([(66, yy), (69, yy)], fill=(120, 120, 120)); d.text((40, yy - 6), f"-{db}", fill=(120, 120, 120), font=font)
for i in range(N + 1):
    x = 70 + i * PXF; d.line([(x, 58), (x, Hh - 22)], fill=(60, 60, 60) if (f0 + i) % 5 else (120, 120, 40))
d.text((2, Hh - 18), f"frames {f0}-{f1} @ {FPS} fps, {PXF}px/frame; dB re loudest band-frame in view", fill="white", font=font)
img.save(outp); print(outp, img.size)
