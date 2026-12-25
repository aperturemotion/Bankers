# V49 builder F (press): carved ornament, drawn as height fields with numpy and baked over the CC0 oak / a cast-iron base.
#   python3 scratchpad/f50_relief.py   -> public/tex/f50/<name>_{c,n,m,h}.jpg|png   (colour, normal GL, ao/rough/metal, height)
import numpy as np, sys, os
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT + "/public/tex/f50/"; SRC = ROOT + "/public/tex/"
class R:
    def __init__(s, w, h, tile=False): s.w, s.h, s.tile = w, h, tile; s.a = np.zeros((h, w), np.float32)
    # a tapered round-nosed stroke with height; units: 1 = panel height. groove = a vein down its middle
    def cap(s, p, q, r0, r1, h0, h1, groove=0.0, flat=0.0):
        H = s.h
        for ox in ((-s.w, 0, s.w) if s.tile else (0,)):
            x0, y0, x1, y1 = p[0] * H + ox, p[1] * H, q[0] * H + ox, q[1] * H; a, b = r0 * H, r1 * H; m = max(a, b) + 1
            X0, X1, Y0, Y1 = int(max(0, min(x0, x1) - m)), int(min(s.w, max(x0, x1) + m + 1)), int(max(0, min(y0, y1) - m)), int(min(s.h, max(y0, y1) + m + 1))
            if X1 <= X0 or Y1 <= Y0: continue
            yy, xx = np.mgrid[Y0:Y1, X0:X1].astype(np.float32); dx, dy = x1 - x0, y1 - y0; L = dx * dx + dy * dy + 1e-6
            t = np.clip(((xx - x0) * dx + (yy - y0) * dy) / L, 0, 1); d = np.hypot(xx - x0 - t * dx, yy - y0 - t * dy); r = a + (b - a) * t; u = np.clip(d / np.maximum(r, 1e-3), 0, 1)
            prof = np.sqrt(1 - u * u) if flat == 0 else np.minimum(1, np.sqrt(1 - u * u) * (1 + flat))
            if groove: lat = np.abs((xx - x0) * dy - (yy - y0) * dx) / np.sqrt(L) / np.maximum(r, 1e-3); prof = prof * (1 - groove * np.exp(-(lat / 0.2) ** 2))
            v = (h0 + (h1 - h0) * t) * prof; v[u >= 1] = 0
            s.a[Y0:Y1, X0:X1] = np.maximum(s.a[Y0:Y1, X0:X1], v)
    def path(s, P, r, h, groove=0.0, flat=0.0):
        n = len(P) - 1
        for i in range(n):
            t0, t1 = i / n, (i + 1) / n; s.cap(P[i], P[i + 1], r(t0), r(t1), h(t0), h(t1), groove, flat)
    def ball(s, c, r, h): s.cap(c, (c[0] + 1e-4, c[1]), r, r, h, h)
    # an acanthus leaf: lobes both sides of a bending midrib, each lobe veined and curling to the tip
    def leaf(s, p, ang, L, W, bend=0.0, lobes=6, h=0.8, base=0.45):
        N = 24; P = [np.array(p, float)]; A = [ang]
        for i in range(N): a = ang + bend * ((i + .5) / N) ** 1.4; P.append(P[-1] + L / N * np.array([np.cos(a), np.sin(a)])); A.append(a)
        at = lambda t: (P[min(N, int(t * N))], A[min(N, int(t * N))])
        for side in (-1, 1):
            for i in range(lobes):
                t = 0.03 + 0.80 * i / max(1, lobes - 1); o, a = at(t); w = W * (0.62 + 0.62 * np.sin(np.pi * (0.10 + 0.86 * t))) * (1.0 if t < .6 else 1.0 - 0.55 * (t - .6) / .4); da = side * np.deg2rad(68 - 34 * t); q = o.copy(); aa = a + da; Q = [q.copy()]
                for k in range(7): aa -= side * np.deg2rad(5.5); q = q + w / 7 * np.array([np.cos(aa), np.sin(aa)]); Q.append(q.copy())
                rr = W * (0.235 - 0.06 * t); hh = h * (base + (1 - base) * np.sin(np.pi * min(1, .25 + .7 * t)))
                s.path(Q, lambda u, rr=rr: rr * (0.55 + 0.75 * np.sin(np.pi * min(1, .25 + .62 * u))) * (1 - .55 * u ** 3), lambda u, hh=hh: hh * (0.62 + 0.42 * np.sin(np.pi * (0.08 + .72 * u))), groove=.30)
        s.path([P[int(N * k)] for k in (.78, .86, .93, 1)], lambda u: W * .2 * (1 - .5 * u), lambda u: h * (.95 - .2 * u), groove=.25)
        s.path(P, lambda u: W * .085 * (1 - .75 * u) + .002, lambda u: h * (1.02 - .1 * u))
    def spiral(s, c, r0, a0, turns, k, sgn, rad, h, n=90):
        T = np.linspace(0, turns * 2 * np.pi, n); P = [(c[0] + r0 * np.exp(-k * t) * np.cos(a0 + sgn * t), c[1] + r0 * np.exp(-k * t) * np.sin(a0 + sgn * t)) for t in T]
        s.path(P, lambda u: rad * (1 - .45 * u), lambda u: h * (.9 + .1 * u)); return P, T
    def rosette(s, c, r, petals=8, h=1.0, rot=0.0):
        for ring, (rr, n, hh, off) in enumerate(((r, petals, .72, 0), (r * .66, petals, .92, .5))):
            for i in range(n):
                a = rot + (i + off) / n * 2 * np.pi; d = np.array([np.cos(a), np.sin(a)]); c0 = np.array(c)
                s.path([c0 + d * rr * u for u in (.12, .4, .7, .95)], lambda u, rr=rr, n=n: rr * np.pi / n * (.45 + .75 * np.sin(np.pi * min(1, .2 + .55 * u))), lambda u, hh=hh: h * hh * (.55 + .5 * u - .12 * u * u), groove=.28)
        s.ball(c, r * .2, h)
        for i in range(8): a = i / 8 * 2 * np.pi; s.ball((c[0] + r * .27 * np.cos(a), c[1] + r * .27 * np.sin(a)), r * .06, h * .98)
def gblur(a, sg):
    if sg <= 0: return a
    h, w = a.shape; fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.rfftfreq(w)[None]; return np.fft.irfft2(np.fft.rfft2(a) * np.exp(-2 * (np.pi * sg) ** 2 * (fx * fx + fy * fy)), s=(h, w)).astype(np.float32)
def noise(h, w, sg, seed): a = gblur(np.random.default_rng(seed).standard_normal((h, w)).astype(np.float32), sg); return a / a.std()
def tileimg(path, w, h, mpp, tile_m, rot=False):   # the wood at its own metre scale, resampled to the panel's pixels
    im = Image.open(path).convert("RGB")
    if rot: im = im.rotate(90, expand=True)
    s = max(8, int(round(tile_m / mpp))); im = im.resize((s, s), Image.LANCZOS); a = np.asarray(im, np.float32) / 255; return np.tile(a, (h // s + 1, w // s + 1, 1))[:h, :w]
def save(name, H, depth_m, height_m, kind="oak", wrap=(True, False), rot=False, soften=1.0):
    h, w = H.shape; mpp = height_m / h; py, px = (0 if wrap[1] else 48), (0 if wrap[0] else 48)
    def b(a, s): q = gblur(np.pad(a, ((py, py), (px, px)), mode="edge"), s) if (py or px) else gblur(a, s); return q[py:py + h, px:px + w]
    H = b(H, soften); D = H * depth_m; gx = (np.roll(D, -1, 1) - np.roll(D, 1, 1)) / (2 * mpp); gy = np.zeros_like(D); gy[1:-1] = (D[2:] - D[:-2]) / (2 * mpp)
    if not wrap[0]: gx[:, 0] = gx[:, -1] = 0
    k = h / 512; ao = np.clip(1 - 2.4 * np.maximum(0, b(H, 7 * k) - H) - 1.7 * np.maximum(0, b(H, 15 * k) - H), .12, 1); edge = np.clip((H - b(H, 3.5 * k)) * 5.5, 0, 1); high = np.clip((H - .55) / .45, 0, 1)
    if kind == "oak":
        O = SRC + "f50/oak_veneer_01/oak_veneer_01_"; base = tileimg(O + "diff_1k.jpg", w, h, mpp, .55, rot); nn = tileimg(O + "nor_gl_1k.jpg", w, h, mpp, .55, rot) * 2 - 1; ro = tileimg(O + "rough_1k.jpg", w, h, mpp, .55, rot)[..., 0]
        lum = base.mean(2, keepdims=True); base = np.clip((base - lum) * .9 + (lum - lum.mean()) * 1.5 + lum.mean(), 0, 1); stain = np.array([.60, .395, .24]) * 1.32; col = base * stain
        dirt = 1 - ao; col = col * (1 - .86 * dirt[..., None]) + np.array([.030, .016, .008]) * dirt[..., None] * .8
        wear = (edge * (.35 + .65 * np.clip(.5 + .5 * noise(h, w, 26 * k, 3), 0, 1)))[..., None]; col = col * (1 - wear * .55) + (base * np.array([1.15, .85, .56])) * wear * .55
        rough = np.clip(.36 + .32 * ro + .30 * dirt - .14 * high, .22, 1); metal = np.zeros_like(H); nx, ny = -gx + nn[..., 0] * .5, gy + nn[..., 1] * .5
    else:   # cast iron, black enamel, the raised work rubbed with old bronze paint
        g = noise(h, w, 2.2 * k, 5); g2 = noise(h, w, 22 * k, 6); col = np.ones((h, w, 3), np.float32) * np.array([.042, .046, .054]) * (1 + .10 * g2[..., None]); gild = np.clip((H - .30) / .22, 0, 1) * np.clip(1.05 - .42 * np.maximum(0, noise(h, w, 9 * k, 8) - .55) - .55 * (1 - ao), 0, 1)
        gold = np.array([.62, .405, .15]) * (1 + .12 * g[..., None]); G = gild[..., None]; col = col * (1 - G) + gold * G; col = col * (.25 + .75 * ao[..., None]); wear = (edge * np.clip(.4 + .5 * g2, 0, 1) * (1 - gild))[..., None] * .35; col = col * (1 - wear) + np.array([.30, .29, .28]) * wear
        rough = np.clip(.46 + .05 * g + .30 * (1 - ao) - .10 * gild, .2, 1); metal = np.clip(.25 + .65 * gild + wear[..., 0], 0, 1); m = g * .055; nx, ny = -gx + (np.roll(m, 1, 1) - np.roll(m, -1, 1)), gy + (np.roll(m, -1, 0) - np.roll(m, 1, 0)) * .5
    n = np.dstack([nx, ny, np.ones_like(nx)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    srgb = lambda c: np.where(c <= .0031308, 12.92 * c, 1.055 * np.clip(c, 1e-6, 1) ** (1 / 2.4) - .055)
    I = lambda a: Image.fromarray(np.uint8(np.clip(a, 0, 1) * 255 + .5))
    I(col if kind == "oak" else srgb(col)).save(OUT + name + "_c.jpg", quality=88); I(n * .5 + .5).save(OUT + name + "_n.jpg", quality=91); I(np.dstack([ao, rough, metal])).save(OUT + name + "_m.jpg", quality=84)
    hs = Image.fromarray(np.uint8(np.clip(b(H, 1.6 * k), 0, 1) * 255 + .5)); hs.resize((max(64, w // 2), max(64, h // 2)), Image.LANCZOS).save(OUT + name + "_h.png")
    print(name, w, h, "KB", [os.path.getsize(OUT + name + e) // 1024 for e in ("_c.jpg", "_n.jpg", "_m.jpg", "_h.png")])
def stipple(r, n=9000, seed=1):   # the punched ground of old oak carving
    g = np.random.default_rng(seed)
    for _ in range(n):
        i, j = int(g.random() * r.h), int(g.random() * r.w)
        if r.a[i, j] < .02: w = r.a[max(0, i - 1):i + 2, max(0, j - 1):j + 2]; np.maximum(w, .05, out=w)
def fillet(r, y, rad, h):
    for a in (y, 1 - y): r.cap((-.2, a), (r.w / r.h + .2, a), rad, rad, h, h)
def ang(P, i): return np.arctan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0])

def frieze():   # rinceau: two opposed scrolls, one repeat = 2 panel heights
    r = R(1024, 512, True)
    for k in (0, 1):
        s = 1 if k == 0 else -1; cx = .5 + k
        r.path([(x, .5 - s * .375 * np.cos(np.pi * (x - cx))) for x in np.linspace(cx - .5, cx + .5, 40)], lambda u: .034, lambda u: .62)
        P, T = r.spiral((cx + .01, .5 + s * .02), .475, np.pi, 1.22, .235, s, .036, .74)
        for i, (f, L, wd, bd, ou) in enumerate(((.10, .21, .115, .9, .42), (.24, .20, .11, .95, .5), (.40, .17, .095, 1.0, .5), (.56, .13, .075, 1.1, .5), (.72, .09, .052, 1.1, .4))):
            i0 = int(f * (len(P) - 1)); r.leaf(P[i0], ang(P, i0) - s * ou, L, wd, s * bd, 5, .80 + .03 * i)
        for f in (.33, .52): i0 = int(f * (len(P) - 1)); r.leaf(P[i0], ang(P, i0) + s * .75, .10, .05, -s * .8, 4, .72)
        r.rosette(P[-1], .105, 7, 1.0, .3 * k)
        r.leaf((cx - .47, .5 - s * .02), -s * (np.pi / 2 - .25), .30, .10, s * .8, 6, .84); r.leaf((cx - .5, .5), s * (np.pi / 2 + .5), .24, .095, s * .7, 5, .78); r.ball((cx - .5, .5), .043, .98)
        for q in (-1, 1): r.leaf((cx + q * .02, .5 + s * .435), (0 if q > 0 else np.pi) - q * s * .12, .34, .085, -q * s * .25, 7, .66)
        r.leaf((cx, .5 + s * .45), -s * np.pi / 2, .13, .06, 0, 4, .7); r.ball((cx, .5 + s * .435), .034, .85)
    stipple(r, 4200); fillet(r, .018, .014, .75); save("frieze", r.a, .014, .13); save("friezei", r.a, .012, .13, "gilt")
def crest():   # the press's cast front: a palmette between two great scrolls (3.2 : 1)
    r = R(2048, 640); C = 1.6
    for s in (-1, 1):
        P, T = r.spiral((C + s * .72, .53), .36, np.pi / 2, 1.35, .16, -s, .04, .74); r.path([(C + s * x, y) for x, y in ((.05, .93), (.25, .945), (.45, .93), (.72, .89))], lambda u: .042, lambda u: .7)
        for f, L, wd, bd, ou in ((.03, .30, .15, .7, .5), (.16, .28, .145, .9, .55), (.30, .26, .13, .95, .5), (.45, .20, .11, 1.0, .5), (.60, .15, .085, 1.1, .5), (.75, .10, .06, 1.1, .4)):
            i0 = int(f * (len(P) - 1)); r.leaf(P[i0], ang(P, i0) + s * ou, L, wd, -s * bd, 6, .82)
        r.rosette(P[-1], .12, 8, 1.0)
        P2, T2 = r.spiral((C + s * 1.29, .60), .21, np.pi * (1 if s > 0 else 0), 1.25, .17, s, .03, .7)
        for f, L, wd, bd, ou in ((.05, .19, .10, .8, .5), (.24, .17, .09, .9, .5), (.44, .13, .07, 1, .5), (.64, .09, .05, 1, .5)):
            i0 = int(f * (len(P2) - 1)); r.leaf(P2[i0], ang(P2, i0) - s * ou, L, wd, s * bd, 5, .8)
        r.rosette(P2[-1], .07, 7, .95); r.leaf((C + s * 1.10, .30), -.2 if s > 0 else np.pi + .2, .40, .10, s * .5, 7, .7); r.leaf((C + s * 1.10, .93), 0 if s > 0 else np.pi, .42, .09, 0, 7, .62)
    for a in np.linspace(-1.25, 1.25, 7): r.leaf((C + .03 * a, .90), -np.pi / 2 + a * .62, .62 - .16 * abs(a), .11, a * .45, 6, .95 - .05 * abs(a))
    r.path([(C - .16, .925), (C, .965), (C + .16, .925)], lambda u: .05, lambda u: .95); r.ball((C, .88), .06, 1.0); r.ball((C - .11, .915), .035, .95); r.ball((C + .11, .915), .035, .95)
    fillet(r, .022, .016, .7); save("crest", r.a, .016, .25, "gilt", wrap=(False, False))
def rosette():
    r = R(768, 768)
    for i in range(8): a = i / 8 * 2 * np.pi; r.leaf((.5 + .1 * np.cos(a), .5 + .1 * np.sin(a)), a, .315, .125, 0, 6, .78)
    for i in range(8): a = (i + .5) / 8 * 2 * np.pi; r.leaf((.5 + .1 * np.cos(a), .5 + .1 * np.sin(a)), a, .30, .06, 0, 5, .55)
    r.rosette((.5, .5), .165, 8, 1.0)
    r.path([(.5 + .455 * np.cos(t), .5 + .455 * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 80)], lambda u: .022, lambda u: .7)
    for i in range(40): a = i / 40 * 2 * np.pi; r.ball((.5 + .425 * np.cos(a), .5 + .425 * np.sin(a)), .014, .75)
    for sx in (-1, 1):
        for sy in (-1, 1): r.leaf((.5 + sx * .485, .5 + sy * .485), np.arctan2(-sy, -sx), .17, .07, 0, 4, .7)
    stipple(r, 5000); save("rosette", r.a, .013, .16, wrap=(False, False)); save("rosettei", r.a, .012, .16, "gilt", wrap=(False, False))
def husks():   # a stile: rosettes and bellflower drops, upright (1 : 4, repeats down)
    r = R(256, 1024); U = .25; c = U / 2
    for k in range(2):
        y0 = k * .5; r.rosette((c, y0 + .06), .052, 8, 1.0)
        for i in range(6):
            y = y0 + .135 + i * .058; q = 1 - .07 * i
            for a in (-.62, .62, 0): r.leaf((c, y - .006), np.pi / 2 - a * 1.05, .062 * q * (1.12 if a == 0 else .95), .022 * q, a * .5, 4, .78 if a else .95)
            r.ball((c, y - .008), .009 * q, 1.0)
        for s in (-1, 1): r.leaf((c + s * .012, y0 + .115), np.pi / 2 - s * 1.15, .085, .03, s * .9, 5, .8)
        r.ball((c, y0 + .492), .011, .9)
    for x in (.012, U - .012): r.cap((x, -.1), (x, 1.1), .006, .006, .75, .75)
    stipple(r, 3000); save("husks", r.a, .009, .30, wrap=(True, True), rot=True)
def eggdart():
    r = R(1024, 256, True)
    for i in range(4):
        x = .5 + i; r.path([(x, .30), (x, .56)], lambda u: .27 - .05 * u, lambda u: 1.0)
        r.path([(x + .37 * np.cos(t), .40 + .47 * np.sin(t)) for t in np.linspace(-.15 * np.pi, 1.15 * np.pi, 40)], lambda u: .055, lambda u: .72)
        r.path([(x + .5, .12), (x + .5, .62), (x + .5, .95)], lambda u: .075 * (1 - .75 * u), lambda u: .85); r.path([(x + .42, .62), (x + .5, .86), (x + .58, .62)], lambda u: .035, lambda u: .7)
    r.cap((-1, .04), (6, .04), .05, .05, .9, .9); save("eggdart", r.a, .010, .04)
for f in (sys.argv[1:] or ["frieze", "crest", "rosette", "husks", "eggdart"]): globals()[f]()
