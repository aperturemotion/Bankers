#!/usr/bin/env python3
# V46 fifth note: the notes' landings and the headstone's "out of the ground" sound.   mix_sfx5.py <epidemic dir> <bigsoundbank dir>
# Epidemic Sound (this video only): wad1 / wad2 "Paper, Impact, Money, Notes, Bills, Wad, Throw Down On Surface 01 / 02";
# raise "Designed, Rumble, Earth, Growing, Raising From Ground". CC0 BigSoundBank (Joseph SARDIN): #0580, #1305, #1634, #1837.
import sys, wave, numpy as np
ES, BS = sys.argv[1:3]; SR = 48000
def rd(p):
    w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
def filt(x, lo, hi, shelf=1.0):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    g = 1 / (1 + (lo / np.maximum(f, 1)) ** 6) / (1 + (f / hi) ** 4); s = f ** 2 / (f ** 2 + 500 ** 2)
    return np.fft.irfft(X * g * (1 + (shelf - 1) * s), len(x))
def cut(x, a, b, rate=1.0, fi=.01, fo=.1, lo=90, hi=9000, shelf=1.0):
    x = x[int(a * SR):int(b * SR)]; x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x); x = filt(x, lo, hi, shelf)
    i, o = int(fi * SR), int(fo * SR); x[:i] *= np.linspace(0, 1, i); x[-o:] *= np.cos(np.linspace(0, np.pi / 2, o)); return x
def loud(x): n = 2400; return max(np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, max(1, len(x) - n), n // 2))
def put(y, x, t, db): i = int(t * SR); m = min(len(x), len(y) - i); y[i:i + m] += x[:m] * 10 ** (db / 20) / loud(x)
def out(n, y):
    y = y * 10 ** (-3 / 20) / np.abs(y).max(); w = wave.open(f"public/sfx/{n}.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((y * 32767).astype(np.int16).tobytes()); print(n, "frames", round(len(y) / SR * 30, 1), "loudest 50 ms", round(20 * np.log10(loud(y)), 1), "peak at frame", round(np.argmax(np.abs(y)) / SR * 30, 1))
w1, w2 = rd(ES + "/wad1.wav"), rd(ES + "/wad2.wav")
kw = dict(fi=.004, lo=70, hi=6500, shelf=2.2)
out("cashland1", cut(w1, .145, .40, 1.0, fo=.12, **kw))
out("cashland2", cut(w2, .035, .27, 1.0, fo=.12, **kw))
y = np.zeros(int(.5 * SR)); put(y, cut(w1, .145, .45, .78, fo=.2, **kw), 0, -12); put(y, cut(w2, .035, .27, .85, fo=.12, **kw), .018, -16); out("cashheavy", y)
r = rd(ES + "/raise.wav"); y = np.zeros(int(2.3 * SR))
put(y, cut(r, .18, 1.5, 1.0, fi=.06, fo=.6, lo=45, hi=6000, shelf=2.0), 0, -13)       # the earth swells
put(y, cut(rd(BS + "/1305.wav"), .17, .62, .82, fo=.2, hi=5000), .02, -17)            # and breaks
put(y, cut(rd(BS + "/0580.wav"), .3, 1.2, .9, fi=.12, fo=.35, lo=100, hi=4500), .16, -16)   # the stone pushes up
put(y, cut(rd(BS + "/1634.wav"), 6.0, 7.3, .85, fi=.15, fo=.8, lo=200, hi=7000), .35, -23)  # loose dirt runs off it
put(y, cut(rd(BS + "/1837.wav"), .46, 1.0, .75, fi=.005, fo=.3, lo=60, hi=2500), .92, -16)  # it settles
k = int(.3 * SR); y[-k:] *= np.linspace(1, 0, k); out("unearth", y)
