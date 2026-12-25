# the film wound on the half reel: four frames of 35 mm film, upright when the film hangs down (Poly Haven rolling_hills, CC0)
import sys, random
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance
Image.MAX_IMAGE_PIXELS=None; random.seed(4)
src=Image.open(sys.argv[1]).convert("RGB"); W,H=src.size; w,h=2048,944
im=Image.new("RGB",(w,h),(66,40,22)); a=np.asarray(im).astype(np.float32)+np.random.default_rng(1).normal(0,3,(h,w,1)); im=Image.fromarray(np.clip(a,0,255).astype(np.uint8)); d=ImageDraw.Draw(im)
for i in range(4):
    u0=.512+.004*i; c=src.crop((int(u0*W),int(.325*H),int((u0+.20)*W),int(.625*H))).resize((628,480),Image.LANCZOS); c=ImageEnhance.Contrast(ImageEnhance.Color(c).enhance(1.45)).enhance(1.12)
    c=c.rotate(-90,expand=True); m=Image.new("L",c.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,c.size[0]-1,c.size[1]-1),16,fill=255); im.paste(c,(i*512+16,158),m)
for i in range(16):
    for y in (46,h-46-66):
        x=(i+.5)*128-25; d.rounded_rectangle((x,y,x+50,y+66),13,fill=(238,224,196),outline=(150,104,62),width=3)
o=np.asarray(im).astype(np.float32)
for _ in range(150):
    x,y,l=random.randrange(w),random.randrange(h),random.randrange(30,260); o[y:y+2,x:x+l]+=random.uniform(8,30)
Image.fromarray(np.clip(o,0,255).astype(np.uint8)).save(sys.argv[2],quality=88)
