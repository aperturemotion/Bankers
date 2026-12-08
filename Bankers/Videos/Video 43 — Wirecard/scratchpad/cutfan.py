import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
im = Image.open(sys.argv[1]).convert("RGB")
im = im.crop((120, 100, 1170, 880))   # the top fan (2013-19 series)
a = np.asarray(im).astype(int)
white = (a.min(axis=2) > 250) & (a.max(axis=2) - a.min(axis=2) < 5)
bg = np.zeros_like(white)
bg[0,:]=white[0,:]; bg[-1,:]=white[-1,:]; bg[:,0]=white[:,0]; bg[:,-1]=white[:,-1]
while True:
    n = bg.copy()
    n[1:,:]|=bg[:-1,:]; n[:-1,:]|=bg[1:,:]; n[:,1:]|=bg[:,:-1]; n[:,:-1]|=bg[:,1:]
    n &= white
    if (n==bg).all(): break
    bg = n
alpha = Image.fromarray(((~bg) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.MinFilter(13)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
out = im.convert("RGBA"); out.putalpha(alpha)
bb = alpha.point(lambda v: 255 if v > 10 else 0).getbbox(); out = out.crop(bb)
out.save(sys.argv[2]); print(out.size)
