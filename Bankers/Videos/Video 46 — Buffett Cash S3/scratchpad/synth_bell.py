# A synthesised church-bell toll (our own sound, no licence needed): the classic minor-third bell partials
# (hum 0.5, prime 1, tierce 1.2, quint 1.5, nominal 2, upper partials) with per-partial exponential decay,
# a short strike transient, slight inharmonic beating. Output 48 kHz mono 16-bit, ~5.5 s.
import numpy as np, wave, sys
sr = 48000; dur = 5.5; t = np.arange(int(sr * dur)) / sr
f0 = 196.0  # strike note G3 (deep, but audible on a phone)
parts = [(0.5, 0.55, 2.6), (1.0, 0.7, 1.7), (1.183, 0.5, 1.5), (1.506, 0.28, 1.1), (2.0, 0.6, 0.9),
         (2.51, 0.22, 0.6), (2.66, 0.18, 0.55), (3.01, 0.16, 0.45), (4.07, 0.1, 0.3), (5.0, 0.06, 0.22)]
rng = np.random.default_rng(7)
y = np.zeros_like(t)
for r, a, tau in parts:
    f = f0 * r
    beat = 1 + 0.08 * np.sin(2 * np.pi * (0.6 + rng.random()) * t)   # a slow shimmer (the bell's own beating)
    y += a * beat * np.exp(-t / tau) * np.sin(2 * np.pi * f * t + rng.random() * 6.28)
# the clapper's strike: a 6 ms bright click of filtered noise
n = rng.standard_normal(len(t)) * np.exp(-t / 0.006)
k = np.ones(8) / 8
y += 0.35 * (n - np.convolve(n, k, mode="same"))
att = np.minimum(1, t / 0.002)
y *= att
y /= np.max(np.abs(y)) * 1.12
out = sys.argv[1]
with wave.open(out, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((y * 32767).astype(np.int16).tobytes())
print("wrote", out, len(y) / sr, "s")
