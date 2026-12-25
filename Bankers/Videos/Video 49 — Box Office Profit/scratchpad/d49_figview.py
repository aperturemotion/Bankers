# quick numpy raster of the baked figures (no browser): python3 scratchpad/d49_figview.py out.png key:k:yaw ...
import json, sys, numpy as np
from PIL import Image
D="public/d49_people/"; J=json.load(open(D+"figures.json")); buf=open(D+"figures.bin","rb").read()
def fig(key,k):
    q=J[key]; P=[];N=[];I=[];C=[];b=0
    for p in q["parts"]:
        n=p["n"]; pos=np.frombuffer(buf,np.int16,n*3,p["pos"]+k*n*6).reshape(-1,3)/10000.; nor=np.frombuffer(buf,np.int16,n*3,p["nor"]+k*n*6).reshape(-1,3)/32767.
        idx=np.frombuffer(buf,np.uint32,p["ni"],p["idx"]).reshape(-1,3)+b; P.append(pos);N.append(nor);I.append(idx);C+= [ {"body":(.62,.66,.7),"head":(.8,.6,.5),"hair":(.3,.2,.15)}[p["kind"]] ]*n; b+=n
    P=np.concatenate(P);N=np.concatenate(N);I=np.concatenate(I);C=np.array(C)
    if "bands" in q:
        for l in q["bands"]:
            a=l["k"][k]; ax=np.array(a["ax"]); p=np.array(a["p"]).reshape(-1,3); d=np.array(a["d"]).reshape(-1,3); m=len(p); o=p+d*0.005
            V=np.concatenate([o-ax*l["w"],o+ax*l["w"]]); t=[[i,(i+1)%m,m+i] for i in range(m)]+[[(i+1)%m,m+(i+1)%m,m+i] for i in range(m)]
            I=np.concatenate([I,np.array(t)+len(P)]); P=np.concatenate([P,V]); N=np.concatenate([N,d,d]); C=np.concatenate([C,np.tile([.12,.13,.15],(2*m,1))])
        mk=np.array(q["marks"][k]).reshape(-1,6)
        for v in mk:
            c=v[:3]+v[3:]*0.008; r=.011; V=c+r*np.array([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]); t=[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]]
            I=np.concatenate([I,np.array(t)+len(P)]); P=np.concatenate([P,V]); N=np.concatenate([N,(V-c)/r]); C=np.concatenate([C,np.tile([1,1,.6],(6,1))])
    return P,N,I,C
def draw(P,N,I,C,yaw,S=520,span=2.3,cy=None):
    a=np.radians(yaw); R=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); P=P@R.T; N=N@R.T
    cy=(P[:,1].max()+P[:,1].min())/2; s=S/span; X=S/2+P[:,0]*s; Y=S/2-(P[:,1]-cy)*s; Z=P[:,2]
    img=np.full((S,S,3),.35); zb=np.full((S,S),-9.); L=np.array([-.5,.7,.5]); L/=np.linalg.norm(L)
    sh=(0.25+0.85*np.clip(N@L,0,1))[:,None]*C
    for t in I:
        x=X[t];y=Y[t]; x0,x1=int(max(0,np.floor(x.min()))),int(min(S-1,np.ceil(x.max()))); y0,y1=int(max(0,np.floor(y.min()))),int(min(S-1,np.ceil(y.max())))
        if x1<x0 or y1<y0: continue
        d=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2])
        if abs(d)<1e-9: continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); u=((y[1]-y[2])*(gx-x[2])+(x[2]-x[1])*(gy-y[2]))/d; v=((y[2]-y[0])*(gx-x[2])+(x[0]-x[2])*(gy-y[2]))/d; w=1-u-v
        m=(u>=-1e-6)&(v>=-1e-6)&(w>=-1e-6); z=u*Z[t[0]]+v*Z[t[1]]+w*Z[t[2]]; m&=z>zb[y0:y1+1,x0:x1+1]
        if not m.any(): continue
        zb[y0:y1+1,x0:x1+1][m]=z[m]; img[y0:y1+1,x0:x1+1][m]=(u[...,None]*sh[t[0]]+v[...,None]*sh[t[1]]+w[...,None]*sh[t[2]])[m]
    return img
out=[]
for a in sys.argv[2:]:
    k,i,y=a.split(":")[:3]; P,N,I,C=fig(k,int(i)); out.append(draw(P,N,I,C,float(y)))
n=len(out); c=min(n,5); r=(n+c-1)//c; W=np.zeros((r*520,c*520,3))
for i,o in enumerate(out): W[(i//c)*520:(i//c+1)*520,(i%c)*520:(i%c+1)*520]=o
Image.fromarray((np.clip(W,0,1)**(1/1.6)*255).astype(np.uint8)).save(sys.argv[1])
