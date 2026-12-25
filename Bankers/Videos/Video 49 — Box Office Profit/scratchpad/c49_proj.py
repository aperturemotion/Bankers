import json,math,sys
d=json.load(open('/dev/shm/m49/C/out/cam_s.json'))['cam']; O=(2000,0,400)
def pr(f,p):
    c=d[f]; P=[c['pos'][i]-O[i] for i in range(3)]; T=[c['target'][i]-O[i] for i in range(3)]
    fw=[T[i]-P[i] for i in range(3)]; n=math.hypot(*fw); fw=[v/n for v in fw]
    r=[-fw[2],0,fw[0]]; n=math.hypot(*r); r=[v/n for v in r]
    u=[r[1]*fw[2]-r[2]*fw[1], r[2]*fw[0]-r[0]*fw[2], r[0]*fw[1]-r[1]*fw[0]]
    q=[p[i]-P[i] for i in range(3)]; z=sum(q[i]*fw[i] for i in range(3)); th=math.tan(math.radians(c['fov']/2))
    if z<.02: return (9999,9999)
    return (540+960*sum(q[i]*r[i] for i in range(3))/(z*th), 960-960*sum(q[i]*u[i] for i in range(3))/(z*th))
for f in map(int,sys.argv[1:]):
    s=lambda p:'%5d,%5d'%pr(f,p)
    a=pr(f,(-.25,1.205,0));b=pr(f,(-.25,1.293,0))
    print(f,'pos',[round(d[f]['pos'][i]-O[i],2) for i in range(3)],'B',s((-.25,1.293,0)),'T',s((.25,1.205,0)),'cap%3d'%(a[1]-b[1]),'plate',s((0,1.082,0)),'key',s((.335,.80,0)),'base',s((0,0,0)),'fl.5',s((0,0,.5)),'fl1',s((0,0,1.0)))
