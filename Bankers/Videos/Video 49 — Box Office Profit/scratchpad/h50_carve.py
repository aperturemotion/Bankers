# V49 build 2, builder H, offline: the carved BUDGET door. Every ornament is a sampled surface (acanthus leaf, scroll, laurel, reel, bead, egg and dart) splatted
# into one height field in millimetres; from the height field come the normal map, the occlusion and wear in the colour, the roughness, and a coarse height grid for the mesh.
#   PYTHONPATH=<numpy scipy opencv> python3 scratchpad/h50_carve.py [door casing wains wainn damask lock kick mould]      wood: Poly Haven walnut_veneer 2k (CC0) in out/dl
import numpy as np, cv2, sys, os
from scipy.ndimage import gaussian_filter as gf
R = np.random.default_rng(49); OUT = "public/tex/h50/"; PV = "out/carve/"
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

class Rel:
    def __init__(s, w, h, pm): s.w, s.h, s.pm = w, h, pm; s.W, s.Hh = int(round(w * pm)), int(round(h * pm)); s.H = np.zeros((s.Hh, s.W), np.float32); s.car = np.zeros((s.Hh, s.W), np.float32); X = (np.arange(s.W) + .5) / pm; Y = h - (np.arange(s.Hh) + .5) / pm; s.X, s.Y = np.meshgrid(X, Y)
    def splat(s, x, y, z, g=0.0):   # z above the ground g, keeps the higher
        i = ((s.h - y) * s.pm).astype(int).ravel(); j = (x * s.pm).astype(int).ravel(); z = (z + g).astype(np.float32).ravel(); ok = (i >= 0) & (i < s.Hh) & (j >= 0) & (j < s.W); k = i[ok] * s.W + j[ok]
        np.maximum.at(s.H.reshape(-1), k, z[ok]); s.car.reshape(-1)[k] = 1
    def bez(s, P, n=60):  # smooth curve through points (Catmull-Rom)
        P = np.array(P, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); o = []
        for i in range(len(P) - 1):
            t = np.linspace(0, 1, n, endpoint=False)[:, None]; a, b, c, d = Q[i:i + 4]; o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
        return np.vstack(o + [P[-1:]])
    def _fr(s, C, n):     # n even samples of a polyline: point and left normal
        d = np.r_[0, np.cumsum(np.hypot(*np.diff(C, axis=0).T))]; u = np.linspace(0, d[-1], n); x, y = np.interp(u, d, C[:, 0]), np.interp(u, d, C[:, 1]); tx, ty = np.gradient(x), np.gradient(y); l = np.hypot(tx, ty) + 1e-9; return x, y, -ty / l, tx / l, d[-1]
    def surf(s, C, wf, zf, wmax, g=0):   # sweep: half width wf(s,t), height zf(s,t)
        L = np.hypot(*np.diff(C, axis=0).T).sum(); n, m = int(max(40, L * s.pm * 2.6)), int(max(24, 2 * wmax * s.pm * 2.4)); x, y, nx, ny, _ = s._fr(C, n); S, T = np.meshgrid(np.linspace(0, 1, n), np.linspace(-1, 1, m), indexing="ij"); w = wf(S, T) * T
        s.splat(x[:, None] + nx[:, None] * w, y[:, None] + ny[:, None] * w, zf(S, T), g)
    def stem(s, C, r0, r1, H, g=0): s.surf(C, lambda S, T: r0 + (r1 - r0) * S, lambda S, T: H * (.35 + .65 * np.sqrt(np.clip(1 - T * T, 0, 1))) - H * .22 * np.exp(-(T / .16) ** 2), max(r0, r1), g)
    def acan(s, C, W, H, n=5, g=0, curl=.55, belly=.42):   # an acanthus leaf along C
        def ph(S, T): e = S * n - .75 * np.abs(T) ** 1.2 + 40; return e - np.floor(e)
        env = lambda S: np.clip(np.sin(np.pi * np.clip(S, 0, 1) ** .72), 0, 1) ** .62 * (1 - .25 * S) + .10
        def wf(S, T): p = ph(S, np.ones_like(T)); return W * env(S) * (.62 + .38 * np.sin(np.pi * p) ** .8)
        def zf(S, T): a = np.abs(T); p = ph(S, T); f = np.sin(np.pi * p) ** .7; return H * (belly + (1 - belly) * (1 - a ** 2) * (.55 + .45 * np.sin(np.pi * S)) * .8 + .26 * (f - .5) * a ** .55 + .16 * np.exp(-(T / .09) ** 2) - .10 * np.exp(-((a - .16) / .06) ** 2) + curl * sst(.72, 1, S) * (1 - a ** 2) - .35 * a ** 4)
        s.surf(C, wf, zf, W, g)
    def lau(s, C, W, H, g=0): s.surf(C, lambda S, T: W * np.sin(np.pi * np.clip(S * .97 + .03, 0, 1) ** .8) ** .85 + .3, lambda S, T: H * (.42 + .58 * (1 - np.abs(T) ** 1.5) - .34 * np.exp(-(T / .1) ** 2) + .10 * np.sin(np.pi * S)), W, g)
    def ball(s, x, y, r, H, g=0): n = int(max(12, r * s.pm * 5)); a, b = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, n)); q = a * a + b * b <= 1; s.splat(x + a[q] * r, y + b[q] * r, H * (.3 + .7 * np.sqrt(np.clip(1 - a[q] ** 2 - b[q] ** 2, 0, 1))), g)
    def fld(s, x, y, r, fn):   # replace a patch by fn(dx, dy, rad) (nan = keep)
        q = (np.abs(s.X - x) <= r) & (np.abs(s.Y - y) <= r); i, j = np.where(q.any(1))[0], np.where(q.any(0))[0]
        if not len(i) or not len(j): return
        sl = (slice(i[0], i[-1] + 1), slice(j[0], j[-1] + 1)); dx, dy = s.X[sl] - x, s.Y[sl] - y; v = fn(dx, dy, np.hypot(dx, dy)); k = ~np.isnan(v); s.H[sl][k] = v[k]; s.car[sl][k] = 1
    def reel(s, x, y, Rr, H, g=0, holes=5, rot=0):   # a film reel: wound film edge, flange with holes, hub with keyway
        def fn(dx, dy, r):
            u = r / Rr; a = np.arctan2(dy, dx) - rot; z = np.where(u < 1, g + H * .60, np.nan); z = np.where((u > .90) & (u < 1), g + H * (.60 + .40 * np.sqrt(np.clip(1 - ((u - .95) / .05) ** 2, 0, 1))), z); z = np.where((u > .84) & (u <= .90), g + H * .52, z)
            k = np.round(a / (2 * np.pi / holes)) * (2 * np.pi / holes) + rot; hx, hy = Rr * .55 * np.cos(k), Rr * .55 * np.sin(k); d = np.hypot(dx - hx, dy - hy) / (Rr * .235)
            film = g + H * (.20 + .035 * np.sin(r * 5.2)); z = np.where(d < 1, film, z); z = np.where((d >= 1) & (d < 1.20), g + H * (.60 + .22 * np.sin(np.pi * (d - 1) / .2)), z)
            z = np.where(u < .235, g + H * (.68 + .30 * np.sqrt(np.clip(1 - (u / .235) ** 2, 0, 1))), z); z = np.where(u < .085, g + H * .1, z); z = np.where((np.abs(dy * np.cos(rot) - dx * np.sin(rot)) < Rr * .022) & (u < .15), g + H * .1, z); return z
        s.fld(x, y, Rr * 1.02, fn)
    def branch(s, C, n, L, W, H, g=0, berries=True, r=1.6):   # a laurel branch: leaves in pairs along C, berries between
        s.stem(C, r, r * .5, H * .7, g); x, y, nx, ny, _ = s._fr(C, 400)
        for i in range(n):
            k = int(399 * (i + .35) / n); tx, ty = ny[k], -nx[k]; sc = 1 - .35 * i / n
            for sg in (-1, 1): a = .62 + .08 * np.sin(i * 2.1 + sg); p = np.array([x[k], y[k]]); d = np.array([tx * np.cos(a) + sg * nx[k] * np.sin(a), ty * np.cos(a) + sg * ny[k] * np.sin(a)]); q = np.array([tx, ty]); s.lau(s.bez([p, p + d * L * sc * .5, p + d * L * sc * .86 + q * L * sc * .16]), W * sc, H, g)
            if berries and i % 2 == 0: 
                for sg in (-1, 1): s.ball(x[k] + tx * L * .10 + sg * nx[k] * L * .55, y[k] + ty * L * .10 + sg * ny[k] * L * .55, 2.1, H * .9, g)
        k = 399; tx, ty = ny[k], -nx[k]; p = np.array([x[k], y[k]]); s.lau(np.array([p, p + np.array([tx, ty]) * L * .75]), W * .8, H, g)
    def scroll(s, cx, cy, Rr, a0, turns, dirn, H, g=0, r=3.4, leaves=5, lead=None, ros=True):   # a spiral of the vine with leaves off its back, a rosette in its eye
        u = np.linspace(0, 1, 260); a = a0 + dirn * 2 * np.pi * turns * u; q = Rr * (1 - .80 * u ** .85); C = np.c_[cx + q * np.cos(a), cy + q * np.sin(a)]
        if lead is not None: C = np.vstack([s.bez([*lead, C[0], C[8]])[:-20], C[1:]])
        s.stem(C, r, r * .55, H * .85, g); x, y, nx, ny, L = s._fr(C, 500); m = len(lead) if lead is not None else 0
        for i in range(leaves):
            k = int(500 * (.05 + .62 * i / max(1, leaves - 1))); tx, ty = ny[k], -nx[k]; o = -dirn; ll = Rr * (.95 - .10 * i); p = np.array([x[k], y[k]]); T = np.array([tx, ty]); N = np.array([nx[k], ny[k]]) * o
            s.acan(s.bez([p - T * 2, p + T * ll * .42 + N * ll * .16, p + T * ll * .70 + N * ll * .42, p + T * ll * .66 + N * ll * .66]), Rr * .34, H, 5, g)
        if ros: s.ros(cx, cy, Rr * .33, H * 1.05, 6, g)
    def ros(s, x, y, r, H, n=6, g=0, rot=.3):
        for lay, (k, h) in enumerate([(1, .75), (.66, 1.0)]):
            for i in range(n): a = rot + (i + .5 * lay) * 2 * np.pi / n; d = np.array([np.cos(a), np.sin(a)]); s.surf(np.array([[x, y], [x + d[0] * r * k, y + d[1] * r * k]]), lambda S, T: r * k * .42 * np.sin(np.pi * np.clip(S * .8 + .12, 0, 1)) ** .8, lambda S, T: H * h * (.45 + .4 * S + .15 * (1 - T * T) - .22 * np.exp(-(T / .15) ** 2)), r * .42, g)
        s.ball(x, y, r * .24, H * 1.15, g)
    def eggs(s, x0, x1, yc, hh, H, pitch, g=0, vert=False, xc=None):   # egg and dart along x (or along y)
        n = max(1, int(round((x1 - x0) / pitch))); p = (x1 - x0) / n; U, V = (s.Y, s.X) if vert else (s.X, s.Y); q = (U > x0) & (U < x1) & (np.abs(V - yc) < hh / 2); u = ((U - x0) / p) % 1 - .5; v = (V - yc) / (hh / 2) * (-1 if vert and yc > s.w / 2 else 1)
        e = np.hypot(u / .30, (v - .12) / .80); z = np.where(e < 1, .35 + .65 * np.sqrt(np.clip(1 - e * e, 0, 1)), 0); ring = np.exp(-((e - 1.30) / .13) ** 2) * .62; du = np.abs(np.abs(u) - .5); dart = np.where((du < .055 * (1.2 - v)) & (v < .85), .75 * (1 - du / (.055 * (1.2 - v) + 1e-6)), 0); z = np.maximum.reduce([z, np.where(v > -1, ring, 0), dart]); s.H[q] = np.maximum(s.H[q], g + H * z[q]); s.car[q] = 1
    def beads(s, x0, x1, c, r, H, g=0, vert=False, reelk=True):   # bead and reel: a long bead, two thin discs
        n = max(1, int(round((x1 - x0) / (r * 3.7 if reelk else r * 2.25)))); p = (x1 - x0) / n; U, V = (s.Y, s.X) if vert else (s.X, s.Y); q = (U > x0) & (U < x1) & (np.abs(V - c) < r * 1.05); u = (((U - x0) / p) % 1 - .5) * p; v = V - c
        z = np.sqrt(np.clip(1 - (u / r) ** 2 - (v / r) ** 2, 0, 1)); 
        if reelk: 
            for o in (-.36, .36): w = np.abs(u - o * p + np.where(u * o < 0, p * np.sign(-o) * 0, 0)); z = np.maximum(z, np.where(w < r * .17, np.sqrt(np.clip(1 - (v / (r * .95)) ** 2, 0, 1)) * .9 * np.sqrt(np.clip(1 - (w / (r * .19)) ** 2, 0, 1)), 0))
            w = np.abs(np.abs(u) - p / 2); z = np.maximum(z, np.where(w < r * .10, np.sqrt(np.clip(1 - (v / (r * .7)) ** 2, 0, 1)) * .6, 0))
        s.H[q] = np.maximum(s.H[q], g + H * z[q])
    def rect(s, x0, y0, x1, y1, prof):   # prof(d) → height over d = distance inward from the rectangle's edge (nan = leave)
        q = (s.X > x0) & (s.X < x1) & (s.Y > y0) & (s.Y < y1); d = np.minimum.reduce([s.X - x0, x1 - s.X, s.Y - y0, y1 - s.Y]); v = prof(d); k = q & ~np.isnan(v); s.H[k] = v[k]

def pl(xs, ys): return lambda d: np.interp(d, xs, ys, right=np.nan)
def noise(sh, sc, seed=0):   # smooth noise −1…1 with feature size sc px (sy, sx)
    r = np.random.default_rng(seed); sy, sx = sc if isinstance(sc, tuple) else (sc, sc); a = r.standard_normal((int(sh[0] / sy) + 4, int(sh[1] / sx) + 4)).astype(np.float32); o = cv2.resize(a, (sh[1] + int(3 * sx), sh[0] + int(3 * sy)), interpolation=cv2.INTER_CUBIC)[int(sy):int(sy) + sh[0], int(sx):int(sx) + sh[1]]; return np.clip(o / 2, -1, 1)
_w = None
def wood(h, w, seed, vert=True, pxmm=2.38, tile=900.0):   # a board cut out of the veneer photo at true size
    global _w
    if _w is None: a = cv2.imread("out/dl/wal_diff.jpg")[:, :, ::-1].astype(np.float32) / 255; b = cv2.imread("out/dl/wal_rough.jpg", 0).astype(np.float32) / 255; _w = np.dstack([a, b])
    k = pxmm * tile / 2048; A = cv2.resize(_w, None, fx=k, fy=k, interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC); H, W = (h, w) if vert else (w, h); r = np.random.default_rng(seed); oy, ox = r.integers(0, A.shape[0]), r.integers(0, A.shape[1])
    P = np.take(np.take(A, (np.arange(H) + oy) % A.shape[0], 0), (np.arange(W) + ox) % A.shape[1], 1)
    if r.random() < .5: P = P[:, ::-1]
    return P if vert else np.rot90(P).copy()

def occl(H, pm):   # cavity 0…1 (1 = open), convexity
    c = np.zeros_like(H); 
    for sg, k in [(.7, .30), (2, .34), (5, .30), (12, .20)]: b = gf(H, sg * pm); c += k * np.clip((b - H) / (sg * .62), 0, 1.6)
    e = np.clip((H - gf(H, 1.0 * pm)) / .55, 0, 1); return np.clip(1 - c, 0, 1), e
def shade_dir(H, pm, d=(-.62, .78), slope=.55, L=26):   # soft shadow of the raking light: how far something toward the lamp rises above the line of light
    s = np.zeros_like(H); 
    for i in range(1, 22): t = L * (i / 21) ** 1.4; ox, oy = d[0] * t * pm, -d[1] * t * pm; M = np.float32([[1, 0, -ox], [0, 1, -oy]]); s = np.maximum(s, cv2.warpAffine(H, M, (H.shape[1], H.shape[0]), borderMode=cv2.BORDER_REPLICATE) - H - slope * t)
    return 1 - np.clip(s / 2.2, 0, 1)
def normal(H, pm, extra=None, k=1.0):
    Z = H if extra is None else H + extra; gy, gx = np.gradient(Z, 1 / pm); n = np.dstack([-gx * k, gy * k, np.ones_like(Z)]); n /= np.linalg.norm(n, axis=2, keepdims=True); return n
save = lambda n, a, q=90: cv2.imwrite(OUT + n, (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)[:, :, ::-1] if a.ndim == 3 else (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, q])
def grid(name, H, pm, step):   # the mesh's own heights, tenth-millimetre… stored as int16 in 1/100 mm
    n, m = int(round(H.shape[0] / pm / step)) + 1, int(round(H.shape[1] / pm / step)) + 1; B = gf(H, step * pm * .33); yy = np.clip(np.linspace(0, H.shape[0] - 1, n).round().astype(int), 0, H.shape[0] - 1); xx = np.clip(np.linspace(0, H.shape[1] - 1, m).round().astype(int), 0, H.shape[1] - 1); g = (B[np.ix_(yy, xx)] * 100).round().astype("<i2"); GR[name] = [n, m]; open(OUT + name + ".i16", "wb").write(g.tobytes())
GR = {}
def finish(name, r, col, rough, step=3.0, tone=(1, 1, 1), wear=None, seed=1, dust=.5, dirsh=.5, gridit=True, fine=None, crop=None):
    H, pm = r.H, r.pm; cav, edge = occl(H, pm); sh = shade_dir(H, pm); nz = noise(H.shape, 26 * pm, seed) * .5 + noise(H.shape, 7 * pm, seed + 1) * .3 + noise(H.shape, 1.2 * pm, seed + 2) * .2
    w = np.clip(edge * (.75 + .9 * nz), 0, 1) * .55; w = np.maximum(w, wear) if wear is not None else w
    gm = gf(col.mean(2), 9 * pm); c = np.clip(col * (np.clip(col.mean(2) / gm, .4, 1.8) ** 1.5)[..., None], 0, 1) * np.array(tone); lum = c.mean(2, keepdims=True); raw = np.clip(lum * np.array([1.9, 1.32, .86]), 0, 1); c = c * (1 - .72 * w[..., None]) + raw * (.72 * w[..., None])
    c *= (.20 + .80 * cav[..., None] ** 1.35) * (1 - dirsh + dirsh * (.35 + .65 * sh[..., None])); c *= (1 + .06 * nz[..., None])
    du = np.clip((1 - cav) * 1.3 - .15, 0, 1) * np.clip(.5 + nz, 0, 1) * dust; c = c * (1 - .35 * du[..., None]) + np.array([.30, .27, .23]) * .35 * du[..., None]
    ro = np.clip(rough + .26 * w + .38 * (1 - cav) + .10 * nz, .12, 1); n = normal(H, pm, fine)
    if crop: y0, y1, x0, x1 = crop; c, n, ro, H = c[y0:y1, x0:x1], n[y0:y1, x0:x1], ro[y0:y1, x0:x1], H[y0:y1, x0:x1]
    save(name + "_diff.jpg", c, 90); save(name + "_nor.jpg", n * .5 + .5, 92); save(name + "_rough.jpg", ro, 86)
    if gridit: grid(name, H, pm, step)
    # a quick look: raking lamp from the upper left, a weak fill, a shine
    L = np.array([-.52, .55, .66]); L /= np.linalg.norm(L); hv = L + np.array([0, 0, 1]); hv /= np.linalg.norm(hv); d = np.clip((n * L).sum(2), 0, 1); sp = np.clip((n * hv).sum(2), 0, 1) ** (6 / ro ** 2) * (1 - ro) * .9; pv = (np.clip(c, 0, 1) ** 2.2 * (2.6 * d + .35)[..., None] + sp[..., None] * .45); pv = np.clip(pv, 0, 1) ** (1 / 2.2); cv2.imwrite(PV + name + ".png", (pv * 255).astype(np.uint8)[:, :, ::-1]); print(name, H.shape, "h", round(float(H.min()), 1), round(float(H.max()), 1), GR.get(name))
MAH = np.array([.60, .435, .345])

def door():
    pm = 2048 / 860; r = Rel(860, 1536, pm); y0 = 24.0; H, X, Y = r.H, r.X, r.Y + y0; oldY = r.Y; r.Y = Y; r.y0 = y0   # Y in door millimetres from the floor
    sp = r.splat; r.splat = lambda x, y, z, g=0.0: sp(x, y - y0, z, g)
    cx = lambda x: x + 430.0
    # ── the two lower panels: x ±50…±270, y 236…830
    for sg in (-1, 1):
        a, b = (cx(-270), cx(-50)) if sg < 0 else (cx(50), cx(270)); r.rect(a, 236, b, 830, pl([0, 1.2, 4, 7, 9.5, 12, 13, 17.4, 18.4, 21, 24, 26], [0, 2.2, 2.6, 1.0, -4, -7.4, -9.0, -9.0, -12, -14.6, -15.6, -16])); q = (X > a + 26) & (X < b - 26) & (Y > 262) & (Y < 804); H[q] = -16 + .35 * noise(H.shape, 1.1 * pm, 5)[q]
        for yy in (236 + 15.2, 830 - 15.2): r.beads(a + 15, b - 15, yy, 2.5, 3.4, -9.0)
        for xx in (a + 15.2, b - 15.2): r.beads(236 + 15, 830 - 15, xx, 2.5, 3.4, -9.0, vert=True)
        m, yc, g, T = (a + b) / 2, 533.0, -16.0, 12.5
        for v in (-1, 1):   # mirrored up and down from the medallion
            f = lambda x, y: (m + x, yc + v * y)
            for h in (-1, 1):
                r.scroll(m + h * 41, yc + v * 136, 35, (-np.pi / 2 if v > 0 else np.pi / 2) + 0.0, 1.35, h * v, T, g, 3.2, 5, lead=[f(h * 6, 84), f(h * 18, 95)])
                r.scroll(m + h * 33, yc + v * 212, 26, (-np.pi / 2 if v > 0 else np.pi / 2), 1.25, h * v, T * .92, g, 2.7, 4, lead=[f(h * 5, 160), f(h * 13, 178)])
                r.acan(r.bez([f(h * 3, 82), f(h * 20, 88), f(h * 38, 86), f(h * 52, 78)]), 14, T, 5, g); r.acan(r.bez([f(h * 3, 168), f(h * 9, 186), f(h * 7, 204), f(h * 16, 216)]), 9, T, 4, g); r.acan(r.bez([f(h * 2, 236), f(h * 14, 246), f(h * 30, 250), f(h * 44, 243)]), 11, T, 5, g)
            r.acan(r.bez([f(0, 78), f(0, 110), f(0, 150)]), 18, T * 1.05, 7, g); r.acan(r.bez([f(0, 150), f(0, 185), f(0, 222)]), 14, T * 1.05, 6, g); r.acan(r.bez([f(0, 214), f(0, 240), f(0, 264)]), 17, T * 1.1, 6, g); r.ball(m, yc + v * 152, 4.2, T * 1.15, g)
        for h in (-1, 1): r.branch(np.array([[m + h * 63 * np.sin(t), yc - 63 * np.cos(t)] for t in np.linspace(.10, 2.92, 80)]), 13, 20, 4.6, T * .82, g, True, 1.8)
        r.surf(np.array([[m - 11, yc - 66], [m + 11, yc - 66]]), lambda S, T_: 6 + 0 * S, lambda S, T_: T * (.75 + .2 * np.cos(S * 25)), 6, g); r.reel(m, yc, 50, T * 1.12, g, 5, np.pi / 2)
    # ── the frieze on the lock rail: x ±270, y 830…980 → laurel running out from a reel
    q = (np.abs(X - 430) < 262) & (Y > 846) & (Y < 964); r.rect(cx(-270), 838, cx(270), 972, pl([0, 1, 3.4, 5, 6.5, 8], [0, 1.4, 1.2, -2.5, -7, -8])); H[(np.abs(X - 430) < 262) & (Y > 846) & (Y < 964)] = -8 + .25 * noise(H.shape, 1.0 * pm, 9)[q]
    g, T = -8.0, 8.6; r.eggs(cx(-261), cx(261), 954, 15, 6.4, 17.4, g); r.beads(cx(-261), cx(261), 850.5, 2.9, 4.6, g)
    for h in (-1, 1):
        r.branch(r.bez([(430 + h * 34, 898), (430 + h * 74, 909), (430 + h * 118, 889), (430 + h * 160, 900)]), 8, 23, 5.2, T * .9, g, True, 1.9); r.reel(430 + h * 208, 899, 32, T, g, 5, .3 * h)
        r.branch(r.bez([(430 + h * 237, 899), (430 + h * 246, 899), (430 + h * 251, 899)]), 1, 17, 4.2, T * .8, g, False)
        r.acan(r.bez([(430 + h * 30, 884), (430 + h * 42, 872), (430 + h * 60, 868), (430 + h * 74, 874)]), 9, T * .9, 4, g); r.acan(r.bez([(430 + h * 30, 914), (430 + h * 42, 927), (430 + h * 60, 931), (430 + h * 74, 926)]), 9, T * .9, 4, g)
    r.reel(430, 899, 39, T * 1.12, g, 5, np.pi / 2)
    # ── the big upper panel with the letters: x ±340, y 980…1930
    d = np.minimum.reduce([X - cx(-340), cx(340) - X, Y - 980]); q = d > 0; pr = np.interp(d, [0, 1.2, 4, 7, 11, 14, 15, 23, 24, 27, 31, 36], [0, 2.2, 2.6, .8, -5, -8, -10, -10, -13, -15.4, -16.3, -16.5]); H[q] = pr[q]
    for nm, V, lo, hi, c0 in (("h", False, cx(-321), cx(321), 980 + 19), ("l", True, 1003, 1562, cx(-321)), ("r", True, 1003, 1562, cx(321))): r.beads(lo, hi, c0, 3.7, 4.8, -10, vert=V)
    for h in (-1, 1): r.acan(r.bez([(430 + h * 300, 1018), (430 + h * 286, 1021), (430 + h * 262, 1019), (430 + h * 244, 1028)]), 8, 5.5, 5, -16.5, .5); r.acan(r.bez([(430 + h * 300, 1018), (430 + h * 298, 1034), (430 + h * 300, 1062), (430 + h * 291, 1080)]), 8, 5.5, 5, -16.5, .5); r.ros(430 + h * 297, 1022, 9, 6, 6, -16.5)
    r.H = H; H[:] = gf(H, .42 * pm); 
    # joints between the boards: hairline V grooves; the boards themselves
    J = np.zeros_like(H); 
    for x0, x1, y_0, y_1 in [(cx(-270), cx(270), 838, 838), (cx(-270), cx(-270), 24, 980), (cx(270), cx(270), 24, 980), (cx(-270), cx(270), 976, 976)]: 
        dd = np.hypot(np.maximum(0, np.maximum(x0 - X, X - x1)), np.maximum(0, np.maximum(y_0 - Y, Y - y_1))); J = np.maximum(J, np.clip(1 - dd / .75, 0, 1))
    flat = r.car < .5; H[flat] -= .8 * J[flat]
    C = np.zeros((*H.shape, 4), np.float32); full = lambda sd, v=True: wood(H.shape[0], H.shape[1], sd, v, pm); A, B, D, E_, F = full(3), full(8, False), full(12), full(21), full(17, False)
    C[:] = A; q = (np.abs(X - 430) < 270) & (Y < 236); C[q] = B[q]; q = (np.abs(X - 430) < 270) & (Y >= 830) & (Y < 980); C[q] = F[q]; q = (np.abs(X - 430) < 50) & (Y > 236) & (Y < 830); C[q] = D[q]
    for a, sd in ((cx(-270), 31), (cx(50), 32)): q = (X > a) & (X < a + 220) & (Y > 236) & (Y < 830); C[q] = full(sd)[q]
    q = (np.abs(X - 430) < 340) & (Y >= 980); C[q] = E_[q] * np.array([1.06, 1.02, .98, 1])
    # worn varnish: rubbed pale round the knob and along the lock stile, scuffed low down, hairline scratches, a darker hand-grease ring
    n1, n2 = noise(H.shape, 30 * pm, 41), noise(H.shape, (22 * pm, 1.4 * pm), 42); w = np.exp(-(((X - cx(350)) / 62) ** 2 + ((Y - 930) / 125) ** 2)) * np.clip(.42 + .75 * n1 + .35 * n2, 0, 1) * .75; w = np.maximum(w, np.exp(-((Y - 24) / 120.0) ** 2) * np.clip(-.05 + .8 * n1 + .5 * n2, 0, 1) * .8); w = np.maximum(w, np.exp(-(X / 7.0) ** 2) * np.clip(.2 + n1, 0, 1) * .5); w = np.maximum(w, np.exp(-((860 - X) / 6.0) ** 2) * np.clip(.35 + n1, 0, 1) * .7)
    sc = np.zeros(H.shape, np.uint8); rr = np.random.default_rng(7)
    for i in range(240): x, y, a, l = rr.random() * H.shape[1], H.shape[0] * (1 - rr.random() ** 1.7), rr.normal(0, .5) + (np.pi / 2 if rr.random() < .3 else 0), rr.exponential(34) * pm; cv2.line(sc, (int(x), int(y)), (int(x + l * np.cos(a)), int(y + l * np.sin(a))), int(60 + 150 * rr.random()), 1, cv2.LINE_AA)
    sc = sc.astype(np.float32) / 255; w = np.maximum(w, sc * .55); lm = C[..., :3].mean(2); fine = (gf(lm, .5) - gf(lm, 3)) * 1.6 - sc * .10 + .018 * noise(H.shape, (9 * pm, .7 * pm), 77)
    finish("door", r, C[..., :3], .30 + .30 * C[..., 3] - .06, 3.0, MAH, w, 11, .55, .45, fine=fine)

def casing():   # the pilaster of the door frame: plinth block with a reel rosette, necking, five flutes; 115 × 1600 mm
    pm = 3.0; r = Rel(115, 1600, pm); H, X, Y = r.H, r.X, r.Y; d = np.minimum(X, 115 - X)
    H[:] = 0; fl = (Y > 292) ; u = (X - 14) / 17.4; k = np.floor(u); f = (u - k - .5) / .40; q = (k >= 0) & (k < 5) & (np.abs(f) < 1); top = 306 + 7 * np.sqrt(np.clip(1 - f * f, 0, 1)) * -1 + 7; z = -5.6 * np.sqrt(np.clip(1 - f * f, 0, 1)); yy = np.clip((Y - 300 + 0) / 7, -1, 1); cap = np.sqrt(np.clip(1 - np.clip((307 - Y) / 7, 0, 1) ** 2, 0, 1)); z2 = np.where(np.abs(f) < cap, z * np.sqrt(np.clip(1 - (np.clip((307 - Y) / 7, 0, 1)) ** 2, 0, 1)), 0); H[q & (Y > 300)] = z2[q & (Y > 300)]
    H[:] += np.where(d < 7, 0, 0); q = Y <= 240; H[q] = 5.0; H[(Y > 240) & (Y <= 292)] = np.interp(Y[(Y > 240) & (Y <= 292)], [240, 243, 250, 256, 258, 264, 266, 280, 286, 292], [5, 7.5, 8.5, 6, 3.5, 3.5, 1.2, 1.2, .8, 0]); H[(Y < 34)] = np.interp(Y[Y < 34], [0, 22, 28, 34], [9, 9, 8, 5]); r.beads(4, 111, 273, 4.6, 5.2, 1.0); r.rect(9, 44, 106, 232, pl([0, 1, 3, 5, 8, 9], [5, 6.4, 6, 3, -1.6, -2])); H[(X > 18) & (X < 97) & (Y > 53) & (Y < 223)] = -2
    g, T = -2, 9; 
    for v in (-1, 1):
        r.acan(r.bez([(57.5, 138 + v * 40), (57.5, 138 + v * 60), (57.5, 138 + v * 82)]), 12, T, 5, g)
        for h in (-1, 1): r.acan(r.bez([(57.5 + h * 3, 138 + v * 38), (57.5 + h * 16, 138 + v * 46), (57.5 + h * 26, 138 + v * 62), (57.5 + h * 32, 138 + v * 78)]), 7.5, T * .9, 5, g)
    r.reel(57.5, 138, 34, T * 1.1, g, 5, np.pi / 2); H[:] = gf(H, .4 * pm); C = wood(*H.shape, 55, True, pm); lm = C[..., :3].mean(2); n2 = noise(H.shape, (20 * pm, 1.4 * pm), 3); w = np.exp(-(Y / 90) ** 2) * np.clip(.1 + n2, 0, 1) * .8
    finish("casing", r, C[..., :3], .30 + .3 * C[..., 3], 3.4, MAH * .96, w, 23, .6, .4, fine=(gf(lm, .5) - gf(lm, 3)) * 1.6)

def wains(name, W, seed):   # one bay of the wall's oak-dark wainscot: skirting, raised and carved field, dado rail; W × 1080 mm
    pm = 1024 / 720 if W > 400 else 2.2; r = Rel(W, 1080, pm); H, X, Y = r.H, r.X, r.Y; H[:] = 0; H[Y < 180] = np.interp(Y[Y < 180], [0, 20, 24, 128, 134, 142, 150, 158, 166, 176, 180], [13, 13, 9, 9, 10.5, 11, 7, 6, 3, 1.5, 0]); q = Y > 990; H[q] = np.interp(Y[q], [990, 993, 1000, 1003, 1022, 1025, 1034, 1046, 1052, 1070, 1074, 1080], [0, 2.5, 3, 2, 2, 4, 9, 17, 19, 20, 19, 14]); r.eggs(0, W, 1013, 18, 6.6, 20 * W / round(W / 20) / 20 if False else 20, 2.0)
    m = 46 if W > 400 else 34; x0, x1, y0, y1 = m, W - m, 232, 948; r.rect(x0, y0, x1, y1, pl([0, 1.5, 5, 8, 12, 16, 17, 24, 25, 29, 32, 70, 74, 1e4], [0, 3, 3.4, 1, -5, -8.6, -10, -10, -12, -13.2, -13.5, -5.5, -4.8, -4.8])); 
    for c in (y0 + 20.5, y1 - 20.5): r.beads(x0 + 21, x1 - 21, c, 3.3, 4.2, -10)
    for c in (x0 + 20.5, x1 - 20.5): r.beads(y0 + 21, y1 - 21, c, 3.3, 4.2, -10, vert=True)
    cx, cy, g, T = W / 2, (y0 + y1) / 2, -4.8, 8
    if W > 400:
        for h in (-1, 1):
            for v in (-1, 1): r.scroll(cx + h * 96, cy + v * 34, 34, -np.pi / 2 * v, 1.3, h * v, T, g, 3.4, 5, lead=[(cx + h * 40, cy + v * 12), (cx + h * 66, cy + v * 6)]); r.acan(r.bez([(cx + h * 8, cy + v * 46), (cx + h * 16, cy + v * 90), (cx + h * 6, cy + v * 130)]), 12, T, 6, g)
            r.acan(r.bez([(cx + h * 120, cy), (cx + h * 150, cy), (cx + h * 182, cy)]), 14, T, 6, g)
        r.ros(cx, cy, 44, T * 1.3, 8, g)
    else:
        for v in (-1, 1): r.acan(r.bez([(cx, cy + v * 24), (cx, cy + v * 74), (cx, cy + v * 130)]), 15, T, 7, g); r.acan(r.bez([(cx, cy + v * 22), (cx + 18, cy + v * 46), (cx + 24, cy + v * 72)]), 8, T, 4, g); r.acan(r.bez([(cx, cy + v * 22), (cx - 18, cy + v * 46), (cx - 24, cy + v * 72)]), 8, T, 4, g)
        r.ros(cx, cy, 27, T * 1.3, 8, g)
    H[:] = gf(H, .45 * pm); C = wood(*H.shape, seed, True, pm); D = wood(*H.shape, seed + 1, False, pm); q = (Y < 180) | (Y > 990); C[q] = D[q]; lm = C[..., :3].mean(2); n2 = noise(H.shape, (6 * pm, 24 * pm), 13); w = np.exp(-((Y - 60) / 60) ** 2) * np.clip(n2 * 1.3, 0, 1) * .8; w = np.maximum(w, np.exp(-((Y - 1052) / 10) ** 2) * np.clip(.25 + n2, 0, 1) * .6)
    finish(name, r, C[..., :3], .32 + .3 * C[..., 3], 6.0 if W > 400 else 4.0, MAH * .92, w, seed, .6, .4, fine=(gf(lm, .5) - gf(lm, 3)) * 1.3)

def damask():   # flock damask: palmette and scrolls, half-drop repeat 530 × 700 mm, tileable
    pm = 1024 / 530; r = Rel(530, 700, pm); base = r.splat
    def sp(x, y, z, g=0.0):
        for dx in (-530, 0, 530):
            for dy in (-700, 0, 700): base(x + dx, y + dy, z, g)
    r.splat = sp
    for ox, oy in ((132.5, 175), (397.5, 525)):
        f = lambda x, y: (ox + x, oy + y)
        for h in (-1, 1):
            for i, (a, L, W) in enumerate([(1.42, 74, 13), (1.10, 92, 15), (.78, 110, 16.5), (.48, 126, 17.5), (.22, 138, 18), (0, 146, 18)]):   # a palmette: smooth round-ended petals in a fan, the middle one on top
                if i == 5 and h < 0: continue
                d = np.array([h * np.sin(a), np.cos(a)]); n_ = np.array([d[1], -d[0]]) * h; r.surf(r.bez([f(*(d * 14)), f(*(d * L * .6)), f(*(d * L + n_ * (9 if i < 5 else 0)))]), lambda S, T: W * (.30 + .70 * S ** .8) * np.sqrt(np.clip(1 - np.clip((S - .82) / .18, 0, 1) ** 2, 0, 1)) + .2, lambda S, T: (.35 + .11 * i) * (1 - .4 * T * T) - .13 * np.exp(-(np.abs(np.abs(T) - .62) / .09) ** 2), W)
            q0 = lambda x, y: (ox + 265 * (1 if ox < 200 else -1) + x, oy + y); r.acan(r.bez([q0(0, -8), q0(h * 14, -34), q0(h * 38, -44), q0(h * 52, -30)]), 9, 1, 5); r.acan(r.bez([q0(0, 10), q0(h * 16, 34), q0(h * 40, 40), q0(h * 50, 24)]), 9, 1, 5)
            if h > 0: r.acan(np.array([q0(0, 8), q0(0, 40), q0(0, 78)]), 10, 1, 6); r.acan(np.array([q0(0, -8), q0(0, -40), q0(0, -78)]), 10, 1, 6); r.ros(*q0(0, 0), 17, 1.1, 8); r.ros(*q0(0, 122), 8, 1, 6); r.ros(*q0(0, -122), 8, 1, 6)
            r.scroll(ox + h * 62, oy - 78, 44, np.pi / 2, 1.45, h, 1, 0, 5.5, 5, lead=[f(h * 8, -26), f(h * 30, -30)]); r.acan(r.bez([f(h * 6, -40), f(h * 14, -90), f(h * 8, -128), f(h * 26, -160)]), 13, 1, 6); r.stem(r.bez([f(h * 118, -60), f(h * 128, 40), f(h * 92, 130), f(h * 20, 176)]), 3.4, 3.4, 1); 
            for k in range(5): t = k / 4; p = np.array(f(h * (122 - 30 * t ** 2 * 2), -40 + 170 * t)); r.lau(r.bez([p, p + np.array([h * 10, 16]), p + np.array([h * 13, 34])]), 6, 1); r.lau(r.bez([p, p + np.array([-h * 12, 14]), p + np.array([-h * 18, 30])]), 6, 1)
        r.ros(ox, oy - 26, 24, 1.1, 8); r.ros(ox, oy + 192, 13, 1, 6); r.acan(r.bez([f(0, -60), f(0, -110), f(0, -158)]), 14, 1, 7)
    M = np.clip(r.car + 0, 0, 1); M = gf(M, .7, mode="wrap"); Z = r.H; n0 = noise(M.shape, 1.0, 3); n1 = noise(M.shape, 60, 4) * 0; yy, xx = np.mgrid[0:M.shape[0], 0:M.shape[1]]; weave = .5 + .25 * np.sin(yy * np.pi * .9) + .25 * np.sin(xx * np.pi * 1.0)
    gc, fc = np.array([.115, .285, .255]), np.array([.055, .165, .150]); gold = np.array([.42, .36, .20]); edge = np.clip(np.abs(cv2.Laplacian(gf(r.car, .8, mode="wrap"), cv2.CV_32F)) * 6, 0, 1)
    c = gc * (1 + .13 * (weave - .5))[..., None] * (1 - M[..., None]) + fc * (1 + .30 * n0 + .75 * (Z - .5))[..., None] * M[..., None]; c = c * (1 - .38 * edge[..., None]) + gold * .38 * edge[..., None]
    h = M * .9 + Z * .35 * M + .10 * weave * (1 - M) + .14 * n0 * M; n = normal(h, 1.0, None, 1.1); save("damask_diff.jpg", c, 90); save("damask_nor.jpg", n * .5 + .5, 92); save("damask_rough.jpg", .62 + .34 * M - .10 * edge, 84); cv2.imwrite(PV + "damask.png", (np.clip(c * 1.8, 0, 1) * 255).astype(np.uint8)[:, :, ::-1]); print("damask")

def brass(name, r, seed, tarn=.5, scr=300):
    H, pm = r.H, r.pm; cav, edge = occl(H * 2.2, pm); n1, n2 = noise(H.shape, 24 * pm, seed), noise(H.shape, 3 * pm, seed + 1); br = noise(H.shape, (18 * pm, .22 * pm) if H.shape[0] > H.shape[1] else (.22 * pm, 18 * pm), seed + 2); sc = np.zeros(H.shape, np.uint8); rr = np.random.default_rng(seed)
    for i in range(scr): x, y, a, l = rr.random() * H.shape[1], rr.random() * H.shape[0], rr.normal(0, .7), rr.exponential(9) * pm; cv2.line(sc, (int(x), int(y)), (int(x + l * np.cos(a)), int(y + l * np.sin(a))), int(40 + 160 * rr.random()), 1, cv2.LINE_AA)
    sc = gf(sc.astype(np.float32) / 255, .4); n3 = noise(H.shape, 70 * pm, seed + 5); t = np.clip((1 - cav) * 1.5 + tarn * np.clip(.12 + n1 * .28 + n3 * .55 + n2 * .10 + br * .16, 0, 1), 0, 1); c = np.array([.88, .67, .33]) * (1 - t[..., None]) + np.array([.23, .145, .062]) * t[..., None]; c = c * (1 + .06 * br[..., None]) + sc[..., None] * .10 + np.array([.10, .09, .06]) * edge[..., None] * .8
    ro = np.clip(.25 + .10 * br + .40 * t + .16 * sc + .05 * n2, .1, .95); n = normal(H, pm, .012 * br - .05 * sc + .01 * n2); save(name + "_diff.jpg", c, 91); save(name + "_nor.jpg", n * .5 + .5, 93); save(name + "_rough.jpg", ro, 88)
    L = np.array([-.5, .5, .7]); L /= np.linalg.norm(L); d = np.clip((n * L).sum(2), 0, 1); cv2.imwrite(PV + name + ".png", (np.clip(c * (.25 + 1.0 * d[..., None]) + .5 * (d[..., None] ** 14), 0, 1) * 255).astype(np.uint8)[:, :, ::-1]); print(name, H.shape)
def lock():   # the lock's back plate, 78 × 266 mm, engraved: rope edge, scrolls above the knob and under the keyhole, rose of gadroons round the knob, a raised keyhole rim
    pm = 7.0; W, Hh = 78, 266; r = Rel(W, Hh, pm); X, Y = r.X, r.Y; cx, ky, kn = W / 2, 64.0, 182.0; ytop = Hh - 39; d = np.minimum.reduce([X, W - X, Y, np.where(Y > ytop, 39 - np.hypot(X - 39, Y - ytop), 99)]); r.H[:] = np.interp(d, [0, 2, 2.6, 3.0, 5.2, 5.6, 6.2, 60], [1.1, 1.6, 1.2, .5, .5, 1.3, 1.0, 1.0]); a = (X + Y) * 1.05; q = (d > 3) & (d < 5.2); r.H[q] += .7 * np.abs(np.sin(a[q]))
    g, T = .55, .85; q = d > 7.2; G = np.zeros_like(r.H); r.H[q & ((Y < ky - 38) | (Y > kn + 42) | (np.abs(Y - 122) < 21))] = g + .10 * noise(r.H.shape, .8 * pm, 6)[q & ((Y < ky - 38) | (Y > kn + 42) | (np.abs(Y - 122) < 21))]
    for h in (-1, 1):
        r.scroll(cx + h * 14, 122, 11.5, -np.pi / 2, 1.3, h, T, g, 1.1, 4, lead=[(cx + h * 1.5, 104), (cx + h * 6, 106)]); r.acan(r.bez([(cx + h, 122), (cx + h * 5, 131), (cx + h * 13, 138), (cx + h * 22, 137)]), 3.2, T, 5, g); r.acan(r.bez([(cx + h * 2, kn + 44), (cx + h * 9, kn + 51), (cx + h * 19, kn + 53), (cx + h * 26, kn + 46)]), 4, T, 5, g); r.acan(r.bez([(cx + h * 2, 22), (cx + h * 10, 17), (cx + h * 20, 16), (cx + h * 28, 21)]), 3.6, T, 5, g)
    r.acan(np.array([[cx, 104], [cx, 120], [cx, 141]]), 4.2, T * 1.1, 6, g); r.acan(np.array([[cx, kn + 42], [cx, kn + 58], [cx, kn + 74]]), 5.5, T * 1.1, 6, g); r.acan(np.array([[cx, 25], [cx, 17], [cx, 9]]), 5, T * 1.1, 5, g)
    q = np.hypot(X - cx, Y - kn); an = np.arctan2(Y - kn, X - cx); m = q < 39; z = np.interp(q, [0, 27, 28.5, 30, 36, 38, 39], [2.4, 2.4, 2.8, 2.0, 1.4, 1.5, 1.0]); m &= X > 5.5; m &= X < W - 5.5; r.H[m] = z[m]; m &= (q > 29.5) & (q < 37); r.H[m] += .55 * np.abs(np.cos(an[m] * 16))
    # the keyhole's rim, 3 mm wide
    P = [(cx + 14.2 * np.cos(t), ky + 13 + 14.2 * np.sin(t)) for t in np.linspace(-np.pi / 2 + .52, 1.5 * np.pi - .52, 60)] + [(cx - 12.5, ky - 33), (cx + 12.5, ky - 33)]; im = np.zeros(r.H.shape, np.uint8); cv2.fillPoly(im, [np.array([[x * pm, (Hh - y) * pm] for x, y in P], np.int32)], 255); out = cv2.distanceTransform(255 - im, cv2.DIST_L2, 5) / pm; q = (out < 4.2); r.H[q] = np.interp(out[q], [0, .8, 2.2, 3.4, 4.2], [1.6, 2.2, 2.3, 1.5, 1.0]); r.H[:] = gf(r.H, .12 * pm); brass("lock", r, 71, .42, 420)
def kick():   # the brass kick plate, 820 × 176 mm: engraved line border, laurel corners, dents and shoe scuffs
    pm = 2.4; r = Rel(820, 176, pm); X, Y = r.X, r.Y; d = np.minimum.reduce([X, 820 - X, Y, 176 - Y]); r.H[:] = np.interp(d, [0, 1.6, 9.2, 10, 11, 12, 14.4, 15.2, 16, 17], [.4, 1.2, 1.2, .55, .55, 1.2, 1.2, .7, .7, 1.2]); 
    for hx in (0, 1):
        for hy in (0, 1): f = lambda x, y: (820 - x if hx else x, 176 - y if hy else y); r.branch(r.bez([f(24, 24), f(44, 27), f(66, 26)]), 5, 11, 2.6, .8, 1.15, True, .8); r.branch(r.bez([f(24, 24), f(27, 42), f(26, 58)]), 4, 11, 2.6, .8, 1.15, True, .8)
    r.H += .55 * noise(r.H.shape, 40 * pm, 8) * .6; rr = np.random.default_rng(4)
    for i in range(26): x, y, s = rr.random() * 820, 176 * rr.random() ** 1.6, 3 + 9 * rr.random(); r.H -= (.25 + .5 * rr.random()) * np.exp(-(((X - x) / s) ** 2 + ((Y - y) / (s * .6)) ** 2))
    brass("kick", r, 91, .62, 900)
def mould():   # a gilt frame moulding with leaves, tile 120 × 75 mm
    pm = 1024 / 240; r = Rel(240, 75, pm); Y = r.Y; r.H[:] = np.interp(Y, [0, 4, 7, 10, 12, 20, 24, 52, 58, 62, 66, 70, 75], [6, 12, 12, 8, 4, 4, 6, 15, 17, 14, 18, 18, 10]); r.beads(0, 240, 15.8, 4, 6, 4)
    for i in range(6): x = 20 + 40 * i; r.acan(np.array([[x, 23], [x, 40], [x, 61]]), 17, 6, 6, 12); r.lau(np.array([[(x + 20) % 240, 25], [(x + 20) % 240, 52]]), 4, 5, 9)
    r.H[:] = gf(r.H, .35 * pm); brass("mould", r, 33, .55, 60)
JOBS = dict(door=door, casing=casing, wains=lambda: wains("wains", 720, 61), wainn=lambda: wains("wainn", 255, 67), damask=damask, lock=lock, kick=kick, mould=mould)
if __name__ == "__main__":
    import json; f = OUT + "grids.json"; GR.update(json.load(open(f)) if os.path.exists(f) else {})
    for k in (sys.argv[1:] or JOBS): JOBS[k]()
    json.dump(GR, open(f, "w"))
