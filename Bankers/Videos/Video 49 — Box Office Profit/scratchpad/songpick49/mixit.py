import sys,json,subprocess,numpy as np; from stem import *
O="/home/user/bankers/out/songpick49"; S="/tmp/claude-0/s/442880404940/scratchpad/songs/"; P="/tmp/claude-0/s/442880404940/scratchpad/sp49/prev/"
z=np.load("stem.npz"); rest,vo=z["rest"],z["vo"]
def mix(name,src,start,end=66.24,cutvo=None,tail=2.5,out=True,lu=4.3):
    """song from `start` s of src under the film's voice+effects from frame 0 to `end` s; previews: voice cut in its pause at cutvo, the song fading over `tail`"""
    n=int(end*SR); b=rd(src,start)[:n]; have=len(b)/SR; b=np.vstack([b,np.zeros((n-len(b),2),np.float32)])
    e=np.ones(n); f=int(.03*SR); e[:f]=np.linspace(0,1,f); q=int(tail*SR); m=min(n,int(have*SR)); e[m-q:m]=np.cos(np.linspace(0,np.pi/2,q))**2; b=b*e[:,None].astype(np.float32)
    r=rest[:n].copy(); v=vo[:n].copy()
    if cutvo:
        c=int(cutvo*SR); g=np.ones(n); g[c:]=0; h=int(.04*SR); g[c-h:c]=np.linspace(1,0,h); r*=g[:,None]; v*=g[:,None]
    talk=slice(0,int(min(end if not cutvo else cutvo,62.65,have-tail if have<end else 99)*SR)); V=lufs(v[talk]); g=10**((V-lu-lufs(b[talk]))/20); b*=g; m=r+b; pk=np.abs(m).max()
    HP="highpass=f=200,"; res=dict(vo=round(V,1),song=round(lufs(b[talk]),1),lu=round(V-lufs(b[talk]),1),lu200=round(lufs(v[talk],HP)-lufs(b[talk],HP),1),mix=round(lufs(m),1),peak=round(float(20*np.log10(pk)),1),gain=round(float(g),3),covers=round(min(have,end),2),length=end)
    # margin of voice over song in 200 Hz-4 kHz, per second while he speaks
    from numpy.fft import rfft
    k=SR; N=int((talk.stop)//k); f=np.arange(k//2+1); bd=(f>300)&(f<4000)
    a=lambda x:10*np.log10((np.abs(rfft(x[:N*k].mean(1).reshape(N,k),axis=1))**2)[:,bd].sum(1)+1e-9)
    d=a(v)-a(b); act=a(v)>np.median(a(v))-12; res["voice_over_song_300-4k_dB(min,med)"]=(round(float(d[act].min()),1),round(float(np.median(d[act])),1))
    st=[round(float(db(b[i*SR//2:(i+1)*SR//2]))) for i in range(int(2*min(have,end)))]; res["song_rms_0.5s"]=st
    if out:
        p=f"{O}/{name}.mp3"; subprocess.run([FF,"-v","error","-y","-threads","1","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-c:a","libmp3lame","-b:a","192k","-map_metadata","-1",p],input=m.astype(np.float32).tobytes(),check=True)
        x=rd(p); res["mp3_len"]=round(len(x)/SR,2); res["mp3_peak"]=round(float(20*np.log10(np.abs(x).max())),1); res["mp3_lufs"]=lufs(x)
    return res
if __name__=="__main__":
    print("devil",mix("t_devil",S+"devil.mp3",5.58-.012-1.533,out=False)); print("likeme",mix("t_likeme",S+"likeme.mp3",12.85-1.533,out=False))
