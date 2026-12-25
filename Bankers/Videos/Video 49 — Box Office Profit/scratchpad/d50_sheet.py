import sys
from PIL import Image
d,out,fr=sys.argv[1],sys.argv[2],sys.argv[3:]
ims=[Image.open(f'{d}/f{x}.png').convert('RGB') for x in fr]
w,h=ims[0].size; n=3
S=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)))
for i,im in enumerate(ims): S.paste(im,((i%n)*w,(i//n)*h))
S.save(out,quality=90)
