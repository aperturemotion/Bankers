# clearance of the two tower people (baked keys, blended to every frame) to the tower's rails, posts and to each other's gear
import json, sys, numpy as np
J=json.load(open('public/h50_people/crew.json')); B=open('public/h50_people/crew.bin','rb').read()
def P(k):
    q=J[k]; return np.concatenate([np.frombuffer(B,'<i2',p['n']*3*q['keys'],p['pos']).reshape(q['keys'],-1,3)/1e4 for p in q['parts']],1)
X=[-5.0,-2.5]; Z=[-12.2,-10.7]; seg=[]
for y in (.55,1.08):
    seg+=[((X[0],y,z),(X[1],y,z),.024,f'rail z{z} y{y}') for z in Z]+[((x,y,Z[0]),(x,y,Z[1]),.024,f'end rail x{x} y{y}') for x in X]
seg+=[((x,0,z),(x,1.12,z),.032,f'post {x},{z}') for x in X for z in Z]
for k,p,ry,s in (('winch',(-4.36,.004,-11.28),np.pi/2-.10,1.02),('caller',(float(sys.argv[1]) if len(sys.argv)>1 else -3.11,.004,-11.18),np.pi/2-.30,1.0)):
    V=P(k); c,n=np.cos(ry),np.sin(ry); best={}
    for f in range(82):
        u=min(J[k]['keys']-1.0001,(f+2)/3); a=int(u); v=(V[a]+(V[a+1]-V[a])*(u-a))*s
        w=np.stack([c*v[:,0]+n*v[:,2]+p[0], v[:,1]+p[1], -n*v[:,0]+c*v[:,2]+p[2]],1)
        for A,Q,r,name in seg:
            A,Q=np.array(A),np.array(Q); d=Q-A; t=np.clip(((w-A)@d)/(d@d),0,1); m=np.linalg.norm(w-A-t[:,None]*d,axis=1).min()-r
            if m<best.get(name,(9,0))[0]: best[name]=(m,f)
    print(k,'nearest (mm, frame):',[(n_,round(m*1000),f) for n_,(m,f) in sorted(best.items(),key=lambda x:x[1])[:3]],'max x',round(w[:,0].max(),3))
