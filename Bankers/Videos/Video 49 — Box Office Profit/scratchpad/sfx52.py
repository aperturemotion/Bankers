#!/usr/bin/env python3
# V49 hook v3 (cash flood): its sounds, all our own synthesis; the cheer is layered from the free Kokoro voices (scratchpad/sfx49_crowd.py).
#   python3 scratchpad/sfx52.py <crowd dir> → public/sfx/n52_*.wav and registry lines for SfxLayer.tsx.  Timing: swell 0, cheer 30, burst 49, flood 51, off 109
import sys
src=open("scratchpad/sfx49.py").read(); head,rest=src.split("# crowd:")[0],src.split("# crowd:")[1]; exec(head.replace("n49_","n52_")); R=np.random.default_rng(52)
exec("v=[]\n"+rest.split("v=[]\n",1)[1].split("N=104*F")[0])
# the swell: six slow blows from behind the cloth, each heavier; the cloth and its ropes strain; a floor rumble grows and stops dead at the burst
n=50*F; t=t_(n); o=np.zeros(n); st=42.3/6
for i in range(6): put(o,thud(n,46+2.2*i,8.5,.55),i*st,.42+.13*i)
o/=np.abs(o).max(); g=env(n,(0,.10),(42,.8),(49,1.25),(50,.9)); f0=np.interp(np.arange(n)/F,[0,42,50],[84,150,212]); p=np.cumsum(f0)/SR; w=np.abs(flt(nz(n),0,16)); w=np.clip(w/w.mean()-.45,0,3)
creak=sum(a*np.sin(2*np.pi*p*h+1.7*np.sin(2*np.pi*p*h*.497+j)) for j,(h,a) in enumerate([(1,1),(2.02,.6),(3.05,.42),(4.4,.2)]))*w
beat=1-.55*np.exp(-((np.arange(n)/F)%st)/2.2)*0
o=o*.9+flt(nz(n),26,95,2)/.045*.05*g*2.2+.13*flt(creak,90,1500)*g+.10*flt(nz(n),500,2600)/np.std(flt(nz(SR),500,2600))*w*g*.55
wr("swell",room(o,.8,.25,2200),-24,.02,.012)
# the cheer: clapping in time first, the house rises as the cloth gives, then the echo after the cut
N=82*F; o=np.zeros(N+2*SR)
for j in range(560):
    x=v[R.integers(len(v))]; r=2**R.uniform(-.28,.42); x=np.interp(np.arange(int(len(x)/r))*r,np.arange(len(x)),x); s=(R.beta(2.2,2.0)*3.0-.35)*SR; far=R.beta(2,2)
    if far>.45: x=flt(x,150,2600-1500*far)
    x=x*np.interp(np.arange(len(x)),[0,.08*SR,len(x)*.6,len(x)],[0,1,.8,0]); a=int(s)
    if a<0: x=x[-a:]; a=0
    e=min(len(x),len(o)-a)
    if e>0: o[a:a+e]+=x[:e]*(1-.8*far)
o=o[:N]; cl_=np.zeros(N)
for i in range(1500): m=int(.05*SR); k=R.uniform(0,80); put(cl_,flt(nz(m),700,3200)*np.exp(-t_(m)*R.uniform(70,130)),k,R.uniform(.1,1)**2)
o=o/np.std(o)*env(N,(0,.12),(14,.35),(22,1),(60,1),(78,.85))+.22*cl_/np.std(cl_)*env(N,(0,.5),(20,1),(80,.9)); wr("cheer",room(flt(o,120,6500),1.5,.42,4200)*env(N,(0,0),(3,1),(78,1),(82,.0)),-25,.03,.1)
# the burst: canvas tearing outward in runs, one deep blow, the air behind it
n=44*F; o=np.zeros(n)
for i in range(420): a=R.beta(1.2,2.6)*13; m=int(R.uniform(.006,.030)*SR); put(o,flt(nz(m),R.uniform(500,1500),R.uniform(2600,6500))*np.hanning(m),a,R.uniform(.25,1)*np.interp(a,[0,2,9,13],[.7,1,.6,.1]))
o/=np.abs(o).max(); o=o*.8+flt(nz(n),240,2200)/np.std(flt(nz(SR),240,2200))*.12*env(n,(0,.2),(2,1),(10,.7),(16,.0)); put(o,thud(n,43,4.4,.7),1,1.15); o+=flt(nz(n),70,700)/np.std(flt(nz(SR),70,700))*.16*env(n,(0,0),(3,1),(16,.55),(44,0)); wr("burst",room(o,.9,.28,3600),-20,.003,.2)
# the flood: thousands of notes flapping past, near ones brushing the ear
n=68*F; o=np.zeros(n)
for i in range(520):
    m=int(R.uniform(.10,.42)*SR); q=t_(m); fl=R.uniform(16,34); x=flt(nz(m),R.uniform(350,900),R.uniform(1800,4600))*np.clip(np.sin(2*np.pi*(fl*q-fl*.3*q*q)+R.uniform(0,6))*.5+.5,0,1)**2.2*np.hanning(m); a=R.uniform(-1,64); near=R.random()<.12; put(o,x,max(0,a),(1.0 if near else R.uniform(.12,.45))*np.interp(a,[0,8,60,66],[.5,1,1,.7]))
o=o/np.std(o)+.8*flt(nz(n),130,900)/np.std(flt(nz(SR),130,900))*env(n,(0,.9),(12,.7),(40,.55),(68,.4)); wr("flood",room(o,.6,.2,4500),-25,.03,.12)
# the lights go: a heavy contactor far away in the building, the hum of the house sinking into silence
n=40*F; t=t_(n); fr=100*np.exp(-t*2.1)+24; p=np.cumsum(fr)/SR; hum=sum(a*np.sin(2*np.pi*p*h) for h,a in [(1,1),(2,.5),(3,.28),(5,.10)])*np.exp(-t*3.1); o=.55*hum; put(o,thud(n,52,6,.8),1,1.0); o+=.12*flt(nz(n),60,420)/np.std(flt(nz(SR),60,420))*np.exp(-t*5); wr("off",room(o,1.3,.34,1400),-22,.01,.3)
print("\n".join(f'  n52_{k}: {10**((-37.6-(m))/20):.3f},' for k,(L,on,m) in OUT.items()))
