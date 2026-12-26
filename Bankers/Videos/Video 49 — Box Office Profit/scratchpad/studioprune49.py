#!/usr/bin/env python3
# V48: remove from out/studio/public every texture folder no module of the film names. Reachable modules = esbuild's metafile of src/index.ts
# (so the cloned engine's unused kits do not count); a folder is kept when its name is written anywhere in them.
#   python3 scratchpad/studioprune48.py [--dry]
import subprocess, json, os, sys, re, shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")); dry = "--dry" in sys.argv
m = "/dev/shm/tmp48/meta48.json"; os.makedirs("/dev/shm/tmp48", exist_ok=True)
subprocess.run(["node_modules/.bin/esbuild", "src/index.ts", "--bundle", "--tree-shaking=true", "--platform=browser", "--format=esm", "--outfile=/dev/shm/tmp48/b48.js", "--metafile=" + m, "--log-level=error", "--loader:.svg=dataurl", "--loader:.css=empty"], check=True)
mods = [k for k in json.load(open(m))["inputs"] if k.startswith("src/") and "audiodata" not in k]
code = open("/dev/shm/tmp48/b48.js", encoding="utf8").read()      # after tree shaking: only the code that is really used
root = "public" if dry else "out/studio/public"; keep = kb = drop = 0
for d in sorted(os.listdir(root + "/tex")):
    p = f"{root}/tex/{d}"
    if not os.path.isdir(p): continue
    s = sum(os.path.getsize(os.path.join(a, f)) for a, _, fs in os.walk(p) for f in fs)
    if re.search(r"(?<![A-Za-z0-9_])" + re.escape(d) + r"(?![A-Za-z0-9])", code): keep += 1; kb += s
    else:
        drop += 1
        if dry: print("drop", d, s // 1000, "kB")
        else: shutil.rmtree(p)
for d in sorted(os.listdir(root)):     # V49: old people, walk and hand folders no module names any more
    if re.search(r"(_people|_walk|_hands)$", d) and d not in code:
        print("drop", d)
        if not dry: shutil.rmtree(f"{root}/{d}")
print(f"{len(mods)} modules; keep {keep} folders {kb/1e6:.0f} MB, drop {drop}")
