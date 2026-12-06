import numpy as np, sys
sys.path.insert(0,'.')
from events import load, fps
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
def flatness(a):
    N=len(a); out=np.zeros(N)
    for i in range(N):
        x=a[i]
        mode=np.bincount(x.astype(int).ravel(),minlength=256).argmax()
        near=np.abs(x-mode)<=4
        # local smoothness: horizontal+vertical diffs small
        g=np.zeros_like(x); g[:,1:]+=np.abs(np.diff(x,axis=1)); g[1:,:]+=np.abs(np.diff(x,axis=0))
        out[i]=(near&(g<=3)).mean()
    return out
if __name__=='__main__':
    for n in fps:
        a=load(n); N=1680 if n=='OUR' else len(a); a=a[:N]
        fl=flatness(a); np.save(f'{R}/gray/{n}_flat.npy',fl)
        print(n,'card(>0.55) %.0f%%'%(100*(fl>0.55).mean()), ' >0.7 %.0f%%'%(100*(fl>0.7).mean()))
