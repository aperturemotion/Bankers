import numpy as np, subprocess, json, sys
src=open('scratchpad/camsmooth.py').read().split('cutset =')[0]
sys.argv=['x','out/cam_s.json']; exec(src)
V0=V.copy(); S=np.concatenate([[0],np.cumsum(V0[:200])])   # S[f] = travel from frame 0 to f
def plan(Vp, v0, T1, P, T2, end=94, vend=0.3):
    f=np.arange(0,end+1,0.25)
    up=np.where(f<T1, v0+(Vp-v0)*(0.5-0.5*np.cos(np.pi*f/T1)), Vp)
    dn=np.where(f>P, vend+(Vp-vend)*(0.5+0.5*np.cos(np.pi*np.clip((f-P)/(end-P),0,1))), Vp)
    v=np.minimum(up,dn); return f,v
tot=S[94]
print("S94",tot, "S36",S[36], "S13",S[13])
best=None
for Vp in [22,24,26,27]:
  for P in range(20,70):
    f,v=plan(Vp,10,12,P,0)
    s=np.concatenate([[0],np.cumsum((v[1:]+v[:-1])/2*0.25)])
    if s[-1]>=tot: break
  f,v=plan(Vp,10,12,P,0); s=np.concatenate([[0],np.cumsum((v[1:]+v[:-1])/2*0.25)]); s*=tot/s[-1]
  g=lambda F: np.interp(np.interp(F,f,s), S[:95], np.arange(95))
  print(Vp,P, " ".join(f"{F}->{g(F):.1f}" for F in [14,25,30,40,45,50,53,60,64,66,70,80,90]))
print("---")
for v0,Vp,T1 in [(20,28,10),(22,28.5,10),(24,28.5,8)]:
  for P in range(20,90):
    f,v=plan(Vp,v0,T1,P,0)
    s=np.concatenate([[0],np.cumsum((v[1:]+v[:-1])/2*0.25)])
    if s[-1]>=tot: break
  s*=tot/s[-1]
  g=lambda F: np.interp(np.interp(F,f,s), S[:95], np.arange(95))
  jer=np.abs(np.diff(v[::4],2)).max()
  print(v0,Vp,T1,P,f"jerk {jer:.2f}", " ".join(f"{F}->{g(F):.1f}" for F in [14,25,30,40,45,50,53,56,60,64,66,70,80,90]))
v0,Vp,T1=22,27.5,10
for P in range(20,90):
  f,v=plan(Vp,v0,T1,P,0)
  s=np.concatenate([[0],np.cumsum((v[1:]+v[:-1])/2*0.25)])
  if s[-1]>=tot: break
s*=tot/s[-1]
g=lambda F: float(np.interp(np.interp(F,f,s), S[:95], np.arange(95)))
tab=[round(g(F),4) for F in range(0,95)]
print("P",P)
open('/dev/shm/tmp47/warp.json','w').write(json.dumps(tab))
