#!/usr/bin/env python3
# V49 SCRATCH VOICE for the preview (free, local, no credits): Kokoro-82M (Apache 2.0) through kokoro-onnx, one take per sentence so every sentence start
# is exact, joined with the pauses below. The real ElevenLabs take replaces out/scratch49.wav later: then align48.py's route makes fw_words.json.
#   <venv>/bin/python scratchpad/scratchvo49.py <model dir> [speed]
import sys, json, re, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
D=sys.argv[1]; SP=float(sys.argv[2]) if len(sys.argv)>2 else 1.12; V="am_michael"
k=Kokoro(f"{D}/kokoro-v1.0.int8.onnx",f"{D}/voices-v1.0.bin")
S=[l.strip() for l in open("VO_SCRIPT.txt") if l.strip()]
# sentences / clauses as spoken, with the pause AFTER each (seconds)
parts=[("Avengers: Doomsday made a billion dollars in six days.",0.55),("It may not have made a cent of profit.",1.05),
("By December twenty-first, the movie had sold about one point zero eight billion dollars of tickets worldwide.",0.25),
("But theaters generally keep about half.",0.25),("That leaves Disney with roughly five hundred forty million.",0.30),
("Then come the bills.",0.22),("Disney hasn't said what the movie cost.",0.30),("Forbes estimates six hundred fifty million to make it,",0.14),
("two hundred fifty-eight million to market it,",0.14),("and three hundred fifty-seven million for distribution and other costs.",0.30),
("On those numbers, it needs about two point five billion in ticket sales to break even.",0.45),
("Here's what almost nobody understands.",0.25),("Box office isn't profit.",0.22),("It isn't even what the studio takes home.",0.35),
("In twenty nineteen, Avengers: Endgame sold two point eight billion dollars of tickets.",0.20),("Deadline estimated Disney's share at one point one eight billion.",0.45),
("Now, the honest part.",0.18),("Other estimates put break-even far lower, between one and one and a half billion.",0.30),("And the Forbes figure leaves out merchandise.",0.45),
("So be honest.",0.18),("Did you think a billion dollars meant a profit?",0.25),("Tell us below.",0.20)]
assert re.sub(r"\s+"," "," ".join(p for p,_ in parts))==re.sub(r"\s+"," "," ".join(S)),"script differs"
out=[np.zeros(int(0.03*24000),np.float32)]; t=len(out[0])/24000; marks=[]
for p,g in parts:
    a,sr=k.create(p,voice=V,speed=SP,lang="en-us"); a=a.astype(np.float32)
    e=np.abs(a)>0.012; i0=max(0,np.argmax(e)-240); i1=min(len(a),len(a)-np.argmax(e[::-1])+960); a=a[i0:i1].copy()
    n=120; a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n)
    marks.append({"text":p,"a":round(t,3),"b":round(t+len(a)/sr,3)}); out+=[a,np.zeros(int(g*sr),np.float32)]; t+=len(a)/sr+g
w=np.concatenate(out); w*=0.7/np.max(np.abs(w)); sf.write("out/scratch49.wav",w,24000); json.dump(marks,open("out/marks49.json","w"),indent=0)
for m in marks: print(f"{m['a']:6.2f}-{m['b']:6.2f} {m['b']-m['a']:5.2f}  {m['text']}")
print("total",round(t,2))
