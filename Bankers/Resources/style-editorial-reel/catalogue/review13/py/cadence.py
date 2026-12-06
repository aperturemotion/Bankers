import numpy as np, sys
sys.path.insert(0,'.')
from events import load, fps
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
for n in fps:
    a=load(n); N=len(a); f=fps[n]
    if n=='OUR': N=1680; a=a[:N]
    d=np.zeros(N); d[1:]=np.abs(a[1:]-a[:-1]).mean((1,2))
    q=(a//8).astype(np.int32).reshape(N,-1)
    flat=np.array([np.bincount(r,minlength=32).max()/r.size for r in q])>0.5
    same=d<0.35
    # unique images per second, 1-s windows
    W=int(round(f)); ups=[(~same[i:i+W]).sum()*f/W for i in range(0,N-W,W)]
    ups=np.array(ups)
    # frames that move every frame (continuous) : runs of >=6 consecutive changed frames with small d (<6) => continuous slow motion
    small_move=(d>=0.35)&(d<4)
    print(f"{n}: flatcard {flat.mean()*100:.0f}%  identical {same.mean()*100:.0f}% | on cards identical {same[flat].mean()*100:.0f}% | on non-cards identical {same[~flat].mean()*100:.0f}% | unique img/s median {np.median(ups):.1f} Q1 {np.percentile(ups,25):.1f} Q3 {np.percentile(ups,75):.1f} | share of 1-s windows with >=20 unique/s {(ups>=20).mean()*100:.0f}% ; <=15: {(ups<=15).mean()*100:.0f}%")
