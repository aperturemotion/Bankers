"""The pictures on the film strip (second 13): the movie itself, not a street. Left half: three frames of a hero's leap over the city at sunset
(this film's own stunt scene, stills 658/661/664 at full size, its green screen and rig replaced by this film's own sky d49_sky); right half: the
title as plain text in Figtree (our own typeface) on the same sky.   usage: s52_filmpics.py <folder with f658.png f661.png f664.png> [debug.png]"""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
D=sys.argv[1]; O="public/tex/b49_film/"; W,H=1080,782; Y0=430
SK=Image.open("public/tex/d49_sky/d49_sky.jpg").convert("RGB").resize((W,int(1680*W/1200)))
def sky(dy): a=np.asarray(SK.crop((0,dy,W,dy+H)),np.float32)/255; return np.clip((a-.5)*1.25+.44,0,1)*np.array([1.06,.92,1.0],np.float32)
# the rig around the leap, painted out; the arm that crosses it is put back  (x, y in the 1080x782 crop)
RIG=[(0,0,455,572),(0,0,302,606),(860,0,1080,420),(945,470,1080,690)]
ARM={658:[(475,380),(400,415),(340,490),(306,560),(318,615),(368,605),(380,545),(412,495),(485,455)],661:[(475,325),(390,360),(340,430),(302,480),(314,520),(366,505),(380,445),(424,412),(485,395)],664:[(485,235),(395,265),(350,320),(306,375),(316,425),(372,420),(388,365),(434,334),(495,315)]}
outs=[]
for i,f in enumerate((658,661,664),1):
    im=Image.open(f"{D}/f{f}.png").convert("RGB").crop((0,Y0,W,Y0+H)); c=np.asarray(im,np.float32)/255
    fg=((c[...,1]-np.maximum(c[...,0],c[...,2]))<.055).astype(np.uint8)*255; m=Image.fromarray(fg)
    m=m.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MaxFilter(3))
    a=np.asarray(m).copy(); keep=Image.new("L",(W,H),0); ImageDraw.Draw(keep).polygon(ARM[f],fill=255); keep=np.asarray(keep)>0
    for x0,y0,x1,y1 in RIG: z=np.zeros((H,W),bool); z[y0:y1,x0:x1]=True; a[z&~keep]=0
    outs.append((im,a))

def vig(a): y,x=np.mgrid[0:H,0:W]; r=((x/W-.5)**2+(y/H-.5)**2)*2; return a*(1-.35*r[...,None])
for i,(im,a) in enumerate(outs,1):
    m=Image.fromarray(a); e=np.asarray(m.filter(ImageFilter.GaussianBlur(1.6)),np.float32)/255; inner=np.asarray(m.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(4)),np.float32)/255
    c=np.asarray(im,np.float32)/255; L=c.mean(2,keepdims=True); s=sky(330); glow=np.clip(c[...,:1]-c[...,2:]-.42,0,1)*3.2
    f=L*np.array([.36,.27,.50])+np.array([.035,.02,.075])+glow*np.array([1.0,.62,.22]); rim=np.clip(e-inner,0,1)[...,None]; f=f+rim*np.array([.62,.34,.26])*.75
    o=vig(s*(1-e[...,None])+f*e[...,None]); Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8)).save(O+f"h{i}.jpg",quality=90)
# the title, growing a little from frame to frame, like a real title shot (portrait: the strip shows 0.765 : 1)
PW=598
for i in (1,2,3):
    s=(sky(520)*np.array([.34,.28,.62]))[:,241:241+PW]; g=Image.new("L",(PW,H),0); q=ImageDraw.Draw(g); F=lambda z:ImageFont.truetype("public/fonts/Figtree-ExtraBold.ttf",int(z)); k=.91+.03*i
    for t,y in (("AVENGERS:",H*.40),("DOOMSDAY",H*.60)): q.text((PW/2,H/2+(y-H/2)*k),t,fill=255,font=F(101*k),anchor="mm",stroke_width=1,stroke_fill=255)
    t=np.asarray(g,np.float32)[...,None]/255; h=np.asarray(g.filter(ImageFilter.GaussianBlur(24)),np.float32)[...,None]/255
    o=(s+h*np.array([.75,.36,.20])*.7)*(1-t)+t*np.array([1.,.96,.88]); Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8)).save(O+f"t{i}.jpg",quality=92); print("title width",q.textlength("DOOMSDAY",font=F(101*k)),"of",PW)
if len(sys.argv)>2:
    d=Image.new("RGB",(W*3,H*2)); [d.paste(Image.open(O+f"{n}{k+1}.jpg"),(k*W,r*H)) for r,n in enumerate("ht") for k in range(3)]; d.resize((W*3//2,H)).save(sys.argv[2])
