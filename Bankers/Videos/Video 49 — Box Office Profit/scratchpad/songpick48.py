#!/usr/bin/env python3
# V48: the film's voice + effects (render minus its present song) with other songs under them, each at the usual level
# (−25.3 LUFS while the voice speaks, 4 LU under it), its drop on the first cut (frame 184). songpick48.py <songs dir> <out dir>
import subprocess, sys, re, tempfile, os, json, numpy as np
from concurrent.futures import ThreadPoolExecutor
SR = 48000; S, O = sys.argv[1:3]; CUT = 184 / 30
def rd(f, a=0, af="anull"): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", f"aresample={SR},atrim=start={a},asetpts=PTS-STARTPTS,{af}", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
def ff(x, af):
    with tempfile.NamedTemporaryFile(suffix=".f32") as t:
        t.write(x.astype(np.float32).tobytes()); t.flush()
        return subprocess.run(["ffmpeg", "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", t.name, "-af", af, "-f", "null", "-"], capture_output=True, text=True).stderr
lufs = lambda x, hp="": float(re.findall(r"I:\s+(-?[\d.]+) LUFS", ff(x, hp + "ebur128"))[-1])
mix = rd("out/v4chunks/audio.wav"); n = len(mix); pad = lambda a: np.vstack([a, np.zeros((max(0, n - len(a)), 2), np.float32)])[:n]
def fit(x, y, a=SR * 28, L=SR * 8):
    p, q = x[a:a + L, 0], y[a:a + L, 0]; c = np.fft.irfft(np.fft.rfft(p, 2 * L) * np.conj(np.fft.rfft(q, 2 * L))); k = int(np.argmax(np.abs(c))); return np.roll(y, k if k < L else k - 2 * L, 0)
vo = fit(mix, pad(rd("public/vo_trimmed.mp3"))); old = fit(mix - vo, pad(rd("../Video 47 — Equifax Glitch/public/bed_radiohead847.mp3"))); rest = mix - old; talk = slice(0, int(66.7 * SR)); T0 = lufs(old[talk]); HV = lufs(vo[talk], "highpass=f=200,")
print(f"now: song {T0:.1f} LUFS, above 200 Hz {HV - lufs(old[talk], 'highpass=f=200,'):.1f} LU under the voice")
SONGS = [("artemas", 6.47 - CUT, 0), ("711", 117.39 - CUT, 0), ("likeme", 12.86 - CUT, 0), ("yeat", 13.36 - CUT, 0), ("devil", 5.55, 0), ("km_SugarPlumDarkMix", 54.6, 1), ("km_ChristmasRap", 0, 0)]
def one(s):
    k, a, shape = s; b = pad(rd(f"{S}/{k}.mp3", a)); have = min(n, len(rd(f"{S}/{k}.mp3", a)))
    if shape:   # a piece that swells a lot: its quiet part lifted slowly (8-s windows), so it is heard under the voice from the start
        w = 8 * SR; c = np.arange(0, n, w // 2); r = np.array([np.sqrt((b[max(0, i - w // 2):i + w // 2] ** 2).mean()) + 1e-5 for i in c]); g = np.clip(np.median(r) / r, .5, 4) ** .8; b = b * np.interp(np.arange(n), c, g)[:, None]
    e = np.ones(n); e[:2400] = np.linspace(0, 1, 2400); q = int(2.5 * SR); e[-q:] = np.cos(np.linspace(0, np.pi / 2, q)) ** 2; b = b * e[:, None]
    g = 10 ** ((T0 - lufs(b[talk])) / 20); b *= g; m = rest + b; pk = np.abs(m).max(); wv = f"{O}/{k}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", f"{O}/{k}.mp3"], input=m.astype(np.float32).tobytes())
    sec = [round(20 * np.log10(np.sqrt((b[i:i + 5 * SR] ** 2).mean()) + 1e-6)) for i in range(0, n - SR, 5 * SR)]
    return f"{k:20} from {a:7.2f} s gain {g:.3f} | song {lufs(b[talk]):.1f} LUFS, >200 Hz {HV - lufs(b[talk], 'highpass=f=200,'):.1f} LU under voice | mix {lufs(m):.1f} LUFS peak {20 * np.log10(pk):.1f} | covers {have / SR:.1f} s | per 5 s {sec}"
with ThreadPoolExecutor(4) as ex: [print(l) for l in ex.map(one, SONGS)]
