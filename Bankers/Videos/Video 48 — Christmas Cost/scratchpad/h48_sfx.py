# bakes the hook's two sounds from the Epidemic Sound downloads (this film only): python3 scratchpad/h48_sfx.py <folder with creak/boxes/drop1/drop2 .wav, 48 kHz mono>
#  h48_creak: 100 frames from frame 0, one creak per swing, growing · h48_crash: 36 frames from R + 6, the boxes' tumble with thumps on the solver's impacts
import wave,sys,numpy as np
D=sys.argv[1]; SR=48000; F=SR/30
def rd(n): w=wave.open(f"{D}/{n}.wav"); return np.frombuffer(w.readframes(-1),np.int16)/32768.
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/np.sqrt(1+(f/fc)**6),len(x))
def pitch(x,r): n=int(len(x)/r); return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def put(o,x,f,g,fi=0.02,fo=0.12):
    a=int(f*F); x=x[:max(0,len(o)-a)].copy(); i=int(fi*SR); k=int(fo*SR); x[:i]*=np.linspace(0,1,i); x[-k:]*=np.linspace(1,0,k)**1.5; o[a:a+len(x)]+=x*g
def wr(n,o,rms):
    act=o[np.abs(o)>1e-4]; o=o*(10**(rms/20)/np.sqrt((act**2).mean())); pk=np.abs(o).max(); o=np.tanh(o/max(1,pk/0.9)) if pk>0.9 else o
    w=wave.open(f"public/sfx/{n}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes()); print(n,len(o)/F,"frames peak %.1f dB"%(20*np.log10(np.abs(o).max())))
c=lp(rd("creak"),4200); s=lambda a,b: c[int(a*SR):int(b*SR)]
o=np.zeros(int(100*F)); put(o,s(5.55,6.25),4,.45); put(o,s(3.55,4.35),24,.5); put(o,s(17.65,18.35),44,.6); put(o,s(11.0,11.75),61,.8); put(o,pitch(s(20.05,21.35),0.92),70,1.0,0.05,0.2); wr("h48_creak",o,-24)
b=lp(rd("boxes"),9000); d1=lp(rd("drop1"),7000); d2=lp(rd("drop2"),7000)
o=np.zeros(int(36*F)); put(o,b[int(.05*SR):],0,.9,0.05,.35); R6=106
for f,x,g,r in ((109,d1,.35,.95),(118.5,d1,1.0,.78),(120-9.5+2,d2,.9,.85),(124,d1,.85,.7),(131,d1,.4,.9)): put(o,pitch(x,r),f-R6,g,0.004,.15)
wr("h48_crash",o,-22)
