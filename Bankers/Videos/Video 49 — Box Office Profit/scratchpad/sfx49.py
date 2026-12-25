#!/usr/bin/env python3
# V49 sounds, all our own work (numpy synthesis + the crowd from sfx49_crowd.py). python3 scratchpad/sfx49.py <crowd dir>   → public/sfx/n49_*.wav (48 kHz mono, RMS-levelled) and the registry lines for SfxLayer.tsx
import sys, glob, wave, numpy as np
SR=48000; F=SR//30; R=np.random.default_rng(49); C=sys.argv[1]
def flt(x,lo=0,hi=1e9,o=3):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); f[0]=1e-3; return np.fft.irfft(X/np.sqrt(1+(f/hi)**(2*o))/np.sqrt(1+(lo/f)**(2*o) if lo else 1),len(x))
nz=lambda n:R.standard_normal(int(n)); t_=lambda n:np.arange(int(n))/SR
def env(n,*p):   # (frame, gain) points
    x=np.arange(int(n)); return np.interp(x,[a*F for a,_ in p],[g for _,g in p])
def put(o,x,f,g=1.0):
    a=int(f*F); x=x[:max(0,len(o)-a)]; o[a:a+len(x)]+=x*g
def modes(n,L,d): t=t_(n); return sum(a*np.sin(2*np.pi*f*t+R.uniform(0,6))*np.exp(-t*k) for f,a,k in L)*np.minimum(1,t/d)
def room(x,T=0.5,wet=.35,hi=4000):
    n=int(T*SR*1.4); h=flt(nz(n),80,hi)*np.exp(-t_(n)*6.9/T); h/=np.sqrt((h**2).sum()); m=len(x)+n; y=np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(h,m),m)[:len(x)]; return x*(1-wet)+y*wet
def thud(n,f0=70,k=9,body=.5): t=t_(n); return np.sin(2*np.pi*(f0*t+f0*.35*(1-np.exp(-t*18))/18))*np.exp(-t*k)*np.minimum(1,t/.004)+body*flt(nz(n),60,500)*np.exp(-t*k*2.2)
OUT={}
def wr(n,o,rms,fi=.004,fo=.04,ev=None):
    o=o-o.mean(); i,k=int(fi*SR),int(fo*SR); o[:i]*=np.linspace(0,1,i); o[-k:]*=np.linspace(1,0,k)**1.3
    a=o[np.abs(o)>np.abs(o).max()*.01]; o=o*10**(rms/20)/np.sqrt((a**2).mean()); pk=np.abs(o).max(); o=np.tanh(o/pk*1.2)*.85 if pk>.89 else o
    w=wave.open(f"public/sfx/n49_{n}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes())
    on=int(np.argmax(np.abs(o)>np.abs(o).max()*.25)/F); m=20*np.log10(np.sqrt((o**2).mean())+1e-9); OUT[n]=(len(o)//F,on,m); print(f"n49_{n:9} {len(o)/F:5.0f} f  mean {m:6.1f} dB  peak {20*np.log10(np.abs(o).max()):6.1f} dB  onset f{on}")
# crowd: 104 frames, surging to the counter's stop, then cut with only the street's echo left
v=[]
for p in glob.glob(C+"/*.wav"):
    w=wave.open(p) if False else None
    import struct; b=open(p,"rb").read(); i=b.find(b"data"); q=b.find(b"fmt "); fm,ch,sr,_,_,bits=struct.unpack("<HHIIHH",b[q+8:q+24]); d=np.frombuffer(b[i+8:i+8+(len(b)-i-8)//4*4],np.float32) if bits==32 else np.frombuffer(b[i+8:i+8+(len(b)-i-8)//2*2],np.int16)/32768.
    n=int(len(d)*SR/sr); x=np.interp(np.arange(n)*sr/SR,np.arange(len(d)),d); v.append(x/np.abs(x).max())
N=104*F; o=np.zeros(N+2*SR)
for j in range(620):
    x=v[R.integers(len(v))]; r=2**R.uniform(-.28,.42); x=np.interp(np.arange(int(len(x)/r))*r,np.arange(len(x)),x); s=R.uniform(-.7,3.3)*SR; far=R.beta(2,2)
    if far>.45: x=flt(x,150,2600-1500*far)
    x=x*np.interp(np.arange(len(x)),[0,.08*SR,len(x)*.6,len(x)],[0,1,.8,0]); a=int(s); 
    if a<0: x=x[-a:]; a=0
    e=min(len(x),len(o)-a); o[a:a+e]+=x[:e]*(1-.8*far)
o=o[:N]; clap=flt(nz(N),900,3200)*(.55+.45*flt(np.abs(nz(N)),0,30)/.8); o=o/np.sqrt((o**2).mean())+.16*clap/np.sqrt((clap**2).mean())
o=room(flt(o,140,5200),.7,.4); o*=env(N,(0,.62),(30,.7),(58,.95),(80,1.15),(84,1.0),(89,.16),(104,0)); wr("crowd",o,-24,.02,.1)
# hook mechanics
n=84*F; t=t_(n); ph=np.cumsum(np.interp(t,[0,1.6,2.55,2.7],[26,46,64,8]))/SR; g=flt(nz(n),300,2200)*(.5+.5*np.sin(2*np.pi*ph))**2+.5*np.sin(2*np.pi*ph*3)*.4+.3*flt(nz(n),70,260); wr("drums",g*env(n,(0,.6),(50,.9),(77,1),(80,.2),(84,0)),-28)
n=26*F; wr("stop",room(thud(n,92,10,.6)+.35*modes(n,[(310,.5,14),(495,.4,18),(742,.25,24)],.002),.5,.25),-23)
for i,(g,f0) in enumerate([(1,82),(1,74),(1,66)]):
    n=(14+4*i)*F; o=np.zeros(n)
    for h in range(3+i): x=thud(n,f0*R.uniform(.92,1.08),16,.9)+.22*modes(n,[(R.uniform(380,460),.6,22),(R.uniform(900,1100),.4,30),(R.uniform(1500,1900),.2,40)],.002); put(o,x,h*(2.6-.3*i)+R.uniform(0,.3),1 if h==0 else R.uniform(.35,.7))
    wr(f"shake{i+1}",room(o,.35,.2),-24)
n=60*F; o=thud(n,52,3.2,.8); put(o,thud(n,64,5,.8),3,.8); o+=.8*flt(nz(n),90,1700)*env(n,(0,0),(3,1),(10,.55),(30,.14),(60,0)); put(o,flt(nz(n),200,900)*np.exp(-t_(n)*7),7,.7); wr("blow",room(o,1.8,.35,2600),-21,.002,.3)
def coin(n,f0,f1,w):   # a coin on wood: a soft low rattle that swells twice a turn, no ringing
    t=t_(n); r=np.interp(t,[0,t[-1]],[f0,f1]); ph=np.cumsum(r)/SR; e=(.45+.55*np.abs(np.sin(np.pi*2*ph)))*(.8+.2*np.sin(2*np.pi*w*t)); x=flt(nz(n),600,2600)*.7+flt(nz(n),2600,5200)*.22+.25*flt(nz(n),120,420); return x*e
n=100*F; wr("coin1",room(coin(n,13,11,1.1),1.6,.3,2500)*env(n,(0,0),(12,1),(100,.8)),-33,.05,.3)
n=200*F; wr("coin2",room(coin(n,9,6,.8),1.2,.25,2500),-33,.2,.6)
# paper, film, cloth
def swish(n,lo,hi,p,gr=0.0):
    x=flt(nz(n),lo,hi); c=flt(nz(n),0,60); c=np.abs(c)/np.abs(c).mean(); return x*(1-gr+gr*np.clip(c,0,3))*env(n,*p)
n=150*F; t=t_(n); wr("strip",swish(n,700,6000,[(0,.9),(75,1),(88,.45),(130,.3),(150,0)],.5)*(.75+.25*np.sin(2*np.pi*11*t))+.18*flt(nz(n),80,300),-30)
n=22*F; o=swish(n,2200,9000,[(0,.2),(3,1),(4,.1),(22,0)],.2)*.6; put(o,thud(n,120,15,.5),3.6,1.1); put(o,modes(n,[(640,.35,16),(1180,.25,21),(1710,.12,28)],.002),3.6,.4); wr("blade",room(o,.25,.15),-24)
n=20*F; wr("pull",swish(n,900,5200,[(0,0),(6,.7),(13,1),(20,0)],.4),-30)
for i in range(3): n=(15+i*2)*F; o=swish(n,500+80*i,4200,[(0,0),(3,.8),(9,1),(12,.2),(17,0)],.6); put(o,thud(n,170,30,.8),10+i,.25); wr(f"env{i+1}",o,-30)
n=14*F; o=modes(n,[(760,.7,30),(1240,.5,38),(1930,.25,50)],.001)+.8*flt(nz(n),500,3000)*np.exp(-t_(n)*45); wr("slate",room(o,.7,.25),-26)
n=80*F; t=t_(n); wr("fan",flt(nz(n),90,900)*(.8+.2*np.sin(2*np.pi*14*t))*env(n,(0,.5),(26,.7),(50,1),(80,.6))+.3*swish(n,900,3000,[(0,.3),(50,1),(80,.5)]),-32,.1,.2)
n=36*F; o=np.zeros(n)
for a,g in [(2,.6),(7,.8),(12,1),(18,.9),(25,.6)]: put(o,flt(nz(n),70,900)*np.exp(-t_(n)*11)*np.minimum(1,t_(n)/.02),a,g)
wr("canvas",o+.35*swish(n,600,3500,[(0,.3),(14,1),(36,0)],.6),-26)
n=112*F; t=t_(n); x=np.zeros(n)
for a in np.cumsum(R.uniform(2.1,3.2,44)): put(x,thud(8*F,R.uniform(130,190),26,1.2),a,R.uniform(.4,1))
wr("rollers",x*.6+.8*flt(nz(n),90,520)*(.85+.15*np.sin(2*np.pi*7*t)),-31,.1,.2)
n=44*F; o=flt(nz(n),250,2400)*env(n,(0,0),(7,.55),(8,.1),(44,0))*.5; put(o,thud(n,58,6,.9)+.3*modes(n,[(210,.6,9),(355,.5,12),(620,.3,16)],.003),7.4,1.3); wr("truck",room(o,.9,.3,2200),-22)
for i in range(3): n=16*F; wr(f"bank{i+1}",room(thud(n,[88,98,110][i],13,.35),1.2,.35,1500),-28)
n=26*F; wr("bill",swish(n,900,6500,[(0,0),(5,.8),(16,1),(26,0)],.6),-31)
n=18*F; o=swish(n,1200,6000,[(0,.3),(7,1),(9,.1),(18,0)],.4); put(o,thud(n,150,26,.4)+.25*modes(n,[(520,.4,26),(980,.3,32)],.002),8.5,.7); wr("slot",o,-29)
for i in range(3): n=(12+i)*F; o=thud(n,[128,112,98][i],22,1.3)+.6*flt(nz(n),400,2600)*np.exp(-t_(n)*38); wr(f"book{i+1}",o,-27)
n=30*F; wr("page",swish(n,600,5200,[(0,0),(6,.4),(17,1),(24,.35),(30,0)],.5)+.25*flt(nz(n),120,500)*env(n,(0,0),(17,1),(30,0)),-28)
n=46*F; t=t_(n); wr("tape",(flt(nz(n),300,2600)*(.6+.4*np.sin(2*np.pi*(17*t+2*np.sin(9*t)))**2))*env(n,(0,0),(14,.7),(30,1),(46,0)),-29)
print("\n// EVEN"); print("\n".join(f"  n49_{k}: {min(1.0,10**((-40-m)/20)):.3f}," for k,(l,on,m) in OUT.items())); print("// LEN"); print(" ".join(f"n49_{k}: {l}," for k,(l,on,m) in OUT.items())); print("// ONSET"); print(" ".join(f"n49_{k}: {on if on<4 else 0}," for k,(l,on,m) in OUT.items()))
