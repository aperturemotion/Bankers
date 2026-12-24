# flicker finder on consecutive stills: a pixel block that jumps away and back (|b−a| and |b−c| large, |a−c| small), after removing the slow glide
# by a small search. usage: e48r_flick.py dir first last x0 y0 x1 y1
import sys,numpy as np
from PIL import Image
d,a,b,x0,y0,x1,y1=sys.argv[1],*map(int,sys.argv[2:8]); F=[np.asarray(Image.open(f'{d}/f{f}.png').convert('RGB').crop((x0,y0,x1,y1)),float) for f in range(a,b+1)]
def warp_best(P,Q,R=4,bs=12):
    # per block: smallest mean abs difference of Q's block against P shifted by up to R px
    H,W=P.shape[0]//bs*bs,P.shape[1]//bs*bs; best=np.full((H//bs,W//bs),1e9); pad=np.pad(P,((R,R),(R,R),(0,0)),'edge')
    for dy in range(-R,R+1):
        for dx in range(-R,R+1):
            D=np.abs(pad[R+dy:R+dy+P.shape[0],R+dx:R+dx+P.shape[1]]-Q).mean(-1)[:H,:W].reshape(H//bs,bs,W//bs,bs).mean((1,3)); best=np.minimum(best,D)
    return best
S=[]
for i in range(1,len(F)-1):
    pq=warp_best(F[i-1],F[i]); nq=warp_best(F[i+1],F[i]); pn=warp_best(F[i-1],F[i+1],R=6); s=np.minimum(pq,nq)-0.6*pn; S.append(s); k=np.dstack(np.unravel_index(np.argsort(-s.ravel())[:4],s.shape))[0]
    print(a+i,'jump',[(round(float(s[y,x]),1),x0+x*12+6,y0+y*12+6) for y,x in k])
print('max',round(float(np.max(S)),1))
