import numpy as np, json, sys
sys.path.insert(0,'.')
from events import load, fps
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
def runs(idx):
    idx=sorted(idx); out=[]
    for i in idx:
        if out and i==out[-1][1]+1: out[-1][1]=i
        else: out.append([i,i])
    return out
for n in fps:
    a=load(n); N=len(a)
    flips=[]
    for i in range(1,N):
        m=np.abs(a[i]-(255-a[i-1])).mean(); p=np.abs(a[i]-a[i-1]).mean()
        if m<0.45*p and m<30 and p>25: flips.append(i)
    ev=json.load(open(f'{R}/gray/{n}_ev.json'))
    mean=np.array(ev['mean']); std=np.array(ev['std'])
    white=[i for i in range(N) if mean[i]>235 and std[i]<4]
    black=[i for i in range(N) if mean[i]<12 and std[i]<4]
    print(n,'flips',len(flips),flips)
    print('   flatwhite runs',[(r[0],r[1]-r[0]+1) for r in runs(white)])
    print('   flatblack runs',[(r[0],r[1]-r[0]+1) for r in runs(black)])
