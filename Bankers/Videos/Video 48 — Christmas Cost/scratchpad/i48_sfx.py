# bakes the hook's three sounds from the Epidemic Sound downloads (this film only): python3 scratchpad/i48_sfx.py <folder with crackrace/groan/icebreak/plunge .wav, 48 kHz mono>
#  i48_crack: 106 frames from frame 0: the crack runs, reaches the tag on "9.1%", spreads · i48_groan: 50 frames from 58, the ice bending · i48_break: 42 frames from the release: ice, water, bubbles
import wave,sys,numpy as np
D=sys.argv[1]; SR=48000; F=SR/30
def rd(n): w=wave.open(f"{D}/{n}.wav"); return np.frombuffer(w.readframes(-1),np.int16)/32768.
def lp(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/np.sqrt(1+(f/fc)**6),len(x))
def pitch(x,r): n=int(len(x)/r); return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def put(o,x,f,g,fi=0.01,fo=0.15):
    a=int(f*F); x=x[:max(0,len(o)-a)].copy(); i=int(fi*SR); k=min(int(fo*SR),len(x)); x[:i]*=np.linspace(0,1,i); x[-k:]*=np.linspace(1,0,k)**1.5; o[a:a+len(x)]+=x*g
def hit(x,t,w=0.35):   # the sample of the loudest moment near t seconds
    a=int((t-w)*SR); a=max(0,a); y=np.abs(x[a:int((t+w)*SR)]); return a+int(np.argmax(y))
def wr(n,o,rms):
    act=o[np.abs(o)>1e-4]; o=o*(10**(rms/20)/np.sqrt((act**2).mean())); pk=np.abs(o).max(); o=np.tanh(o/max(1,pk/0.9)) if pk>0.9 else o
    w=wave.open(f"public/sfx/{n}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(o,-1,1)*32767).astype(np.int16).tobytes()); print(n,len(o)/F,"frames peak %.1f dB"%(20*np.log10(np.abs(o).max())))
cr=lp(rd("crackrace"),8500); gr=lp(rd("groan"),5000); ib=lp(rd("icebreak"),10000); pl=lp(rd("plunge"),9000)
h=hit(cr,0.5); at=lambda x,h,f,pre: (x[max(0,h-int(pre*SR)):], f-pre*30)
o=np.zeros(int(106*F))
put(o,cr[h+int(.25*SR):h+int(1.35*SR)],0,1.1,0.004,.3)                     # already cracking on frame 0
x,f=at(cr,h,24,.12); put(o,x[:int(1.5*SR)],f,1.0,0.02,.5)                   # it reaches the tag on "9.1%"
x,f=at(cr,h,45,.05); put(o,pitch(x[:int(.7*SR)],1.18),f,.45,0.01,.35)      # the three gives, each heavier than the last
x,f=at(cr,h,66,.06); put(o,pitch(x[:int(.8*SR)],1.06),f,.65,0.01,.35)
x,f=at(cr,h,85,.06); put(o,pitch(x[:int(.9*SR)],.92),f,.9,0.01,.4)
wr("i48_crack",o,-24)
o=np.zeros(int(50*F)); put(o,gr[int(.2*SR):int(2.3*SR)],0,1.0,0.5,.12); wr("i48_groan",o,-24)
o=np.zeros(int(42*F)); h2=hit(ib,0.3); x,f=at(ib,h2,1,.03); put(o,x[:int(1.4*SR)],f,1.0,0.003,.7)
h3=hit(ib,3.7); x,f=at(ib,h3,7,.05); put(o,x[:int(1.1*SR)],f,.75,0.01,.6)
h4=hit(pl,0.3); x,f=at(pl,h4,9,.08); put(o,x[:int(1.3*SR)],f,1.15,0.02,.45); wr("i48_break",o,-22)
