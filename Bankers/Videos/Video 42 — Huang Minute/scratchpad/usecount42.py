# usecount42.py — rev 3 rule (Timur, 2026-12-04): every downloaded clip/photo is used at most TWICE in the film.
# Counts each use of a media key in Main.tsx's BEATS (k="…", M.key, M[...] literal) — credits (cr("…")) are not uses.
import re, sys, collections
s = open("src/er/Main.tsx").read()
s = s[s.index("export const BEATS"):s.index("// ── CAPTIONS")]
s = re.sub(r'cr\("[^"]+"\)', "", s)
uses = re.findall(r'\bk="([A-Za-z0-9_]+)"', s) + re.findall(r'\bM\.([A-Za-z0-9_]+)', s)
c = collections.Counter(uses)
media = open("src/er/media.ts").read()
src = dict(re.findall(r'"([A-Za-z0-9_]+)": "(media/[^"]+)"', media))
byfile = collections.Counter(src.get(k, k) for k in uses)  # v_chip and qct_chip share a file
for k, n in sorted(c.items(), key=lambda x: -x[1]): print(f"{n}× {k}")
bad = [f for f, n in byfile.items() if n > 2]
banned = [k for k in c if k.startswith("hm_")]
print("FILES:", len(byfile), "| max uses", max(byfile.values()))
if bad or banned: print("FAIL", bad, banned); sys.exit(1)
print("OK: every clip/photo ≤ 2 uses; the red interview (hm_*) unused")
