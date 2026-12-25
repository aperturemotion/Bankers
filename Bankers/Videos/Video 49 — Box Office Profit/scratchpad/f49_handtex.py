# crops the hand's part of the cast's 2k body maps, enlarges it 3x and adds fine skin grain (colour, normal, specular)
import json, numpy as np
from PIL import Image, ImageFilter
R='/home/user/bankers/Bankers/Resources/people/models/'; D='public/f49_hands/'
J=json.load(open(D+'hands.json')); rng=np.random.default_rng(7)
def cells(w,h,step):   # a Voronoi-like skin grain: blurred noise ridges at two scales
    a=np.zeros((h,w),np.float32)
    for s,k in ((step,1.0),(step*2.3,0.7)):
        n=Image.fromarray((rng.random((int(h/s)+2,int(w/s)+2))*255).astype('uint8')).resize((w,h),Image.BICUBIC)
        x=np.asarray(n,np.float32)/255; a+=k*np.abs(x-0.5)*2
    return a
for k,h in J.items():
    d,col,nor,spec=h['src']; u0,v0,u1,v1=h['crop']
    for kind,f in (('color',col),('normal',nor),('spec',spec)):
        im=Image.open(R+d+'/'+f+'.jpg').convert('RGB'); W,H=im.size
        c=im.crop((round(u0*W),round((1-v1)*H),round(u1*W),round((1-v0)*H)))
        s=3*2048/W; c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS)
        a=np.asarray(c,np.float32); g=cells(a.shape[1],a.shape[0],5)
        if kind=='color': a=a*(1.0-0.05*(g-0.8))[...,None]
        if kind=='normal':
            gy,gx=np.gradient(g); a[...,0]-=gx*46; a[...,1]+=gy*46
        Image.fromarray(np.clip(a,0,255).astype('uint8')).save(D+k+'_'+kind+'.jpg',quality=88)
        print(k,kind,c.size)
