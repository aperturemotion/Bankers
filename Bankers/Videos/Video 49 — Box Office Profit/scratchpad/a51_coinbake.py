# V49 hook v2: the giant penny (as a49_coinbake.py, without fingerprints: at the size of a house they read as a glitch) — bakes the penny's maps from a relief modelled here (no photo): height field → normal, copper colour with wear, roughness.
#   PYTHONPATH=out/py python3 scratchpad/a49_coinbake.py [size]   → public/tex/a51_coin/{rev,obv}_{diff,nor,rough}.jpg  (+ out/coin_preview51.png)
import sys, math, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter as G, distance_transform_edt as EDT, map_coordinates
N = int(sys.argv[1]) if len(sys.argv) > 1 else 2048
K = N / 2000.0; C = N / 2.0
rs = np.random.RandomState(49)
def P(x, y): return (C + x * K, C + y * K)
Y, X = np.mgrid[0:N, 0:N].astype(np.float32); X = (X + .5 - C) / K; Y = (Y + .5 - C) / K; RR = np.hypot(X, Y); TH = np.arctan2(Y, X)
SS = 2
def canvas(): return Image.new("L", (N * SS, N * SS), 0)
def arr(im): return np.asarray(im.resize((N, N), Image.LANCZOS), np.float32) / 255
def pt(x, y): return ((C + x * K) * SS, (C + y * K) * SS)
def font(px, w="ExtraBold"): return ImageFont.truetype(f"public/fonts/Figtree-{w}.ttf", int(px * K * SS))
def bez(pts, n=40):   # closed or open Catmull-Rom
    out = []; m = len(pts)
    for i in range(m - 1):
        p0, p1, p2, p3 = pts[max(0, i - 1)], pts[i], pts[i + 1], pts[min(m - 1, i + 2)]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(tuple(.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3) for k in (0, 1)))
    out.append(pts[-1]); return out
def closed(pts, n=24): q = bez(pts[-1:] + pts + pts[:2], n); return q[n:-n]
def poly(pts):
    im = canvas(); ImageDraw.Draw(im).polygon([pt(*p) for p in pts], fill=255); return arr(im)
def line(pts, w):
    im = canvas(); d = ImageDraw.Draw(im); q = [pt(*p) for p in pts]; d.line(q, fill=255, width=max(1, int(w * K * SS)), joint="curve"); return arr(im)
def smooth(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
def raise_(m, bevel):   # a struck shape: flat top, rounded sloping sides `bevel` units wide
    d = EDT(m > .5) / K; return smooth(G(d, 1.2 * K) / bevel)
def inflate(m, w, p=.5): d = np.minimum(EDT(m > .5) / K, w) / w; return np.sqrt(np.clip(1 - (1 - d) ** 2, 0, 1)) ** (2 * p)
def text(s, x, y, px, sx=1.0, w="ExtraBold", track=0):
    f = font(px, w); W = sum(f.getlength(c) for c in s) + track * K * SS * (len(s) - 1); im = Image.new("L", (int(W) + 80, int(px * K * SS * 1.6)), 0); d = ImageDraw.Draw(im); cx = 40
    for c in s: d.text((cx, px * K * SS * 1.2), c, font=f, fill=255, anchor="ls"); cx += f.getlength(c) + track * K * SS
    im = im.resize((max(1, int(im.width * sx)), im.height), Image.LANCZOS); big = canvas(); X0, Y0 = pt(x, y); big.paste(im, (int(X0 - im.width / 2), int(Y0 - px * K * SS * 1.2))); return arr(big)
def arc(s, r, a0, a1, px, w="ExtraBold"):   # angles clockwise from the top, letters evenly spaced by their own widths
    f = font(px, w); ws = [f.getlength(c) / (K * SS) for c in s]; gap = (abs(a1 - a0) * r - sum(ws)) / (len(s) - 1); big = canvas(); L = 0
    for c, q in zip(s, ws):
        a = a0 + (L + q / 2) / r; S = int(px * 2.2 * K * SS); im = Image.new("L", (S, S), 0); ImageDraw.Draw(im).text((S / 2, S / 2 + px * .35 * K * SS), c, font=f, fill=255, anchor="ms"); im = im.rotate(-math.degrees(a), Image.BICUBIC)
        rr = r + px * .35; cx, cy = pt(rr * math.sin(a), -rr * math.cos(a)); big.paste(255, (int(cx - S / 2), int(cy - S / 2)), im); L += q + gap
    return arr(big)
def noise(s, seed):
    r = np.random.RandomState(seed + 5000); a = G(r.randn(N, N).astype(np.float32), s * K, mode="wrap"); return a / a.std()
RIM = smooth((RR - 905) / 34)   # the inner slope of the raised rim (its top and edge are the 3D ring)
FIELD = 2.6 * (RR / 1000) ** 2   # the field is a shallow dish

def reverse():
    H = FIELD.copy(); D = []
    H += 13 * raise_(arc("UNITED STATES OF AMERICA", 722, -1.40, 1.40, 158), 11)
    half = [(0, -512), (60, -540), (120, -556), (190, -548), (260, -520), (330, -506), (392, -524), (446, -566)]
    side = [(446, -566), (436, -500), (440, -420), (462, -330), (478, -220), (478, -90), (462, 60), (424, 220), (360, 370), (270, 500), (150, 610), (0, 690)]
    R = bez(half, 20) + bez(side, 20); sh = poly(R + [(-x, y) for x, y in reversed(R)]); d = EDT(sh > .5) / K
    H += 7 * raise_(sh, 16); H += 6.5 * smooth(d / 9) * smooth((34 - d) / 9)   # plate and its raised border
    ins = (d > 40).astype(np.float32); chief = poly([(-520, -700), (520, -700), (520, -262), (-520, -262)])
    low = ins * (Y > -232); u = (X + 455) / 70.0; fr = u - np.floor(u); tri = np.clip((.5 - np.abs(fr - .5)) * 70, 0, 99)
    H += low * (8.5 * smooth((tri - 5) / 12) - 1.5)   # thirteen raised stripes, rounded
    H += 3.4 * raise_(ins * chief, 12)
    H += 10 * raise_(text("E PLURIBUS UNUM", 0, -350, 108, .74, "ExtraBold", 4), 7)
    # the scroll across the shield, its ends folded behind
    top = bez([(-640, 34), (-520, -14), (-380, -6), (-190, 40), (0, 44), (190, 8), (380, -30), (520, -26), (640, 18)], 24); bot = [(x, y + 232) for x, y in top]; sc = poly(top + bot[::-1])
    for s in (-1, 1):
        t = poly([(s * 610, -70 + 20 * s), (s * 742, -104 + 20 * s), (s * 706, 10 + 14 * s), (s * 756, 120 + 10 * s), (s * 600, 150)]); H = np.where(G(t, 1.2 * K) > .5, np.maximum(H, 7 + 5 * raise_(t, 14) + FIELD), H); H -= 6 * line([(s * 640, -60), (s * 628, 130)], 16) * (1 - sc)
    e = EDT(sc > .5) / K; m = smooth(e / 10); wav = 3.2 * np.sin((X + 60) / 150); gap = G(poly([(x, y - 14) for x, y in top] + [(x, y + 14) for x, y in bot][::-1]), 6 * K) * (1 - np.clip(sc, 0, 1)); H -= 5 * gap   # a cut shadow line round it
    H = H * (1 - m) + m * (19 + wav + FIELD); H += 3.6 * smooth((e - 3) / 6) * smooth((24 - e) / 7)
    H += 14 * raise_(text("ONE CENT", 0, 206, 196, .93, "ExtraBold", 8), 12)
    return H

def flow(mask, ang, n, L, wd, seed, amp):   # locks of hair: strokes that follow a direction field, bright and dark side by side
    r = np.random.RandomState(seed); im = Image.new("L", (N * SS, N * SS), 128); d = ImageDraw.Draw(im); ys, xs = np.nonzero(mask > .5); 
    for i in range(n):
        k = r.randint(len(ys)); x, y = X[ys[k], xs[k]], Y[ys[k], xs[k]]; q = [(x, y)]; ph = r.rand() * 6
        for j in range(int(L)): a = ang(x, y) + .22 * math.sin(j * .5 + ph); x += 9 * math.cos(a); y += 9 * math.sin(a); q.append((x, y))
        d.line([pt(*p) for p in q], fill=int(128 + (90 if i % 2 else -95) * (.4 + .6 * r.rand())), width=max(1, int(wd * (.5 + .9 * r.rand()) * K * SS)), joint="curve")
    a = (np.asarray(im.resize((N, N), Image.LANCZOS), np.float32) / 128 - 1); return G(a, 1.5 * K) * amp * smooth(G(mask, 8 * K) * 1.6 - .3)
def ell(cx, cy, rx, ry, rot=0, p=1.0):
    c, s = math.cos(rot), math.sin(rot); u = ((X - cx) * c + (Y - cy) * s) / rx; v = (-(X - cx) * s + (Y - cy) * c) / ry; return np.exp(-(u * u + v * v) * 1.6 * p)
def obverse():
    H = FIELD.copy(); H += 13 * raise_(arc("IN GOD WE TRUST", 722, -.98, .98, 158), 11); H += 12 * raise_(text("LIBERTY", -668, 150, 112, .92, "ExtraBold", 5), 10); H += 13 * raise_(text("2025", 628, 352, 176, .92, "ExtraBold", 5), 11)
    out = closed([(-300, -432), (-205, -528), (-70, -584), (80, -588), (196, -546), (262, -482), (282, -420), (292, -362), (302, -312), (316, -276), (304, -238), (322, -204), (348, -160), (376, -118), (384, -92), (368, -72), (340, -64), (336, -48), (356, -30), (350, -14), (334, -5), (350, 10), (342, 30), (322, 46), (342, 84), (350, 134), (326, 194), (276, 238), (206, 254), (150, 268), (128, 306), (146, 356), (214, 414), (322, 498), (400, 604), (430, 712), (330, 790), (130, 842), (-110, 842), (-330, 786), (-474, 690), (-472, 598), (-432, 500), (-366, 424), (-318, 352), (-300, 300), (-312, 240), (-352, 150), (-404, 40), (-428, -90), (-422, -220), (-382, -340)])
    m = poly(out); rel = 8 + 26 * inflate(m, 190, .5)
    face = poly(closed([(262, -482), (210, -440), (150, -380), (120, -300), (70, -240), (60, -170), (84, -100), (110, -30), (150, 20), (240, 20), (330, 40), (420, 40), (460, -160), (380, -330), (330, -470)])) * m
    hair = poly(closed([(270, -500), (190, -432), (120, -360), (100, -280), (40, -250), (20, -180), (-30, -190), (-90, -150), (-110, -60), (-90, 20), (-150, 90), (-230, 170), (-330, 220), (-470, 40), (-480, -260), (-330, -480), (-80, -640), (200, -600)])) * m
    beard = poly(closed([(40, -160), (76, -100), (104, -30), (150, 26), (220, 60), (300, 48), (326, 50), (400, 130), (330, 230), (200, 280), (90, 262), (20, 200), (-20, 120), (-30, 40), (0, -60)])) * m
    sh = poly(closed([(-600, 480), (-400, 330), (-300, 296), (-220, 330), (-140, 380), (-40, 408), (60, 400), (120, 350), (150, 330), (330, 480), (520, 640), (480, 800), (0, 900), (-480, 820)])) * m
    A = rel + 7 * smooth(G(hair, 9 * K) * 1.5 - .25) + 6 * smooth(G(beard, 9 * K) * 1.5 - .25)
    A += 7 * ell(262, -272, 92, 24, .10) + 5 * ell(200, -262, 60, 26, -.35) - 11 * ell(246, -226, 62, 30, .06) + 7.5 * ell(256, -216, 34, 20, .06) + 5 * G(line(bez([(204, -212), (240, -238), (278, -228), (294, -208)]), 13), 2.5 * K) + 3 * G(line(bez([(216, -198), (250, -188), (284, -198)]), 10), 2.5 * K)   # brow, socket, eye, lids
    A += 8 * ell(176, -136, 88, 52, .35) - 8 * ell(196, -34, 64, 46, .5) + 6 * ell(330, -130, 34, 74, -.42) + 4 * ell(320, -92, 40, 26, .1) - 5 * G(line(bez([(312, -84), (290, -46), (276, -4)]), 16), 4 * K) - 7 * G(line(bez([(352, -10), (322, -8), (292, 2)]), 11), 2 * K) + 5 * ell(352, -92, 24, 22) + 4 * ell(320, -84, 18, 16) + 3 * ell(318, -26, 40, 13, -.05) + 3.5 * ell(318, 16, 40, 15, .1)
    A += 8 * ell(300, 130, 70, 66) + 4 * ell(180, 180, 120, 70, .2)
    ear = line(closed([(20, -170), (58, -146), (62, -84), (36, -30), (6, -10), (-20, -40), (-14, -110), (-8, -158)]), 20); A += 10 * G(ear, 3 * K) + 5 * ell(22, -92, 40, 80, -.1) - 9 * ell(22, -96, 17, 42, -.1) + 5 * line(bez([(26, -138), (40, -100), (22, -62)]), 9)
    A += flow(hair, lambda x, y: (math.pi * (1.0 - .10 * max(0, (y + 560) / 200)) if y < -330 and x > -260 else 2.0 + .0011 * (x + 200) + .0008 * y) + .25 * math.sin(x / 70. + y / 110.), 5200, 15, 9, 5, 6.5)
    A += flow(beard, lambda x, y: 1.15 - .0032 * (x - 150) + .3 * math.sin(y / 46. + x / 60.), 2600, 9, 8, 6, 6.0)
    A += 2.2 * noise(16, 4) * .25 * face
    cl = smooth(G(sh, 7 * K) * 1.5 - .25); coat = 25 + 5 * np.sin(X / 210 + Y / 160) + 7 * inflate(m, 120, .5); A = A * (1 - cl) + coat * cl
    vee = poly([(-70, 404), (60, 400), (150, 346), (222, 430), (176, 560), (96, 760), (40, 640)]); vs = smooth(G(vee, 4 * K) * 1.6 - .3); A = A * (1 - vs) + vs * (17 + 1.6 * np.sin((X + .35 * Y) / 9) + 5 * inflate(m, 120, .5))   # the pleated shirt front
    for q in ([(-300, 300), (-226, 326), (-150, 378), (-72, 402), (40, 640), (94, 780), (92, 850), (-20, 850), (-150, 700), (-196, 612), (-128, 588), (-236, 500), (-300, 400)], [(150, 338), (216, 404), (290, 474), (250, 540), (306, 566), (236, 700), (150, 846), (104, 846), (104, 772), (176, 566), (212, 440)]):
        b = poly(q); e = EDT(b > .5) / K; A = np.where(b > .02, A * (1 - smooth(e / 7)) + smooth(e / 7) * (34 + 5 * np.sin((X - Y * .4) / 120)), A); A += b * 3 * smooth((26 - e) / 10) * smooth(e / 8); A -= 7 * np.clip(G(b, 7 * K) - b, 0, 1) * cl   # lapels, each with a rolled edge and its shadow
    A -= cl * (4 * line(bez([(-430, 470), (-360, 590), (-330, 720), (-330, 800)]), 12) + 3 * line(bez([(-250, 560), (-236, 680), (-200, 830)]), 10))
    for q in ([(66, 446), (-30, 404), (-46, 510), (62, 476)], [(76, 446), (170, 392), (190, 492), (80, 476)]): b = poly(q); A += 13 * raise_(b, 22) - 3 * b * np.abs(np.sin((Y - 455) / 13))
    A += 15 * raise_(poly([(50, 432), (92, 430), (96, 490), (50, 492)]), 13)   # the bow tie and its knot
    edge = smooth(EDT(m > .5) / K / 9); H = np.where(m > .02, np.maximum(H, H * (1 - edge) + A * edge), H); return H

def maps(id, H, seed):
    r = np.random.RandomState(seed); H = H.astype(np.float32); H = G(H, .9 * K)
    # wear: the highest points are rubbed flat; small dents and pits; the field keeps faint flow lines
    top = np.percentile(H, 99.2); H = np.where(H > top * .82, top * .82 + (H - top * .82) * .62, H)
    ND = 64
    for i in range(ND):
        a, q = r.rand() * 6.283, math.sqrt(r.rand()) * 930; x, y = q * math.cos(a), q * math.sin(a); s = 2.5 + 8 * r.rand() ** 3; i0, j0 = int(C + x * K), int(C + y * K); w = int(4 * s * K) + 2; ya, yb, xa, xb = max(0, j0 - w), min(N, j0 + w), max(0, i0 - w), min(N, i0 + w)
        H[ya:yb, xa:xb] -= (1.0 + 2.6 * r.rand()) * np.exp(-(((X[ya:yb, xa:xb] - x) / (s * (.6 + r.rand()))) ** 2 + ((Y[ya:yb, xa:xb] - y) / s) ** 2))
    sc = canvas(); d = ImageDraw.Draw(sc)
    for i in range(420):
        x, y = r.rand(2) * 2000 - 1000; a = r.rand() * 6.283; L = 24 + 330 * r.rand() ** 2.4; b = r.randn() * .12; q = [(x + L * t * math.cos(a + b * t), y + L * t * math.sin(a + b * t)) for t in np.linspace(0, 1, 8)]; d.line([pt(*p) for p in q], fill=int(70 + 185 * r.rand() ** 2), width=1 + int(r.rand() > .86))
    sc = np.asarray(sc.resize((N, N), Image.LANCZOS), np.float32) / 255; H -= .55 * sc
    H += .018 * noise(1.1, seed + 1) + .045 * noise(5, seed + 2) + .10 * noise(40, seed + 3) + 9 * RIM
    S = 1.15 * K if N != 2048 else 1.15; gy, gx = np.gradient(H * S); nz = 1 / np.sqrt(gx * gx + gy * gy + 1); nor = np.stack([-gx * nz, gy * nz, nz], -1)
    cav = np.clip((H - G(H, 15 * K)) / 9, -1, 1) * .62 + np.clip((H - G(H, 48 * K)) / 14, -1, 1) * .38; hi, lo = np.clip(cav, 0, 1), np.clip(-cav, 0, 1); slope = np.clip(np.hypot(gx, gy) / 1.6, 0, 1)
    # fingerprints: loops of ridges, broken by noise, left where a thumb held it
    fp = np.zeros((N, N), np.float32)
    for (x, y, rot, s, k) in ([(-250, 330, .5, 1.0, 1.0), (430, -330, -.7, .86, .8)] if id == "rev" else [(-380, -330, .9, .95, .8), (300, 520, -.3, 1.0, 1.0)]):
        c, q = math.cos(rot), math.sin(rot); u = ((X - x) * c + (Y - y) * q) / s; v = (-(X - x) * q + (Y - y) * c) / s; w = np.sqrt((u * 1.25) ** 2 + (np.where(v > 0, v * .62, v)) ** 2 + 60) + 11 * noise(60, seed + int(x)) ; ridge = .5 + .5 * np.sin(w * 2 * math.pi / 25); env = np.exp(-((u / 205) ** 4 + (v / 285) ** 4)) * np.clip(.62 + .5 * noise(26, seed + 9 + int(y)), 0, 1); fp += k * env * smooth(ridge * 1.5 - .25)
    fp = np.clip(fp, 0, 1) * 0; t1, t2, t3 = noise(150, seed + 20), noise(60, seed + 21), noise(2.2, seed + 22)
    base = np.array([190, 118, 86], np.float32); bright = np.array([244, 184, 150], np.float32); dark = np.array([58, 28, 18], np.float32); brown = np.array([118, 66, 48], np.float32); rose = np.array([190, 104, 84], np.float32)
    col = np.broadcast_to(base, (N, N, 3)).copy(); mix = lambda c, t: col * (1 - t[..., None]) + c * t[..., None]
    col = mix(brown, np.clip(.24 + .20 * t1 + .13 * t2, 0, .7)); col = mix(rose, np.clip(.12 * t2 - .1 * t1, 0, .4)); col = mix(bright, np.clip(hi * 1.05 + .10 * smooth(H / top), 0, .92)); col = mix(dark, np.clip(lo * 1.5 + .26 * slope * (1 - hi), 0, .93)); col = mix(dark, fp * .42 * (1 - .6 * hi)); col = mix(bright, sc * .42); col *= (1 + .018 * t3)[..., None]; spots = np.clip(noise(5, seed + 30) - 2.7, 0, 1); col = mix(dark, spots * .7)
    rough = .27 + .10 * np.clip(t2, -1, 1) * .6 + .34 * lo - .11 * hi + .34 * fp + .10 * sc + .3 * spots + .012 * t3; rough = np.clip(rough, .17, .86)
    D = "public/tex/a51_coin/"; Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).save(D + id + "_diff.jpg", quality=92, subsampling=0); Image.fromarray(np.clip(nor * 127.5 + 127.5, 0, 255).astype(np.uint8)).save(D + id + "_nor.jpg", quality=95, subsampling=0); rg = (rough * 255).astype(np.uint8); Image.fromarray(np.stack([rg, rg, rg], -1)).save(D + id + "_rough.jpg", quality=90)
    # a quick preview: lit like the hall (warm key upper left, blue rim right)
    def lit(l, p): h = np.array(l, np.float32) + [0, 0, 1]; h /= np.linalg.norm(h); return np.clip((nor * h).sum(-1), 0, 1) ** p
    n = 2 / rough ** 2.2; im = (col / 255) ** 2.2; L1 = np.array([-.55, .6, .58]); L2 = np.array([.8, .1, .55]); s = im * (.10 + 1.5 * lit(L1 / np.linalg.norm(L1), n)[..., None] * np.array([1, .88, .7]) + .7 * lit(L2 / np.linalg.norm(L2), n)[..., None] * np.array([.6, .8, 1.2]) + .55 * np.clip((nor * (L1 / np.linalg.norm(L1))).sum(-1), 0, 1)[..., None]); s[RR > 965] *= .4
    return Image.fromarray((np.clip(s, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8))
import os; os.makedirs("public/tex/a49_coin", exist_ok=True)
a, b = maps("rev", reverse(), 101), maps("obv", obverse(), 202); im = Image.new("RGB", (2 * N, N)); im.paste(a, (0, 0)); im.paste(b, (N, 0)); im.resize((1800, 900), Image.LANCZOS).save("out/coin_preview51.png")
