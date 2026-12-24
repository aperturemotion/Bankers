# the hook's camera on paper: image speed per frame and where the tag, the suitcase and its FLIGHT tag sit in the picture (0-1 across, 0-1 down). i48_frame.py [frames...]
import json,re,sys,numpy as np
AV=sys.argv[1:]; sys.argv=["x","out/cam_s.json"]
exec(open("scratchpad/camflow.py").read().split("def flow")[0]); C=d["cam"]; O=np.array([70,0,60.])
t=open("src/w3d/i48_fall.ts").read(); R=int(re.search(r"FALL_R = (\d+)",t)[1]); FL=json.loads(re.search(r"FALL = (\[\[.*?\]\])",t,re.S)[1])
def rot(q,v): u=np.array(q[:3]); return v+2*np.cross(u,np.cross(u,v)+q[3]*v)
def uv(f,p):
    a,z=proj(C[f],np.array(p)+O); return a/np.array([1080,1920])
def spd(f):
    k0,k1=C[f],C[f+1]; D=np.linalg.norm(np.array(k0["pos"])-np.array(k0["target"])); P=np.array(k0["target"])+cloud*D*.35; a,_=proj(k0,P); b,_=proj(k1,P); m=b-a; return np.median(np.linalg.norm(m,axis=1)),np.median(m,axis=0)
F=[int(x) for x in AV] or [0,10,24,45,65,85,100,106,112,118,123,128,132,136,139,141]
for f in F:
    if f>=R: r=FL[min(f-R,len(FL)-1)]; p0,q0=np.array(r[:3]),r[3:7]; pc,qc=np.array(r[-7:-4]),r[-4:]
    else: p0,q0,pc,qc=np.array([0,.04,0]),[0,0,0,1],np.array([.10,.24+.062+.30,.41]),[0,0,0,1]
    T=uv(f,[p0+rot(q0,np.array([x*.33,.06,y*.205])) for x in (-1,1) for y in (-1,1)]); S=uv(f,[pc+rot(qc,np.array([0,-.33,0])),pc+rot(qc,np.array([0,.33,0]))]); L=uv(f,[pc+np.array([0,.45,0]),pc+np.array([0,.82,0])]); v,m=spd(f)
    print(f"{f:4} v {v:5.1f} ({m[0]:6.1f},{m[1]:6.1f}) | tag x {T[:,0].min():.2f}-{T[:,0].max():.2f} y {T[:,1].min():.2f}-{T[:,1].max():.2f} | case y top {S[1][1]:.2f} foot {S[0][1]:.2f} x {S[0][0]:.2f} | flight tag y {L[1][1]:.2f}-{L[0][1]:.2f} x {L[0][0]:.2f}")
