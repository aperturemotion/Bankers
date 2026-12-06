import subprocess, sys, os, numpy as np
from PIL import Image
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
FPS={'OUR':30.0,'R1':29.97,'R2':29.97,'R3':29.97,'R4':29.97,'R5':24.0}
def grab(film,f):
    p=f'{R}/full/{film}_{f:04d}.png'
    if not os.path.exists(p):
        # select by frame number exactly
        subprocess.run(['ffmpeg','-v','error','-i',f'{R}/{film}.mp4','-vf',f'select=eq(n\\,{f})','-vsync','0','-frames:v','1',p],check=True)
    return Image.open(p).convert('RGB')
def textbox(im, mode, region=None):
    a=np.asarray(im.convert('L')).astype(int)
    if region: x0,y0,x1,y1=region; a=a[y0:y1,x0:x1]
    else: x0=y0=0
    m = a>200 if mode=='light' else a<70
    rows=np.where(m.sum(1)>0)[0]; cols=np.where(m.sum(0)>0)[0]
    if len(rows)==0: return None
    # line segmentation
    lines=[]; start=rows[0]; prev=rows[0]
    for r in rows[1:]:
        if r>prev+3: lines.append((start,prev)); start=r
        prev=r
    lines.append((start,prev))
    out=[]
    for (r0,r1) in lines:
        c=np.where(m[r0:r1+1].sum(0)>0)[0]
        out.append(dict(y0=r0+y0,y1=r1+y0,h=r1-r0+1,x0=c[0]+x0,x1=c[-1]+x0,w=c[-1]-c[0]+1))
    return out
if __name__=='__main__':
    film=sys.argv[1]; mode=sys.argv[2]
    reg=None
    for f in map(int,sys.argv[3].split(',')):
        im=grab(film,f); W,H=im.size
        lines=textbox(im,mode, tuple(map(int,sys.argv[4].split(','))) if len(sys.argv)>4 else None)
        print(film,f,W,H)
        for L in (lines or []):
            if L['h']<4: continue
            print(f"   y {L['y0']}-{L['y1']} h {L['h']} ({100*L['h']/H:.1f}%H {100*L['h']/W:.1f}%W)  x {L['x0']}-{L['x1']} w {L['w']} ({100*L['w']/W:.0f}%W) centre-y {100*(L['y0']+L['y1'])/2/H:.0f}%H")
