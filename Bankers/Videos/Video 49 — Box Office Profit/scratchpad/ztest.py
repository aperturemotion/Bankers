"""reads scratchpad/ztest.mjs' pairs: ztest.py <dir> — pixels that change when only the camera's near plane changes = two surfaces at one depth. Prints frames with a cluster (24-px tile with >= 6 changed pixels) and writes a picture of the worst."""
import sys,glob,os,numpy as np
from PIL import Image
D=sys.argv[1]; out=[]
for a in sorted(glob.glob(D+'/z*a.png')):
    b=a.replace('a.png','b.png')
    if not os.path.exists(b): continue
    A,B=[np.asarray(Image.open(p).convert('RGB')).astype(int) for p in(a,b)]; e=np.abs(A-B).max(2); m=e>7; h,w=m.shape; T=24; H,W=h//T,w//T; t=m[:H*T,:W*T].reshape(H,T,W,T).sum((1,3)); f=int(os.path.basename(a)[1:-5]); out.append((int((t>=6).sum()),int(m.sum()),f,[(int(x*T/w*1080),int(y*T/h*1920),int(t[y,x])) for y,x in sorted(np.argwhere(t>=6).tolist(),key=lambda q:-t[q[0],q[1]])[:4]]))
for n,s,f,l in sorted(out,reverse=True):
    if n: print('frame',f,'tiles',n,'pixels',s,'at (1080x1920)',l)
print(len(out),'pairs,',sum(1 for o in out if o[0]),'with clusters')
