import sys, glob
from PIL import Image, ImageDraw
fs = sys.argv[2:]; out = sys.argv[1]
ims = [Image.open(f).convert("RGB") for f in fs]; w, h = ims[0].size
cols = min(len(ims), 4); rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (w * cols, h * rows))
for i, (f, im) in enumerate(zip(fs, ims)):
    im = im.resize((w, h)); d = ImageDraw.Draw(im); d.text((8, 8), f.split("/")[-1], fill=(255, 255, 0)); S.paste(im, ((i % cols) * w, (i // cols) * h))
S.save(out); print(out, S.size)
