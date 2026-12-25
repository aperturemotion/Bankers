#!/usr/bin/env python3
# V49: words of a RAW take, whisper run on pieces cut in the measured pauses (no prompt: the whole-file run drifts). vo49words.py A|B [model]
import json, re, subprocess, sys, numpy as np
from faster_whisper import WhisperModel
K=sys.argv[1]; MODEL=sys.argv[2] if len(sys.argv)>2 else "small.en"
pcm=np.frombuffer(subprocess.run(["/home/user/ffbin/ffmpeg","-v","error","-i",f"scratchpad/vo/takes/take{K}_raw.mp3","-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout,dtype=np.float32)
n=160; e=[20*np.log10(np.sqrt(np.mean(pcm[i:i+n]**2))+1e-9) for i in range(0,len(pcm)-n,n)]; ref=np.percentile(e,95); sil=[]; s=None
for i,v in enumerate(e+[0]):
    if v<ref-26: s=i if s is None else s
    elif s is not None:
        if i-s>=20: sil.append((s/100,i/100))
        s=None
cut=[0]+[(a+b)/2 for a,b in sil if a>0.2 and b<len(e)/100-0.3]+[len(pcm)/16000]; c2=[cut[0]]
for c in cut[1:-1]:
    if c-c2[-1]>=1.6: c2.append(c)
c2.append(cut[-1]); m=WhisperModel(MODEL,device="cpu",compute_type="int8",cpu_threads=2); out=[]
for a,b in zip(c2,c2[1:]):
    seg=np.concatenate([np.zeros(4800,np.float32),pcm[int(a*16000):int(b*16000)],np.zeros(4800,np.float32)])
    segs,_=m.transcribe(seg,word_timestamps=True,condition_on_previous_text=False,language="en",beam_size=5)
    ws=[(w.word.strip(),round(min(max(w.start-0.3+a,a),b),2),round(min(max(w.end-0.3+a,a),b),2),round(w.probability,2)) for g in segs for w in g.words]
    out+=ws; print(f"[{a:.2f}-{b:.2f}]"," ".join(f"{t}@{x:.2f}"+(f"({p})" if p<0.6 else "") for t,x,y,p in ws))
json.dump({"words":out,"sil":sil,"dur":len(pcm)/16000},open(f"scratchpad/vo/raw_{K}.json","w"))
