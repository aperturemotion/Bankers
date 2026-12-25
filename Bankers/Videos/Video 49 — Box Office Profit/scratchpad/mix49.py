#!/usr/bin/env python3
# V49: the rendered soundtrack split into voice / song / effects. mix49.py <audio.wav|film.mp4>
#   voice and song are fitted out of the mix; what is left is the effects. Prints each cue's peak against the voice's peak and the loudness of every part.
import json, re, subprocess, sys, numpy as np, tempfile, os
SR = 48000; FF = "ffmpeg"
def rd(f): return np.frombuffer(subprocess.run([FF, "-v", "error", "-i", f, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
def lufs(x):
    with tempfile.NamedTemporaryFile(suffix=".f32") as t:
        t.write(x.astype(np.float32).tobytes()); t.flush()
        e = subprocess.run([FF, "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", t.name, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
db = lambda v: 20 * np.log10(max(float(v), 1e-9))
mix = rd(sys.argv[1]); n = len(mix)
pad = lambda a: np.vstack([a, np.zeros((max(0, n - len(a)), 2), np.float32)])[:n]
vo, bed = pad(rd("public/vo_trimmed.mp3")), pad(rd("public/bed_radiohead847.mp3"))
def lag(ref, x, a=SR * 28, L=SR * 8):
    p, q = ref[a:a + L, 0], x[a:a + L, 0]; m = 2 * L; c = np.fft.irfft(np.fft.rfft(p, m) * np.conj(np.fft.rfft(q, m))); k = int(np.argmax(np.abs(c))); return k if k < L else k - m
vo = np.roll(vo, lag(mix, vo), 0); bed = np.roll(bed, lag(mix - vo, bed), 0)
s = slice(SR * 2, SR * 64); A = np.stack([vo[s, 0], bed[s, 0]], 1); g = np.linalg.lstsq(A, mix[s, 0], rcond=None)[0]
v, b = vo * g[0], bed * g[1]; fx = mix - v - b; vp = db(np.abs(v).max()); talk = slice(0, int(65.6 * SR))
print(f"gains voice {g[0]:.3f} song {g[1]:.3f} | film {lufs(mix):.1f} LUFS, peak {db(np.abs(mix).max()):.1f} dBFS | voice {lufs(v[talk]):.1f} song {lufs(b[talk]):.1f} LUFS")
d = json.load(open("out/sfx.json")); cues = d.get("SFX") or d.get("sfx") if isinstance(d, dict) else d
used = np.ones(n, bool)
for c in cues:
    a = int(c["at"] / 30 * SR); e = a + int((c.get("dur") or 15) / 30 * SR); used[a:e] = False; x = fx[a:e]
    print(f'{c["at"]:5} {c["s"]:18} {db(np.abs(x).max()) - vp:6.1f} dB vs voice peak')
print(f"where no effect plays: residual peak {db(np.abs(fx[used]).max()) - vp:.1f} dB")

if "--where" in sys.argv:
    w = SR // 10; k = [(db(np.abs(fx[i:i + w]).max()) - vp, round(i / SR * 30)) for i in range(0, n - w, w) if used[i:i + w].all()]
    print(sorted(k, reverse=True)[:14])
