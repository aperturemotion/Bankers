import sys
sys.path.insert(0,'/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/review13/py')
from grab import grab
from PIL import Image, ImageDraw
def comp(specs,out,h=360,cols=4):
    ims=[]
    for s in specs:
        film,f=s.split(':'); f=int(f); im=grab(film,f)
        im=im.resize((round(im.width*h/im.height),h)); d=ImageDraw.Draw(im); d.rectangle([0,0,70,14],fill=(0,0,0)); d.text((3,1),f'{film} {f}',fill=(255,255,0)); ims.append(im)
    rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
    W=max(sum(i.width+4 for i in r) for r in rows); S=Image.new('RGB',(W,len(rows)*(h+4)),(80,80,80))
    for j,r in enumerate(rows):
        x=0
        for i in r: S.paste(i,(x,j*(h+4))); x+=i.width+4
    S.save(out,quality=88)
if __name__=='__main__':
    comp(sys.argv[3:],sys.argv[1],int(sys.argv[2].split('x')[0]),int(sys.argv[2].split('x')[1]))
