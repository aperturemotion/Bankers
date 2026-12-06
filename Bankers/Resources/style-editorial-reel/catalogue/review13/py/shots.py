import numpy as np, sys, json
sys.path.insert(0,'.')
from events import load, fps
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
def analyse(n):
    a=load(n); N=1680 if n=='OUR' else len(a); a=a[:N]; f=fps[n]
    d=np.zeros(N); d[1:]=np.abs(a[1:]-a[:-1]).mean((1,2))
    mean=a.mean((1,2)); std=a.std((1,2))
    def isfx(i):
        if i<0 or i>=N: return False
        if (mean[i]>235 and std[i]<5) or (mean[i]<12 and std[i]<5): return True
        for j in (i-1,i+1):
            if 0<=j<N:
                m=np.abs(a[i]-(255-a[j])).mean(); p=np.abs(a[i]-a[j]).mean()
                if m<0.45*p and m<30: return True
        return False
    fx=np.array([isfx(i) for i in range(N)])
    ch=[]
    for i in range(1,N):
        lo=max(1,i-6); nb=np.r_[d[lo:i],d[i+1:i+7]]; base=np.median(nb)
        if d[i]>20 and d[i]>3*base+2: ch.append(i)
    # content cuts: skip FX frames; compare first non-fx frame after with last non-fx frame before
    cuts=[]
    for i in ch:
        if fx[i]: continue
        k=i-1
        while k>=0 and fx[k]: k-=1
        if k<0: continue
        if np.abs(a[i]-a[k]).mean()<12: continue  # returned to same picture after an FX
        cuts.append(i)
    cuts=np.array(cuts)
    b=np.r_[0,cuts,N]; L=np.diff(b)/f
    return dict(N=N,f=f,changes=len(ch),cuts=cuts,L=L,fxframes=int(fx.sum()))
rows=[]
for n in fps:
    r=analyse(n); L=r['L']; dur=r['N']/r['f']
    q=np.percentile(L,[0,25,50,75,100])
    s=f"| {n} | {dur:.1f} | {r['changes']/dur*10:.1f} | {len(L)} | {len(L)/dur*10:.1f} | {q[0]:.2f} | {q[1]:.2f} | {q[2]:.2f} | {q[3]:.2f} | {q[4]:.2f} | {L.mean():.2f} | {L.std()/L.mean():.2f} | {100*(L<0.25).mean():.0f}% | {100*(L>1.5).mean():.0f}% |"
    print(s)
    json.dump({'cuts':r['cuts'].tolist()},open(f'{R}/gray/{n}_cuts.json','w'))
