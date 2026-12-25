#!/usr/bin/env python3
# V49 hook v2 (giant penny): its sounds, all our own synthesis. python3 scratchpad/sfx51.py → public/sfx/n51_*.wav and registry lines for SfxLayer.tsx
import sys, re
src=open("scratchpad/sfx49.py").read().split("# crowd:")[0].replace('C=sys.argv[1]','C=""').replace("n49_","n51_"); exec(src)
R=np.random.default_rng(51)
# the roll: a deep rumble that turns with the penny, stone breaking under the rim, water; it grows as it comes and dies as it stops
n=86*F; t=t_(n); spd=np.interp(np.arange(n)/F,[0,50,60,70,77,86],[1,1,.72,.28,.04,0]); near=np.interp(np.arange(n)/F,[0,30,58,86],[.34,.55,1,1]); ph=np.cumsum(spd*1.55)/SR
rum=flt(nz(n),24,88,2)*1.6+flt(nz(n),60,190,2)*.7; rum*=(.72+.28*np.sin(2*np.pi*ph*1.6)); g=flt(nz(n),0,24); g=np.clip(np.abs(g)/np.abs(g).mean()-.6,0,3)
crk=np.zeros(n)
for i in range(150):
    a=R.uniform(0,72); k=.35+.65*np.interp(a,[0,58,72],[.4,1,.4]); m=int(R.uniform(.03,.11)*SR); put(crk,flt(nz(m),R.uniform(140,420),R.uniform(900,2600))*np.exp(-t_(m)*R.uniform(30,80)),a,k*R.uniform(.3,1)**2)
o=rum/np.std(rum)+.5*flt(nz(n),200,1500)*g/1.2+.85*crk/np.std(crk)*.6; wr("roll",room(o,.7,.25,1800)*spd**.6*near,-22,.03,.12)
# the wobble: tons of copper creaking as it rocks (three swells, the last one held)
n=34*F; t=t_(n); sw=np.interp(np.arange(n)/F,[0,3,7,11,16,20,27,31,34],[0,.7,.25,.9,.3,1,.75,.35,0]); f0=np.interp(np.arange(n)/F,[0,7,14,20,34],[66,57,74,52,47]); p=np.cumsum(f0)/SR; o=sum(a*np.sin(2*np.pi*p*h+2.2*np.sin(2*np.pi*p*h*.503+j)) for j,(h,a) in enumerate([(1,1),(2.03,.55),(3.1,.34),(4.7,.2),(6.9,.09)])); o*=.72+.28*flt(np.abs(nz(n)),0,40)/.8; o+=.6*flt(nz(n),240,1100)*np.clip(np.sin(2*np.pi*p*.5),0,1)**3; wr("groan",room(flt(o,38,1900),1.1,.35,1500)*sw,-24,.02,.1)
# the fall: air pushed ahead of it, swelling
n=33*F; o=flt(nz(n),45,240)*1.3+flt(nz(n),200,1300)*env(n,(0,.1),(20,.5),(32,1.1)); wr("fall",o*env(n,(0,0),(8,.12),(20,.5),(31,1.2),(33,.9)),-23,.02,.02)
# the hit: one deep blow, a short stone crush, and out: the silence after it belongs to the cent
n=26*F; o=thud(n,44,5.2,.9)*1.2; put(o,thud(n,61,8,.8),1,.7); o+=.55*flt(nz(n),80,1300)*np.exp(-t_(n)*11); wr("hit",room(o,.9,.25,1300)*env(n,(0,1),(9,.8),(16,.16),(26,0)),-20,.002,.15)
# the lamp post: a dull steel knock, glass, the post coming down on wet asphalt
n=40*F; o=modes(n,[(148,1,9),(231,.6,12),(388,.35,16),(610,.2,22)],.002)
for i in range(26): m=int(.07*SR); put(o,flt(nz(m),1900,5200)*np.exp(-t_(m)*R.uniform(40,90)),1.2+R.uniform(0,7)**1.15,.09*R.uniform(.3,1))
put(o,thud(n,84,13,.9),30.5,1.1); put(o,modes(n,[(176,.8,12),(295,.45,16),(470,.2,22)],.002),30.6,.6); wr("lamp",room(o,.6,.3,3000),-25,.002,.15)
# sparks: a soft electric crackle
for j,(L,d) in enumerate([(20,16),(26,11)]):
    n=L*F; o=np.zeros(n)
    for i in range(60): m=int(R.uniform(.004,.02)*SR); put(o,flt(nz(m),700,4200)*np.hanning(m),R.uniform(0,L-3)**1.0*R.uniform(.1,1),R.uniform(.2,1))
    wr(f"spark{j+1}",(o/np.std(o)+.5*flt(nz(n),90,420)/.1*.1)*np.exp(-t_(n)*d*.35),-29,.004,.1)
# people running over wet ground, away from us to the left
n=66*F; o=np.zeros(n)
for i in range(150): m=int(.09*SR); a=R.uniform(0,62); put(o,(flt(nz(m),110,520)*1.1+flt(nz(m),900,3600)*.4)*np.exp(-t_(m)*R.uniform(28,60)),a,R.uniform(.15,1)*np.interp(a,[0,26,62],[.8,1,.15]))
wr("run",room(o,.4,.25,2600),-29,.02,.3)
print("\n// EVEN"); print("\n".join(f"  n51_{k}: {min(1.0,10**((-40-m)/20)):.3f}," for k,(l,on,m) in OUT.items())); print("// LEN"); print(" ".join(f"n51_{k}: {l}," for k,(l,on,m) in OUT.items())); print("// ONSET"); print({k:on for k,(l,on,m) in OUT.items()})
