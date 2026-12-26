from mixit import *
def gaps(src,start,L,thr=-13,mn=.25):
    x=rd(src,start)[:int(L*SR)]; k=SR//50; n=len(x)//k; r=20*np.log10(np.sqrt((x[:n*k].reshape(n,-1)**2).mean(1))+1e-6); 
    r=np.convolve(r,np.ones(3)/3,"same"); md=20*np.log10(np.sqrt((x**2).mean())); o=[];i=0
    while i<n:
        if r[i]<md+thr:
            j=i
            while j<n and r[j]<md+thr: j+=1
            if (j-i)/50>=mn: o.append((round(i/50,2),round((j-i)/50,2),round(float(r[i:j].mean()-md),0)))
            i=j
        else: i+=1
    return o
if __name__=="__main__":
    V="/home/user/bankers/Bankers/Videos/"
    for n,s,st,L in(("devil",S+"devil.mp3",4.035,64),("likeme",S+"likeme.mp3",11.317,64),("yeat",S+"yeat.mp3",11.82,64),("sicko",V+"Video 44 — Billionaire Split/public/bed_sicko_edit.wav",0,52),("superhero",P+"1657890411.m4a",.27,29.7),("cream",P+"1439215039.m4a",1.2,28.7),("shook",P+"1508623114.m4a",1.2,28.7),("lose",P+"1649859279.m4a",3.36,26.6),("toomany",P+"1657890412.m4a",0,29.9),("six",P+"1660808471.m4a",0,29.9)):
        g=gaps(s,st,L); print(n,len(g),g[:24])
