# which Studio files differ from the hosted ones: reads the newest list_files answer for this artifact out of the session transcript. studiodiff48.py <transcript.jsonl>
import json,sys,hashlib,os
SL="0379c6ed-f539-4372-bda9-2763bd9a34d6"; best=None
def walk(o):
    global best
    if isinstance(o,dict): [walk(v) for v in o.values()]
    elif isinstance(o,list): [walk(v) for v in o]
    elif isinstance(o,str) and '"sha256"' in o and SL in o and o.lstrip().startswith("{"):
        try: d=json.loads(o)
        except Exception: return
        if d.get("slug")==SL and "files" in d: best=d
for l in open(sys.argv[1],errors="ignore"):
    if SL in l and "sha256" in l:
        try: walk(json.loads(l))
        except Exception: pass
H={f["path"]:f.get("sha256") for f in best["files"]}; L={}
for r,_,ff in os.walk("out/studio"):
    for f in ff: p=os.path.join(r,f); L[os.path.relpath(p,"out/studio")]=(hashlib.sha256(open(p,"rb").read()).hexdigest(),os.path.getsize(p))
ch=[p for p in L if H.get(p)!=L[p][0]]; gone=[p for p in H if p not in L]
print("hosted",best["version"],len(H),"local",len(L)); print("SEND",len(ch),round(sum(L[p][1] for p in ch)/1e6,1),"MB"); [print("  ",p,L[p][1],"new" if p not in H else "changed") for p in sorted(ch)]; print("REMOVE",len(gone)); [print("  ",p) for p in sorted(gone)]
