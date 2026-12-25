#!/usr/bin/env python3
# V49 crowd (own work, free): short shouts spoken by the free Kokoro voices (Apache 2.0), layered by the hundred. <venv>/bin/python sfx49_crowd.py <model dir> <out dir>
import sys, numpy as np, soundfile as sf, os
from kokoro_onnx import Kokoro
D,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True); k=Kokoro(f"{D}/kokoro-v1.0.int8.onnx",f"{D}/voices-v1.0.bin")
V=[v for v in k.get_voices() if v[0] in "ab"][:26]; W=["Wooooo!","Yeaaah!","Woohoo!","Aaaaah!"]
for i,v in enumerate(V):
    for j in (i%4,(i+1)%4):
        a,sr=k.create(W[j],voice=v,speed=0.75,lang="en-us"); sf.write(f"{O}/{v}_{j}.wav",a.astype(np.float32),sr)
print(len(V),"voices")
