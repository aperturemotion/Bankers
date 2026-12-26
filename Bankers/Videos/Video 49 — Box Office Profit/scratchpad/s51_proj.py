import json, math, numpy as np, sys
d=json.load(open('out/cam_s.json')); C=d['cam']; O=np.array([1000,0,400.]); LIFT=.13
def th(s):
    r=lambda x,a,b,u,v: u+(v-u)*(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
    return r(s,.026,.038,0,.494) if s<.12 else r(s,.414,.440,.494,math.pi/2) if s<.5 else r(s,.536,.545,math.pi/2,.35) if s<.55 else r(s,.552,.566,.35,math.pi/2)
def slope(S):
    t=y=0; n=600
    for i in range(n): a=th((i+.5)*S/n); t+=math.cos(a)*S/n; y-=math.sin(a)*S/n
    return .262+t,.205+y
z0,y0=slope(.396); PT={}
for n,cx in (('T',-.284),('S',.284)):
    for k,x,y in (('bl',-.281,.002),('br',.281,.002),('tl',-.281,.193),('tr',.281,.193),('top',0,.326),('b0',0,.0545),('c0',0,.1345)): PT[n+k]=np.array([cx+x, LIFT+y0+y*math.sin(.494), z0-y*math.cos(.494)])
PT['base_front']=np.array([0,LIFT+slope(.578)[1],slope(.578)[0]]); PT['film']=np.array([0,LIFT+.246,0]); PT['rear_edge']=np.array([0,LIFT+.2,-.6]); PT['edge']=np.array([0,0,1.1])
def cam(f):
    c=C[f]; return c
print(C[400] if not isinstance(C,dict) else list(C)[:3])
def proj(c,p):
    pos=np.array(c.get('pos',c.get('p'))); tg=np.array(c.get('target',c.get('t'))); fw=tg-pos; fw/=np.linalg.norm(fw); r=np.cross(fw,[0,1,0]); r/=np.linalg.norm(r); up=np.cross(r,fw); q=p+O-pos; z=q@fw; h=math.tan(math.radians(c['fov'])/2); return 540+(q@r)/(z*h*9/16)*540, 960-(q@up)/(z*h)*960
for f in [int(a) for a in sys.argv[1:]]:
    c=C[f]; R={k:proj(c,p) for k,p in PT.items()}; X=[v[0] for k,v in R.items() if k[0] in 'TS' and len(k)==3]
    print(f,'plaques x %.0f…%.0f'%(min(X),max(X)),'cap T %.1f S %.1f'%(math.dist(R['Tb0'],R['Tc0']),math.dist(R['Sb0'],R['Sc0'])),{k:tuple(int(a) for a in R[k]) for k in ('Ttop','Stop','Tbl','Sbr','base_front','film','rear_edge','edge')})
