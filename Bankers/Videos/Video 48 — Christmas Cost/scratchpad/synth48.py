#!/usr/bin/env python3
# STAND-IN word timings for V48 until the real take exists: VO_SCRIPT.txt words laid out at the pace measured on V47's take
# (seconds per letter + per-word base, pauses after , : . and paragraph). Writes scratchpad/fw_words.json in vo47.py's shape.
import json, re
HOLDS = json.load(open("scratchpad/holds48.json"))   # extra breath after a sentence's last word (seconds), in order
nh = [0]
txt = open("VO_SCRIPT.txt").read().strip()
t, words = 0.0, []
syl = lambda w: max(1, len(re.findall(r"[aeiouy]+", re.sub(r"e$", "", w.lower())))) if w != "AAA's" and w != "AAA" else 3
for p in txt.split("\n"):
    if not p.strip():
        t += 0.12; continue
    for w in re.findall(r"[A-Za-z0-9'\-,.:?]+", p):
        d = 0.93 * (0.09 + 0.155 * syl(w)); words.append({"t": w, "a": round(t, 3), "b": round(t + d, 3)}); t += d
        if w[-1] in ".?":
            t += 0.28 + HOLDS[nh[0]]; nh[0] += 1
        elif w[-1] in ",:": t += 0.16
json.dump({"words": words, "_doc": "STAND-IN timings (synth48.py), replaced by the take"}, open("scratchpad/fw_words.json", "w"))
print(len(words), "words", round(t, 1), "s")
