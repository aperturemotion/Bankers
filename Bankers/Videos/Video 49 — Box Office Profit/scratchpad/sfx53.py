#!/usr/bin/env python3
# V49 round 3, the booth: three paper tears, our own synthesis: thousands of fibres letting go, following the speed of the rip on screen, a last snap, the loose piece rustling away.
#   python3 scratchpad/sfx53.py → public/sfx/n53_rip1..3.wav and their registry lines for SfxLayer.tsx.   Tear lengths in frames: L 14.3 (from 1114.2), R 10.4 (1150.1), B 13.4 (1173.2)
import sys; sys.argv=[sys.argv[0],"-"] if len(sys.argv)<2 else sys.argv; src=open("scratchpad/sfx49.py").read(); head=src.split("# crowd:")[0]; exec(head.replace("n49_","n53_"))
def rip(name,T,seed,lo,hi,jerks):
    global R; R=np.random.default_rng(seed); n=int((T+9)*F); o=np.zeros(n); fr=np.arange(n)/F
    k=[0]+sorted(jerks)+[T]; sp=np.interp(fr,[0,1.2,T*.5,T-.8,T,T+.5],[.30,.55,.75,1.15,1.0,0]); 
    for a in jerks: sp*=1-.55*np.exp(-((fr-a)/.55)**2)                      # the paper holds for a moment, then goes on
    P=sp/sp.max(); m=int(3600*T/30)                                         # about 3,600 fibres a second
    at=np.interp(R.uniform(0,1,m),np.cumsum(P)/P.sum(),fr)
    for a in at:
        d=int(R.uniform(.0015,.007)*SR); f0=R.uniform(lo,hi)*(1+.35*a/T); x=nz(d)*np.hanning(d); x=np.convolve(x,[1,-.6],"same") if f0>2600 else np.convolve(x,np.ones(5)/5,"same"); put(o,x,a,R.lognormal(-1.2,.75)*np.interp(a,fr,P))
    o/=np.std(o[:int(T*F)]); body=flt(nz(n),300,1700); body/=np.std(body); rag=np.abs(flt(nz(n),0,38)); rag=np.clip(rag/rag.mean(),.15,2.4)
    o=flt(o,650,8200,2)+.42*body*rag*P
    m=int(1.7*F); put(o,flt(nz(m),500,6500)/np.std(flt(nz(SR),500,6500))*np.exp(-t_(m)*70),T-.35,1.25)     # the last corner
    r=np.zeros(n); q=flt(nz(n),900,5200); q/=np.std(q); r+=q*np.clip(np.sin(2*np.pi*13*fr/30+seed),0,1)**2*np.interp(fr,[T,T+1.2,T+8.5],[0,.34,0]); o+=r
    wr(name,room(o,.5,.16,5200),-24,.004,.05)
rip("rip1",14.3,531,900,5200,[4.4,8.8]); rip("rip2",10.4,532,1100,5800,[3.6]); rip("rip3",13.4,533,800,4800,[3.9,7.2,10.1])
print("\n".join(f'  n53_{k}: {10**((-37.6-(m))/20):.3f},' for k,(L,on,m) in OUT.items())); print({k:(L,on,round(m,1)) for k,(L,on,m) in OUT.items()})
