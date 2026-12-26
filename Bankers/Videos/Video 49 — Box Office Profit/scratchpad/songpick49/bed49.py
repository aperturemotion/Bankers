"""Video 49's bed: Metro Boomin, "Superhero (Heroes & Villains)" (Instrumental) — Timur's pick, 2026-12-26.
Made from the official 30-s store preview until the full file arrives: bars 3-4 of a phrase first (the song's own half-second
stop falls in the blackout), then the 12-bar run on the first word after it, looped on the beat; the run's own full stop is filled.
usage: bed49.py <preview.m4a> <out.mp3> [peak-safe gain dB]"""
import sys,subprocess,numpy as np
FF="/home/user/ffbin/ffmpeg"; SR=48000; END=66.24; src,out=sys.argv[1:3]
x=np.frombuffer(subprocess.run([FF,"-v","error","-i",src,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True).stdout,np.float32).reshape(-1,2).copy(); m=x.mean(1)
def lag(a,b,L=1.6,w=.03):      # where the music at `a` is found again near `b` (whole-sample match)
    p=m[int(a*SR):int((a+L)*SR)]; q=m[int((b-w)*SR):int((b+L+w)*SR)]; n=1<<int(np.ceil(np.log2(len(q)+len(p)))); c=np.fft.irfft(np.fft.rfft(q,n)*np.conj(np.fft.rfft(p,n)),n)[:len(q)-len(p)+1]
    k=int(np.argmax(c)); return int((b-w)*SR)+k-int(a*SR), float(c[k]/(np.linalg.norm(p)*np.linalg.norm(q[k:k+len(p)])))
def quiet(a,b):                # the quietest 4 ms between a and b
    i=int(a*SR); s=m[i:int(b*SR)]**2; k=192; r=np.convolve(s,np.ones(k),"valid"); return i+int(np.argmin(r))+k//2
def join(A,B,f):               # equal-power crossfade of f samples
    t=np.linspace(0,np.pi/2,f)[:,None]; return np.vstack([A[:-f],A[-f:]*np.cos(t)+B[:f]*np.sin(t),B[f:]]).astype(np.float32)
P=8.22; d12,c12=lag(.29,.29+P); d23,c23=lag(.29+P,.29+2*P); d34,c34=lag(.29,24.95); print("phrase length",d12/SR,round(c12,2),d23/SR,round(c23,2),"12 bars",d34/SR,round(c34,2))
F=int(.008*SR); H=F//2
# 1. the run with its full stop (24.4-24.95 s) filled: from the short rest in bar 11 on, the phrase before plays again
c=quiet(22.22,22.38); run=join(x[:c+H],x[c-d23-H:],F)      # same time axis as x up to 16.73+8.22 s; phrase 2 -> phrase 3
# 2. loop it: from just before bar 13 back to just before bar 1
s0=int(.268*SR); e0=s0+d34; body=run[s0-H:e0+H]; loop=body
while len(loop)<int((END+2)*SR): loop=join(loop,body,F)
# 3. the opening: bars 11-12 of the run as recorded, with the real stop in the blackout
a0=int(20.775*SR); A=x[a0:int(24.93*SR)]; ref=int(24.969*SR)-int(.290*SR); j=s0+ref-a0
y=np.zeros((int(END*SR),2),np.float32); y[:len(A)]+=A; k=j-H; n=len(y)-k; L=loop[:n].copy(); L[:int(.006*SR)]*=np.linspace(0,1,int(.006*SR))[:,None]; y[k:k+n]+=L
f=int(.03*SR); y[:f]*=np.linspace(0,1,f)[:,None]; q=int(2.5*SR); y[-q:]*=np.cos(np.linspace(0,np.pi/2,q))[:,None]**2
print("song comes back at film second",round(j/SR,3),"= frame",round(j/SR*30,1)); pk=np.abs(y).max(); y*=.89/pk
print("splices at film s",[round((k+i*d34)/SR,2) for i in range(1,3)],"fill at",[round((k+i*d34+(c-s0))/SR,2) for i in range(3) if (k+i*d34+(c-s0))/SR<END])
subprocess.run([FF,"-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-c:a","libmp3lame","-b:a","256k","-map_metadata","-1",out],input=y.tobytes(),check=True)
