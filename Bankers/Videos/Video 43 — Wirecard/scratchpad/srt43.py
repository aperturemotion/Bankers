#!/usr/bin/env python3
# V43 — the subtitles SRT from the take's words (scratchpad/fw_words.json): one cue per sentence, long ones split at a comma
# near the middle; numbers written as on screen. (from V42 srt42.py)
import json, re, sys, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
W = json.load(open("scratchpad/fw_words.json"))["words"]
NUM = [("One point nine billion euros", "€1.9 billion"), ("one point nine billion euros", "€1.9 billion"), ("September twenty eighteen", "September 2018"),
       ("top thirty", "top 30"), ("twenty-four billion euros", "€24 billion"), ("In twenty nineteen", "In 2019"), ("June eighteenth, twenty twenty", "18 June 2020"),
       ("E Y", "EY"), ("June nineteenth", "19 June"), ("June twenty-second", "22 June"), ("seventy-two percent", "72%"),
       ("Ten thousand euros", "€10,000"), ("June seventeenth", "17 June"), ("about two thousand eight hundred", "about €2,800"),
       ("June twenty-fifth", "25 June"), ("December twenty twenty-two", "December 2022"), ("two hundred seventy days", "270 days"),
       ("index fund", "index fund?")]
def fix(t):
    for a, b in NUM: t = t.replace(a, b)
    return t
sents, cur = [], []
for w in W:
    cur.append(w)
    if re.search(r"[.?]$", w["t"]) or w is W[-1]: sents.append(cur); cur = []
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
