# V49 builder E (build 2): from Poly Haven's CC0 HDRI "the_sky_is_on_fire" (tonemapped 8k JPG) → public/tex/e50_dusk.jpg (the sky over the stadium: upper half only, the glow behind
# the screen at −z, the horizon melted into the haze) and public/tex/e50_film.jpg (the film's title picture: a burning sky, 1.43:1, no figures)
import numpy as np, sys
from PIL import Image, ImageFilter
SRC = sys.argv[1]; OUT = "/home/user/m49/E/public/tex/"; a = Image.open(SRC).convert("RGB"); W, H = a.size; up = a.crop((0, 0, W, H // 2)); A = np.asarray(up.resize((4096, 1024), Image.LANCZOS)).astype(float) / 255
L = A.mean(2); band = L[560:1000].mean(0); k = np.ones(301) / 301; b = np.convolve(np.concatenate([band[-150:], band, band[:150]]), k, "valid"); g = int(np.argmax(b)); print("glow at u", g / 4096)
A = np.roll(A, int(0.75 * 4096) - g - 330, 1); y = np.linspace(0, 1, 1024)[:, None, None]; haze = np.array([0x3A, 0x4F, 0x78]) / 255.
u = np.linspace(0, 1, 4096)[None, :, None]; near = np.exp(-(((u - 0.75) / 0.17) ** 2)); lum = A.mean(2, keepdims=True)
cool = lum * np.array([0.50, 0.66, 1.05]) * 0.92; C = A * (0.30 + 0.70 * near) * np.array([1.0, 0.86, 0.92]) + cool * (1 - near) * 0.70; C = C ** 1.12 * (0.55 + 0.50 * y ** 1.2)
t = np.clip((y - 0.90) / 0.10, 0, 1); hz = haze * (1 - near * 0.55) + np.array([0.78, 0.42, 0.32]) * near * 0.55; C = C * (1 - t ** 1.6) + hz * t ** 1.6
full = np.concatenate([C, np.repeat(np.broadcast_to(haze, (1, 4096, 3)), 1024, 0)], 0); full[1024:1100] = full[1023:1024] * np.linspace(1, 0, 76)[:, None, None] + haze * np.linspace(0, 1, 76)[:, None, None]
Image.fromarray(np.uint8(np.clip(full, 0, 1) * 255)).save(OUT + "e50_dusk.jpg", quality=88)
# the title picture
w = 1960; h = int(w / 1.43); cx = int(g / 4096 * W) + 640; y0 = 1786 - h; big = np.asarray(a).astype(np.uint8); big = np.roll(big, W // 2 - cx, 1); c = Image.fromarray(big[y0:y0 + h, W // 2 - w // 2:W // 2 + w // 2]); F = np.asarray(c).astype(float) / 255
yy = np.linspace(-1, 1, h)[:, None, None]; xx = np.linspace(-1, 1, w)[None, :, None]; F = np.clip(F, 0, 1) ** 1.35; F = F * np.array([1.12, 0.86, 0.90]) ; v = np.clip(1.08 - 0.42 * (xx ** 2 + 0.8 * yy ** 2), 0, 1); mid = np.exp(-((yy / 0.42) ** 2)); F = F * v * (1 - 0.42 * mid); print("title mean", F.mean((0, 1)))
Image.fromarray(np.uint8(np.clip(F, 0, 1) * 255)).resize((2288, 1600), Image.LANCZOS).save(OUT + "e50_film.jpg", quality=88)
