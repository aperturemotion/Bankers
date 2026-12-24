# V48 revision 1, builder E: bakes the relief map of the United States for the AAA BOOKINGS display.
#   outlines: U.S. Census cartographic boundaries (us-atlas states-10m.json); heights: the open elevation tiles (USGS / NASA / ETOPO1). Both public domain.
#   writes public/tex/e48r_baked/map_{diff.jpg,nor.png,mr.jpg,mask.png} and src/w3d/e48r_mapdata.ts (outline, height grid, city points)
import json, math, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
G='/dev/shm/m48/E/out/geo'; OUT='/dev/shm/m48/E/public/tex/e48r_baked'
PW,PH=0.76,0.56; W=2048; H=int(round(W*PH/PW)); PXM=W/PW
d2r=math.pi/180; p1,p2,p0,l0=29.5*d2r,45.5*d2r,37.5*d2r,-96*d2r
n=(math.sin(p1)+math.sin(p2))/2; C=math.cos(p1)**2+2*n*math.sin(p1); R=6371.0; r0=R*math.sqrt(C-2*n*math.sin(p0))/n
def proj(lon,lat):
    lon=np.asarray(lon,float)*d2r; lat=np.asarray(lat,float)*d2r; r=R*np.sqrt(C-2*n*np.sin(lat))/n; t=n*(lon-l0); return r*np.sin(t), r0-r*np.cos(t)
def inv(x,y):
    q=r0-y; r=np.sqrt(x*x+q*q); t=np.arctan2(x,q); return (l0+t/n)/d2r, np.arcsin(np.clip((C-(r*n/R)**2)/(2*n),-1,1))/d2r
S=0.70/4620.0                       # metres of panel per km
CY=0.006                            # the map sits a little high: the figures stand over its south and the Gulf
def pan(lon,lat): x,y=proj(lon,lat); return x*S+0.004, y*S+CY      # panel metres, centre 0, y up
def px(x,y): return (x+PW/2)*PXM, (PH/2-y)*PXM
T=json.load(open(G+'/st.json')); sc,tr=T['transform']['scale'],T['transform']['translate']
arcs=[]
for a in T['arcs']:
    q=np.cumsum(np.array(a,float),axis=0); arcs.append(q*np.array(sc)+np.array(tr))
def ring(idx):
    o=[]
    for k in idx:
        a=arcs[k] if k>=0 else arcs[~k][::-1]; o.append(a if not o else a[1:])
    return np.concatenate(o)
SKIP={'02','15','60','66','69','72','78'}
def polys(g): return [g['arcs']] if g['type']=='Polygon' else g['arcs']
use={}; stp=[]
for g in T['objects']['states']['geometries']:
    if g['id'] in SKIP: continue
    for P in polys(g):
        for k,r in enumerate(P):
            stp.append((ring(r),k))
            for a in r: a=a if a>=0 else ~a; use[a]=use.get(a,0)+1
SS=2
def draw(fn):
    im=Image.new('L',(W*SS,H*SS),0); fn(ImageDraw.Draw(im)); return np.asarray(im.resize((W,H),Image.LANCZOS),float)/255
def pts(r): x,y=pan(r[:,0],r[:,1]); a,b=px(x,y); return [(p*SS,q*SS) for p,q in zip(a,b)]
def fill(D):
    for r,k in stp: D.polygon(pts(r),fill=255 if k==0 else 0)
land=draw(fill)
inner=draw(lambda D:[D.line(pts(arcs[a]),fill=255,width=int(2.6*SS),joint='curve') for a,c in use.items() if c>1])
coast=draw(lambda D:[D.line(pts(arcs[a]),fill=255,width=int(3.4*SS),joint='curve') for a,c in use.items() if c==1])
# elevation in the panel's grid
z=6; N=2**z; xs=range(int((-130+180)/360*N), int((-62+180)/360*N)+1)
import glob,os
ks=[tuple(map(int,os.path.basename(f)[:-4].split('_'))) for f in glob.glob(G+'/z6/*.png')]; X0=min(k[0] for k in ks); X1=max(k[0] for k in ks); Y0=min(k[1] for k in ks); Y1=max(k[1] for k in ks)
E=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256))
for X,Y in ks:
    a=np.asarray(Image.open(f'{G}/z6/{X}_{Y}.png').convert('RGB'),float); E[(Y-Y0)*256:(Y-Y0+1)*256,(X-X0)*256:(X-X0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
gx,gy=np.meshgrid((np.arange(W)+.5)/PXM-PW/2, PH/2-(np.arange(H)+.5)/PXM); lon,lat=inv((gx-0.004)/S,(gy-CY)/S)
tx=(lon+180)/360*N*256-X0*256; ty=(1-np.log(np.tan(lat*d2r)+1/np.cos(lat*d2r))/math.pi)/2*N*256-Y0*256
def samp(A,x,y):
    x=np.clip(x-.5,0,A.shape[1]-2); y=np.clip(y-.5,0,A.shape[0]-2); i=x.astype(int); j=y.astype(int); a=x-i; b=y-j
    return A[j,i]*(1-a)*(1-b)+A[j,i+1]*a*(1-b)+A[j+1,i]*(1-a)*b+A[j+1,i+1]*a*b
el=np.maximum(samp(E,tx,ty),0)
def blur(A,r):
    lo,hi=A.min(),A.max(); im=Image.fromarray(((A-lo)/(hi-lo+1e-9)).astype(np.float32)); return _g(np.asarray(im,float),r)*(hi-lo+1e-9)+lo
def _g(A,r):
    k=int(3*r)+1; w=np.exp(-0.5*(np.arange(-k,k+1)/r)**2); w/=w.sum(); B=np.pad(A,((k,k),(0,0)),'edge'); B=sum(w[i]*B[i:i+A.shape[0]] for i in range(2*k+1)); C_=np.pad(B,((0,0),(k,k)),'edge'); return sum(w[i]*C_[:,i:i+A.shape[1]] for i in range(2*k+1))
el=blur(el,1.1); base=blur(el,26)
hh=np.power(np.clip(el/3900,0,1.15),0.72)                               # 0…1, the plains lifted so the East keeps some shape
rel=hh+0.9*np.clip((el-base)/1500,-0.35,0.5)*0.55
rng=np.random.default_rng(48)
noise=_g(rng.random((H,W)),1.0); noise=(noise-noise.mean())/noise.std()
# distance from land (jump flooding) for the engraved water lines
sea=land<0.5
def dist(mask):
    yy,xx=np.mgrid[0:H,0:W]; bx=np.where(mask,xx,-99999); by=np.where(mask,yy,-99999); s=256
    while s>=1:
        for dy in(-s,0,s):
            for dx in(-s,0,s):
                if dx==0 and dy==0: continue
                X=np.roll(bx,(dy,dx),(0,1)); Y=np.roll(by,(dy,dx),(0,1)); b=(X-xx)**2.+(Y-yy)**2.<(bx-xx)**2.+(by-yy)**2.; bx=np.where(b,X,bx); by=np.where(b,Y,by)
        s//=2
    return np.hypot(bx-xx,by-yy)
D=dist(~sea)
wl=sum(np.exp(-((D-q)/1.15)**2)*a for q,a in((13,.8),(25,.62),(40,.47),(58,.34),(80,.22)))*sea
gr=np.zeros((H,W))
for L in range(-140,-50,10): gr=np.maximum(gr,np.exp(-(((lon-L)*np.cos(lat*d2r)*111.2*S*PXM)/1.0)**2))
for L in range(10,70,10): gr=np.maximum(gr,np.exp(-(((lat-L)*111.2*S*PXM)/1.0)**2))
gr*=sea*np.clip((D-14)/30,0,1)
# metal inlay: state lines and coast in brass; the sea navy lacquer; the land blue enamel, paler with height, snow on the peaks
c=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],float)/255
def ramp(v,st):
    o=np.zeros(v.shape+(3,)); 
    for k in range(3): o[...,k]=np.interp(v,[s[0] for s in st],[c(s[1])[k] for s in st])
    return o
LA=ramp(hh+0.035*noise*0.5,[(0,'#1A4377'),(.12,'#1E4A82'),(.32,'#285892'),(.5,'#3A6AA2'),(.7,'#5681B4'),(.86,'#7FA3CB'),(1,'#B2C8E2')])
gy_,gx_=np.gradient(rel); sh=np.clip(0.5+(-gx_*0.7-gy_*0.9)*-7.5,0.16,0.92)[...,None]    # baked light from the upper left keeps the shape under lit figures
LA=LA*(0.62+0.76*sh)
SE=ramp(np.clip(D/420,0,1),[(0,'#12315E'),(.25,'#0D274F'),(1,'#081A38')])*(1+0.035*noise[...,None]*0.5)
br=c('#C79A4E')
A=SE*(1-land[...,None])+LA*land[...,None]
A=A*(1-wl[...,None]*0.55)+np.array([.36,.5,.7])*wl[...,None]*0.55
A=A*(1-gr[...,None]*0.4)+np.array([.62,.55,.38])*gr[...,None]*0.4
m=np.clip(inner*0.95,0,1)[...,None]; A=A*(1-m)+br*m*(0.96+0.1*noise[...,None]*0.4)
A=A*(1-coast[...,None])+c('#D8AE62')*coast[...,None]
Image.fromarray((np.clip(A,0,1)*255).astype(np.uint8)).save(OUT+'/map_diff.jpg',quality=90,subsampling=0)
# normal map from the relief (land) with the lines standing a hair proud, in linear space
hz=rel*land*0.014*PXM*0.9+(inner+coast)*0.9+noise*0.05+wl*-0.5+gr*-0.4
gy_,gx_=np.gradient(hz); nn=np.stack([-gx_,gy_,np.ones_like(hz)],-1); nn/=np.linalg.norm(nn,axis=-1,keepdims=True)
Image.fromarray(((nn*.5+.5)*255).astype(np.uint8)).save(OUT+'/map_nor.jpg',quality=93,subsampling=0)
met=np.clip(np.maximum(inner,coast),0,1); ro=np.clip(0.56+0.05*noise*0.5-0.16*sea-0.18*met,0.2,1)
Image.fromarray((np.stack([np.zeros_like(ro),ro,met*0.85],-1)*255).astype(np.uint8)).save(OUT+'/map_mr.jpg',quality=90,subsampling=0)
Image.fromarray((np.clip(land,0,1)*255).astype(np.uint8)).save(OUT+'/map_mask.png',optimize=True)
# geometry data: the land's outline (largest rings, simplified) and a coarse height grid
def simp(P,eps):
    P=np.array(P); keep=np.zeros(len(P),bool); keep[0]=keep[-1]=True; st=[(0,len(P)-1)]
    while st:
        a,b=st.pop(); 
        if b-a<2: continue
        v=P[b]-P[a]; L=np.hypot(*v); q=P[a+1:b]-P[a]; dd=np.abs(v[0]*q[:,1]-v[1]*q[:,0])/L if L>1e-12 else np.hypot(q[:,0],q[:,1]); i=int(dd.argmax())
        if dd[i]>eps: k=a+1+i; keep[k]=True; st+=[(a,k),(k,b)]
    return P[keep]
ol=[]
for g in T['objects']['nation']['geometries']:
    for P in polys(g):
        r=ring(P[0]); 
        if r[:,0].max()<-126 or r[:,0].min()>-60 or r[:,1].min()<24 or r[:,1].max()>50.5: continue
        x,y=pan(r[:,0],r[:,1]); q=np.stack([x,y],1); ar=abs(0.5*np.sum(x*np.roll(y,-1)-np.roll(x,-1)*y))
        if ar<1.2e-5: continue
        m_=len(q)//2; s=np.concatenate([simp(q[:m_+1],0.0005)[:-1],simp(q[m_:],0.0005)[:-1]]); ol.append([round(float(v),4) for v in s.reshape(-1)])
gw,gh=191,141; gxx=np.linspace(0,W-1,gw); gyy=np.linspace(0,H-1,gh); GX,GY=np.meshgrid(gxx,gyy); hg=samp(blur(rel,3.2),GX+.5,GY+.5)
cities=dict(SEA=(-122.33,47.61),BOS=(-71.06,42.36),NYC=(-74,40.71),CHI=(-87.63,41.88),DEN=(-104.99,39.74),LAX=(-118.24,34.05),DFW=(-96.8,32.8),ATL=(-84.39,33.75),MIA=(-80.2,25.76),MSP=(-93.27,44.98),PHX=(-112.07,33.45),SLC=(-111.89,40.76),SFO=(-122.42,37.77),STL=(-90.2,38.63),IAH=(-95.37,29.76),DTW=(-83.05,42.33),IAD=(-77.04,38.9))
ct={k:[round(float(v),4) for v in pan(*p)] for k,p in cities.items()}
open('/dev/shm/m48/E/src/w3d/e48r_mapdata.ts','w').write('// made by scratchpad/e48r_map.py: the land outline (x, y pairs, metres on the panel), a height grid (rows from the top) and the cities\n'
 +f'export const MAP_W = {PW}, MAP_H = {PH}, GW = {gw}, GH = {gh};\nexport const OUTLINE: number[][] = '+json.dumps(ol,separators=(',',':'))+';\nexport const CITY: Record<string, [number, number]> = '+json.dumps(ct,separators=(',',':'))+' as any;\n'
 +'export const HEIGHTS = "'+''.join('%02x'%int(np.clip(v,0,1.3)/1.3*255) for v in hg.reshape(-1))+'";\n')
print('rings',len(ol),[len(o)//2 for o in ol],ct); x,y=pan(np.array([-124.7,-67,-95.2,-81]),np.array([48.4,44.8,49.4,25.1])); print(np.round(x,3),np.round(y,3))
