# contact sheet from the 15-fps v1 dump: python3 scratchpad/c15sheet.py <out.jpg> <cols> <tile_w> f1 f2 … (even frames)   [C15=dir]
import sys, os
from PIL import Image, ImageDraw
out, cols, tw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fr = [int(x) for x in sys.argv[4:]]
D = os.environ.get("C15", "out/c15"); th = tw * 16 // 9
rows = (len(fr) + cols - 1) // cols; S = Image.new("RGB", (cols * tw, rows * th), (0, 0, 0)); d = ImageDraw.Draw(S)
for i, f in enumerate(fr):
    p = f"{D}/f_{f:05d}.jpg"
    if not os.path.exists(p): continue
    im = Image.open(p).resize((tw, th), Image.LANCZOS); x, y = (i % cols) * tw, (i // cols) * th; S.paste(im, (x, y)); d.text((x + 4, y + 4), str(f), fill=(255, 255, 0))
S.save(out, quality=88)
