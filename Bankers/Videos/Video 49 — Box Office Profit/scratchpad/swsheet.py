import sys
from PIL import Image
out=sys.argv[1]; a=int(sys.argv[2]); b=int(sys.argv[3]); step=int(sys.argv[4]); cols=int(sys.argv[5]) if len(sys.argv)>5 else 10
fs=list(range(a,b+1,step)); W,H=216,384
rows=(len(fs)+cols-1)//cols
s=Image.new("RGB",(W*cols,H*rows))
for i,f in enumerate(fs):
    s.paste(Image.open(f"out/sw/element-{f:04d}.jpeg").resize((W,H)),((i%cols)*W,(i//cols)*H))
s.save(out,quality=85); print(fs)
