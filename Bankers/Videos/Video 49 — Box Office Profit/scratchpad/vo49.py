#!/usr/bin/env python3
# V49 THE REAL VOICE: ElevenLabs "Jon – Calm Presence" (eleven_v4), ONE call, two variations (2026-12-25): scratchpad/vo/takes/take{A,B}_raw.mp3.
#   1. every pause at punctuation is shortened to the rhythm of the approved preview (GAP, seconds in the film); only silence is taken out, never voice
#   2. ×1.10 (the brief's speed, pitch kept); 3. HOLD: room tone of the pause itself is added after "profit." (the penny needs it);
#   4. word times = whisper on the raw take (scratchpad/vo/raw_<K>.json from vo49words.py), sentence edges on the measured pauses, mapped through the same cuts
# → public/vo_trimmed.wav/.mp3 + scratchpad/fw_words.json.   vo49.py [A|B]
import json, re, subprocess, sys, difflib, numpy as np
K=sys.argv[1] if len(sys.argv)>1 else "A"; FF="/home/user/ffbin/ffmpeg"; SR=44100; SP=1.10
rd=lambda f: np.frombuffer(subprocess.run([FF,"-v","error","-i",f,"-f","f32le","-ac","1","-ar",str(SR),"-"],capture_output=True).stdout,dtype=np.float32)
pcm=rd(f"scratchpad/vo/takes/take{K}_raw.mp3"); W=json.load(open(f"scratchpad/vo/raw_{K}.json"))["words"]
TOK=re.findall(r"[A-Za-z0-9'\-,.:?]+",open("VO_SCRIPT.txt").read())
# pause AFTER the n-th token that ends in punctuation (script order), seconds in the film
GAP=[("Avengers:",None),("days.",.56),("profit.",.50),("twenty-first,",.18),("worldwide.",.28),("half.",.28),("million.",.34),("bills.",.26),("cost.",.32),("it,",.17),("it,",.17),("costs.",.34),("numbers,",.16),("even.",.48),
 ("understands.",.28),("profit.",.26),("home.",.38),("nineteen,",.18),("Avengers:",None),("tickets.",.26),("billion.",.48),("Now,",.16),("part.",.26),("lower,",.20),("billion.",.32),("merchandise.",.48),("honest.",.28),("profit?",.30),("below.",None)]
HOLD={("profit.",1):.50}     # film seconds of room tone added in the middle of that pause
nz=lambda s: re.sub(r"[^a-z0-9']","",s.lower()); syl=lambda w: max(1,len(re.findall(r"[aeiouy]+",re.sub(r"e$","",w.lower()))))
a=[nz(t) for t in TOK]; b=[nz(w[0]) for w in W]; T=[None]*len(TOK); DEL={}
for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
    if op=="equal":
        for i,j in zip(range(i1,i2),range(j1,j2)): T[i]=[W[j][1],W[j][2]]
    elif op=="delete":      # "$2.8 billion of": whisper leaves out the spoken "dollars" and gives its time to the next word; the two share it by syllables
        s,e=W[j1][1],W[j1][2]; q=[*TOK[i1:i2],TOK[i2]]; L=[syl(t) for t in q]; c=s; DEL[i2]=None
        for i,l in zip(range(i1,i2+1),L): d=(e-s)*l/sum(L); DEL[i]=[c,c+d]; c+=d
        print("  given back:"," ".join(q),f"{s:.2f}-{e:.2f}")
    else:
        assert i2>i1 and j2>j1,(op,TOK[i1:i2],W[j1:j2]); s,e=W[j1][1],W[j2-1][2]; L=[syl(t) for t in TOK[i1:i2]]; c=s
        for i,l in zip(range(i1,i2),L): d=(e-s)*l/sum(L); T[i]=[c,c+d]; c+=d
        print("  shared:"," ".join(TOK[i1:i2]),"<-"," ".join(w[0] for w in W[j1:j2]),f"{s:.2f}-{e:.2f}")
for i,x in DEL.items(): T[i]=x
n=441; E=[20*np.log10(np.sqrt(np.mean(pcm[i:i+n]**2))+1e-9) for i in range(0,len(pcm)-n,n)]; thr=np.percentile(E,95)-27; sil=[]; s=None
for i,v in enumerate(E+[0]):
    if v<thr: s=i if s is None else s
    elif s is not None:
        if i-s>=7: sil.append((s/100,i/100))
        s=None
on=next(i for i,v in enumerate(E) if v>thr)/100; end=(max(i for i,v in enumerate(E) if v>thr)+1)/100; T[0][0]=on; T[-1][1]=end
P=[i for i,t in enumerate(TOK) if re.search(r"[,.:?]$",t)]; assert [TOK[i] for i in P]==[g[0] for g in GAP],[TOK[i] for i in P]
cuts=[]; seen={}
for i,(t,g) in zip(P,GAP):
    seen[t]=seen.get(t,0)+1
    if i+1>=len(TOK): continue
    c=(T[i][1]+T[i+1][0])/2; best=min(sil,key=lambda q:max(q[0]-c,c-q[1],0)*10+abs((q[0]+q[1])/2-c)*.2-(q[1]-q[0])*.3)
    near=max(best[0]-c,c-best[1],0)
    if near>0.40 or best[0]<T[i][0] or best[1]>T[i+1][1]+.3: print("  no pause at",t,f"{c:.2f}",best); continue
    T[i][1]=best[0]; T[i+1][0]=best[1]; d=best[1]-best[0]; keep=d if g is None else min(d,g*SP); hold=HOLD.get((t,seen[t]),0)*SP
    cuts.append((best[0],best[1],keep,hold)); print(f"  {t:14s} pause {d/SP:.2f} -> {(keep+hold)/SP:.2f} s")
for i in range(1,len(T)): T[i][0]=max(T[i][0],T[i-1][0]+.03); T[i-1][1]=min(max(T[i-1][1],T[i-1][0]+.04),T[i][0])
parts=[]; last=max(0,on-.03); m=[(last,0.0)]; o=0.0; xf=int(.006*SR)
def add(x): parts.append(x)
for s,e,keep,hold in cuts:
    d=e-s; h=keep*.55; p=s+h; q=e-(keep-h) if keep<d else p      # voice's own tail and breath-in stay; the middle goes
    seg=pcm[int(last*SR):int(p*SR)].copy()
    if parts: seg[:xf]*=np.linspace(0,1,xf)
    if hold or q>p: seg[-xf:]*=np.linspace(1,0,xf)
    add(seg); o+=len(seg)/SR; m.append((p,o))
    if hold:
        r=pcm[int((s+.06)*SR):int((e-.05)*SR)]; need=int(hold*SR); tone=np.concatenate([r[::-1],r]*(need//(2*len(r))+1))[:need].copy(); tone[:xf]*=np.linspace(0,1,xf); tone[-xf:]*=np.linspace(1,0,xf); add(tone); o+=need/SR
    last=q; m.append((q,o))
seg=pcm[int(last*SR):int(min(len(pcm)/SR,end+.12)*SR)].copy(); seg[-882:]*=np.linspace(1,0,882); add(seg); o+=len(seg)/SR; m.append((last+len(seg)/SR,o))
v=np.concatenate(parts); xs,ys=zip(*m); mp=lambda t: float(np.interp(t,xs,ys))/SP
r=subprocess.run([FF,"-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af",f"atempo={SP}","-f","f32le","-"],input=v.astype(np.float32).tobytes(),capture_output=True); w=np.frombuffer(r.stdout,np.float32)
print(f"  tempo length {len(w)/SR:.3f} s, expected {len(v)/SR/SP:.3f} s")
def lufs(x): return float(re.findall(r"I:\s+(-?[\d.]+) LUFS",subprocess.run([FF,"-hide_banner","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","ebur128","-f","null","-"],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode())[-1])
g=-21.0-lufs(w); w2=w*10**(g/20)
subprocess.run([FF,"-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","alimiter=limit=0.708:level=false:attack=2:release=40","-c:a","pcm_s16le","public/vo_trimmed.wav"],input=w2.astype(np.float32).tobytes(),check=True)
subprocess.run([FF,"-v","error","-y","-i","public/vo_trimmed.wav","-c:a","libmp3lame","-b:a","192k","public/vo_trimmed.mp3"],check=True)
out=[{"t":t,"a":round(mp(x[0]),3),"b":round(mp(x[1]),3)} for t,x in zip(TOK,T)]
json.dump({"words":out,"_doc":f"V49 take{K} (ElevenLabs Jon - Calm Presence, eleven_v4; x1.10), vo49.py"},open("scratchpad/fw_words.json","w"),indent=0)
print(len(out),"words,",round(len(w)/SR,2),"s, gain",round(g,1),"dB, loudness",lufs(rd("public/vo_trimmed.wav")),"LUFS")
