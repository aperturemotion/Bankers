#!/usr/bin/env python3
"""sfxscan.py <video> <outdir> [fps]
Per-frame picture events + mid/side audio analysis of a reel, for finding its sound effects.
Writes <outdir>/frames.csv, <outdir>/onsets.csv and spectrogram sheets <outdir>/spec_<k>.png
(each sheet = 3 rows of 6 s: MID spectrogram, SIDE spectrogram (voice cancelled), picture strip)."""
import sys, os, subprocess, wave, numpy as np
from PIL import Image, ImageDraw, ImageFont
FF = "/home/user/ffbin/ffmpeg"
vid, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
probe = subprocess.run(["/home/user/ffbin/ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=r_frame_rate", "-of", "csv=p=0", vid], capture_output=True, text=True).stdout.strip()
a, b = probe.split("/"); FPS = float(a) / float(b)
if len(sys.argv) > 3: FPS = float(sys.argv[3])
W, H = 64, 36
raw = subprocess.run([FF, "-v", "error", "-i", vid, "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"],
                     capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
NF = len(fr)
rgb = subprocess.run([FF, "-v", "error", "-i", vid, "-vf", "scale=16:9,format=rgb24", "-f", "rawvideo", "-"],
                     capture_output=True).stdout
col = np.frombuffer(rgb, np.uint8).reshape(-1, 9, 16, 3)[:NF].astype(np.float32)
luma = fr.mean((1, 2))
diff = np.zeros(NF); neg = np.zeros(NF)
for i in range(1, NF):
    diff[i] = np.abs(fr[i] - fr[i - 1]).mean()
    x = fr[i].ravel() - fr[i].mean(); y = fr[i - 1].ravel() - fr[i - 1].mean()
    d = np.sqrt((x * x).sum() * (y * y).sum())
    neg[i] = (x * y).sum() / d if d > 0 else 0
# audio
wav = os.path.join(out, "st.wav")
subprocess.run([FF, "-v", "error", "-y", "-i", vid, "-vn", "-ac", "2", "-ar", "48000", "-c:a", "pcm_s16le", wav], check=True)
w = wave.open(wav); n = w.getnframes()
au = np.frombuffer(w.readframes(n), np.int16).reshape(-1, 2).astype(np.float32) / 32768
SR = 48000; mid = (au[:, 0] + au[:, 1]) / 2; side = (au[:, 0] - au[:, 1]) / 2
HOP = 400; NFFT = 2048
win = np.hanning(NFFT).astype(np.float32)
def stft(x):
    nfr = 1 + (len(x) - NFFT) // HOP
    idx = np.arange(NFFT)[None, :] + HOP * np.arange(nfr)[:, None]
    return np.abs(np.fft.rfft(x[idx] * win, axis=1)) ** 2
Pm, Ps = stft(mid), stft(side)
freqs = np.fft.rfftfreq(NFFT, 1 / SR)
# log-frequency bins 30 Hz..16 kHz
NB = 150
edges = np.geomspace(30, 16000, NB + 1)
def logspec(P):
    o = np.zeros((P.shape[0], NB), np.float32)
    for k in range(NB):
        m = (freqs >= edges[k]) & (freqs < edges[k + 1])
        if not m.any(): m = np.argmin(np.abs(freqs - edges[k]))
        o[:, k] = P[:, m].mean(1) if np.ndim(m) else P[:, m]
    return 10 * np.log10(o + 1e-12)
Lm, Ls = logspec(Pm), logspec(Ps)
def band(P, lo, hi):
    m = (freqs >= lo) & (freqs < hi); return 10 * np.log10(P[:, m].sum(1) + 1e-12)
bands = {"sub": (25, 110), "low": (110, 500), "mid": (500, 4000), "hi": (4000, 9000), "air": (9000, 18000)}
BM = {k: band(Pm, *v) for k, v in bands.items()}; BS = {k: band(Ps, *v) for k, v in bands.items()}
# onsets: positive spectral flux on log spectra, per channel
def flux(L):
    d = np.diff(L, axis=0, prepend=L[:1]); return np.clip(d, 0, None).mean(1)
Fm, Fs = flux(Lm), flux(Ls)
hops_per_f = SR / HOP / FPS
def at_frame(arr, f):
    a0 = int(f * hops_per_f); a1 = max(a0 + 1, int((f + 1) * hops_per_f)); return arr[a0:a1].max() if a0 < len(arr) else np.nan
with open(os.path.join(out, "frames.csv"), "w") as fo:
    fo.write("f,t,diff,luma,negcorr,R,G,B," + ",".join("m_" + k for k in bands) + "," + ",".join("s_" + k for k in bands) + ",fluxM,fluxS\n")
    for f in range(NF):
        rr, gg, bb = col[f].mean((0, 1)) if f < len(col) else (0, 0, 0)
        row = [f, f / FPS, diff[f], luma[f], neg[f], rr, gg, bb] + [at_frame(BM[k], f) for k in bands] + [at_frame(BS[k], f) for k in bands] + [at_frame(Fm, f), at_frame(Fs, f)]
        fo.write(",".join(f"{v:.3f}" if isinstance(v, float) else str(v) for v in row) + "\n")
# simple onset list from side flux + mid sub/air jumps (peaks above a rolling median)
def peaks(x, k=3.0, gap=6):
    med = np.convolve(x, np.ones(121) / 121, mode="same"); dev = x - med; s = np.std(dev)
    p = [i for i in range(1, len(x) - 1) if dev[i] > k * s and x[i] >= x[i - 1] and x[i] >= x[i + 1]]
    q = []
    for i in p:
        if not q or i - q[-1] > gap: q.append(i)
        elif x[i] > x[q[-1]]: q[-1] = i
    return q
with open(os.path.join(out, "onsets.csv"), "w") as fo:
    fo.write("chan,hop,t,frame,strength\n")
    for name, arr in (("side", Fs), ("mid", Fm), ("midsub", np.diff(BM["sub"], prepend=BM["sub"][0])), ("midair", np.diff(BM["air"], prepend=BM["air"][0]))):
        for i in peaks(arr):
            fo.write(f"{name},{i},{i*HOP/SR:.3f},{i*HOP/SR*FPS:.1f},{arr[i]:.2f}\n")
# sheets
def norm(L, lo, hi):
    return np.clip((L - lo) / (hi - lo), 0, 1)
vm = np.percentile(Lm, [30, 99.7]); vs = np.percentile(Ls, [30, 99.7])
ROWSEC = 6.0; ROWS_PER = 3; PX = 2  # 2 px per hop -> 240 px/s
rowhops = int(ROWSEC * SR / HOP); totrows = int(np.ceil(len(Lm) / rowhops))
try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 13)
except Exception:
    font = ImageFont.load_default()
def cmap(v):
    v = v[..., None]
    return (np.concatenate([np.clip(v * 3 - 1.2, 0, 1), np.clip(v * 2 - 0.4, 0, 1) * 0.95, np.clip(v * 1.6, 0, 1) * (1 - np.clip(v * 2 - 1.2, 0, 1)) + np.clip(v * 3 - 2, 0, 1)], -1) * 255).astype(np.uint8)
RH = 150 + 6 + 110 + 6 + 46 + 22
sheet = 0
for r0 in range(0, totrows, ROWS_PER):
    img = Image.new("RGB", (rowhops * PX + 60, RH * ROWS_PER), (20, 20, 24)); d = ImageDraw.Draw(img)
    for rr in range(ROWS_PER):
        r = r0 + rr
        if r >= totrows: break
        h0, h1 = r * rowhops, min((r + 1) * rowhops, len(Lm)); y0 = rr * RH
        sm = cmap(norm(Lm[h0:h1], *vm)[:, ::-1].T); ss = cmap(norm(Ls[h0:h1], *vs)[:, ::-1].T)
        img.paste(Image.fromarray(sm).resize(((h1 - h0) * PX, 150), Image.NEAREST), (60, y0))
        img.paste(Image.fromarray(ss).resize(((h1 - h0) * PX, 110), Image.NEAREST), (60, y0 + 156))
        d.text((2, y0 + 2), "MID", fill=(255, 255, 255), font=font); d.text((2, y0 + 158), "SIDE", fill=(255, 255, 255), font=font)
        for fq in (100, 1000, 5000):
            yy = y0 + int(150 * (1 - np.log(fq / 30) / np.log(16000 / 30)))
            d.text((2, yy - 7), f"{fq if fq<1000 else str(fq//1000)+'k'}", fill=(180, 180, 180), font=font)
        # picture strip
        ys = y0 + 156 + 116
        f0 = int(h0 * HOP / SR * FPS); f1 = int(h1 * HOP / SR * FPS)
        for f in range(f0, min(f1 + 1, NF)):
            x = 60 + int((f / FPS * SR / HOP - h0) * PX)
            c = tuple(int(v) for v in col[f].mean((0, 1)))
            d.rectangle([x, ys, x + int(hops_per_f * PX), ys + 14], fill=c)
            hgt = min(30, diff[f] * 0.6)
            colr = (255, 60, 60) if diff[f] > 25 else (200, 200, 200)
            if neg[f] < -0.5: colr = (0, 255, 255)
            d.rectangle([x, ys + 46 - hgt, x + 2, ys + 46], fill=colr)
            if f % 10 == 0:
                d.line([x, y0, x, y0 + 2], fill=(255, 255, 0))
                d.text((x + 1, ys + 47), str(f), fill=(255, 255, 0) if f % 30 == 0 else (150, 150, 150), font=font)
            if diff[f] > 25 or neg[f] < -0.5:
                d.line([x, y0, x, y0 + 266], fill=(255, 60, 60) if neg[f] >= -0.5 else (0, 255, 255), width=1)
        d.text((2, ys), f"{h0*HOP/SR:.1f}s", fill=(255, 255, 255), font=font)
    img.save(os.path.join(out, f"spec_{sheet}.png")); sheet += 1
print("frames", NF, "fps", FPS, "sheets", sheet)
