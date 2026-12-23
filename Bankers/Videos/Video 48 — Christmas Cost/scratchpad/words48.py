#!/usr/bin/env python3
# V48: word times for takeXmB, whisper run WITHOUT a prompt on short pieces cut in the measured pauses (the whole-file run drifted by up to 2 s).
import json, re, subprocess, sys, difflib, numpy as np
from faster_whisper import WhisperModel
MODEL = sys.argv[1]; pad = 0.10
pcm = np.frombuffer(subprocess.run(["/home/user/ffbin/ffmpeg","-v","error","-i","out/takeXmB.wav","-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout,dtype=np.float32)
n=160; e=[20*np.log10(np.sqrt(np.mean(pcm[i:i+n]**2))+1e-9) for i in range(0,len(pcm)-n,n)]
sil=[]; s=None
for i,v in enumerate(e+[0]):
    if v<-40: s=i if s is None else s
    elif s is not None:
        if i-s>=17: sil.append((s/100,i/100))
        s=None
cut=[0]+[(a+b)/2 for a,b in sil if b<len(e)/100-0.3]+[len(pcm)/16000]
# join pieces shorter than 1.6 s to the next
c2=[cut[0]]
for c in cut[1:-1]:
    if c-c2[-1]>=1.6: c2.append(c)
c2.append(cut[-1])
m=WhisperModel(MODEL,device="cpu",compute_type="int8",cpu_threads=2)
out=[]
for a,b in zip(c2,c2[1:]):
    seg=np.concatenate([np.zeros(4800,np.float32),pcm[int(a*16000):int(b*16000)],np.zeros(4800,np.float32)])
    segs,_=m.transcribe(seg,word_timestamps=True,condition_on_previous_text=False,language="en",beam_size=5)
    ws=[(w.word.strip(),round(min(max(w.start-0.3+a,a),b),2),round(min(max(w.end-0.3+a,a),b),2)) for g in segs for w in g.words]
    out+=ws; print(f"[{a:.2f}-{b:.2f}]"," ".join(f"{t}@{x:.2f}" for t,x,y in ws))
json.dump(out,open(f"out/ww_{MODEL}.json","w"))
