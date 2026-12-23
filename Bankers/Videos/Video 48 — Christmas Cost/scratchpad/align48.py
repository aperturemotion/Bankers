#!/usr/bin/env python3
# V48: out/ww_small.en.json (piece-wise whisper) + VO_SCRIPT.txt + the measured pauses → scratchpad/fw_words.json; then the two held breaths
# (scratchpad/vo_hold.json: {word-ending: seconds}) are put into the pause itself — the voice is never cut — → public/vo_trimmed.wav/.mp3
import json, re, subprocess, difflib, numpy as np
FF="/home/user/ffbin/ffmpeg"; SR=44100
W=json.load(open("out/ww_small.en.json")); TOK=re.findall(r"[A-Za-z0-9'\-,.:?]+",open("VO_SCRIPT.txt").read())
nz=lambda s: re.sub(r"[^a-z0-9']","",s.lower())
a=[nz(t) for t in TOK]; b=[nz(w[0]) for w in W]; T=[None]*len(TOK)
syl=lambda w: max(1,len(re.findall(r"[aeiouy]+",re.sub(r"e$","",w.lower()))))
for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
    if op=="equal":
        for i,j in zip(range(i1,i2),range(j1,j2)): T[i]=[W[j][1],W[j][2]]
    else:
        assert i2>i1 and j2>j1,(op,TOK[i1:i2],W[j1:j2])
        s,e=W[j1][1],W[j2-1][2]; L=[syl(t) for t in TOK[i1:i2]]; c=s
        for i,l in zip(range(i1,i2),L): d=(e-s)*l/sum(L); T[i]=[c,c+d]; c+=d
        print("  shared:"," ".join(TOK[i1:i2]),"<-"," ".join(w[0] for w in W[j1:j2]),f"{s:.2f}-{e:.2f}")
pcm=np.frombuffer(subprocess.run([FF,"-v","error","-i","out/takeXmB.wav","-f","f32le","-ac","1","-ar",str(SR),"-"],capture_output=True).stdout,dtype=np.float32)
n=441; e=[20*np.log10(np.sqrt(np.mean(pcm[i:i+n]**2))+1e-9) for i in range(0,len(pcm)-n,n)]
sil=[]; s=None
for i,v in enumerate(e+[0]):
    if v<-40: s=i if s is None else s
    elif s is not None:
        if i-s>=14: sil.append((s/100,i/100))
        s=None
for i,t in enumerate(TOK[:-1]):          # a word before/after a pause ends/starts exactly on it
    if not re.search(r"[,.:?]$",t): continue
    c=(T[i][1]+T[i+1][0])/2; best=min(sil,key=lambda q:abs((q[0]+q[1])/2-c))
    if abs((best[0]+best[1])/2-c)<0.45 and best[0]>T[i][0]+0.05 and best[1]<T[i+1][1]+0.25: T[i][1]=best[0]; T[i+1][0]=best[1]
    else: print("  no pause at",t,f"{c:.2f}")
T[0][0]=0.02
for i in range(1,len(T)):
    T[i][0]=max(T[i][0],T[i-1][1]-0.001) if T[i][0]<T[i-1][1] else T[i][0]
    T[i][1]=max(T[i][1],T[i][0]+0.04)
H=json.load(open("scratchpad/vo_hold.json")); parts=[]; last=0; shift=0.0; out=[]
for i,t in enumerate(TOK):
    out.append({"t":t,"a":round(T[i][0]+shift,3),"b":round(T[i][1]+shift,3)})
    if t in H:
        g=T[i][1]; h=T[i+1][0]; mid=int((g+h)/2*SR); q=pcm[int((g+0.05)*SR):int((h-0.03)*SR)]   # the pause's own room tone, mirrored
        need=int(H[t]*SR); tone=np.concatenate([q[::-1],q]*(need//(2*len(q))+1))[:need]
        parts+= [pcm[last:mid],tone]; last=mid; shift+=need/SR; print(f"  held breath {H[t]} s after {t}")
parts.append(pcm[last:]); v=np.concatenate(parts)*10**(0.4/20)   # −21 LUFS, the usual voice level
subprocess.run([FF,"-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","alimiter=limit=0.708:level=false:attack=2:release=40","-c:a","pcm_s16le","public/vo_trimmed.wav"],input=v.astype(np.float32).tobytes(),check=True)
subprocess.run([FF,"-v","error","-y","-i","public/vo_trimmed.wav","-c:a","libmp3lame","-b:a","192k","public/vo_trimmed.mp3"],check=True)
json.dump({"words":out,"_doc":"V48 takeXmB (ElevenLabs Jon – Calm Presence, eleven_v4; ×1.10), align48.py"},open("scratchpad/fw_words.json","w"),indent=0)
print(len(out),"words",round(len(v)/SR,2),"s")
