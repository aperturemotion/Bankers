# each cue on its own: peak of (wav x layer gain x vol), dB under the voice's peak. cuepk49.py
import json,re,subprocess,numpy as np
SR=48000
def rd(f): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True).stdout,np.float32).reshape(-1,2)
src=open("src/bnx/SfxLayer.tsx").read()
def tab(n):
    m=re.search(n+r"[^=]*=\s*\{(.*?)\}",src,re.S); return {a.strip('"'):float(b) for a,b in re.findall(r'("?[\w]+"?)\s*:\s*(-?[\d.]+)',m.group(1))} if m else {}
E,O=tab("EVEN"),tab("ONSET"); vp=20*np.log10(np.abs(rd("public/vo_trimmed.mp3")).max())
import glob,os
W={os.path.basename(p)[:-4]:p for p in glob.glob("public/**/*.wav",recursive=True)}
for c in json.load(open("out/sfx.json"))["SFX"]:
    x=rd(W[c["s"]]) if c["s"] in W else None
    if x is None: print("no file",c["s"]); continue
    n=int((c.get("dur") or 60)/30*SR); g=1.25*E.get(c["s"],1)*c["vol"]
    print(f'{c["at"]:5} {c["s"]:28} vol {c["vol"]:<6.3g} even {E.get(c["s"],1):<6.3g} {20*np.log10(np.abs(x[:n+int(O.get(c["s"],0)*SR)]).max()*g+1e-9)-vp:6.1f} dB')
