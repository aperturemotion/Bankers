import numpy as np, sys, json
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
dims={'OUR':(96,54,30.0),'R1':(54,96,29.97),'R2':(54,96,29.97),'R3':(54,72,29.97),'R4':(54,96,29.97),'R5':(54,72,24.0)}
out={}
for n,(h,w,fps) in dims.items():
    a=np.fromfile(f'{R}/gray/{n}.gray',dtype=np.uint8).reshape(-1,h,w).astype(np.float32)
    if n=='OUR': a=a[:, :int(h*0.92)]  # drop watermark band? keep most
    N=len(a)
    d=np.zeros(N); d[1:]=np.abs(a[1:]-a[:-1]).mean((1,2))
    neg=np.zeros(N); neg[1:]=np.abs(a[1:]-(255-a[:-1])).mean((1,2))
    mean=a.mean((1,2)); std=a.std((1,2))
    # modal share
    q=(a//8).astype(np.int32).reshape(N,-1)
    flat=np.array([np.bincount(r,minlength=32).max()/r.size for r in q])
    np.savez(f'{R}/gray/{n}_st.npz',d=d,neg=neg,mean=mean,std=std,flat=flat)
    print(n,N,'frames', 'median d %.2f'%np.median(d), 'frac identical(d<0.5) %.3f'%(d<0.5).mean(), 'flat>0.5 %.3f'%(flat>0.5).mean())
