#!/usr/bin/env python3
# V42 rev 1/2 — "NOTHING SHAKES" check on the decoded MP4 (CLAUDE.md editorial section I): over the settled part of every TYPE card
# (no footage behind it), count strong-edge pixels (glyph edges) that change between consecutive frames. Type that has landed and
# holds still gives ~0; a slow scale/creep on a word, chart or page re-rasterises the glyph edges every frame and scores high.
# usage: jitter42.py <frames dir (element-%04d.jpeg, 0-based, from ffmpeg -start_number 0)> ; prints each card's worst consecutive-frame score.
import sys, os, numpy as np
from PIL import Image
D = sys.argv[1]
# [from, to] of the settled stretch of each type card: entrance (≤ 8 f) and every word landing inside it are part of the design,
# so the window is the beat's last stretch after its final word lands (+8 f), up to 1 f before the next beat starts.
CARDS = {  # id: (first settled frame, last frame) — from take.ts word onsets
    "hook$1M": (80, 105), "minute": (126, 138), "month(grid)": (183, 192), "ai": (347, 355), "oct30cal": (380, 405), "177": (482, 515), "dec1": (528, 558), "133": (632, 635),
    "44/gone": (689, 692), "drop(chart)": (950, 962), "worst/2022": (1010, 1030), "126": (1112, 1119), "thing": (1180, 1187), "never": (1246, 1255),
    "filing": (1300, 1329), "anywhere": (1366, 1373), "price": (1396, 1404), "top10": (1496, 1506), "133b": (1576, 1600), "question": (1666, 1679)}
def load(n):
    a = np.asarray(Image.open(os.path.join(D, f"element-{n:04d}.jpeg")).convert("L"), dtype=np.float32)
    return a
def edges(a):
    gx = np.abs(np.diff(a, axis=1))[:-1, :]; gy = np.abs(np.diff(a, axis=0))[:, :-1]
    return (gx + gy) > 70
worst_all = 0
for k, (a, b) in CARDS.items():
    prev = load(a); worst = 0; at = a
    for n in range(a + 1, b + 1):
        cur = load(n)
        e = edges(prev) | edges(cur)
        d = np.abs(cur - prev)[:-1, :-1]
        s = float(((d > 40) & e).sum())
        if s > worst: worst, at = s, n
        prev = cur
    worst_all = max(worst_all, worst)
    print(f"{k:14s} {a}-{b}  worst moving-edge px {int(worst):6d} at {at}")
print("WORST", int(worst_all))
