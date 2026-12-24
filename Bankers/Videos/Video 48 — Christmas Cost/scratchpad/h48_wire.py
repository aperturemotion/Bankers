# quick picture of the tower through a camera pose: python3 h48_wire.py out.png  (boxes as shaded faces, painter's order)
import json, math, sys
from PIL import Image, ImageDraw
J=json.load(open("out/h48_fall.json")); d=J["d"]; out=J["out"]; R=d["T"]["R"]; B=d["BOX"]+d["FLOOR"]; TAG=d["TAG"]
COL={"plaid":(166,31,43),"winter":(18,53,107),"stripe":(214,120,120),"gold":(201,160,80),"holly":(240,235,220),"check":(40,90,60),"candy":(200,40,50),"flakes":(20,60,120),"pines":(199,159,108),"stars":(30,75,54),"dots":(241,238,232),"goldred":(230,200,120)}
def rot(q,v):
    x,y,z,w=q; tx=2*(y*v[2]-z*v[1]); ty=2*(z*v[0]-x*v[2]); tz=2*(x*v[1]-y*v[0]); return [v[0]+w*tx+y*tz-z*ty, v[1]+w*ty+z*tx-x*tz, v[2]+w*tz+x*ty-y*tx]
def cam(f):
    K=json.loads(open("out/h48_cam.json").read()); return K[str(f)]
def draw(f,W=270):
    HH=W*16//9; im=Image.new("RGB",(W,HH),(60,75,100)); dr=ImageDraw.Draw(im); k=cam(f); P=k["pos"]; T=k["target"]
    fw=[T[i]-P[i] for i in range(3)]; n=math.sqrt(sum(c*c for c in fw)); fw=[c/n for c in fw]; r=[-fw[2],0,fw[0]]; n=math.hypot(r[0],r[2]); r=[c/n for c in r]; up=[r[1]*fw[2]-r[2]*fw[1], r[2]*fw[0]-r[0]*fw[2], r[0]*fw[1]-r[1]*fw[0]]
    th=math.tan(math.radians(k["fov"])/2)
    def pr(p):
        q=[p[i]-P[i] for i in range(3)]; z=sum(q[i]*fw[i] for i in range(3)); 
        if z<0.06: return None
        return (W/2+sum(q[i]*r[i] for i in range(3))/(z*th)*HH/2, HH/2-sum(q[i]*up[i] for i in range(3))/(z*th)*HH/2)
    faces=[]
    def box(p,q,h,c):
        for ax in range(3):
            for s in (-1,1):
                nrm=[0,0,0]; nrm[ax]=s; nn=rot(q,nrm); ctr=[p[i]+nn[i]*h[ax] for i in range(3)]
                if sum((P[i]-ctr[i])*nn[i] for i in range(3))<=0: continue
                a,b=[i for i in range(3) if i!=ax]; V=[]
                for sa,sb in ((-1,-1),(1,-1),(1,1),(-1,1)):
                    v=[0,0,0]; v[ax]=s*h[ax]; v[a]=sa*h[a]; v[b]=sb*h[b]; vv=rot(q,v); V.append(pr([p[i]+vv[i] for i in range(3)]))
                if None in V: continue
                sh=0.6+0.4*max(0,nn[1]*0.6+nn[2]*0.5-nn[0]*0.3); faces.append((sum((ctr[i]-P[i])**2 for i in range(3)),V,tuple(int(x*sh) for x in c)))
    box([0,d["STOOL"]["y"]/2,0],[0,0,0,1],[d["STOOL"]["w"]/2,d["STOOL"]["y"]/2,d["STOOL"]["d"]/2],(120,80,50))
    if f<=R:
        S=json.load(open("out/h48_stand.json"))[str(f)]; L=[(o["p"],o["q"]) for o in S]
        L+=[(b["p"],[0,math.sin(b["yaw"]/2),0,math.cos(b["yaw"]/2)]) for b in d["FLOOR"]]
        t=d["track"][f]; ro=t["roll"]; sp=t["spin"]; z=[0,0,math.sin(ro/2),math.cos(ro/2)]; y=[0,math.sin(sp/2),0,math.cos(sp/2)]; q=[z[3]*y[0]-z[2]*y[1]+0, z[3]*y[1]+z[2]*y[0], z[2]*y[3], z[3]*y[3]]; o=rot(q,[0,-TAG["h"]*0.415,0]); L.append(([t["e"][i]+o[i] for i in range(3)],q))
    else:
        o=out[min(f-R,len(out)-1)]; L=[(o[i*7:i*7+3],o[i*7+3:i*7+7]) for i in range(len(o)//7)]
    for i,(p,q) in enumerate(L):
        if i<len(B): b=B[i]; box(p,q,[b["w"]/2,b["h"]/2,b["d"]/2],COL.get(b["paper"],(150,150,150)))
        else: box(p,q,[TAG["w"]/2,TAG["h"]/2,0.006],(250,245,225))
    for _,V,c in sorted(faces,key=lambda x:-x[0]): dr.polygon(V,fill=c,outline=(20,20,20))
    dr.text((4,4),str(f),fill=(255,255,0)); return im
F=[int(x) for x in sys.argv[2:]]; ims=[draw(f) for f in F]; c=min(8,len(ims)); W,H=ims[0].size; rows=(len(ims)+c-1)//c; o=Image.new("RGB",(W*c,H*rows))
for i,m in enumerate(ims): o.paste(m,((i%c)*W,(i//c)*H))
o.save(sys.argv[1])
