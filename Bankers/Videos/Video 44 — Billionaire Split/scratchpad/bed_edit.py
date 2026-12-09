# 2026-12-09 (Timur: "between 8 sec and 9 sec, there is a weird glitch/transition in the song, please check and fix"):
# the SICKO MODE instrumental from 110 s repeats a 4-bar phrase (A, B, C, D; bar 3.10375 s, 155 BPM half-time). Every B bar ends in a stutter
# roll + filter drop (film 8.0-9.3, 20.4-21.7, 32.8-34.1 s); bar 8 stops dead (film 24.8-27.9 s); bar 14 goes silent and bar 15 is a new quiet
# section (film 43.5 s on). This builds bed_sicko_edit.wav (from film frame 0): each B bar's second half = the A bar's second half before it,
# the stop bar = bar 4 (a D bar), bar 14 = a mended B, bar 15 = bar 7 (a C), bar 16 = bar 12 (a D). Joins on the beat, 4 ms equal-power crossfades.
#   python3 scratchpad/bed_edit.py <decoded f32le stereo 44.1k of bed_sicko.mp3> <out.wav>
import sys, wave, numpy as np
sr = 44100
x = np.fromfile(sys.argv[1], dtype=np.float32).reshape(-1, 2)
P = 3.10375; H = P / 2; T0 = 110.0
bar = lambda n: T0 + n * P
# (source start s, length s) pieces in order
plan = []
def whole(n): plan.append((bar(n), P))
def mended(nB, nA): plan.append((bar(nB), H)); plan.append((bar(nA) + H, H))
whole(0); whole(1); mended(2, 1); whole(3); whole(4); whole(5); mended(6, 5); whole(7)
whole(4)            # bar 8: the song's stop bar -> bar 4 (a D bar)
whole(9); mended(10, 9); whole(11); whole(12); whole(13)
mended(6, 5)        # bar 14: silent after beat 1 -> a mended B
whole(7)            # bar 15: the quiet new section -> bar 7 (a C bar)
whole(12)           # bar 16: spare tail (the film is 49.2 s)
F = int(0.004 * sr)
out = []
for i, (a, L) in enumerate(plan):
    s0 = int(round(a * sr)); n = int(round(L * sr))
    seg = x[s0 - (F if i else 0): s0 + n].copy()
    out.append(seg)
y = out[0]
for seg in out[1:]:
    t = np.linspace(0, np.pi / 2, F)[:, None]
    tail = y[-F:] * np.cos(t) + seg[:F] * np.sin(t)
    y = np.concatenate([y[:-F], tail, seg[F:]])
y = y * 0.5  # -6 dB: the decoded master peaks at 1.28 (clipping made broadband clicks); the film plays it at bedVol 0.346 (= 0.173 x 2)
assert np.abs(y).max() < 1.0
with wave.open(sys.argv[2], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((y * 32767).astype("<i2").tobytes())
print("pieces", len(plan), "length %.3f s" % (len(y) / sr))
