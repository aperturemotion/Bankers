"""Video 49's bed: Metro Boomin, "Superhero (Heroes & Villains)" (Instrumental), the full file from Timur (2026-12-26, scratchpad/music/superhero_full.mp3).
No loop. 1. The two bars before the song's own half-second stop, as recorded: the stop falls in the film's blackout. 2. On the first beat after it (frame 125, "It may not have made a cent of profit.") the song goes on from its
first drop and runs as recorded to the end of the film. The only splice lies inside the stop's silence.   usage: bed49.py <full.mp3> <out.mp3>"""
import sys,subprocess,numpy as np
FF="/home/user/ffbin/ffmpeg"; SR=48000; END=66.24; BACK=125/30; src,out=sys.argv[1:3]
x=np.frombuffer(subprocess.run([FF,"-v","error","-i",src,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True).stdout,np.float32).reshape(-1,2).copy(); m=x.mean(1)
def attack(a,b):               # the first moment between a and b where the music comes in after the silence
    i=int(a*SR); s=np.abs(m[i:int(b*SR)]); w=48; e=np.convolve(s,np.ones(w)/w,"same"); return i+int(np.argmax(e>0.06*np.abs(m).max()))
def lag(a,b,L=1.5,w=.12):      # where the music at sample a is found again near second b
    p=m[a:a+int(L*SR)]; q=m[int((b-w)*SR):int((b+L+w)*SR)]; n=1<<int(np.ceil(np.log2(len(q)+len(p)))); c=np.fft.irfft(np.fft.rfft(q,n)*np.conj(np.fft.rfft(p,n)),n)[:len(q)-len(p)+1]; k=int(np.argmax(c)); return int((b-w)*SR)+k,float(c[k]/(np.linalg.norm(p)*np.linalg.norm(q[k:k+len(p)])))
t1=attack(69.70,70.20); t0,c0=lag(t1,t1/SR-30*60/116.788*4); print("beat after the stop at",round(t1/SR,3),"| the same beat at the first drop",round(t0/SR,3),"match",round(c0,2))
s1=int(69.70*SR); r=np.abs(m[s1:t1-240]); print("the silence before it: peak %.1f dB"%(20*np.log10(r.max()+1e-9)))
back=int(BACK*SR); y=np.zeros((int(END*SR),2),np.float32); a=t1-back; cut=t1-int(.030*SR)      # splice 30 ms before the beat, in the silence
y[:cut-a]=x[a:cut]; b=t0-int(.030*SR); f=int(.012*SR); n=len(y)-(cut-a); L=x[b:b+n].copy(); L[:f]*=np.linspace(0,1,f)[:,None]; y[cut-a-f:cut-a]*=np.linspace(1,0,f)[:,None]; y[cut-a:]+=L
print("starts in the song at",round(a/SR,3),"| ends at",round((b+n)/SR,3)); g=int(.03*SR); y[:g]*=np.linspace(0,1,g)[:,None]; q=int(2.5*SR); y[-q:]*=np.cos(np.linspace(0,np.pi/2,q))[:,None]**2
st=t0; 
for lo in (69.40,): e=(int(lo*SR)-b+cut-a)/SR; print("the song's next own stop would fall at film second",round(e,2),"of",END)
pk=np.abs(y).max(); y*=.89/pk; print("gain %.2f dB"%(20*np.log10(.89/pk)))
subprocess.run([FF,"-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-c:a","libmp3lame","-b:a","256k","-map_metadata","-1",out],input=y.tobytes(),check=True)
