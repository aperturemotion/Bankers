#!/usr/bin/env python3
# V48: public/bed_artemas48.wav = Artemas "i like the way you kiss me" (Instrumental) (V42's bed_artemas.mp3, kept as scratchpad/music/bed_artemas_src.mp3)
#   · starts 0.337 s in, so its drop (6.47 s in the song) is on the first store frame (184 = 6.133 s)
#   · the song's own dead stop (bar 31 after the drop, film 55.2–56.8 s, −13 dB) is replaced by bar 27, the same place in the phrase before (CLAUDE.md: a song's stops read as glitches)
#   · 50-ms fade in, the last 2.5 s faded under BANKER$
import subprocess, numpy as np, wave
SR = 48000; N = int(2109 / 30 * SR); D, BAR = 6.47, 1.58349
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "scratchpad/music/bed_artemas_src.mp3", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)
s = lambda t: int(round(t * SR)); PRE, XF = s(0.012), s(0.010)   # splice 12 ms before the beat, 10-ms crossfade
b31, b32 = s(D + 31 * BAR), s(D + 32 * BAR)
def lag(a, b, L=s(1.2), r=s(.03)):   # where the bar at a sits best against the bar at b (both from their own beat)
    p = x[a:a + L].mean(1); return max(range(-r, r, 12), key=lambda k: float(np.dot(p, x[b + k:b + k + L].mean(1)) / np.linalg.norm(x[b + k:b + k + L].mean(1))))
k = lag(s(D + 30 * BAR), s(D + 26 * BAR)); src = s(D + 27 * BAR) + k
y = x.copy(); a, e = b31 - PRE, b32 - PRE; L = e - a; seg = x[src - PRE - XF:src - PRE + L + XF].copy(); t = np.linspace(0, np.pi / 2, 2 * XF)[:, None]
y[a - XF:e + XF] = seg; y[a - XF:a + XF] = x[a - XF:a + XF] * np.cos(t) + seg[:2 * XF] * np.sin(t); y[e - XF:e + XF] = seg[-2 * XF:] * np.cos(t) + x[e - XF:e + XF] * np.sin(t)
st = s(6.47 - 184 / 30); y = y[st:st + N].copy(); y[:2400] *= np.linspace(0, 1, 2400)[:, None]; q = s(2.5); y[-q:] *= (np.cos(np.linspace(0, np.pi / 2, q)) ** 2)[:, None]
pk = np.abs(y).max(); y *= min(1, .98 / pk)
with wave.open("public/bed_artemas48.wav", "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).round().astype("<i2").tobytes())
m = y.mean(1); W = SR // 4; b = np.array([20 * np.log10(np.sqrt((m[i:i + W] ** 2).mean()) + 1e-6) for i in range(0, N - W, W)]); md = np.median(b[28:260])
j = [np.abs(np.diff(m[p - 480:p + 480])).max() for p in (a - st, e - st)]
print(f"shift {k / SR * 1000:.1f} ms | peak {pk:.2f} | splices at film {(a - st) / SR:.2f} and {(e - st) / SR:.2f} s, sample steps there {j[0]:.3f} {j[1]:.3f} (song's own largest {np.abs(np.diff(m)).max():.3f})")
print("quarter-seconds more than 6 dB under the song after its drop:", [(round(i / 4, 2), round(float(v - md), 1)) for i, v in enumerate(b) if 25 < i < 270 and v < md - 6])
