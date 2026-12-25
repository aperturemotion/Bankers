# V49 build 2, builder H, offline: our own plain labels over the brand prints on the Poly Haven (CC0) cleaning bottles.   python3 scratchpad/h50_labels.py
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import colorsys
K = 1024 / 700; F = lambda s, w="ExtraBold": ImageFont.truetype(f"public/fonts/Figtree-{w}.ttf", s)
def lab(w, h, title, sub, bg="#F3EFE2", ink="#1B2B3C", band="#1F6F64"):
    S = 3; I = Image.new("RGBA", (w * S, h * S), (0, 0, 0, 0)); d = ImageDraw.Draw(I); d.rounded_rectangle([0, 0, w * S - 1, h * S - 1], 14 * S, fill=bg); d.rectangle([0, int(h * S * .16), w * S, int(h * S * .20)], fill=band); d.rectangle([0, int(h * S * .66), w * S, int(h * S * .70)], fill=band)
    y = int(h * S * .43)
    ws = title.split(); n = len(ws); sz = 200
    while max(d.textlength(q, font=F(sz)) for q in ws) > w * S * .86 or sz * n * 1.02 > h * S * .42: sz -= 2
    for i, q in enumerate(ws): d.text((w * S / 2, y + (i - (n - 1) / 2) * sz * 1.0), q, font=F(sz), fill=ink, anchor="mm")
    s2 = int(h * S * .075); fs = F(s2, "SemiBold")
    for i, q in enumerate(sub): 
        z = s2
        while d.textlength(q, font=F(z, "SemiBold")) > w * S * .88: z -= 1
        d.text((w * S / 2, h * S * (.765 + .09 * i)), q, font=F(z, "SemiBold"), fill=ink, anchor="mm")
    return I.resize((w, h), Image.LANCZOS)
def put(im, box, rot, *a, **k):
    x0, y0, x1, y1 = [int(v * K) for v in box]; w, h = x1 - x0, y1 - y0; L = lab(*((h, w) if rot in (90, -90) else (w, h)), *a, **k)
    if rot: L = L.rotate(rot, expand=True)
    im.paste(L, (x0, y0), L)
def fill(im, box, at): x0, y0, x1, y1 = [int(v * K) for v in box]; c = im.getpixel((int(at[0] * K), int(at[1] * K))); ImageDraw.Draw(im).rectangle([x0, y0, x1, y1], fill=c)
def hue(im, lo, hi, fn): 
    import numpy as np; h = np.array(im.convert("HSV")).astype(int); q = (h[..., 0] >= lo) & (h[..., 0] <= hi) & (h[..., 1] > 40); H, S, V = fn(h[..., 0], h[..., 1], h[..., 2]); h[..., 0] = np.where(q, H, h[..., 0]); h[..., 1] = np.where(q, S, h[..., 1]); h[..., 2] = np.where(q, V, h[..., 2]); return Image.fromarray(np.clip(h, 0, 255).astype("uint8"), "HSV").convert("RGB")
P = "public/m50/"; O = lambda p: Image.open(P + p).convert("RGB")
p = "all_purpose_cleaner/textures/all_purpose_cleaner_diff_1k.jpg"; i = O(p); fill(i, (170, 395, 450, 655), (300, 370)); fill(i, (188, 203, 362, 302), (300, 190)); i = hue(i, 205, 238, lambda h, s, v: (h * 0 + 140, s * .95, v * .80)); put(i, (190, 420, 420, 640), -90, "GLASS CLEANER", ["FOR WINDOWS AND MIRRORS"], band="#1D5FA8"); put(i, (193, 206, 357, 299), -90, "GLASS CLEANER", ["SHAKE WELL"], band="#1D5FA8"); i.save(P + p, quality=90)
p = "bleach_bottle/textures/bleach_bottle_01_diff_1k.jpg"; i = O(p); i = hue(i, 195, 235, lambda h, s, v: (h * 0 + 22, s * .10, v * 2.2)); put(i, (70, 98, 278, 348), 0, "BLEACH", ["KEEP THE CAP CLOSED", "WEAR GLOVES"], band="#A8302C"); put(i, (360, 98, 514, 345), 0, "BLEACH", ["DO NOT MIX", "WEAR GLOVES"], band="#A8302C"); i.save(P + p, quality=90)
p = "multi_cleaner_bottle/textures/multi_cleaner_bottle_diff_1k.jpg"; i = O(p); put(i, (4, 397, 196, 692), 0, "WOOD POLISH", ["FOR DOORS AND PANELS", "WIPE WITH THE GRAIN"], band="#8A5A20"); put(i, (204, 500, 352, 690), 0, "WOOD POLISH", ["SOFT CLOTH ONLY"], band="#8A5A20"); i.save(P + p, quality=90)
p = "multi_cleaner_5_litre/textures/multi_cleaner_5_litre_diff_1k.jpg"; i = O(p); fill(i, (555, 570, 598, 634), (620, 560)); put(i, (38, 440, 205, 645), 0, "FLOOR SOAP", ["ONE CAP TO A BUCKET", "FOR WOOD AND STONE"]); put(i, (308, 506, 478, 643), 0, "FLOOR SOAP", ["RINSE THE MOP AFTER USE"]); i.save(P + p, quality=90)
p = "drain_cleaner/textures/drain_cleaner_diff_1k.jpg"; i = O(p); put(i, (4, 440, 102, 684), -90, "DRAIN CLEANER", ["CAUTION: BURNS SKIN"], bg="#F6E27A", band="#1B1B1B"); put(i, (196, 440, 440, 540), 180, "DRAIN CLEANER", ["READ THE BACK FIRST"], bg="#F6E27A", band="#1B1B1B"); i.save(P + p, quality=90)
p = "plastic_broom/textures/plastic_broom_diff_1k.jpg"; i = O(p); ImageDraw.Draw(i).rectangle([724, 815, 782, 940], fill=i.getpixel((760, 960))); i.save(P + p, quality=90)   # the maker's sticker goes
