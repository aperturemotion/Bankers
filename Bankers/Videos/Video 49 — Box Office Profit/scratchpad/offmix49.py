#!/usr/bin/env python3
# V49: loudness of the soundtrack WITHOUT a render: voice + song + every cue summed exactly as Main/SfxLayer play them (level tables read from the source).
import json,re,subprocess,glob,os,numpy as np
FF="/home/user/ffbin/ffmpeg"; SR=48000
rd=lambda f: np.frombuffer(subprocess.run([FF,"-v","error","-i",f,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def lufs(x):
    e=subprocess.run([FF,"-hide_banner","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-af","ebur128","-f","null","-"],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode(); return float(re.findall(r"I:\s+(-?[\d.]+) LUFS",e)[-1])
db=lambda v:20*np.log10(max(float(v),1e-9)); take=open("src/w3d/take.ts").read(); N=int(re.search(r"TOTAL = (\d+)",take)[1]); VE=int(re.search(r"VO_END = (\d+)",take)[1]); n=int(N/30*SR)
pad=lambda a: np.vstack([a,np.zeros((max(0,n-len(a)),2),np.float32)])[:n]
main=open("src/w3d/Main.tsx").read(); vol=float(re.search(r"^const BED_VOL = ([\d.]+)",main,re.M)[1]); bedf=re.search(r'^const BED_FILE = "([^"]+)"',main,re.M)[1]
vo=pad(rd("public/vo_trimmed.mp3")); raw=rd("public/"+bedf); print("song file",bedf,"%.1f s, film %.1f s"%(len(raw)/SR,N/30)); bed=pad(raw)*vol
src=open("src/bnx/SfxLayer.tsx").read()
def tab(k):
    m=re.search(k+r"[^=]*=\s*\{(.*?)\}",src,re.S); return {a.strip('"'):float(b) for a,b in re.findall(r'("?[\w]+"?)\s*:\s*(-?[\d.]+)',m.group(1))} if m else {}
E,O=tab("EVEN"),tab("ONSET"); W={os.path.basename(p)[:-4]:p for p in glob.glob("public/**/*.wav",recursive=True)}; fx=np.zeros((n,2),np.float32)
for c in json.load(open("out/sfx.json"))["SFX"]:
    x=rd(W[c["s"]])[int(O.get(c["s"],0)*SR):]; a=int(c["at"]/30*SR); L=min(len(x),int((c.get("dur") or 60)/30*SR),n-a); fx[a:a+L]+=x[:L]*1.25*E.get(c["s"],1)*c["vol"]
t=slice(0,int(VE/30*SR)); mix=vo+bed+fx
print(f"voice {lufs(vo[t]):.1f}  song {lufs(bed[t]):.1f}  gap {lufs(vo[t])-lufs(bed[t]):.1f} LU | mix {lufs(mix):.1f} LUFS, peak {db(np.abs(mix).max()):.1f} dBFS | effects peak {db(np.abs(fx).max())-db(np.abs(vo).max()):.1f} dB vs voice peak; song at the end {db(np.sqrt(np.mean(bed[-SR:]**2))):.1f} dB")
