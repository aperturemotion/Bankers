import subprocess,re,tempfile,numpy as np
FF="/home/user/ffbin/ffmpeg"; SR=48000; V="/home/user/bankers/Bankers/Videos/Video 49 — Box Office Profit"
def rd(f,a=0): return np.frombuffer(subprocess.run([FF,"-v","error","-threads","1","-i",f,"-vn","-af",f"aresample={SR},atrim=start={a},asetpts=PTS-STARTPTS","-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def ff(x,af):
    with tempfile.NamedTemporaryFile(suffix=".f32") as t:
        t.write(x.astype(np.float32).tobytes()); t.flush()
        return subprocess.run([FF,"-hide_banner","-threads","1","-f","f32le","-ar",str(SR),"-ac","2","-i",t.name,"-af",af,"-f","null","-"],capture_output=True,text=True).stderr
lufs=lambda x,hp="":float(re.findall(r"I:\s+(-?[\d.]+) LUFS",ff(x,hp+"ebur128"))[-1])
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
if __name__=="__main__":
    mix=rd("/dev/shm/m49r/0.11/audio.wav"); n=len(mix); pad=lambda a:np.vstack([a,np.zeros((max(0,n-len(a)),2),np.float32)])[:n]
    vo0=pad(rd(V+"/public/vo_trimmed.mp3")); bed0=pad(rd(V+"/public/bed_radiohead847.mp3")); print("mix",n/SR)
    def fit(x,y,a,L):
        p,q=x[a:a+L].mean(1),y[a:a+L].mean(1); c=np.fft.irfft(np.fft.rfft(p,2*L)*np.conj(np.fft.rfft(q,2*L))); k=int(np.argmax(np.abs(c))); k=k if k<L else k-2*L
        return k
    for a in (5,20,40): print("vo lag",a,fit(mix,vo0,a*SR,8*SR))
    k=fit(mix,vo0,20*SR,8*SR); vo=np.roll(vo0,k,0); r=mix-vo
    for a in (3,20,40,60): print("bed lag",a,fit(r,bed0,a*SR,5*SR))
    kb=fit(r,bed0,40*SR,8*SR); bed=np.roll(bed0,kb,0)
    A=np.hstack([vo.reshape(-1,1),bed.reshape(-1,1)]); g=np.linalg.lstsq(A,mix.reshape(-1),rcond=None)[0]; print("gains",g)
    for s in range(0,int(n/SR),6):
        i=slice(s*SR,(s+6)*SR); print(s,"gain",np.linalg.lstsq(A.reshape(n,2,2)[i].reshape(-1,2),mix[i].reshape(-1),rcond=None)[0].round(3),"mix %.1f rest %.1f bed %.1f"%(db(mix[i]),db((mix-g[0]*vo-g[1]*bed)[i]),db(g[1]*bed[i])))
    np.savez("stem.npz",rest=(mix-g[1]*bed).astype(np.float32),vo=(g[0]*vo).astype(np.float32),old=(g[1]*bed).astype(np.float32))
    talk=slice(0,int(62.8*SR)); print("vo",lufs((g[0]*vo)[talk]),"old",lufs((g[1]*bed)[talk]),"mix",lufs(mix)); t30=slice(0,30*SR); print("first30 vo",lufs((g[0]*vo)[t30]),"old",lufs((g[1]*bed)[t30]))
