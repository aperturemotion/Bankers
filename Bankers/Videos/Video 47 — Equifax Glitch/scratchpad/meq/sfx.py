# V47 hook sound (synthesised here, deterministic, no samples): meq_surge.wav — the crown's electrical flicker (frame 14, 0.7 s);
# meq_rise.wav — a soft low rising tone under the red spreading (frame 25 → ≈ 96, 2.4 s). 48 kHz mono 16-bit.
import numpy as np, wave
SR = 48000
def save(name, x):
    x = x / max(1e-9, np.abs(x).max()) * 0.89
    with wave.open(f"/dev/shm/m47/MAP/public/sfx/{name}", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
rng = np.random.default_rng(47)
# ── the surge: mains hum (60 Hz + harmonics) gated by the flicker (frames 14 on, 15 back, 16 off, 17 half, 18 on), a filtered crackle at
#    each drop, a low thump under the first drop; the gate edges eased over 4 ms (no clicks)
T = 0.72; t = np.arange(int(SR * T)) / SR
hum = sum(a * np.sin(2 * np.pi * 60 * k * t + k) for k, a in [(1, 1.0), (2, 0.55), (3, 0.42), (5, 0.25), (7, 0.15)])
fr = t * 30   # frames after 14
gate = np.interp(fr, [0, 0.15, 0.9, 1.05, 1.9, 2.05, 2.9, 3.05, 3.9, 4.05, 24], [0, 1, 1, 0.35, 0.35, 1, 1, 0.6, 0.6, 1, 1])
env = np.exp(-np.maximum(0, t - 0.15) * 4.2)
crack = rng.standard_normal(len(t)); crack = np.convolve(crack, np.ones(24) / 24, "same")
cg = sum(np.exp(-np.maximum(0, t - s) * 90) * (t >= s) for s in [0.0, 1.0 / 30, 2.0 / 30, 3.0 / 30])
thump = np.sin(2 * np.pi * (48 - 18 * t) * t) * np.exp(-t * 9)
att = np.clip(t / 0.004, 0, 1); rel = np.clip((T - t) / 0.08, 0, 1)
x = (hum * gate * env * 0.6 + crack * cg * 1.4 + thump * 0.9) * att * rel
save("meq_surge.wav", x)
# ── the rise: two detuned low sines gliding up an octave (55 → 110 Hz) with a soft filtered-noise air, swelling then fading by 94 ──
T = 2.4; t = np.arange(int(SR * T)) / SR; u = t / T
f0 = 55 * 2 ** (u ** 1.4); ph = 2 * np.pi * np.cumsum(f0) / SR
tone = np.sin(ph) + 0.6 * np.sin(ph * 1.004 + 1) + 0.25 * np.sin(2 * ph)
air = rng.standard_normal(len(t)); air = np.convolve(air, np.ones(60) / 60, "same")
env = np.sin(np.pi * np.clip(u, 0, 1)) ** 1.5 * (0.4 + 0.6 * u)
x = (tone * 0.8 + air * 1.2 * u) * env
save("meq_rise.wav", x)
print("ok")
