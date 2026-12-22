import sys,re
src=open("Video 46 — Buffett Cash S3/scratchpad/stemlevels.py",encoding="utf8").read()
exec(src.split("name, src, vo")[0])   # audio passes of the films in /dev/shm/v46a (stemlevels.py explains)
A="/dev/shm/v46a/"
def fx(mix,vo,bed,bs):
    M=rd(mix);n=len(M);V=rd(vo);B=rd(bed)[bs*F:];V=shift(V,lag(M,V),n);B=shift(B,lag(M-V,B),n)
    g=np.linalg.lstsq(np.c_[V.ravel(),B.ravel()],M.ravel(),rcond=None)[0];return V*g[0],M-V*g[0]-B*g[1]
def rep(name,V,S):
    pk=lambda x:np.array([np.abs(x[i:i+2400]).max() for i in range(0,len(x)-2400,2400)])
    vp=20*np.log10(np.abs(V).max()); p=20*np.log10(pk(S)+1e-9)
    ev=[p[i] for i in range(3,len(p)-3) if p[i]==p[i-3:i+4].max() and p[i]>-50]
    ev=np.array(ev); print(f"{name}: voice peak {vp:.1f} | {len(ev)} effects ({len(ev)/(len(S)/SR):.2f}/s), under the voice peak: loudest {vp-ev.max():.1f}, p90 {vp-np.percentile(ev,90):.1f}, median {vp-np.median(ev):.1f}, quiet p10 {vp-np.percentile(ev,10):.1f} dB")
w=sys.argv[1]; P={"41":("Video 41 — Buffett Fortune","bed_theranos.mp3",0),"45":("Video 45 — First Trillionaire","711.mp3",3403),"47":("Video 47 — Equifax Glitch","bed_radiohead847_loud.mp3",0)}
if w=="36":
    S=rd(A+"v36.wav"); V=shift(rd("Video 36 — Bre-X Gold/public/vo_trimmed.mp3"),0,len(S)); rep("V36",V,S)
elif w=="46":
    S=rd(A+"v46.wav"); V=shift(rd("Video 46 — Buffett Cash S3/public/vo_trimmed.mp3"),0,len(S)); rep("V46 now",V,S)
else:
    d,b,s=P[w]; rep("V"+w,*fx(A+f"v{w}.wav",d+"/public/vo_trimmed.mp3",d+"/public/"+b,s))
