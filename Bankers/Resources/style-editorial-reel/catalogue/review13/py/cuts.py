import numpy as np
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
fps={'OUR':30.0,'R1':29.97,'R2':29.97,'R3':29.97,'R4':29.97,'R5':24.0}
def cuts(n,T=12,ratio=3.0):
    s=np.load(f'{R}/gray/{n}_st.npz'); d=s['d']; N=len(d)
    c=[]
    for i in range(1,N):
        lo=max(1,i-6); nb=np.r_[d[lo:i],d[i+1:i+7]]
        base=np.median(nb) if len(nb) else 0
        if d[i]>T and d[i]>ratio*base+2: c.append(i)
    return np.array(c),d,N
res={}
for n in fps:
    for T in (8,12,20):
        c,d,N=cuts(n,T)
        dur=N/fps[n]
        res[(n,T)]=c
        print(n,'T',T,'changes',len(c),'per10s %.1f'%(len(c)/dur*10))
