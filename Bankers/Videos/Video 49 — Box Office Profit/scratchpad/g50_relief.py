# V49 build 2, builder G: carved ornament as height fields -> normal map, cavity colour, two-tone (ivory + gilt) colour and ORM. Own drawing, no source image.
#   python3 scratchpad/g50_relief.py   -> public/tex/g50/<name>_{n,c,iv,orm}.jpg + src/w3d/g50_heights.ts (small height arrays for real relief geometry)
import numpy as np, base64, json, sys
from PIL import Image, ImageFilter
OUT = "public/tex/g50/"; pi = np.pi
class F:
    """a height field w x h px; unit = px of height h; x wraps when wrap"""
    def __init__(s, w, h, wrap=True): s.w, s.h, s.wrap = w, h, wrap; s.H = np.zeros((h, w), np.float32); s.M = np.zeros((h, w), np.float32)
    def win(s, cx, cy, r):
        x0, x1, y0, y1 = int(cx - r) - 1, int(cx + r) + 2, max(0, int(cy - r) - 1), min(s.h, int(cy + r) + 2)
        if y1 <= y0: return None
        xs = np.arange(x0, x1); ys = np.arange(y0, y1)
        if not s.wrap: k = (xs >= 0) & (xs < s.w); xs = xs[k]
        if len(xs) == 0: return None
        X, Y = np.meshgrid(xs.astype(np.float32), ys.astype(np.float32)); return X - cx, Y - cy, xs % s.w, ys
    def put(s, ix, iy, h, soft=0.0):
        sub = np.ix_(iy, ix); a = s.H[sub]; s.H[sub] = np.maximum(a, h); s.M[sub] = np.maximum(s.M[sub], (h > 0.02) * 1.0)
    def dome(s, cx, cy, rx, ry=None, a=0.0, h=1.0, p=0.5, base=0.0):
        ry = ry or rx; q = s.win(cx, cy, max(rx, ry) * 1.05);
        if q is None: return
        X, Y, ix, iy = q; c, n = np.cos(a), np.sin(a); u = (X * c + Y * n) / rx; v = (-X * n + Y * c) / ry; d = 1 - u * u - v * v
        s.put(ix, iy, np.where(d > 0, base + h * np.power(np.maximum(d, 0), p), 0))
    def petal(s, bx, by, a, L, w, h=1.0, groove=0.35, lift=0.35, curl=0.0, veins=0):
        """a leaf lobe from its base (bx,by) along angle a: domed, a groove down its middle, its tip lifted"""
        q = s.win(bx + 0.5 * L * np.cos(a), by + 0.5 * L * np.sin(a), 0.62 * L + w);
        if q is None: return
        X, Y, ix, iy = q; X = X + 0.5 * L * np.cos(a); Y = Y + 0.5 * L * np.sin(a); c, n = np.cos(a), np.sin(a); u = (X * c + Y * n) / L; v = (-X * n + Y * c) - curl * L * u * u
        t = np.clip(u, 1e-4, 1); W = w * np.power(np.sin(pi * np.power(t, 0.72)), 0.75) * (u > 0) * (u < 1) + 1e-6; e = v / W; d = 1 - e * e
        z = np.power(np.maximum(d, 0), 0.42) * (0.62 + lift * t) - groove * np.exp(-(e / 0.17) ** 2) * (1 - 0.5 * t)
        if veins: z = z - 0.10 * np.maximum(0, np.sin((u * veins + np.abs(e) * 0.8) * 2 * pi)) ** 3 * (np.abs(e) > 0.2)
        s.put(ix, iy, np.where((d > 0) & (W > 1.2) & (u > 0) & (u < 1), np.maximum(0.03, h * z), 0))
    def line(s, pts, r, h=1.0, p=0.5, groove=0.0):
        """a rounded cord through pts (px); r a number or a function of 0..1"""
        P = np.array(pts, np.float32); n = len(P)
        for i in range(n - 1):
            a, b = P[i], P[i + 1]; ra = r(i / (n - 1)) if callable(r) else r; m = (a + b) / 2; q = s.win(m[0], m[1], np.hypot(*(b - a)) / 2 + ra * 1.1)
            if q is None: continue
            X, Y, ix, iy = q; X = X + m[0]; Y = Y + m[1]; ab = b - a; t = np.clip(((X - a[0]) * ab[0] + (Y - a[1]) * ab[1]) / max(1e-6, ab @ ab), 0, 1); d = np.hypot(X - a[0] - ab[0] * t, Y - a[1] - ab[1] * t) / ra
            hh = h(i / (n - 1)) if callable(h) else h
            z = np.where(d < 1, hh * np.power(np.maximum(0, 1 - d * d), p) - groove * hh * np.exp(-(d / 0.3) ** 2), 0); s.put(ix, iy, z)
    def bar(s, y, r, h=1.0):
        """a cord across the whole tile"""
        for j in range(max(0, int(y - r)), min(s.h, int(y + r) + 1)):
            d = (j - y) / r
            if abs(d) < 1: s.H[j, :] = np.maximum(s.H[j, :], h * np.sqrt(1 - d * d)); s.M[j, :] = 1.0
    def ring(s, cx, cy, r, w, h=1.0, p=0.5):
        q = s.win(cx, cy, r + w)
        if q is None: return
        X, Y, ix, iy = q; d = (np.hypot(X, Y) - r) / w; s.put(ix, iy, np.where(np.abs(d) < 1, h * np.power(np.maximum(0, 1 - d * d), p), 0))
    def acanthus(s, bx, by, a, L, bend=0.0, h=1.0, n=5, spread=1.0, wid=0.40):
        """an acanthus leaf: pairs of grooved lobes fanning off a raised rib that bends"""
        P = []; x, y, an = bx, by, a; m = 24
        for i in range(m + 1): P.append((x, y, an)); an += bend / m; x += L / m * np.cos(an); y += L / m * np.sin(an)
        for i in range(n):
            t = 0.02 + 0.80 * i / n; j = int(t * m); px, py, pa = P[j]; l = L * wid * np.sin(pi * (0.30 + 0.58 * t)) * 1.15; sp = (0.98 - 0.50 * t) * spread
            for sg in (-1, 1): s.petal(px, py, pa + sg * sp, l, l * 0.27, h * (0.70 + 0.12 * t), curl=-sg * 0.30)
        px, py, pa = P[int(0.74 * m)]; s.petal(px, py, pa, L * 0.32, L * 0.085, h * 0.95)
        s.line([(p[0], p[1]) for p in P[: int(0.86 * m)]], lambda t: L * (0.052 - 0.030 * t), h * 0.98, groove=0.22)
def spiral(cx, cy, r0, r1, a0, turns, n=110):
    t = np.linspace(0, 1, n); r = r0 * np.power(r1 / r0, t); a = a0 + turns * 2 * pi * t; return [(cx + r[i] * np.cos(a[i]), cy + r[i] * np.sin(a[i])) for i in range(n)], a, r
def smooth(P, n=12):
    P = [np.array(p, float) for p in P]; P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]; o = []
    for i in range(1, len(P) - 2):
        for k in range(n): t = k / n; o.append(tuple(0.5 * (2 * P[i] + (P[i + 1] - P[i - 1]) * t + (2 * P[i - 1] - 5 * P[i] + 4 * P[i + 1] - P[i + 2]) * t * t + (3 * P[i] - P[i - 1] - 3 * P[i + 1] + P[i + 2]) * t ** 3)))
    return o + [tuple(P[-2])]
def rosette(f, cx, cy, R, h=1.0, n=8, turn=0.0):
    for i in range(n): a = turn + (i + 0.5) * 2 * pi / n; f.petal(cx + 0.12 * R * np.cos(a), cy + 0.12 * R * np.sin(a), a, R * 0.88, R * 0.30, h * 0.70, lift=0.25)
    for i in range(n): a = turn + i * 2 * pi / n; f.petal(cx + 0.08 * R * np.cos(a), cy + 0.08 * R * np.sin(a), a, R * 0.62, R * 0.24, h * 0.92, lift=0.25)
    f.dome(cx, cy, R * 0.20, h=h * 1.05)
    for i in range(9): a = i * 2 * pi / 9; f.dome(cx + 0.125 * R * np.cos(a), cy + 0.125 * R * np.sin(a), R * 0.045, h=0.25 * h, base=0.80 * h)
def blur(a, r, wrap=True):
    """gaussian, x-wrapped"""
    k = int(3 * r) + 1; g = np.exp(-np.arange(-k, k + 1) ** 2 / (2.0 * r * r)); g /= g.sum(); b = np.pad(a, ((k, k), (k, k)), mode="wrap" if wrap is True else "edge") if wrap in (True, False) else a
    if wrap == "x": b = np.pad(np.pad(a, ((0, 0), (k, k)), mode="wrap"), ((k, k), (0, 0)), mode="edge")
    b = np.apply_along_axis(lambda m: np.convolve(m, g, "valid"), 1, b) if a.size < 40000 else conv(b, g, 1); b = np.apply_along_axis(lambda m: np.convolve(m, g, "valid"), 0, b) if a.size < 40000 else conv(b, g, 0); return b.astype(np.float32)
def conv(b, g, ax):
    n = len(g); L = b.shape[ax] - n + 1; o = 0.0
    for i, w in enumerate(g): o = o + w * (b[:, i:i + L] if ax == 1 else b[i:i + L, :])
    return o
def fbm(w, h, cell, seed, oct=4):
    r = np.random.RandomState(seed); o = np.zeros((h, w), np.float32); amp, tot = 1.0, 0.0
    for k in range(oct):
        nx, ny = max(2, int(w / cell * 2 ** k)), max(2, int(h / cell * 2 ** k)); g = r.rand(ny, nx).astype(np.float32); g = np.pad(g, ((0, 1), (0, 1)), mode="wrap"); xs = np.linspace(0, nx, w, endpoint=False); ys = np.linspace(0, ny, h, endpoint=False); xi, yi = xs.astype(int), ys.astype(int); fx, fy = xs - xi, ys - yi; fx = fx * fx * (3 - 2 * fx); fy = (fy * fy * (3 - 2 * fy))[:, None]
        o += amp * ((g[np.ix_(yi, xi)] * (1 - fx) + g[np.ix_(yi, xi + 1)] * fx) * (1 - fy) + (g[np.ix_(yi + 1, xi)] * (1 - fx) + g[np.ix_(yi + 1, xi + 1)] * fx) * fy); tot += amp; amp *= 0.5
    return o / tot
HEI = {}
def save(name, f, depth, small=None, wrap="x", wear=1.0, q=88, two=True, chips=1.0):
    """depth: relief height in px of the picture"""
    H = f.H.copy(); w, h = f.w, f.h; n1 = fbm(w, h, 180, 3); n2 = fbm(w, h, 26, 5, 3); n3 = fbm(w, h, 7, 9, 2)
    H = blur(H, 1.0, wrap) * 1.0; H += 0.012 * (n2 - 0.5) + 0.010 * (n3 - 0.5)     # tool marks and pores
    Z = H * depth; gx = (np.roll(Z, -1, 1) - np.roll(Z, 1, 1)) / 2; gy = np.zeros_like(Z); gy[1:-1] = (Z[2:] - Z[:-2]) / 2
    if wrap is True: gy = (np.roll(Z, -1, 0) - np.roll(Z, 1, 0)) / 2
    N = np.dstack([-gx, gy, np.ones_like(Z)]); N /= np.linalg.norm(N, axis=2, keepdims=True); Image.fromarray(((N * 0.5 + 0.5) * 255).round().clip(0, 255).astype(np.uint8)).save(OUT + name + "_n.jpg", quality=94, subsampling=0)
    big, mid = blur(H, h * 0.030, wrap), blur(H, h * 0.010, wrap); cav = np.clip(1.0 + 1.5 * (H - big) * 0.9 + 1.1 * np.minimum(0, H - mid) - 0.10, 0.0, 1.0); cav = np.clip(0.30 + 0.72 * cav ** 1.35, 0, 1); hi = np.clip((H - big) * 2.4, 0, 1)
    dirt = np.array([0.36, 0.25, 0.15]); C = dirt + (1 - dirt) * cav[..., None]; C = C * (0.93 + 0.12 * (n1[..., None] - 0.5) * 2 * 0.6 + 0.07 * hi[..., None]); Image.fromarray((np.clip(C, 0, 1) * 255).astype(np.uint8)).save(OUT + name + "_c.jpg", quality=q)
    # two-tone: ivory ground, gilded relief with red bole where the leaf is rubbed off on the high edges
    m = np.clip(blur(f.M, 1.2, wrap) * 1.6 - 0.3, 0, 1); rub = np.clip((hi * 1.3 + (n2 - 0.5) * 1.5 + (n3 - 0.5) * 1.0 + (n1 - 0.5) * 1.2 - 0.98) * 1.9 * wear, 0, 0.62) * m
    if two:
        iv = np.array([0.875, 0.825, 0.725]); go = np.array([0.90, 0.66, 0.30]) ; bo = np.array([0.50, 0.21, 0.10]); gold = go * (1 - rub[..., None]) + bo * rub[..., None]
        A = (iv * (0.90 + 0.16 * n1[..., None])) * (1 - m[..., None]) + gold * m[..., None]; A = A * (dirt * 0.8 + (1 - dirt * 0.8) * cav[..., None]); Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(OUT + name + "_iv.jpg", quality=q)
        gr = np.array([0.035, 0.115, 0.080]); A = (gr * (0.80 + 0.45 * n1[..., None])) * (1 - m[..., None]) + gold * m[..., None]; A = A * (0.25 + 0.75 * cav[..., None]); Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).save(OUT + name + "_gr.jpg", quality=q)
        orm = np.dstack([np.clip(cav, 0, 1), np.clip(0.42 + 0.25 * (1 - m) + 0.30 * rub + 0.22 * (n2 - 0.5) + 0.25 * (1 - cav), 0.12, 1), m * (1 - 0.85 * rub)]); Image.fromarray((orm * 255).astype(np.uint8)).save(OUT + name + "_orm.jpg", quality=q, subsampling=0)
    if small:
        sw, sh = small; S = np.asarray(Image.fromarray(np.clip(H / max(1e-6, H.max()) * 255, 0, 255).astype(np.uint8)).resize((sw, sh), Image.BOX)); HEI[name] = {"w": sw, "h": sh, "d": base64.b64encode(S.tobytes()).decode()}
    print(name, w, h, "max", round(float(H.max()), 2))
# ── 1. the frieze: acanthus scrolls between film reels in laurel (3 : 1, mirrored about the middle) ─────────────────────────────────────────
def frieze():
    W, Hh = 2400, 800; f = F(W, Hh); s = 1.0
    def scroll(sx, x0):
        X = lambda x: x0 + sx * x; A = lambda a: a if sx > 0 else pi - a
        # main volute
        pts, a, r = spiral(X(560), 430, 300, 58, A(pi * 1.02), 1.55 * sx, 150); f.line(pts, lambda t: 30 - 14 * t, lambda t: 0.72 + 0.12 * t, groove=0.30)
        for t, side, L in [(0.04, 1, 190), (0.14, 1, 215), (0.24, 1, 220), (0.35, 1, 205), (0.47, 1, 175), (0.60, 1, 140), (0.72, 1, 104)]:
            i = int(t * 149); ta = a[i] + (pi / 2) * sx; f.acanthus(pts[i][0], pts[i][1], ta - sx * 0.62, L, bend=sx * 1.25, h=0.86, n=4)
        for t, L in [(0.10, 130), (0.30, 118), (0.52, 92)]:
            i = int(t * 149); ta = a[i] + (pi / 2) * sx; f.acanthus(pts[i][0], pts[i][1], ta + sx * 0.55, L, bend=-sx * 0.9, h=0.74, n=3)
        rosette(f, X(560), 430, 96, 1.0, 7)
        # the stem down to the centre palmette, a small counter-volute and tendrils
        q2, a2, r2 = spiral(X(905), 560, 150, 26, A(pi * 0.98), -1.45 * sx, 90); f.line(q2, lambda t: 20 - 9 * t, 0.74, groove=0.25); f.dome(X(905), 560, 30, h=0.95)
        for t, L in [(0.10, 120), (0.32, 112), (0.55, 84)]:
            i = int(t * 89); ta = a2[i] - (pi / 2) * sx; f.acanthus(q2[i][0], q2[i][1], ta + sx * 0.6, L, bend=-sx * 1.1, h=0.8, n=3)
        f.line(smooth([(X(262), 505), (X(300), 640), (X(420), 742), (X(600), 760), (X(760), 700), (X(830), 610)]), lambda t: 22 - 6 * abs(t - 0.5), 0.70, groove=0.25)
        f.acanthus(X(300), 660, A(pi * 0.78), 150, bend=-sx * 0.8, h=0.8, n=3); f.acanthus(X(640), 758, A(-0.35), 175, bend=-sx * 0.9, h=0.84, n=4)
        f.acanthus(X(940), 420, A(-pi * 0.60), 210, bend=sx * 0.9, h=0.84, n=4); f.acanthus(X(1010), 470, A(-pi * 0.42), 200, bend=sx * 0.6, h=0.80, n=4)
        for x, y, R in [(1000, 215, 20), (1035, 160, 15), (1056, 115, 11), (700, 70, 14), (735, 95, 18), (330, 90, 17), (300, 125, 13)]: f.dome(X(x), y, R, h=0.72)
        f.line([(X(960), 470), (X(1020), 330), (X(1000), 215)], 8, 0.5)
    scroll(1, 0); scroll(-1, W)
    # palmette in the middle
    for k, L in [(0, 430), (1, 390), (-1, 390), (2, 320), (-2, 320), (3, 240), (-3, 240)]: f.petal(W / 2, 640, -pi / 2 + k * 0.30, L, 46 - 4 * abs(k), 0.95 - 0.05 * abs(k), curl=0.10 * np.sign(k), veins=5)
    for sg in (-1, 1): p3, a3, _ = spiral(W / 2 + sg * 86, 668, 66, 14, pi if sg > 0 else 0.0, -sg * 1.2, 60); f.line(p3, lambda t: 17 - 7 * t, 0.9); f.dome(W / 2 + sg * 86, 668, 18, h=1.0)
    f.dome(W / 2, 650, 40, 52, h=1.05)
    # the film reel in a laurel wreath at the seam
    cx, cy = 0, 400
    for i in range(26):
        an = pi / 2 + (i + 0.6) / 26 * pi
        for sg in (-1, 1): aa = pi / 2 + sg * (an - pi / 2); px, py = cx + 268 * np.cos(aa), cy + 268 * np.sin(aa); tg = aa + sg * pi / 2; f.petal(px, py, tg + sg * 0.50, 92, 21, 0.80, groove=0.3); f.petal(px, py, tg - sg * 0.50, 92, 21, 0.86, groove=0.3)
        if i % 3 == 1:
            for sg in (-1, 1): aa = pi / 2 + sg * (an - pi / 2); f.dome(cx + 300 * np.cos(aa), cy + 300 * np.sin(aa), 13, h=0.95)
    f.line([(cx - 60, cy + 330), (cx - 24, cy + 268), (cx + 24, cy + 268), (cx + 60, cy + 330)], 15, 0.9); f.dome(cx, cy + 268, 30, h=1.0)
    q = f.win(cx, cy, 216); X, Y, ix, iy = q; R = np.hypot(X, Y); z = np.where(R < 212, 0.62, 0.0)
    for k in range(5): a5 = -pi / 2 + k * 2 * pi / 5; hx, hy = X - 122 * np.cos(a5), Y - 122 * np.sin(a5); d5 = np.hypot(hx, hy); z = np.where(d5 < 50, 0.10, z)
    f.put(ix, iy, z); f.ring(cx, cy, 200, 16, 0.95); f.ring(cx, cy, 182, 6, 0.8)
    for k in range(5): a5 = -pi / 2 + k * 2 * pi / 5; f.ring(cx + 122 * np.cos(a5), cy + 122 * np.sin(a5), 54, 9, 0.86)
    f.ring(cx, cy, 44, 10, 0.9); f.dome(cx, cy, 24, h=0.95)
    for k in range(10): a5 = k * 2 * pi / 10; f.dome(cx + 44 * np.cos(a5), cy + 44 * np.sin(a5), 6, h=1.0)
    return f
# ── 2. egg and dart ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
def egg():
    f = F(512, 512); c = 256
    q = f.win(c, 215, 250); X, Y, ix, iy = q
    for rx, ry, h0, w in [(214, 262, 0.62, 0.15), (166, 214, 0.50, 0.13)]:
        d = np.sqrt((X / rx) ** 2 + (Y / ry) ** 2); f.put(ix, iy, np.where(np.abs(d - 0.93) < w, h0 * np.sqrt(np.maximum(0, 1 - ((d - 0.93) / w) ** 2)), 0))
    f.dome(c, 205, 122, 178, h=1.05)
    for x in (0,): f.petal(x, 60, pi / 2, 420, 44, 0.86, groove=0.30); f.petal(x, 300, pi / 2 + 0.55, 130, 20, 0.7); f.petal(x, 300, pi / 2 - 0.55, 130, 20, 0.7); f.dome(x, 60, 34, h=0.8)
    f.bar(12, 20, 0.85); f.bar(500, 14, 0.8); return f
# ── 3. bead and reel · 4. upright leaves · 5. rosette panel · 6. guilloche band ─────────────────────────────────────────────────────────────
def bead():
    f = F(512, 192); f.dome(190, 96, 104, 72, h=1.0)
    for x in (340, 400, 460): f.dome(x, 96, 24, 70, h=0.85)
    f.bar(6, 12, 0.6); f.bar(186, 12, 0.6); return f
def leaf():
    f = F(512, 640)
    f.acanthus(0, 636, -pi / 2, 520, h=0.70, n=6, wid=0.42); f.acanthus(256, 640, -pi / 2, 640, h=0.98, n=7, wid=0.40); f.bar(628, 16, 0.95); return f
def panel():
    n = 1024; f = F(n, n, False); rosette(f, 512, 512, 330, 1.0, 8)
    for i in range(48): a = i * 2 * pi / 48; f.dome(512 + 372 * np.cos(a), 512 + 372 * np.sin(a), 19, h=0.6)
    for sx in (-1, 1):
        for sy in (-1, 1): a = np.arctan2(-sy, -sx); f.acanthus(512 + sx * 420, 512 + sy * 420, a, 200, h=0.85, n=5, wid=0.55)
    for k, w, h in [(18, 16, 0.95), (52, 10, 0.75)]:
        for p in ([(k, k), (n - k, k)], [(n - k, k), (n - k, n - k)], [(n - k, n - k), (k, n - k)], [(k, n - k), (k, k)]): f.line(p, w, h)
    return f
def guil():
    f = F(1024, 256); t = np.linspace(0, 1, 90)
    for ph in (0, 1):
        pts = [(1100 * u - 38, 128 + 66 * np.sin((1100 * u - 38) / 1024 * 4 * pi + ph * pi)) for u in t]
        for o in (-13, 13): f.line([(x, y + o) for x, y in pts], 13, 0.72)
    for k in range(5): f.dome(k * 256 - 0, 128, 27, h=1.0); f.ring(k * 256, 128, 37, 6, 0.5)
    for y in (14, 242): f.bar(y, 12, 0.9)
    return f
# ── 7. popcorn seen through glass: burst kernels, each a clump of lobes over a hull, packed on a wrapped tile ──────────────────────────────
def popcorn():
    n = 2048; r = np.random.RandomState(11); H = np.zeros((n, n), np.float32); ID = np.zeros((n, n), np.float32); LB = np.zeros((n, n), np.float32); step = 100; pts = []; nn = n // step
    for lay in range(3):
        for j in range(nn):
            for i in range(nn): pts.append(((i + 0.5 * (j % 2) + 0.33 * lay + r.rand() * 0.62) * n / nn, (j + 0.4 * lay + r.rand() * 0.62) * n / nn, lay * 30 + r.rand() * 34, r.rand()))
    wx, wy, wz = [fbm(n, n, 58, k, 3) * 2 - 1 for k in (21, 22, 23)]; w2, w3 = [fbm(n, n, 19, k, 2) * 2 - 1 for k in (31, 32)]; CR = np.zeros((n, n), np.float32)
    for (x, y, z0, c) in pts:
        k = r.randint(5, 9); R = step * (0.60 + 0.20 * r.rand()); a0 = r.rand() * 6.28; m0 = int(R * 1.45); X, Y = np.meshgrid(np.arange(int(x) - m0, int(x) + m0 + 1), np.arange(int(y) - m0, int(y) + m0 + 1)); ix, iy = X % n, Y % n
        px = X - x + R * (0.55 * wx[iy, ix] + 0.22 * w2[iy, ix]); py = Y - y + R * (0.55 * wy[iy, ix] + 0.22 * w3[iy, ix]); L = [(0, 0, 0, R * 0.66)]
        for q in range(k): a = a0 + 6.28 * (q + 0.5 * r.rand()) / k; d = R * (0.52 + 0.22 * r.rand()); L.append((d * np.cos(a), d * np.sin(a), R * (0.42 * r.rand() - 0.22), R * (0.26 + 0.24 * r.rand())))
        for q in range(4): a = r.rand() * 6.28; d = R * 0.42 * r.rand(); L.append((d * np.cos(a), d * np.sin(a), R * (0.34 + 0.16 * r.rand()), R * (0.20 + 0.16 * r.rand())))
        S = np.zeros(X.shape, np.float32); top = np.full(X.shape, -1e9, np.float32); sec = np.full(X.shape, -1e9, np.float32); any_ = np.zeros(X.shape, bool); kk = R * 0.055
        for lx, ly, lz, lr in L:
            d = 1 - ((px - lx) ** 2 + (py - ly) ** 2) / (lr * lr); m = d > 0; any_ |= m; Z = np.where(m, lz + lr * 0.95 * np.sqrt(np.maximum(d, 0)), -1e3); S += np.where(m, np.exp(np.clip(Z / kk, -40, 40)), 0); sec = np.where(Z > top, top, np.maximum(sec, Z)); top = np.maximum(top, Z)
        Z = z0 + kk * np.log(np.maximum(S, 1e-9)); m = any_ & (Z > H[iy, ix]); H[iy[m], ix[m]] = Z[m]; ID[iy[m], ix[m]] = c; cr = np.clip(1 - (top - sec) / (R * 0.12), 0, 1); CR[iy[m], ix[m]] = cr[m]; hs = (r.rand() < 0.40); hx, hy = R * 0.5 * (r.rand() - 0.5), R * 0.5 * (r.rand() - 0.5); LB[iy[m], ix[m]] = np.where(hs & (np.hypot(px - hx, py - hy) < R * 0.17), 2.0, 0.5)[m]
    H -= H.min(); nz = fbm(n, n, 34, 4, 4); H2 = blur(H, 1.8, True) + 10.0 * (nz - 0.5) + 2.2 * w2; gx = (np.roll(H2, -1, 1) - np.roll(H2, 1, 1)) / 2; gy = (np.roll(H2, -1, 0) - np.roll(H2, 1, 0)) / 2
    N = np.dstack([-gx * 0.9, gy * 0.9, np.ones_like(gx)]); N /= np.linalg.norm(N, axis=2, keepdims=True); Image.fromarray(((N * 0.5 + 0.5) * 255).astype(np.uint8)).save(OUT + "corn_n.jpg", quality=90, subsampling=0)
    b1, b2 = blur(H, 34, True), blur(H, 12, True); ao = np.clip(0.86 + (H - b1) / 85.0 * 0.70 + np.minimum(0, H - b2) / 40.0 * 0.8, 0.0, 1.0); depth = np.clip((H - 20) / 85, 0, 1)
    cream, butter, toast = np.array([1.0, 0.945, 0.78]), np.array([1.0, 0.77, 0.33]), np.array([0.50, 0.21, 0.05]); lb = np.minimum(LB, 1); t = np.clip((ID - 0.40) * 0.8 + 0.55 * CR + (nz - 0.5) * 1.6, 0, 1)[..., None]; C = cream * (1 - t) + butter * t; k = np.clip((1 - ao) * 1.0 - 0.45 + blur((LB > 1.5) * 1.0, 3, True) * 0.9 + 0.14 * CR, 0, 0.85)[..., None]; C = C * (1 - k) + toast * k; C = C * (0.10 + 0.90 * ao[..., None] ** 1.5) * (0.35 + 0.65 * depth[..., None]); Image.fromarray((np.clip(C, 0, 1) * 255).astype(np.uint8)).save(OUT + "corn_c.jpg", quality=88)
    print("corn")
want = sys.argv[1:] or ["frieze", "egg", "bead", "leaf", "panel", "guil", "corn"]
if "frieze" in want: save("frieze", frieze(), 34, (384, 128))
if "egg" in want: save("egg", egg(), 46, (48, 40))
if "bead" in want: save("bead", bead(), 34, (48, 16), two=False)
if "leaf" in want: save("leaf", leaf(), 40, (72, 90))
if "panel" in want: save("panel", panel(), 40, (128, 128), wrap=False)
if "guil" in want: save("guil", guil(), 22, (160, 40), two=False)
if "corn" in want: popcorn()
if HEI and len(want) >= 6: open("src/w3d/g50_heights.ts", "w").write("// made by scratchpad/g50_relief.py: small height fields (0-255, row 0 = top) for real relief geometry\nexport const HEI: any = " + json.dumps(HEI) + ";\n")
