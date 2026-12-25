# V48 revision 1, builder E: bakes the poinsettia's bract and leaf skins (colour + normal) and the crinkled foil's normal map. Own work, no sources.
import numpy as np
from PIL import Image
OUT='/dev/shm/m48/E/public/tex/e48r_baked/'; W,H=512,1024; rng=np.random.default_rng(7)
def g(A,r):
    k=int(3*r)+1; w=np.exp(-0.5*(np.arange(-k,k+1)/r)**2); w/=w.sum(); B=np.pad(A,((k,k),(0,0)),'edge'); B=sum(w[i]*B[i:i+A.shape[0]] for i in range(2*k+1)); C=np.pad(B,((0,0),(k,k)),'edge'); return sum(w[i]*C[:,i:i+A.shape[1]] for i in range(2*k+1))
def nz(r): a=g(rng.random((H,W)),r); return (a-a.mean())/a.std()
def worley(nx,ny):
    P=[[(i+rng.random())/nx*W,(j+rng.random())/ny*H] for i in range(-1,nx+1) for j in range(-1,ny+1)]; P=np.array(P); yy,xx=np.mgrid[0:H,0:W]; f1=np.full((H,W),1e9); f2=f1.copy()
    cw,ch=W/nx,H/ny
    for x,y in P:
        x0,x1,y0,y1=int(max(0,x-2*cw)),int(min(W,x+2*cw)),int(max(0,y-2*ch)),int(min(H,y+2*ch))
        if x1<=x0 or y1<=y0: continue
        d=np.hypot(xx[y0:y1,x0:x1]-x,yy[y0:y1,x0:x1]-y); a=f1[y0:y1,x0:x1]; b=f2[y0:y1,x0:x1]; b[:]=np.where(d<a,a,np.minimum(b,d)); a[:]=np.minimum(a,d)
    return f1,f2
yy,xx=np.mgrid[0:H,0:W]; t=1-(yy+.5)/H; q=(xx+.5)/W*2-1; warp=nz(60)*0.012; q=q+warp*np.clip(1-np.abs(q),0,1); s=np.abs(q)
def skin(name,nv,rise,cols,vein_col,rib_col,seed,vk,rough):
    global rng; rng=np.random.default_rng(seed)
    d2=np.full((H,W),9.); near=np.zeros((H,W))
    for side in(-1,1):
        m=(q*side>=0)
        for k in range(-3,nv+1):
            t0=(k+(0.45 if side>0 else 0)+0.18*(rng.random()-.5))/nv*0.93; tk=t0+rise*(0.75*s+0.55*s**2.2)+0.006*np.sin(s*9+k); sl=np.hypot(1,rise*(0.75+1.2*s)*2.0*W/H*1.0); d=np.where(m,np.abs(t-tk)*H/sl,9e3); wd=3.4*(1-0.62*s)+0.7; L=np.exp(-(d/wd)**2)*np.clip((s-0.0)/0.03,0,1); near=np.maximum(near,L); d2=np.minimum(d2 if d2.max()>9 else d2+9e3,d)
    rib=np.exp(-((s*W/2)/(7.5*(1-0.72*t)+1.6))**2); f1,f2=worley(20,40); ter=np.exp(-((f2-f1)/2.2)**2)*0.6; f1b,f2b=worley(46,92); ter2=np.exp(-((f2b-f1b)/1.5)**2)*0.35
    v=np.clip(np.maximum(near,np.maximum(ter*0.55,ter2*0.6)),0,1); puff=np.sqrt(np.clip(d2/34,0,1))
    hgt=puff*7.0*np.clip(s/0.12,0,1)-near*2.2-rib*5.5-ter*1.6-ter2*0.7+nz(1.2)*0.10+nz(14)*0.9
    gy,gx=np.gradient(hgt); n=np.stack([-gx*0.55,gy*0.55,np.ones_like(hgt)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); Image.fromarray(((n*.5+.5)*255).astype(np.uint8)).save(OUT+name+'_nor.jpg',quality=92,subsampling=0)
    c=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],float)/255
    a,b,e,tip=map(c,cols); edge=np.clip((s-0.55)/0.45,0,1)**1.6
    C=a*(1-0.5*puff[...,None])+b*0.5*puff[...,None]; C=C*(1-0.62*edge[...,None])+e*0.62*edge[...,None]
    tb=np.clip((0.30-t)/0.30,0,1)[...,None]; C=C*(1-0.55*tb)+c(cols[2])*0.55*tb; tp=np.clip((t-0.8)/0.2,0,1)[...,None]; C=C*(1-0.35*tp)+tip*0.35*tp
    C=C*(1+0.075*nz(7)[...,None]*0.6+0.05*nz(1.6)[...,None]*0.6)
    V=(np.maximum(near*vk,np.maximum(ter*0.30,ter2*0.22)*vk))[...,None]; C=C*(1-V)+c(vein_col)*V; rk=(rib*np.clip(0.92-0.45*t,0,1))[...,None]; C=C*(1-rk)+c(rib_col)*rk
    Image.fromarray((np.clip(C,0,1)*255).astype(np.uint8)).save(OUT+name+'_diff.jpg',quality=91,subsampling=0)
skin('bract',9,0.20,('#B80F1C','#D01A25','#7E0711','#9A0C16'),'#8A0A15','#D9545A',11,0.62,0.5)
skin('leaf',9,0.17,('#1F4F2B','#2F6A38','#163B20','#23492A'),'#7FA468','#A9BE86',23,0.62,0.5)
# crumpled foil: folds in random directions, tileable
N=1024; y,x=np.mgrid[0:N,0:N]/N; r=np.random.default_rng(3); h=np.zeros((N,N))
wx=sum(np.sin(2*np.pi*(a*x+b*y)+p)*0.010 for a,b,p in((2,1,.3),(1,3,1.7),(3,-2,4.),(-1,2,2.2))); wy=sum(np.sin(2*np.pi*(a*x+b*y)+p)*0.010 for a,b,p in((1,2,.9),(3,1,2.7),(-2,3,1.),(2,-1,5.2)))
for i in range(46):
    f=2+i%9; a=r.integers(-f,f+1); b=r.integers(-f,f+1)
    if a==0 and b==0: continue
    u=a*(x+wx)+b*(y+wy)+r.random(); tri=np.abs(u-np.floor(u)-.5)*2; h+=np.minimum(tri,0.35+0.5*r.random())*(1.0/np.hypot(a,b))*r.choice([-1,1])
gy,gx=np.gradient(h*N*0.055,axis=(0,1)); nn=np.stack([-gx*0.85,gy*0.85,np.ones_like(h)],-1); nn/=np.linalg.norm(nn,axis=-1,keepdims=True); Image.fromarray(((nn*.5+.5)*255).astype(np.uint8)).resize((768,768),Image.LANCZOS).save(OUT+'foil_nor.jpg',quality=90,subsampling=0)
