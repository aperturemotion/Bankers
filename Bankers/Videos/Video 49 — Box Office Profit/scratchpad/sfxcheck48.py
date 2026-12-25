# every cue: does its level (EVEN) and its file exist; is it a banned kind (click/tick/ping/ding)
import json,re,os
d=json.load(open('out/sfx.json')); st=d['st']; src=open('src/bnx/SfxLayer.tsx').read()
m=re.search(r'const EVEN\s*=\s*\{(.*?)\n\};',src,re.S); E=set(re.findall(r'^\s*"?([\w-]+)"?:',m.group(1),re.M))
fs={os.path.splitext(f)[0] for r,_,ff in os.walk('public') for f in ff if f.endswith(('.wav','.mp3'))}
bad=0
for c in sorted(d['SFX'],key=lambda c:c['at']):
  s=c['s']; w=[x['id'] for x in st if x['from']<=c['at']<=x['to']]
  e=[] if s in E else ['NO-LEVEL']; e+=[] if s in fs else ['NO-FILE']; e+=['BANNED'] if re.search('click|tick|ping$|ding',s) else []
  bad+=bool(e); print(c['at'],s,c.get('vol'),c.get('dur'),'/'.join(w),*e)
print(len(d['SFX']),'cues',bad,'bad; scenes with none:',[x['id'] for x in st if not any(x['from']<=c['at']<=x['to'] for c in d['SFX'])])
