import numpy as np, json
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
fps={'OUR':30.0,'R1':29.97,'R2':29.97,'R3':29.97,'R4':29.97,'R5':24.0}
dims={'OUR':(96,54),'R1':(54,96),'R2':(54,96),'R3':(54,72),'R4':(54,96),'R5':(54,72)}
def load(n):
    h,w=dims[n]
    a=np.fromfile(f'{R}/gray/{n}.gray',dtype=np.uint8).reshape(-1,h,w).astype(np.float32)
    if n=='OUR': a=a[:, :88]
    return a
def classify(n):
    a=load(n); N=len(a)
    d=np.zeros(N); d[1:]=np.abs(a[1:]-a[:-1]).mean((1,2))
    mean=a.mean((1,2)); std=a.std((1,2))
    kind=['']*N
    # negative: frame i is the inverse of i-1 or of i+1 (better than plain match)
    for i in range(N):
        best=1e9; 
        for j in (i-1,i+1):
            if 0<=j<N:
                m=np.abs(a[i]-(255-a[j])).mean(); p=np.abs(a[i]-a[j]).mean()
                if m<0.45*p and m<25: best=min(best,m)
        if best<1e9: kind[i]='neg'
        if mean[i]>232 and std[i]<10: kind[i]='white'
        if mean[i]<14 and std[i]<6: kind[i]='black'
    return a,d,mean,std,kind
if __name__=='__main__':
    out={}
    for n in fps:
        a,d,mean,std,kind=classify(n)
        N=len(a)
        nneg=sum(k=='neg' for k in kind); nw=sum(k=='white' for k in kind); nb=sum(k=='black' for k in kind)
        print(n,'neg frames',nneg,'(%.1f%%)'%(100*nneg/N),'white',nw,'black',nb)
        json.dump({'kind':kind,'d':d.round(2).tolist(),'mean':mean.round(1).tolist(),'std':std.round(1).tolist()},open(f'{R}/gray/{n}_ev.json','w'))
