# project local points of a station at frames: f49_px.py ox oy oz "f1,f2" "x,y,z" ...
import json,sys,math
d=json.load(open('out/cam_s.json')); C=d['cam'] if 'cam' in d else d
O=[float(v) for v in sys.argv[1:4]]
def pr(k,p):
    s=lambda a,b:[a[i]-b[i] for i in range(3)]
    n=lambda a:math.sqrt(sum(v*v for v in a)); cr=lambda a,b:[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; dt=lambda a,b:sum(x*y for x,y in zip(a,b))
    fw=s(k['target'],k['pos']); L=n(fw); fw=[v/L for v in fw]; r=cr(fw,[0,1,0]); L=n(r); r=[v/L for v in r]; u=cr(r,fw); q=s(p,k['pos']); z=dt(q,fw); t=math.tan(math.radians(k['fov'])/2)
    return round(540+540*dt(q,r)/(z*t*.5625)),round(960-960*dt(q,u)/(z*t))
for f in sys.argv[4].split(','):
    k=C[int(f)]; print(f,[pr(k,[O[i]+float(v) for i,v in enumerate(p.split(','))]) for p in sys.argv[5:]])
