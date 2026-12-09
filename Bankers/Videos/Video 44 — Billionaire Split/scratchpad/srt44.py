#!/usr/bin/env python3
# V44 — the subtitles SRT from the take's words (scratchpad/fw_words.json): one cue per sentence, long ones split at a comma
# near the middle; numbers written as on screen. (from V42 srt42.py)
import json, re, sys, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
W = json.load(open("scratchpad/fw_words.json"))["words"]
NUM = [("Three thousand three hundred and two,", "3,302,"), ("three thousand", "3,000"), ("nineteen point seven trillion dollars", "$19.7 trillion"),
       ("nineteen point seven trillion", "$19.7 trillion"), ("twenty-five percent", "25%"), ("Three point nine trillion dollars", "$3.9 trillion"),
       ("eight point three billion", "8.3 billion"), ("two thousand three hundred seventy dollars", "$2,370"), ("third of December", "3rd of December"),
       ("U B S", "UBS"), ("would you get", "would you get?"), ("or a little", "or a little?")]
def fix(t):
    for a, b in NUM: t = t.replace(a, b)
    return t
sents, cur = [], []
for w in W:
    cur.append(w)
    if re.search(r"[.?]$", w["t"]) or w["t"] in ("get",) or w is W[-1]: sents.append(cur); cur = []
def tc(s):
    ms = round(s * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
cues = []
def add(t0, t1, txt):
    if len(txt) <= 44: cues.append((t0, t1, txt)); return
    ws = txt.split(); mid = len(txt) / 2; pos = lambda i: len(" ".join(ws[:i + 1]))
    cands = [i for i, w in enumerate(ws[:-1]) if w.endswith(",")] or list(range(len(ws) - 1))
    i = min(cands, key=lambda i: abs(pos(i) - mid)); A, Bt = " ".join(ws[:i + 1]), " ".join(ws[i + 1:])
    sp = t0 + (t1 - t0) * len(A) / (len(A) + len(Bt))
    add(t0, sp, A); add(sp, t1, Bt)
for s in sents: add(s[0]["a"], s[-1]["b"], fix(" ".join(w["t"] for w in s)))
open(sys.argv[1], "w").write("".join(f"{k + 1}\n{tc(a)} --> {tc(b)}\n{t}\n\n" for k, (a, b, t) in enumerate(cues)))
print(open(sys.argv[1]).read())
