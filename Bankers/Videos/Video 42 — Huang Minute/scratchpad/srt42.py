#!/usr/bin/env python3
# V42 — the subtitles SRT from the take's words (scratchpad/fw_words.json): one cue per sentence, long ones split at a comma
# near the middle; numbers written as on screen.
import json, re, sys, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
W = json.load(open("scratchpad/fw_words.json"))["words"]  # rev 15: the voice as recorded, no pauses (Timur: "do not basically cut the voiceover")
NUM = {"one hundred seventy-seven billion": "$177 billion", "one hundred thirty-three billion": "$133 billion", "forty-four billion": "$44 billion",
       "one and a half billion": "$1.5 billion", "sixty-one million": "$61 million", "twenty-five percent": "25%", "twenty twenty-two": "2022",
       "one point two six trillion": "$1.26 trillion", "thirtieth": "30th", "thirty days": "30 days", "top ten": "top 10", "a million": "$1 million"}
def fix(t):
    for a, b in NUM.items(): t = t.replace(a, b)
    return t.replace("$177 billion dollars", "$177 billion").replace("$133 billion dollars", "$133 billion").replace("$1.26 trillion dollars", "$1.26 trillion").replace("$1 million dollars", "$1 million")
sents, cur = [], []
for w in W:
    cur.append(w)
    if re.search(r"[.?]$", w["t"]) or w is W[-1]: sents.append(cur); cur = []
def tc(s):
    ms = round(s * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
cues = []
for s in sents:
    t0, t1, txt = s[0]["a"], s[-1]["b"], fix(" ".join(w["t"] for w in s))
    if len(txt) <= 44: cues.append((t0, t1, txt)); continue
    ws = txt.split(); mid = len(txt) / 2; pos = lambda i: len(" ".join(ws[:i + 1]))
    cands = [i for i, w in enumerate(ws[:-1]) if w.endswith(",")] or list(range(len(ws) - 1))
    i = min(cands, key=lambda i: abs(pos(i) - mid)); A, Bt = " ".join(ws[:i + 1]), " ".join(ws[i + 1:])
    sp = t0 + (t1 - t0) * len(A) / (len(A) + len(Bt))
    cues.append((t0, sp, A)); cues.append((sp, t1, Bt))
cues[-1] = (cues[-1][0], cues[-1][1], cues[-1][2] + ("?" if not cues[-1][2].endswith("?") else ""))
open(sys.argv[1], "w").write("".join(f"{k + 1}\n{tc(a)} --> {tc(b)}\n{t}\n\n" for k, (a, b, t) in enumerate(cues)))
print(open(sys.argv[1]).read())
