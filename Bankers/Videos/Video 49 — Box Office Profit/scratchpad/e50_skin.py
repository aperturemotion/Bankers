# V49 builder E (round 3): the clerk's own two hands, cut out of the cast's 2k body maps, enlarged 3x with fine skin grain, side by side in one picture (right hand | left hand);
# and the broad folds of her knit without its ribs. python3 scratchpad/e50_skin.py  → public/e50_people/chand_{color,normal,spec}.jpg, cloth_n.jpg
import numpy as np
from PIL import Image, ImageFilter
R='/home/user/bankers/Bankers/Resources/people/models/secretary/'; import os; D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/e50_people/'); rng=np.random.default_rng(7)
def grain(w,h,step):
    a=np.zeros((h,w),np.float32)
    for s,k in ((step,1.0),(step*2.3,0.7)):
        n=Image.fromarray((rng.random((int(h/s)+2,int(w/s)+2))*255).astype('uint8')).resize((w,h),Image.BICUBIC); a+=k*np.abs(np.asarray(n,np.float32)/255-0.5)*2
    return a
for kind,f in (('color','f011_body_color_bluegrey'),('normal','f011_body_normal'),('spec','f011_body_specular')):
    im=Image.open(R+f+'.jpg').convert('RGB'); W,H=im.size; out=[]
    for u0 in (0.0,0.8):
        c=im.crop((round(u0*W),0,round((u0+0.2)*W),round(0.27*H))); s=3*2048/W; c=c.resize((1230,1659),Image.LANCZOS); a=np.asarray(c,np.float32); g=grain(a.shape[1],a.shape[0],5)
        if kind=='color': a=a*(1.0-0.05*(g-0.8))[...,None]
        if kind=='normal': gy,gx=np.gradient(g); a=a.copy(); a[...,0]-=gx*40; a[...,1]+=gy*40
        out.append(a)
    Image.fromarray(np.clip(np.concatenate(out,1),0,255).astype('uint8')).save(D+'chand_'+kind+'.jpg',quality=88)
n=Image.open(R+'f011_body_normal.jpg').convert('RGB').resize((1024,1024),Image.LANCZOS).filter(ImageFilter.GaussianBlur(5)); a=(np.asarray(n,np.float32)/255-0.5); a[...,:2]*=1.5; Image.fromarray(np.clip((a+0.5)*255,0,255).astype('uint8')).save(D+'cloth_n.jpg',quality=90); print('ok')
# the taker on the left: the banker's left hand (crop = rig_left.json "crop")
import json
cr=json.load(open(D+'rig_left.json'))['crop']; RB=R.replace('secretary','banker')
for kind,f in (('color','m014_body_color_navy'),('normal','m014_body_normal'),('spec','m014_body_specular')):
    im=Image.open(RB+f+'.jpg').convert('RGB'); W,H=im.size; c=im.crop((round(cr[0]*W),round((1-cr[3])*H),round(cr[2]*W),round((1-cr[1])*H))); s=3*2048/W; c=c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS); a=np.asarray(c,np.float32); g=grain(a.shape[1],a.shape[0],5)
    if kind=='color': a=a*(1.0-0.05*(g-0.8))[...,None]
    if kind=='normal': gy,gx=np.gradient(g); a=a.copy(); a[...,0]-=gx*40; a[...,1]+=gy*40
    Image.fromarray(np.clip(a,0,255).astype('uint8')).save(D+'left_'+kind+'.jpg',quality=88)
