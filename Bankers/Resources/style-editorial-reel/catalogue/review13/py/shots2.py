import numpy as np, sys, json
sys.path.insert(0,'.')
from events import load, fps
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
def analyse(n):
    a=load(n); N=1680 if n=='OUR' else len(a); a=a[:N]; f=fps[n]
    d=np.zeros(N); d[1:]=np.abs(a[1:]-a[:-1]).mean((1,2))
    mean=a.mean((1,2)); std=a.std((1,2))
    flat=((mean>235)|(mean<12))&(std<5)
    fx=np.zeros(N,bool)
    i=0
    while i<N:
        if flat[i]:
            j=i
            while j+1<N and flat[j+1]: j+=1
            if j-i+1<=2: fx[i:j+1]=True
            i=j+1
        else: i+=1
    for i in range(N):
        for j in (i-1,i+1):
            if 0<=j<N:
                m=np.abs(a[i]-(255-a[j])).mean(); p=np.abs(a[i]-a[j]).mean()
                if m<0.45*p and m<30: fx[i]=True
    ch=[]
    for i in range(1,N):
        lo=max(1,i-6); nb=np.r_[d[lo:i],d[i+1:i+7]]; base=np.median(nb)
        if d[i]>20 and d[i]>3*base+2: ch.append(i)
    cuts=[]
    for i in ch:
        if fx[i]: continue
        k=i-1
        while k>=0 and fx[k]: k-=1
        if k<0: continue
        if np.abs(a[i]-a[k]).mean()<12: continue
        cuts.append(i)
    # also: entering a flat card run (>2 f) counts as a cut at its first frame
    return np.array(sorted(set(cuts))),N,f,len(ch)
print('| film | dur s | full-frame changes /10 s | segments | per 10 s | min s | Q1 | median | Q3 | max | CV | <0.25 s | >1.5 s |')
for n in fps:
    c,N,f,nch=analyse(n); b=np.r_[0,c,N]; L=np.diff(b)/f; q=np.percentile(L,[0,25,50,75,100]); dur=N/f
    print(f"| {n} | {dur:.1f} | {nch/dur*10:.1f} | {len(L)} | {len(L)/dur*10:.1f} | {q[0]:.2f} | {q[1]:.2f} | {q[2]:.2f} | {q[3]:.2f} | {q[4]:.2f} | {L.std()/L.mean():.2f} | {100*(L<0.25).mean():.0f}% | {100*(L>1.5).mean():.0f}% |   longest at f{int(b[np.argmax(L)])}, 2nd {np.sort(L)[-2]:.2f}s at f{int(b[np.argsort(L)[-2]])}")
    json.dump({'cuts':c.tolist()},open(f'{R}/gray/{n}_cuts2.json','w'))
