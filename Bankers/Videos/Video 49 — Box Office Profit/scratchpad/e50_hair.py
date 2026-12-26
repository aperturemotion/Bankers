# V49 booth, round 4: the clerk's head picture with ONE hair colour. The cast's picture was tinted auburn through a rough mask: orange hair at the sides, grey-brown hair in the middle, an orange glow on ears and neck.
#   out: public/e50_people/clerk_head.jpg (colour) and clerk_hair.jpg (white = hair: no skin glow there, a soft strand shine instead).   python3 scratchpad/e50_hair.py [look.png]
import sys, numpy as np
from PIL import Image, ImageFilter
D = "public/a49_people/"; im = np.asarray(Image.open(D + "f009_head_color_auburn.jpg").convert("RGB")).astype(float) / 255; H, W = im.shape[:2]
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); blur = lambda a, r: np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
y, x = np.mgrid[0:H, 0:W] / float(H); r, g, b = im[..., 0], im[..., 1], im[..., 2]; mx, mn = im.max(2), im.min(2); sat = (mx - mn) / (mx + 1e-4)
top = 1 - ss(0.600, 0.625, y); face = ((x > 0.385) & (x < 0.615) & (y > 0.215) & (y < 0.45)) | ((x > 0.37) & (x < 0.63) & (y > 0.16) & (y < 0.31))   # brows, eyes, nose and lips stay as they are
tint = ss(0.50, 0.66, sat) * top * (1 - blur(face.astype(float), 5))
# hair or skin under the tint: the dark, streaky part is hair; the light glow is skin
R = r; hair_by_dark = 1 - ss(0.52, 0.74, blur(R, 3)); GR, BR = 0.65 * hair_by_dark + 0.735 * (1 - hair_by_dark), 0.455 * hair_by_dark + 0.535 * (1 - hair_by_dark)
R2 = np.where(hair_by_dark > 0, R, R) * (0.80 * hair_by_dark + 0.90 * (1 - hair_by_dark)); un = np.stack([R2, R2 * GR, R2 * BR], 2)
out = im * (1 - tint[..., None]) + un * tint[..., None]
# the grey-brown hairline in the middle gets the same brown as the sides (only its hue; its light and its strands stay)
L = out @ np.array([0.30, 0.59, 0.11]); mid = (1 - ss(0.40, 0.56, L)) * (1 - ss(0.165, 0.215, y)) * (1 - blur(face.astype(float), 5)); side = ((x < 0.36) | (x > 0.64)) & (y > 0.10) & (y < 0.30); mid = np.maximum(mid, (1 - ss(0.34, 0.50, L)) * blur(side.astype(float), 8) * top)
k = L / (0.30 + 0.59 * 0.65 + 0.11 * 0.455); brown = np.stack([k, k * 0.65, k * 0.455], 2); out = out * (1 - mid[..., None]) + brown * mid[..., None]
# the bun's green ribbon becomes a dark brown one
teal = ss(0.02, 0.10, np.minimum(g, b) - r) * (y > 0.6); k2 = L * 0.38; out = out * (1 - teal[..., None]) + np.stack([k2, k2 * 0.7, k2 * 0.55], 2) * teal[..., None]
# mask
bun = (y > 0.69) & (x > 0.50); L2 = blur(out @ np.array([0.30, 0.59, 0.11]), 1.5); m = np.maximum(np.maximum(tint * hair_by_dark, mid), 0) ; m = np.maximum(blur(m, 2.0), bun.astype(float))
q = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype("uint8")); q(out).save("public/e50_people/clerk_head.jpg", quality=95, subsampling=0); q(m).save("public/e50_people/clerk_hair.jpg", quality=92)
if len(sys.argv) > 1: c = Image.new("RGB", (2100, 700)); [c.paste(i.convert("RGB").resize((700, 700), Image.LANCZOS), (j * 700, 0)) for j, i in enumerate((q(im), q(out), q(m)))]; c.save(sys.argv[1])
