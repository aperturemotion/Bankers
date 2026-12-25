# Figtree (the house font, from public/fonts/gf) at weight 800 → outlines for the raised letters of the check-in display
import sys,json; sys.path.insert(0,'/dev/shm/m48/E/out/py')
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f=TTFont('/dev/shm/m48/E/public/fonts/gf/_Xms-HUzqDCFdgfMm4S9DQ.woff2'); f=instantiateVariableFont(f,{'wght':800}); gs=f.getGlyphSet(); cm=f.getBestCmap(); o={}
def area(p): return sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(p,p[1:]+p[:1]))/2
for ch in sorted(set('$1,000 ROUND TRIP +14% AAA BOOKINGS')):
    g=cm[ord(ch)]; pen=DecomposingRecordingPen(gs); gs[g].draw(pen); C=[];cur=None
    for op,a in pen.value:
        if op=='moveTo': cur=[a[0]]
        elif op=='lineTo': cur.append(a[0])
        elif op=='qCurveTo':
            p=[cur[-1]]+list(a); on=[]; q=p[1:-1]; e=p[-1]; s=p[0]
            for i,c in enumerate(q):
                nx=e if i==len(q)-1 else ((c[0]+q[i+1][0])/2,(c[1]+q[i+1][1])/2)
                k=7
                for t in range(1,k+1): t/=k; cur.append(((1-t)**2*s[0]+2*t*(1-t)*c[0]+t*t*nx[0],(1-t)**2*s[1]+2*t*(1-t)*c[1]+t*t*nx[1]))
                s=nx
        elif op=='curveTo': raise SystemExit('cubic')
        elif op in('closePath','endPath'):
            if len(cur)>1 and abs(cur[0][0]-cur[-1][0])+abs(cur[0][1]-cur[-1][1])<.5: cur.pop()
            C.append(cur)
    from shapely.geometry import Polygon
    from shapely.ops import unary_union
    from shapely.geometry.polygon import orient
    sol=unary_union([Polygon(c).buffer(0) for c in C if area(c)<0]); hol=[Polygon(c).buffer(0) for c in C if area(c)>=0]
    if len([c for c in C if area(c)<0])>1 and ch in '$+':
        sol=sol.simplify(.4); C=[]
        for g_ in (sol.geoms if hasattr(sol,'geoms') else [sol]):
            q=orient(g_,-1); C.append([tuple(v) for v in q.exterior.coords[:-1]]); C+=[[tuple(v) for v in r.coords[:-1]] for r in q.interiors]
    o[ch]={'w':gs[g].width/1000,'c':[[round(v/1000,4) for p in c for v in p] for c in C]}; print(repr(ch),gs[g].width,[(len(c),round(area(c))) for c in C])
print('cap',f['OS/2'].sCapHeight)
open('/dev/shm/m48/E/src/w3d/e48r_glyphs.ts','w').write('// made by scratchpad/e48r_glyphs.py: Figtree 800 outlines (em = 1, cap height 0.7), contours as x, y pairs\nexport const GLYPH: Record<string, { w: number; c: number[][] }> = '+json.dumps(o,separators=(',',':'))+';\n')
