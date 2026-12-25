# the sunrise sky behind the rooftop, drawn from noise (own work, no photo): public/tex/d49_sky/d49_sky.jpg, 1200 x 1680 = 300 m x 420 m at 450 m
import numpy as np
from PIL import Image
W,H=1200,1680; rng=np.random.default_rng(11)
def up(a,w,h): return np.asarray(Image.fromarray(a.astype(np.float32)).resize((w,h),Image.BICUBIC))
def fbm(sx,sy,o=6,g=.52):
    s=np.zeros((H,W)); a=1; t=0
    for k in range(o):
        n=rng.random((int(sy*2**k)+3,int(sx*2**k)+3)); s+=a*up(n,W,H); t+=a; a*=g
    return s/t
y=np.linspace(380,-40,H)[:,None]; el=np.degrees(np.arctan2(y-3,450)); x=np.linspace(-150,150,W)[None,:]
hexs=lambda h: np.array([int(h[i:i+2],16) for i in (1,3,5)])/255.
stops=[(-6,"#EFAE8E"),(0,"#F9BE97"),(6,"#FDC59A"),(13,"#FBB08C"),(19,"#F39A90"),(25,"#DB8FA2"),(31,"#A98FBE"),(37,"#7690C8"),(42,"#5784C0")]
e=[s[0] for s in stops]; C=np.array([hexs(s[1]) for s in stops]); base=np.stack([np.interp(el[:,0],e,C[:,i]) for i in range(3)],1)[:,None,:]*np.ones((1,W,1))
# the sun is out of the picture, low on the left: its glow
d=np.hypot((x+165)/95,(y-26)/62); gl=np.exp(-d**1.5)[...,None]; base=base*(1-gl*.75)+np.array([1.0,.88,.66])*gl*.75
# cloud banks: long streets of altocumulus, thinner toward the horizon, lit from below left
warp=fbm(3,4,4); n1=fbm(3.2,16,7,.58); n2=fbm(9,44,6,.6); n=.62*n1+.38*n2+.16*(warp-.5)
sh=np.roll(n,(-10,16),(0,1))
amt=np.interp(el[:,0],[0,6,14,20,34,44],[0,.10,.6,1.0,1.0,1.0])[:,None]; dens=np.clip((n-.505)/.15,0,1)**1.1*amt; lit=np.clip((n-sh)*7+.55,0,1)
hot=np.stack([np.interp(el[:,0],[4,14,26,40],c) for c in ([1.,1.,.99,.97],[.80,.70,.74,.83],[.62,.60,.70,.84])],1)[:,None,:]; cool=np.stack([np.interp(el[:,0],[4,14,26,40],c) for c in ([.88,.74,.56,.48],[.58,.52,.52,.57],[.58,.62,.72,.76])],1)[:,None,:]
cl=cool*(1-lit[...,None])+hot*lit[...,None]; k=(dens*.86)[...,None]; im=base*(1-k)+cl*k
im+= (rng.random((H,W,1))-.5)*.012
Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).save("public/tex/d49_sky/d49_sky.jpg",quality=90)
Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).resize((480,672)).save("out/ref/sky.png")
