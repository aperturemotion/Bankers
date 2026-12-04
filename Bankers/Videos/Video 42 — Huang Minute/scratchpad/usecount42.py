# usecount42.py — Timur's clip rules for V42 (2026-12-04):
#   rev 3: every downloaded clip/photo is used at most TWICE in the film;
#   rev 4: "if you use a video in one scene, you have to wait for 2 more scenes in order to use it again" — a file used in beat i may not
#          appear again before beat i+3.
# Counts each use of a media key inside Main.tsx's BEATS (k="…", M.key, a grid table's {k: "…"} via GRID, and a beat's uses: [...] list for
# components that pick their clips outside BEATS, e.g. the hook). Credits (cr("…")) are not uses. hm_* (the red interview) is banned.
import re, sys, collections
s = open("src/er/Main.tsx").read()
grid = re.findall(r'\{ k: "([A-Za-z0-9_]+)"', s[s.index("const GRID = ["):s.index("const GRID_ORDER")]) if "const GRID = [" in s else []
body = s[s.index("export const BEATS"):s.index("// ── CAPTIONS")]
body = re.sub(r'cr\("[^"]+"\)', "", body)
beats = re.split(r'\n  B\(', body)[1:]
media = open("src/er/media.ts").read()
src = dict(re.findall(r'"([A-Za-z0-9_]+)": "(media/[^"]+)"', media))
per = []
for b in beats:
    bid = re.search(r'id: "([^"]+)"', b).group(1)
    ks = re.findall(r'\bk="([A-Za-z0-9_]+)"', b) + re.findall(r'\bM\.([A-Za-z0-9_]+)', b)
    for u in re.findall(r'uses: \[([^\]]*)\]', b): ks += re.findall(r'"([A-Za-z0-9_]+)"', u)
    if "items={GRID" in b: ks += grid
    per.append((bid, ks))
uses = [k for _, ks in per for k in ks]
byfile = collections.Counter(src.get(k, k) for k in uses)
fail = []
for f_, n in byfile.items():
    if n > 2: fail.append(f"{f_} used {n}×")
last = {}
for i, (bid, ks) in enumerate(per):
    for fl in sorted(set(src.get(k, k) for k in ks)):
        if fl in last and i - last[fl][0] < 3: fail.append(f"{fl}: beat {last[fl][0]} ({last[fl][1]}) → beat {i} ({bid}), gap {i - last[fl][0]} < 3")
        last[fl] = (i, bid)
    if any(src.get(k, k) == src.get(k2, k2) for j, k in enumerate(ks) for k2 in ks[j + 1:]): fail.append(f"beat {bid} uses one file twice")
banned = [k for k in uses if k.startswith("hm_")]
missing = [k for k in uses if k not in src]
for i, (bid, ks) in enumerate(per): print(f"{i:2d} {bid:9s} {', '.join(ks)}")
twice = sorted(f for f, n in byfile.items() if n == 2)
print("FILES:", len(byfile), "| used twice:", ", ".join(twice))
if fail or banned or missing: print("FAIL", fail, banned, missing); sys.exit(1)
print("OK: every clip/photo ≤ 2 uses, never within 2 scenes of its last use; the red interview (hm_*) unused")
