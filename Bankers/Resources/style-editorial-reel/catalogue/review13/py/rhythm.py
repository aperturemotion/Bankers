import numpy as np, sys
sys.path.insert(0,'/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13/py')
from cuts import cuts, fps
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
for T in (12,20):
  print('=== T',T)
  for n in fps:
    c,d,N=cuts(n,T)
    f=fps[n]
    endN = 1680 if n=='OUR' else N   # exclude our BANKER$ close
    c=c[c<endN]
    b=np.r_[0,c,endN]; L=np.diff(b)/f   # seconds
    q=np.percentile(L,[0,25,50,75,100])
    cv=L.std()/L.mean()
    # per 10s windows
    win=[((c>=i*10*f)&(c<(i+1)*10*f)).sum() for i in range(int(np.ceil(endN/f/10)))]
    # successive-difference irregularity: mean |L_i - L_{i-1}| / mean L
    sd=np.abs(np.diff(L)).mean()/L.mean()
    # fraction of shots in 0.4-0.7 s band
    print(f"{n}: dur {endN/f:.1f}s segs {len(L)} min {q[0]:.2f} Q1 {q[1]:.2f} med {q[2]:.2f} Q3 {q[3]:.2f} max {q[4]:.2f} mean {L.mean():.2f} CV {cv:.2f} succdiff {sd:.2f} per10s {win}")
