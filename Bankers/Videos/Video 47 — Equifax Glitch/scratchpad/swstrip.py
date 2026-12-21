import sys
from PIL import Image
out=sys.argv[1]; fs=[int(x) for x in sys.argv[2:]]
ims=[Image.open(f"out/sw/element-{f:04d}.jpeg").resize((324,576)) for f in fs]
w,h=ims[0].size
s=Image.new("RGB",(w*len(ims),h))
for i,im in enumerate(ims): s.paste(im,(i*w,0))
s.save(out,quality=88)
