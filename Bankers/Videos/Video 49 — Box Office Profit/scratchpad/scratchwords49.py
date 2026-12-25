#!/usr/bin/env python3
# V49: word times of the scratch voice. Every clause's start and end is known (marks49.json); whisper only places the words inside it.
import json, re, difflib, numpy as np, soundfile as sf, subprocess
from faster_whisper import WhisperModel
M=json.load(open("out/marks49.json")); pcm,sr=sf.read("out/scratch49.wav",dtype="float32")
import math
def rs(x): n=int(len(x)*16000/sr); return np.interp(np.arange(n)*sr/16000,np.arange(len(x)),x).astype(np.float32)
m=WhisperModel("small.en",device="cpu",compute_type="int8",cpu_threads=4)
nz=lambda s: re.sub(r"[^a-z0-9']","",s.lower()); syl=lambda w: max(1,len(re.findall(r"[aeiouy]+",re.sub(r"e$","",w.lower()))))
out=[]
for k in M:
    seg=np.concatenate([np.zeros(4800,np.float32),rs(pcm[int(k["a"]*sr):int(k["b"]*sr)]),np.zeros(4800,np.float32)])
    S,_=m.transcribe(seg,word_timestamps=True,condition_on_previous_text=False,language="en",beam_size=5)
    W=[(w.word.strip(),min(max(w.start-0.3+k["a"],k["a"]),k["b"]),min(max(w.end-0.3+k["a"],k["a"]),k["b"])) for g in S for w in g.words]
    TOK=re.findall(r"[A-Za-z0-9'\-,.:?]+",k["text"]); T=[None]*len(TOK); a=[nz(t) for t in TOK]; b=[nz(w[0]) for w in W]
    ops=difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes(); prev=k["a"]
    for n,(op,i1,i2,j1,j2) in enumerate(ops):
        if op=="equal":
            for i,j in zip(range(i1,i2),range(j1,j2)): T[i]=[W[j][1],W[j][2]]
        elif i2>i1:
            s=W[j1][1] if j2>j1 else (W[j1-1][2] if j1 else k["a"]); e=W[j2-1][2] if j2>j1 else (W[j1][1] if j1<len(W) else k["b"])
            L=[syl(t) for t in TOK[i1:i2]]; c=s
            for i,l in zip(range(i1,i2),L): d=max(0.04,(e-s)*l/sum(L)); T[i]=[c,c+d]; c+=d
    T[0][0]=k["a"]; T[-1][1]=k["b"]
    for i in range(1,len(T)): T[i][0]=max(T[i][0],T[i-1][0]+0.04); T[i-1][1]=min(max(T[i-1][1],T[i-1][0]+0.04),T[i][0])
    out+=[{"t":t,"a":round(x[0],3),"b":round(x[1],3)} for t,x in zip(TOK,T)]
json.dump({"words":out,"_doc":"V49 scratch voice (Kokoro am_michael, free, local)"},open("scratchpad/fw_words.json","w"),indent=0)
print(len(out),"words", " ".join(f"{w['t']}@{w['a']:.2f}" for w in out))
FF="/home/user/ffbin/ffmpeg"
subprocess.run([FF,"-v","error","-y","-i","out/scratch49.wav","-af","aresample=44100,highpass=f=70,loudnorm=I=-21:TP=-3:LRA=7,aresample=44100","-ac","1","-c:a","pcm_s16le","public/vo_trimmed.wav"],check=True)
subprocess.run([FF,"-v","error","-y","-i","public/vo_trimmed.wav","-c:a","libmp3lame","-b:a","192k","public/vo_trimmed.mp3"],check=True)
