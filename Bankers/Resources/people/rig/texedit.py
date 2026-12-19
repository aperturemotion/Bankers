"""Texture edits for the cast (hand-written recolours and a beard transplant; no AI).
Run with: python3 -I texedit.py <texroot> <which>
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter

root = sys.argv[1]
which = sys.argv[2] if len(sys.argv) > 2 else 'all'


def load(p):
    return np.asarray(Image.open(os.path.join(root, p)).convert('RGB')).astype(np.float32) / 255.0


def save(a, p, q=92):
    Image.fromarray(np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)).save(os.path.join(root, p), quality=q)
    print('wrote', p)


def hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx = a.max(-1); mn = a.min(-1); d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    s = d / (mx + 1e-6)
    return h, s, mx


def lum(a):
    return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722


def soft(mask, r=3):
    im = Image.fromarray((np.clip(mask, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
    return np.asarray(im).astype(np.float32) / 255.0


def recolor(a, mask, target, contrast=1.0, keep=0.0):
    """Replace colour under mask with target colour, keeping the shading (luminance ratio)."""
    L = lum(a)
    m = mask > 0.5
    ref = np.median(L[m]) if m.any() else 0.5
    shade = (L / (ref + 1e-4)) ** contrast
    new = np.asarray(target, np.float32)[None, None, :] * shade[..., None]
    new = new * (1 - keep) + a * keep
    return a * (1 - mask[..., None]) + new * mask[..., None]


def ellipse(shape, cx, cy, rx, ry):
    h, w = shape[:2]
    y, x = np.mgrid[0:h, 0:w] / np.array([h, w]).reshape(2, 1, 1)
    return (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2)


def banker():
    # navy shirt (light-blue hues) and darker jeans
    a = load('Male_Adult_08/m014_body_color.jpg')
    h, s, v = hsv(a)
    shirt = ((h > 185) & (h < 235) & (s > 0.10) & (v > 0.45)).astype(np.float32)
    jeans = ((h > 190) & (h < 240) & (s > 0.10) & (v <= 0.45)).astype(np.float32)
    a = recolor(a, soft(shirt, 2), (0.075, 0.145, 0.235), contrast=1.25)
    a = recolor(a, soft(jeans, 2), (0.10, 0.10, 0.115), contrast=1.1)
    save(a, 'Male_Adult_08/m014_body_color_navy.jpg')
    # beard transplant from Rocketbox m112 (same head UV template)
    base = load('Male_Adult_08/m014_head_color.jpg')
    beard = load('Delivery_Male_01/m112_head_color.jpg')
    region = ellipse(base.shape, 0.5, 0.40, 0.255, 0.19)
    reg = soft((region < 1.0).astype(np.float32), 25)
    # above the nose line the region fades out (keep m014's own cheeks/eyes)
    hgt, wid = base.shape[:2]
    yy = (np.mgrid[0:hgt, 0:wid][0] / hgt)
    reg *= np.clip((yy - 0.33) / 0.05, 0, 1)
    diff = np.clip((lum(base) - lum(beard) - 0.06) / 0.12, 0, 1)
    m = soft(diff, 2) * reg
    # warm the beard a little toward the brown in the client reference
    bcol = beard * np.array([1.12, 1.0, 0.88], np.float32)
    out = base * (1 - m[..., None]) + bcol * m[..., None]
    save(out, 'Male_Adult_08/m014_head_color_beard.jpg')
    nb = load('Male_Adult_08/m014_head_normal.jpg'); nd = load('Delivery_Male_01/m112_head_normal.jpg')
    save(nb * (1 - m[..., None]) + nd * m[..., None], 'Male_Adult_08/m014_head_normal_beard.jpg')


def student():
    # beige knit sweater -> mid grey knit; brown collar trim -> darker grey
    a = load('Male_Adult_02/m003_body_color.jpg')
    h, s, v = hsv(a)
    sw = ((h > 25) & (h < 60) & (s < 0.35) & (v > 0.45)).astype(np.float32)
    trim = ((h > 0) & (h < 40) & (s > 0.3) & (v < 0.45) & (v > 0.08)).astype(np.float32)
    a = recolor(a, soft(trim, 2), (0.2, 0.2, 0.2), contrast=1.0)
    a = recolor(a, soft(sw, 2), (0.40, 0.395, 0.39), contrast=1.6)
    save(a, 'Male_Adult_02/m003_body_color_grey.jpg')


def secretary():
    # brown dress -> blue-grey; keep skin (orange, brighter)
    a = load('Female_Adult_11/f011_body_color.jpg')
    h, s, v = hsv(a)
    dress = ((h < 40) | (h > 330)) & (v < 0.42) & (s > 0.2)
    a = recolor(a, soft(dress.astype(np.float32), 2), (0.21, 0.25, 0.31), contrast=1.15)
    save(a, 'Female_Adult_11/f011_body_color_bluegrey.jpg')


def waitress():
    # black bob -> auburn (head texture holds the hair); white uniform stays white
    a = load('Chef_Female_01/f110_head_color_a.jpg')
    L = lum(a)
    hgt, wid = a.shape[:2]
    yy = np.mgrid[0:hgt, 0:wid][0] / hgt
    hair = ((L < 0.2) & (yy < 0.75)).astype(np.float32)
    hair = hair * (yy < 0.62)
    m = soft(hair, 2)
    # lift dark hair to auburn: scale by luminance ratio
    tgt = np.array([0.30, 0.13, 0.07], np.float32)
    shade = np.clip(L / (np.median(L[hair > 0.5]) + 1e-4), 0.2, 3.0) ** 0.9
    new = tgt[None, None] * shade[..., None]
    out = a * (1 - m[..., None]) + new * m[..., None]
    save(out, 'Chef_Female_01/f110_head_color_auburn.jpg')


def oldman():
    # Male_Adult_05: green shirt -> blue/white gingham check, brown trousers -> denim
    a = load('Male_Adult_05/m009_body_color.jpg')
    h, s, v = hsv(a)
    shirt = ((h > 60) & (h < 160) & (s > 0.15)).astype(np.float32)
    hgt, wid = a.shape[:2]
    y, x = np.mgrid[0:hgt, 0:wid]
    p = 22  # check period in texels
    cx = ((x // p) % 2); cy = ((y // p) % 2)
    check = 0.25 + 0.75 * (1 - 0.5 * (cx + cy))  # 1, .62, .25 levels
    blue = np.array([0.16, 0.30, 0.62], np.float32); white = np.array([0.86, 0.88, 0.90], np.float32)
    col = white[None, None] * (1 - (1 - check)[..., None]) + blue[None, None] * (1 - check)[..., None]
    L = lum(a); m = shirt > 0.5
    shade = (L / (np.median(L[m]) + 1e-4)) ** 0.8
    new = col * np.clip(shade, 0.3, 1.6)[..., None] * 0.85
    ms = soft(shirt, 1.5)
    a = a * (1 - ms[..., None]) + new * ms[..., None]
    save(a, 'Male_Adult_05/m009_body_color_check.jpg')


def transplant_beard(base_p, beard_p, out_p, nbase_p, nbeard_p, nout_p, warm=(1.12, 1.0, 0.88), thr=0.06, ycut=0.33, maskname='beardmask'):
    base = load(base_p); beard = load(beard_p)
    region = ellipse(base.shape, 0.5, 0.40, 0.255, 0.19)
    reg = soft((region < 1.0).astype(np.float32), 25)
    hgt, wid = base.shape[:2]
    yy = (np.mgrid[0:hgt, 0:wid][0] / hgt)
    reg *= np.clip((yy - ycut) / 0.05, 0, 1)
    d = np.abs(lum(base) - lum(beard)) + np.abs(hsv(base)[1] - hsv(beard)[1]) * 0.5
    diff = np.clip((d - thr) / 0.12, 0, 1)
    m = soft(diff, 2) * reg
    bcol = beard * np.array(warm, np.float32)
    save(base * (1 - m[..., None]) + bcol * m[..., None], out_p)
    nb = load(nbase_p); nd = load(nbeard_p)
    save(nb * (1 - m[..., None]) + nd * m[..., None], nout_p)
    Image.fromarray((m * 255).astype(np.uint8)).save(os.path.join(root, maskname + '.png'))  # debug view of the beard mask


def banker2():
    transplant_beard('Male_Adult_20/m027_head_color.jpg', 'Delivery_Male_01/m112_head_color.jpg', 'Male_Adult_20/m027_head_color_beard.jpg',
                     'Male_Adult_20/m027_head_normal.jpg', 'Delivery_Male_01/m112_head_normal.jpg', 'Male_Adult_20/m027_head_normal_beard.jpg')


def oldman2():
    transplant_beard('Male_Adult_13/m010_head_color.jpg', 'Male_Adult_05/m009_head_color.jpg', 'Male_Adult_13/m010_head_color_beard.jpg',
                     'Male_Adult_13/m010_head_normal.jpg', 'Male_Adult_05/m009_head_normal.jpg', 'Male_Adult_13/m010_head_normal_beard.jpg',
                     warm=(1.0, 1.0, 1.0), thr=0.05, maskname='beardmask_old')
    # grey the remaining hair (outside the face oval)
    a = load('Male_Adult_13/m010_head_color_beard.jpg')
    h, s_, v = hsv(a)
    face = ellipse(a.shape, 0.5, 0.36, 0.2, 0.26) < 1
    hgt, wid = a.shape[:2]
    yy = np.mgrid[0:hgt, 0:wid][0] / hgt
    hair = ((v < 0.45) & (yy < 0.62) & (~face)).astype(np.float32)
    m = soft(hair, 3)
    L = lum(a)
    grey = np.stack([L, L, L], -1) * 1.9 + 0.08
    grey = grey * np.array([1.0, 0.98, 0.95], np.float32)
    save(a * (1 - m[..., None] * 0.85) + grey * m[..., None] * 0.85, 'Male_Adult_13/m010_head_color_beard.jpg')
    # body: Male_Adult_08's shirt as a blue/white check, jeans stay
    a = load('Male_Adult_08/m014_body_color.jpg')
    h, s_, v = hsv(a)
    shirt = ((h > 185) & (h < 235) & (s_ > 0.10) & (v > 0.45)).astype(np.float32)
    y, x = np.mgrid[0:hgt, 0:wid]
    p = 18
    cx = ((x // p) % 2); cy = ((y // p) % 2)
    blueAmt = 0.5 * (cx + cy)  # 0 white, .5 mid, 1 blue
    blue = np.array([0.13, 0.25, 0.55], np.float32); white = np.array([0.88, 0.9, 0.92], np.float32)
    col = white[None, None] * (1 - blueAmt[..., None]) + blue[None, None] * blueAmt[..., None]
    L = lum(a); mm = shirt > 0.5
    shade = np.clip((L / (np.median(L[mm]) + 1e-4)) ** 1.2, 0.3, 1.5)
    new = col * shade[..., None]
    ms = soft(shirt, 1.0)
    save(a * (1 - ms[..., None]) + new * ms[..., None], 'Male_Adult_08/m014_body_color_check.jpg')


def fill_black(p, region_y=(0.0, 0.62)):
    """Fill the black (unused) texels around the head/neck UV island with nearby skin, so stray
    head-mesh triangles that map there (e.g. at the collar) don't render black."""
    a = load(p)
    hgt, wid = a.shape[:2]
    yy = np.mgrid[0:hgt, 0:wid][0] / hgt
    valid = (lum(a) > 0.03).astype(np.float32)
    zone = ((yy > region_y[0]) & (yy < region_y[1])) | (valid > 0)
    out = a.copy(); filled = valid.copy()
    for r in (4, 8, 16, 32, 64, 128):
        num = np.stack([np.asarray(Image.fromarray((a[..., c] * valid * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) for c in range(3)], -1)
        den = np.asarray(Image.fromarray((valid * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32)
        col = num / (den[..., None] + 1e-3)
        take = (filled < 0.5) & (den > 2)
        out[take] = col[take]
        filled[take] = 1
    # keep the eye/mouth atlas area (bottom-left) untouched: only fill the head island rows
    keep = yy > 0.62
    out[keep] = a[keep]
    save(out, p)


def oldman_hair():
    a = load('Male_Adult_13/m010_head_color_beard.jpg')
    face = ellipse(a.shape, 0.5, 0.36, 0.2, 0.27)
    hgt, wid = a.shape[:2]
    yy = np.mgrid[0:hgt, 0:wid][0] / hgt
    h, s_, v = hsv(a)
    hairish = soft(((v < 0.55) & (s_ > 0.25)).astype(np.float32), 4)
    reg = soft(((face > 1.0) & (yy < 0.6)).astype(np.float32), 12) * hairish
    L = lum(a)
    grey = np.clip(np.stack([L, L, L], -1) * 1.6 + 0.12, 0, 1) * np.array([1.0, 0.985, 0.96], np.float32)
    save(a * (1 - reg[..., None]) + grey * reg[..., None], 'Male_Adult_13/m010_head_color_beard.jpg')


def check_shirt():
    a = load('Male_Adult_08/m014_body_color.jpg')
    hgt, wid = a.shape[:2]
    h, s_, v = hsv(a)
    shirt = ((h > 185) & (h < 235) & (s_ > 0.10) & (v > 0.45)).astype(np.float32)
    y, x = np.mgrid[0:hgt, 0:wid]
    p = 12
    cx = ((x // p) % 2); cy = ((y // p) % 2)
    blueAmt = 0.5 * (cx + cy)
    blue = np.array([0.20, 0.30, 0.52], np.float32); white = np.array([0.86, 0.87, 0.88], np.float32)
    col = white[None, None] * (1 - blueAmt[..., None]) + blue[None, None] * blueAmt[..., None]
    col = np.asarray(Image.fromarray((col * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255
    L = lum(a); mm = shirt > 0.5
    shade = np.clip((L / (np.median(L[mm]) + 1e-4)) ** 1.2, 0.3, 1.5)
    ms = soft(shirt, 1.0)
    save(a * (1 - ms[..., None]) + col * shade[..., None] * ms[..., None], 'Male_Adult_08/m014_body_color_check.jpg')


def fixall():
    for p in ['Male_Adult_20/m027_head_color_beard.jpg', 'Male_Adult_13/m010_head_color_beard.jpg', 'Male_Adult_02/m003_head_color.jpg',
              'Female_Adult_11/f011_head_color.jpg', 'Female_Adult_09/f009_head_color.jpg', 'Chef_Female_01/f110_head_color_auburn.jpg']:
        if os.path.exists(os.path.join(root, p)):
            fill_black(p)


def secretary_head():
    # Female_Adult_09's head texture: warm the painted hair toward auburn (hair cards are tinted in the material)
    a = load('Female_Adult_09/f009_head_color.jpg')
    face = ellipse(a.shape, 0.5, 0.36, 0.2, 0.27)
    hgt, wid = a.shape[:2]
    yy = np.mgrid[0:hgt, 0:wid][0] / hgt
    h, s_, v = hsv(a)
    reg = soft(((face > 1.0) & (yy < 0.6) & (v < 0.6)).astype(np.float32), 6)
    warm = np.clip(a * np.array([1.35, 0.85, 0.65], np.float32), 0, 1)
    save(a * (1 - reg[..., None]) + warm * reg[..., None], 'Female_Adult_09/f009_head_color_auburn.jpg')


fns = dict(secretary_head=secretary_head, oldman_hair=oldman_hair, check_shirt=check_shirt, fixall=fixall, banker2=banker2, oldman2=oldman2, banker=banker, student=student, secretary=secretary, waitress=waitress, oldman=oldman)
for k, f in fns.items():
    if which in ('all', k):
        f()
