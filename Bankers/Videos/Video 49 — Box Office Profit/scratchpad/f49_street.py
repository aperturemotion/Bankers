# bakes two pictures of a small-town main street in daylight from the CC0 brick / plaster / paving maps already in public/tex:
#   street.jpg      seen through the comic shop's window (afternoon, shop words)
#   reflection.jpg  what the ticket booth's glass mirrors (no words: a mirror image has none that read)
import numpy as np, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
T='public/tex/'; W,H=2400,1600; K=2   # K = supersampling: every coordinate below is in 2400 x 1600 units
class SD:   # ImageDraw in scaled units
    def __init__(s,im,mode=None): s.d=ImageDraw.Draw(im,mode) if mode else ImageDraw.Draw(im)
    def _c(s,c): return [tuple(v*K for v in q) if isinstance(q,(tuple,list)) else q*K for q in c]
    def rectangle(s,c,**k):
        if 'width' in k: k['width']=int(k['width']*K)
        c=s._c(c); s.d.rectangle(c,**k)
    def line(s,c,**k): k['width']=max(1,int(k.get('width',1)*K)); s.d.line(s._c(c),**k)
    def ellipse(s,c,**k): s.d.ellipse(s._c(c),**k)
    def polygon(s,c,**k): s.d.polygon(s._c(c),**k)
    def pieslice(s,c,a,b,**k): s.d.pieslice(s._c(c),a,b,**k)
    def text(s,xy,t,font,fill): s.d.text((xy[0]*K,xy[1]*K),t,font=font,fill=fill)
    def textlength(s,t,font): return s.d.textlength(t,font=font)/K
def pst(im,a,xy): im.paste(a,(int(xy[0]*K),int(xy[1]*K)))
def tex(n,f=None): return Image.open(T+n+'/'+(f or n+'_diff_1k.jpg')).convert('RGB')
FONT='public/fonts/Figtree-ExtraBold.ttf'
def tile(t,w,h,px):
    w,h,px=w*K,h*K,px*K
    t=t.resize((px,px),Image.LANCZOS); o=Image.new('RGB',(w,h))
    for y in range(0,h,px):
        for x in range(0,w,px): o.paste(t,(x,y))
    return o
def mul(im,c): a=np.asarray(im,np.float32)*np.array(c,np.float32); return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def level(im,mean):   # brings a dark map to a daylight mean colour, keeps its texture
    a=np.asarray(im,np.float32); m=a.mean((0,1)); return Image.fromarray(np.clip(a*(np.array(mean,np.float32)/m),0,255).astype('uint8'))
def noise(w,h,s,rng):
    w,h,s=w*K,h*K,s*K
    return np.asarray(Image.fromarray((rng.random((max(2,h//s),max(2,w//s)))*255).astype('uint8')).resize((w,h),Image.BICUBIC),np.float32)/255
def street(words,seed,sky=((74,140,214),(206,230,246))):
    R=random.Random(seed); rng=np.random.default_rng(seed)
    g=np.linspace(0,1,H*K)[:,None,None]; a=np.array(sky[0])*(1-g*1.6).clip(0,1)+np.array(sky[1])*(g*1.6).clip(0,1); a=np.repeat(a,W*K,1)
    n=(noise(W,H,300,rng)*.5+noise(W,H,120,rng)*.3+noise(W,H,50,rng)*.2); n=((n-.5)*4.5).clip(0,1)[...,None]*(1-g*1.1).clip(0,1); a=a*(1-n*.85)+np.array([252,252,250])*n*.85
    im=Image.fromarray(a.astype('uint8')); d=SD(im)
    bricks=[level(tex('red_brick_03'),(158,92,74)),level(tex('brown_brick_02'),(196,164,122)),level(tex('red_brick_03'),(190,176,158)),level(tex('dark_brick_wall'),(120,84,72)),level(tex('painted_plaster_wall'),(214,206,190)),level(tex('red_brick_03'),(128,120,128))]
    ground=1270; x=-60; i=0; aw=[('#C8382E','#FFFFFF'),('#1F5C9C','#FFFFFF'),('#2F7A52','#F4F0E0'),('#D8A032','#FFFFFF'),('#6A3A7A','#F6F0F4'),('#C8382E','#F4E8D0')]
    while x<W+60:
        w=R.choice([420,470,520,560]); top=R.choice([330,390,450,300]); b=tile(bricks[(i+seed)%len(bricks)],w,ground-top,200); pst(im,b,(x,top)); d=SD(im,'RGBA')
        trim=R.choice(['#EFE9DC','#D8CDB8','#C9D2DA','#E8E0D0'])
        # cornice with dentils and its shadow
        d.rectangle([x-8,top-34,x+w+8,top+10],fill=trim); d.rectangle([x-14,top-42,x+w+14,top-26],fill=trim); d.line([x-14,top-26,x+w+14,top-26],fill=(60,50,50,150),width=3); d.rectangle([x,top+10,x+w,top+34],fill=(20,16,30,95))
        for q in range(x+4,x+w-8,22): d.rectangle([q,top-22,q+11,top-4],fill=(90,80,76,120))
        nw=3 if w<500 else 4; fl=(ground-330-top)//230
        for r in range(max(1,fl)):
            for c in range(nw):
                cw=w/nw; wx=int(x+cw*c+cw*.2); ww=int(cw*.6); wy=top+70+r*232; wh=150
                d.rectangle([wx-14,wy-24,wx+ww+14,wy-6],fill=trim); d.rectangle([wx-9,wy-8,wx+ww+9,wy+wh+8],fill='#F6F3EC')
                pane=Image.new('RGB',(ww,wh)); p=np.linspace(0,1,wh*K)[:,None,None]; pa=np.array([58,84,112])*(1-p)+np.array([150,186,210])*p; pa=np.repeat(pa,ww*K,1)+(noise(ww,wh,26,rng)[...,None]-.5)*60; pane=Image.fromarray(pa.clip(0,255).astype('uint8')); pd=SD(pane,'RGBA')
                k=R.random()
                if k<.4: pd.rectangle([0,0,ww,int(wh*R.uniform(.25,.6))],fill=(240,232,212,215))
                elif k<.7: pd.polygon([(0,0),(ww*.34,0),(ww*.16,wh),(0,wh)],fill=(236,226,214,200)); pd.polygon([(ww,0),(ww*.66,0),(ww*.84,wh),(ww,wh)],fill=(236,226,214,200))
                pst(im,pane,(wx,wy)); d=SD(im,'RGBA'); d.rectangle([wx,wy,wx+ww,wy+14],fill=(10,14,30,110)); d.rectangle([wx,wy+wh//2-4,wx+ww,wy+wh//2+4],fill='#F6F3EC'); d.rectangle([wx+ww//2-2,wy,wx+ww//2+2,wy+wh],fill='#F6F3EC'); d.rectangle([wx-18,wy+wh+6,wx+ww+18,wy+wh+20],fill=trim); d.rectangle([wx-14,wy+wh+20,wx+ww+14,wy+wh+32],fill=(20,14,24,80))
                if R.random()<.3:
                    for q in range(26): fx=wx+R.random()*ww; fy=wy+wh+2-R.random()*22; d.ellipse([fx-6,fy-6,fx+6,fy+6],fill=R.choice(['#3F7A38','#58963F','#D8405A','#F2B8C6','#FFD24A']))
        # the shop: fascia, awning, display window, door
        sy=ground-300; ca,cb=aw[(i*2+seed)%len(aw)]; d.rectangle([x+10,sy-6,x+w-10,sy+56],fill=ca); d.rectangle([x+10,sy-6,x+w-10,sy+56],outline=(255,255,255,200),width=4)
        if words:
            s=words[i%len(words)]; f=ImageFont.truetype(FONT,44*K); tw=d.textlength(s,font=f); d.text((x+w/2-tw/2,sy-2),s,font=f,fill='#FFFFFF')
        d.rectangle([x+16,sy+60,x+w-16,ground],fill='#2B2A30'); dx=x+w-150
        gw=dx-20-(x+34); gl=Image.new('RGB',(gw,186)); p=np.linspace(0,1,186*K)[:,None,None]; pa=np.array([250,222,170])*(1-p)+np.array([170,130,96])*p; pa=np.repeat(pa,gw*K,1)+(noise(gw,186,30,rng)[...,None]-.5)*70; gl=Image.fromarray(pa.clip(0,255).astype('uint8')); gd=SD(gl,'RGBA')
        for sh in (70,122,170):
            gd.rectangle([0,sh,gw,sh+5],fill='#6A4A34'); q=6
            while q<gw-16: bw=R.randint(12,34); bh=R.randint(18,44); gd.rectangle([q,sh-bh,q+bw,sh],fill=R.choice(['#C8502E','#2F6AA8','#E8C24A','#F2EDE2','#4A8A52','#8A4A7A','#D88A9A'])); q+=bw+R.randint(3,12)
        gd.polygon([(gw*.2,0),(gw*.42,0),(gw*.12,186),(-gw*.1,186)],fill=(255,255,255,52)); pst(im,gl,(x+34,sy+76)); d=SD(im,'RGBA'); d.rectangle([x+34,sy+76,x+34+gw,sy+262],outline='#F0EBDF',width=7); d.rectangle([x+28,sy+264,x+42+gw,ground],fill=ca)
        d.rectangle([dx,sy+76,dx+112,ground],fill=ca); d.rectangle([dx+18,sy+94,dx+94,sy+222],fill='#3A4A58'); d.polygon([(dx+18,sy+94),(dx+60,sy+94),(dx+18,sy+190)],fill=(255,255,255,70)); d.ellipse([dx+92,sy+226,dx+102,sy+236],fill='#E8C25A')
        n=int(w/40); s0=x+14; s1=x+w-14
        for q in range(n):   # striped awning, sloped, with its scalloped edge and shadow
            a0=s0+(s1-s0)*q/n; a1=s0+(s1-s0)*(q+1)/n; k0=(q/n-.5)*26; k1=((q+1)/n-.5)*26; col=ca if q%2 else cb; d.polygon([(a0,sy+58),(a1,sy+58),(a1+k1,sy+118),(a0+k0,sy+118)],fill=col); d.pieslice([a0+k0,sy+106,a1+k1,sy+130],0,180,fill=col)
        d.rectangle([x+20,sy+128,x+w-20,sy+168],fill=(16,14,30,90)); x+=w+R.choice([0,0,14]); i+=1
    # pavement, kerb, road
    pv=level(Image.open(T+'concrete_pavement/concrete_pavement_diff_1k.jpg').convert('RGB'),(196,190,180)); pv=tile(pv,W,110,220); pst(im,pv,(0,ground)); d=SD(im,'RGBA'); d.rectangle([0,ground,W,ground+26],fill=(20,18,34,70)); d.rectangle([0,ground+110,W,ground+124],fill='#D8D4CA'); d.rectangle([0,ground+124,W,ground+134],fill=(30,28,40,190))
    rd=level(tex('clean_asphalt'),(112,114,122)); pst(im,tile(rd,W,H-ground-134,400),(0,ground+134))
    # street trees: thousands of leaves in clusters, lit from the upper left
    def tree(cx,base,s):
        d=SD(im,'RGBA'); d.polygon([(cx-11*s,base),(cx+11*s,base),(cx+6*s,base-330*s),(cx-6*s,base-330*s)],fill='#5A4636'); d.polygon([(cx+2*s,base),(cx+11*s,base),(cx+6*s,base-330*s),(cx+1*s,base-330*s)],fill=(30,20,20,110))
        for a in (-1,1,.4,-.5): d.line([(cx,base-250*s),(cx+a*90*s,base-(400+40*abs(a))*s)],fill='#5A4636',width=int(8*s))
        cl=[(R.gauss(0,72)*s,-430*s+R.gauss(0,56)*s,R.uniform(40,66)*s) for _ in range(30)]; L=[]
        for ox,oy,r in cl:
            for _ in range(620):
                t=R.random()*6.283; q=r*R.random()**.5; px=ox+q*np.cos(t); py=oy+q*np.sin(t)*.86; lit=(-px*.6-(py+430*s))/(150*s)+(-(q*np.cos(t))*.5-(q*np.sin(t)))/r*.55; L.append((lit+R.gauss(0,.34),px,py))
        L.sort(key=lambda q:q[0]+R.gauss(0,.35))
        for lit,px,py in L:
            k=max(0,min(1,.42+lit*.42)); c=(int(34+k*120),int(62+k*118),int(30+k*34),235); r=R.uniform(2.2,4.6)*s; d.ellipse([cx+px-r,base+py-r*.7,cx+px+r,base+py+r*.7],fill=c)
        d.ellipse([cx-120*s,base-8,cx+150*s,base+22],fill=(16,14,30,70))
    for q,(cx,s) in enumerate([(300,1.12),(1010,1.25),(1640,1.1),(2230,1.22)]): tree(cx+R.randint(-40,40),ground+92,s)
    for cx in (660,1960):
        d=SD(im,'RGBA'); d.rectangle([cx-6,ground-470,cx+6,ground+96],fill='#24303A'); d.rectangle([cx-2,ground-470,cx+1,ground+96],fill=(200,214,224,120)); d.rectangle([cx-16,ground+60,cx+16,ground+98],fill='#24303A'); d.polygon([(cx-26,ground-470),(cx+26,ground-470),(cx+16,ground-540),(cx-16,ground-540)],fill='#F4EFD8'); d.polygon([(cx-32,ground-538),(cx+32,ground-538),(cx,ground-572)],fill='#24303A')
    return im
a=street(['BAKERY','FLOWERS','BOOKS','COFFEE','HARDWARE','TAILOR'],3); a=mul(a,(1.06,1.04,1.0)); a=a.crop((300*K,120*K,2348*K,H*K)); print(a.size); a.save(T+'f49_street/street.jpg',quality=86)   # x 300..2348, y 120..1600 of the drawing
b=street(None,8,((58,120,200),(236,238,232))); b=b.resize((1500,1000),Image.LANCZOS); s=Image.new('L',(1500,1000),0); ImageDraw.Draw(s).ellipse([325,25,475,175],fill=255); s=s.filter(ImageFilter.GaussianBlur(38)); b=Image.composite(Image.new('RGB',(1500,1000),(255,250,232)),b,s); b.save(T+'f49_street/reflection.jpg',quality=86)
