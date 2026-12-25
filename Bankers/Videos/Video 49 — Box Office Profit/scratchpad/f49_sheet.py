import sys; from PIL import Image
fs=sys.argv[3:]; c=int(sys.argv[2]); ims=[Image.open(f'out/s/f{f}.png').convert('RGB') for f in fs]; w=min(i.size[0] for i in ims); ims=[i.resize((w,round(i.size[1]*w/i.size[0]))) for i in ims]; h=ims[0].size[1]; r=-(-len(ims)//c); o=Image.new('RGB',(w*c,h*r))
for i,m in enumerate(ims): o.paste(m,((i%c)*w,(i//c)*h))
o.save(sys.argv[1],quality=90)
