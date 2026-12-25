# where the signs, towers and the show card stand in the frame (px of 1080 x 1920): python3 scratchpad/f50_proj.py <frames…>
import json,sys,math
import numpy as np
cam=json.load(open('out/cam_s.json'))['cam']; O=np.array([5000,0,400.])
TH=-math.pi/6; PO=[-0.10,0,-1.06]
def pw(x,y,z): return [PO[0]+x*math.cos(TH)+z*math.sin(TH),y,PO[2]-x*math.sin(TH)+z*math.cos(TH)]
def pr(k,p):
    pos=np.array(k['pos'])-O; t=np.array(k['target'])-O; f=t-pos; f/=np.linalg.norm(f); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f); d=np.array(p)-pos; z=d@f; q=math.tan(math.radians(k['fov'])/2); return (round(540+960*(d@r)/(z*q)),round(960-960*(d@u)/(z*q)))
H1=.49;H2=H1*1.18/2.797;T=.9;X1,X2=-.205,.198;C1,C2=(.36,.194),(.42,.238)
for f in map(int,sys.argv[1:]):
    k=cam[f]; P=lambda *p:pr(k,p)
    y1=T+H1+.006;y2=T+H2+.006
    print(f,'t1',P(X1-.105,T,.075),P(X1+.105,T+H1,.075),'sign1',P(X1-.18,y1+.194,.03),P(X1+.18,y1,.03),'t2',P(X2-.105,T,.075),P(X2+.105,T+H2,.075),'sign2',P(X2-.21,y2+.238,.03),P(X2+.21,y2,.03))
    c=pw(.13,0,.11);a=TH+.41;ux,uz=math.cos(a),-math.sin(a); s=lambda e,y:P(c[0]+e*.30*ux,y,c[2]+e*.30*uz)
    print('   show',s(-1,2.077),s(1,1.742),'slot',P(*pw(-.23,1.10,.345)),P(*pw(.23,1.10,.345)),'wheel c',P(*pw(.475,1.104,-.02)),'table edge',P(0,.9,.34), 'cap $2.8B',P(0,y1+.08,.03)[1]-P(0,y1,.03)[1])
