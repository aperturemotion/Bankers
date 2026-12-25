# search the caller's standing place: clear of rails, posts (radius) and of the winch desk + drum
import json, numpy as np
exec(open('scratchpad/h50_rail.py').read().split("for k,p,ry,s in")[0])
V=P('caller'); W=[V[int(min(29-1e-4,(f+2)/3))]*(1-(min(29-1e-4,(f+2)/3)%1))+V[int(min(29-1e-4,(f+2)/3))+1]*(min(29-1e-4,(f+2)/3)%1) for f in range(0,82,2)]
W=np.stack(W)[:, ::3]
ry0=np.pi/2-.10; c0,n0=np.cos(ry0),np.sin(ry0); wp=np.array([-4.36,.004,-11.28]); res=[]
boxes=[((-.05,0,.71),(.31,.38,1.09)),((-.15,0,.23),(.41,.99,.70))]
for ry in (np.pi/2-.30,np.pi/2-.20):
  c,n=np.cos(ry),np.sin(ry); R=np.stack([c*W[...,0]+n*W[...,2],W[...,1]+.004,-n*W[...,0]+c*W[...,2]],-1).reshape(-1,3)
  for x in np.arange(-3.20,-2.94,.03):
    for z in np.arange(-11.62,-11.08,.04):
      w=R+np.array([x,0,z]); m=9; nm=''
      for A,Q,r,name in seg:
        A,Q=np.array(A),np.array(Q); d=Q-A; t=np.clip(((w-A)@d)/(d@d),0,1); q=np.linalg.norm(w-A-t[:,None]*d,axis=1).min()-r
        if q<m: m,nm=q,name
      l=(w-wp); L=np.stack([c0*l[:,0]-n0*l[:,2],l[:,1],n0*l[:,0]+c0*l[:,2]],1)/1.02
      bm=min(np.linalg.norm(np.maximum(np.maximum(np.array(a)-L,L-np.array(b)),0),axis=1).min() for a,b in boxes)
      # spare drum on the deck, box [-4.0..-3.5]x[-12.05..-11.65]
      res.append((min(m,bm),round(m*1000),round(bm*1000),round(x,2),round(z,2),round(ry,3),nm))
for r in sorted(res,reverse=True)[:8]: print(r[1:])
