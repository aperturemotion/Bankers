#!/usr/bin/env python3
# V49: list the public files the GPU box needs (picture only). A texture folder stays when its name is written in the tree-shaken film code.
#   python3 scratchpad/boxprune49.py <bundle dir>      -> writes <bundle dir>/../keep.txt (paths relative to the box folder), prints sizes
import subprocess, os, sys, re
film = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); os.chdir(film)
b = os.path.abspath(sys.argv[1]); box = os.path.dirname(b); name = os.path.basename(b); js = "/dev/shm/tmp49/b49.js"
subprocess.run(["node_modules/.bin/esbuild", "src/index.ts", "--bundle", "--tree-shaking=true", "--platform=browser", "--format=esm", "--outfile=" + js, "--log-level=error", "--loader:.svg=dataurl", "--loader:.css=empty"], check=True)
code = open(js, encoding="utf8").read()
named = lambda d: re.search(r"(?<![A-Za-z0-9_])" + re.escape(d) + r"(?![A-Za-z0-9])", code)
keep, kb, dropped = [], 0, []
for a, _, fs in os.walk(b):
    for f in fs:
        p = os.path.join(a, f); r = os.path.relpath(p, b)
        if f.endswith((".md", ".wav", ".mp3")): continue                               # picture only: no sound (the renderer needs the .map files)
        parts = r.split("/")
        if parts[0] == "public" and len(parts) > 2:
            d = parts[2] if parts[1] == "tex" and len(parts) > 3 else parts[1]
            if parts[1] == "tex" and len(parts) == 3: d = os.path.splitext(parts[2])[0]
            if not named(d): dropped.append(d); continue
        keep.append(name + "/" + r); kb += os.path.getsize(p)
open(box + "/keep.txt", "w").write("\n".join(keep) + "\n")
print(len(keep), "files", round(kb / 1e6), "MB; dropped folders:", " ".join(sorted(set(dropped))))
