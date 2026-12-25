#!/usr/bin/env python3
# What did each builder's mirror change against the start of the round (commit 20c1010)? merge49.py [take X …]: copies X's own files into the film folder.
import filecmp,os,sys,shutil,collections
B="/dev/shm/m49/base"; R="/home/user/bankers/Bankers/Videos/Video 49 — Box Office Profit"; M="/home/user/m49"
SKIP={"src/_stills.tsx","src/w3d/stations.tsx"}; pub=set(open("/dev/shm/m49/base_public.txt").read().split("\n"))
def changed(x):
    out=[]
    for top in ("src","scratchpad","public"):
        for d,ds,fs in os.walk(f"{M}/{x}/{top}"):
            ds[:]=[q for q in ds if q not in ("node_modules","__pycache__")]
            for f in fs:
                p=os.path.join(d,f); r=os.path.relpath(p,f"{M}/{x}")
                if r in SKIP or f.endswith(".pyc"): continue
                if top=="public":
                    if r in pub: 
                        q=f"{R}/{r}"
                        if os.path.exists(q) and os.path.getsize(q)!=os.path.getsize(p): out.append(r)
                    else: out.append(r)
                elif not os.path.exists(f"{B}/{r}") or not filecmp.cmp(p,f"{B}/{r}",False): out.append(r)
    return out
W=[c for c in "ABCDEFGH" if os.path.isdir(f"{M}/{c}")]; ch={c:changed(c) for c in W}
own=collections.defaultdict(list)
for c in W:
    for r in ch[c]: own[r].append(c)
if len(sys.argv)>2 and sys.argv[1]=="take":
    for c in sys.argv[2:]:
        n=0
        for r in ch[c]:
            if r.startswith("scratchpad/") and r in ("scratchpad/stq.sh","scratchpad/fast.mjs"): continue
            d=f"{R}/{r}"
            if os.path.exists(d) and not filecmp.cmp(d,f"{M}/{c}/{r}",False) and len(own[r])>1: print("CLASH, not taken:",r,own[r]); continue
            os.makedirs(os.path.dirname(d),exist_ok=True)
            if not os.path.exists(d) or not filecmp.cmp(d,f"{M}/{c}/{r}",False): shutil.copy2(f"{M}/{c}/{r}",d); n+=1
        print(c,"files taken:",n)
else:
    for c in W: print(c,len(ch[c]),"changed; src:",*[r[4:].replace("w3d/","") for r in ch[c] if r.startswith("src/")])
    print("TWICE:"); [print(" ",r,"".join(o)) for r,o in sorted(own.items()) if len(o)>1 and any(not filecmp.cmp(f"{M}/{o[0]}/{r}",f"{M}/{q}/{r}",False) for q in o[1:])]
