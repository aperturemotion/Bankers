import json, sys, numpy as np
sys.argv=[sys.argv[0], sys.argv[1], "6"] + sys.argv[2:]
W_ = sys.argv[3:]
src=sys.argv[1]
exec(open("scratchpad/camflow.py").read().split("P0 = ")[0])
rng=np.random.default_rng(1); cloud=rng.normal(size=(60,3))
def speed(C):
    out=np.zeros(len(C)-1)
    for f in range(len(C)-1):
        k0,k1=C[f],C[f+1]; dist=np.linalg.norm(np.array(k0["pos"])-np.array(k0["target"]))
        pts=np.array(k0["target"])+cloud*dist*0.35; a,za=proj(k0,pts); b,zb=proj(k1,pts); ok=(za>0.05)&(zb>0.05)
        if ok.sum()<5: continue
        out[f]=np.median(np.linalg.norm(b[ok]-a[ok],axis=1))
    return out
S=speed(d["cam"])
for w in W_:
    n,r=w.split(":"); a,b=map(int,r.split("-"))
    s=[(S[f],f) for f in range(a,b-1) if not any(abs(f-c)<=1 for c in cuts)]
    v=np.array([x for x,_ in s]); print(f"{n} {a}-{b}: median {np.median(v):.1f} p90 {np.percentile(v,90):.1f} peak {v.max():.1f} px/f at {s[int(v.argmax())][1]}")
