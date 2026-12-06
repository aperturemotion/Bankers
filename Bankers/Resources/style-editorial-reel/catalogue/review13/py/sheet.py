import sys, os
from PIL import Image, ImageDraw
R='/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13'
def sheet(rows, out, cols=12, w=None):
    """rows: list of (film, [frames]) ; each row starts a new line"""
    tiles=[]
    for film, frames in rows:
        line=[]
        for f in frames:
            p=f'{R}/fr/{film}/{f:04d}.jpg'
            if not os.path.exists(p): continue
            im=Image.open(p).convert('RGB')
            if w: im=im.resize((w, round(im.height*w/im.width)))
            d=ImageDraw.Draw(im); d.rectangle([0,0,44,11],fill=(0,0,0)); d.text((2,0),f'{film[-3:]} {f}',fill=(255,255,0))
            line.append(im)
        # wrap
        for i in range(0,len(line),cols): tiles.append(line[i:i+cols])
    W=max(sum(t.width for t in r) for r in tiles); H=sum(max(t.height for t in r) for r in tiles)
    S=Image.new('RGB',(W+2*cols,H+2*len(tiles)),(60,60,60)); y=0
    for r in tiles:
        x=0
        for t in r: S.paste(t,(x,y)); x+=t.width+2
        y+=max(t.height for t in r)+2
    S.save(out,quality=85)
if __name__=='__main__':
    # usage: sheet.py out.jpg cols width FILM:a-b[:step] ...
    out=sys.argv[1]; cols=int(sys.argv[2]); w=int(sys.argv[3]) or None
    rows=[]
    for spec in sys.argv[4:]:
        film,rng=spec.split(':',1); parts=rng.split(':')
        a,b=map(int,parts[0].split('-')); st=int(parts[1]) if len(parts)>1 else 1
        rows.append((film,list(range(a,b+1,st))))
    sheet(rows,out,cols,w)
