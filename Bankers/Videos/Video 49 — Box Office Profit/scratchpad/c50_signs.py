# every hung thing on the street as boxes (x0,x1,y0,y1,z0,z1): do any two cut each other? Reads the numbers from the sources.
import re,sys
A=open('src/w3d/b49_alley.tsx').read(); HW=2.1; B=[]
add=lambda n,g,*b:B.append((n,g,b))
def cb(n,s,z,w,y=3.01,h=.5): add('board '+n,n,*(sorted([s*1.99-s*.018,s*2.1])+[y-h/2,y+h/2,z-w/2,z+w/2]))
def roof(n,s,z,w,d,rise,y=3.31): add('roof '+n,n+'r',*(sorted([s*2.1,s*(2.1-d-.03)])+[y-.10,y+rise+.09,z-w/2-.035,z+w/2+.035]))
for m in re.finditer(r'<CarvedBoard p=\{\[(-?)HW [+-] 0\.06, ([\d.]+), (-[\d.]+)\]\}.*?w=\{([\d.]+)\} word="(.*?)"',A): cb(m[5],-1 if m[1] else 1,float(m[3]),float(m[4]),float(m[2]))
for m in re.finditer(r'<TileRoof w=\{([\d.]+)\} d=\{([\d.]+)\} rise=\{([\d.]+)\} p=\{\[(-?)HW, ([\d.]+), (-[\d.]+)\]\}',A): roof(m[6],-1 if m[4] else 1,float(m[6]),float(m[1]),float(m[2]),float(m[3]),float(m[5]))
roof('door',1,-.54,1.92+.55,.40,.17,2.69)
add('door cornice','door cornice',1.87,2.23,2.515,2.585,-1.67,.59)
for m in re.finditer(r'<Fascia s=\{(-?1)\} z=\{(-[\d.]+)\} w=\{([\d.]+)\} word="(.*?)"',A):
  s,z,w=int(m[1]),float(m[2]),float(m[3]); add('fascia '+m[4],m[4],*(sorted([s*1.885,s*2.1])+[2.76,3.29,z-w/2-.03,z+w/2+.03])); k=round(w/.98); [add(f'lamp {m[4]}{j}',m[4],*(sorted([s*1.825,s*2.066])+[3.288,3.617,z-w/2+w*(j+.5)/k-.085,z-w/2+w*(j+.5)/k+.085])) for j in range(k)]
LOW={int(a):float(b) for a,b in re.findall(r'(\d): ([\d.]+)',re.search(r'const LOW = \{(.*?)\}',A)[1])}; ix=0
i=A.index('const BL = ['); 
for m in re.finditer(r'\[(-?[\d.]+), ([\d.]+), (-[\d.]+), ([\d.]+), ([\d.]+), "(.*?)"',A[i:A.index('];',i)]):
  x,y,z,w,h=map(float,m.groups()[:5]); s=1 if x>0 else -1; n='blade '+m[6]+m[3]; add(n,n,x-w/2,x+w/2,y-h/2,y+h/2+.04,z-.165,z+.165); li=LOW.get(ix)
  for q in(-1,1):
    yy=li if q<0 and li else y+q*(h/2-.22); add(n+' arm',n,*(sorted([s*(abs(x)+w/2),s*2.1])+[yy-.21,yy+.09,z-.075,z+.075]))
  jy=(y+h/2-.055 if y+h/2-.22-li<.5 else li+.2) if li else y-h/2+.06; add(n+' box',n+'b' if li else n,*(sorted([s*2.03,s*2.1])+[jy-.065,jy+.065,z-.04,z+.08])); ix+=1
i=A.index('const NEON = ')
for m in re.finditer(r'\[(-?[\d.]+), ([\d.]+), (-[\d.]+), "(.*?)", ([\d.]+)',A[i:A.index('];',i)]):
  x,y,z,c=float(m[1]),float(m[2]),float(m[3]),float(m[5]); s=1 if x>0 else -1; H=len(m[4])*c+.26; add('neon '+m[4],'n'+m[4],*(sorted([s*(abs(x)-c/2-.15),s*(abs(x)+c/2+.15)])+[y-H/2-.02,y+H/2+.06,z-.13,z+.17])); add('neon trafo '+m[4],'n'+m[4],*(sorted([s*(abs(x)+c/2+.1),s*2.1])+[y-.26*H-.12,y-.26*H+.17,z-.085,z+.085]))
i=A.index('const LANT = '); T=A[i:A.index('];',i)]; L=[(float(a),float(b),float(c)) for a,b,c in re.findall(r'\[(-?[\d.]+), ([\d.]+), (-[\d.]+), "',T)]+[(1.70,2.95,z) for z in(-9.9,-10.6,-11.3,-12.0,-12.7,-13.4)]
for x,y,z in L: add(f'lantern {z}',f'l{z}',x-.19,x+.19,y-.82,y-.02,z-.19,z+.19)
m=re.search(r'<Clock p=\{\[([\d.]+), ([\d.]+), (-[\d.]+)\]\}',A); x,y,z=map(float,m.groups()); add('clock','c',x-.25,x+.25,y-.25,y+.25,z-.052,z+.052); add('clock arm','c',x-.02,2.1,y+.03,y+.37,z-.05,z+.05)
add('door lantern','dl',1.65,1.91,2.11,2.51,-1.40,-1.14); add('door lantern cap','dl',1.70,1.86,2.51,2.662,-1.35,-1.19)
for m in re.finditer(r'<Runs side=\{(-?1)\} y=\{([\d.]+)\} z0=\{(-[\d.]+)\} z1=\{(-[\d.]+)\} boxes=\{\[(.*?)\]\}',A):
  s=int(m[1]); [add(f'jbox {q}','k'+m[3],*(sorted([s*2.015,s*2.1])+[float(m[2])-.065,float(m[2])+.105,float(q)-.065,float(q)+.065])) for q in m[5].split(',')]; [add(f'riser {q}','k'+m[3],*(sorted([s*2.07,s*2.1])+[float(m[2]),float(m[2])+1.3,float(q)-.02,float(q)+.045])) for q in m[5].split(',')]; add('cables '+m[3],'k'+m[3],*(sorted([s*2.069,s*2.1])+[float(m[2])-.045,float(m[2])+.097,float(m[3]),float(m[4])]))
for m in re.finditer(r'<Awning s=\{(-?1)\} z1=\{(-[\d.]+)\} z0=\{(-[\d.]+)\} y=\{([\d.]+)\}',A): s=int(m[1]); add('awning '+m[3],'a'+m[3],*(sorted([s*1.32,s*2.1])+[float(m[4])-.45,float(m[4])+.02,float(m[3]),float(m[2])]))
# house by house: beam over the shop, sills, window frames, rails, drain pipes
for m in re.finditer(r'<House s=\{(-?1)\} z1=\{(-[\d.]+)\} z0=\{(-[\d.]+)\} H=\{([\d.]+)\}',A):
  s,z1,z0,H=int(m[1]),float(m[2]),float(m[3]),float(m[4]); Lg=z1-z0; k=max(1,int(Lg/1.55)); add('beam '+m[3],'h',*(sorted([s*1.93,s*2.1])+[2.69,2.755,z0,z1-(.50 if 'z1={-1.62}' in m[0] else 0)])); 'z1={-1.62}' in m[0] and add('thin beam','h',2.075,2.1,2.69,2.755,-2.16,-1.85); add('drain '+m[3],'h',*(sorted([s*1.985,s*2.1])+[0,H,z0+.095,z0+.185]))
  y=3.73
  while y+1.6<H:
    for q in range(k): zz=z0+Lg*(q+.5)/k; add(f'window {zz:.2f}@{y:.1f}','h',*(sorted([s*2.01,s*2.1])+[y,y+1.35,zz-.60,zz+.60])); add(f'sill {zz:.2f}@{y:.1f}','h',*(sorted([s*1.94,s*2.1])+[y-.075,y-.025,zz-.65,zz+.65]))
    y+=2.65
# the paper road, hero height, over the whole street width
add('ticket strip','strip',-1.6,2.6,1.44,1.82,-.30,.20)
n=0
for i,(a,ga,p) in enumerate(B):
  for b,gb,q in B[i+1:]:
    if ga==gb: continue
    o=[min(p[2*k+1],q[2*k+1])-max(p[2*k],q[2*k]) for k in range(3)]
    if min(o)>.0015: n+=1; print('CUT',a,'|',b,'x %.3f y %.3f z %.3f'%tuple(o))
print(len(B),'boxes,',n,'cuts')
