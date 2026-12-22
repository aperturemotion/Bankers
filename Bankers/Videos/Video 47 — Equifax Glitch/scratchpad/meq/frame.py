import numpy as np, sys
R=6371e3; P0=(33.7925,-84.3870)
def nvec(lat,lon):
    la,lo=np.radians(lat),np.radians(lon); return np.array([np.cos(la)*np.cos(lo),np.cos(la)*np.sin(lo),np.sin(la)])
u0=nvec(*P0); lo0=np.radians(P0[1]); la0=np.radians(P0[0])
e=np.array([-np.sin(lo0),np.cos(lo0),0]); nn=np.cross(u0,e)
def loc(lat,lon,h=0):
    v=(R+h)*nvec(lat,lon)-R*u0; return np.array([v@e, v@u0, -(v@nn)])
C={'ATL':(33.75,-84.39),'NYC':(40.71,-74.0),'BOS':(42.36,-71.06),'MIA':(25.76,-80.19),'CHI':(41.88,-87.63),'DAL':(32.78,-96.8),'HOU':(29.76,-95.37),'DEN':(39.74,-104.99),'PHX':(33.45,-112.07),'LA':(34.05,-118.24),'SF':(37.77,-122.42),'SEA':(47.61,-122.33),'MSP':(44.98,-93.27),'DC':(38.9,-77.04),'SD':(32.7,-117.16),'ME':(44.8,-68.8),'NO':(29.95,-90.07)}
def proj(cp,ct,fov,p):
    f=ct-cp; f/=np.linalg.norm(f); r=np.cross(f,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,f)
    d=p-cp; z=d@f; t=np.tan(np.radians(fov)/2)
    return 540+ (d@r)/z/t*960, 960-(d@u)/z/t*960, z
def show(cp,ct,fov):
    for k,v in C.items():
        x,y,z=proj(np.array(cp),np.array(ct),fov,loc(*v)); print(f"{k:4s} x{x:7.0f} y{y:7.0f} {'IN' if 0<x<1080 and 0<y<1920 else '--'}")
if __name__=='__main__':
    cp=eval(sys.argv[1]); ct=eval(sys.argv[2]); fov=float(sys.argv[3]); show(cp,ct,fov)
