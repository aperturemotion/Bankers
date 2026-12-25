import sys,os
from PIL import Image
out=sys.argv[1]; fs=sys.argv[2:]
ims=[Image.open(f'out/s/f{f}.png').convert('RGB') for f in fs if os.path.exists(f'out/s/f{f}.png')]
w,h=ims[0].size
W=Image.new('RGB',(w*len(ims),h))
for i,m in enumerate(ims): W.paste(m.resize((w,h)),(i*w,0))
W.save(out,quality=92); print(W.size,len(ims))
