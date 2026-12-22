# Fallback "earth cracking / dirt crumbling" cue for the V46 RIP stone: granular filtered-noise grains + a low rumble + a stone grind.
import numpy as np, wave, sys
sr=48000; dur=1.9; n=int(sr*dur); rng=np.random.default_rng(46)
out=np.zeros(n)
def lp(x,a): 
    y=np.zeros_like(x); s=0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
# rumble: brown noise, swell then decay
b=np.cumsum(rng.standard_normal(n)); b-=np.convolve(b,np.ones(2000)/2000,'same'); b/=np.abs(b).max()
env=np.minimum(1,np.arange(n)/(0.08*sr))*np.exp(-np.arange(n)/(0.7*sr)); out+=0.55*b*env
# grains: dirt clods and gravel, dense at the start, thinning out
for k in range(260):
    t=abs(rng.normal(0.25,0.35)); 
    if t>dur-0.1: continue
    L=int(sr*rng.uniform(0.004,0.03)); s=int(t*sr)
    g=rng.standard_normal(L)*np.hanning(L); g=lp(g,rng.uniform(0.08,0.5))
    out[s:s+L]+=g*rng.uniform(0.2,1.0)*np.exp(-t/0.9)
# stone grind: band noise with slow AM, 0.35–1.3 s
L=int(0.95*sr); s=int(0.35*sr); gnoise=lp(rng.standard_normal(L),0.15)-lp(rng.standard_normal(L),0.02)
am=0.6+0.4*np.sin(np.arange(L)/sr*2*np.pi*11)*np.sin(np.arange(L)/sr*2*np.pi*3)
out[s:s+L]+=0.35*gnoise*am*np.hanning(L)
out/=np.abs(out).max(); out*=0.8
w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
