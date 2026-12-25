# V49 builder A, round 2 — carves the grand theater's ornaments (no photo, no model): every motif is built from overlapping blades (acanthus fingers, stems,
#   petals, beads) in one height field, then baked to normal / colour (gold leaf, red bole on the rubbed heights, dark dirt in the recesses) / ARM / height.
#   PYTHONPATH=out/py python3 scratchpad/a50_bake.py [name …]  → public/tex/a50/<name>_{diff,nor,arm,hgt}.jpg (hgt also holds the cut-out in its green channel)
import sys, math, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt as EDT, zoom
OUT = "public/tex/a50"; os.makedirs(OUT, exist_ok=True)
SS = 2
def sm(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
def G(a, s, wrap=False): return gaussian_filter(a, s, mode=("nearest", "wrap") if wrap == "x" else ("wrap" if wrap else "nearest"))
class Rel:
    """height field w × h metres at ppm (after supersampling); x may wrap"""
    def __init__(s, w, h, px, wrap=True):
        s.w, s.h, s.ppm, s.wrap = w, h, px * SS / w, wrap; s.W, s.Hh = px * SS, int(round(h * s.ppm)); s.H = np.full(s.W * s.Hh, -1.0, np.float32)
    def splat(s, x, y, z):   # x, y metres, origin bottom left, y up
        i = np.floor(x * s.ppm).astype(np.int64).ravel(); j = np.floor((s.h - y) * s.ppm).astype(np.int64).ravel(); z = np.broadcast_to(z, x.shape).astype(np.float32).ravel()
        ok = (j >= 0) & (j < s.Hh)
        if s.wrap: i = i % s.W
        else: ok &= (i >= 0) & (i < s.W)
        np.maximum.at(s.H, j[ok] * s.W + i[ok], z[ok])
def resample(P, n):
    P = np.asarray(P, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; t = np.linspace(0, d[-1], n); return np.c_[np.interp(t, d, P[:, 0]), np.interp(t, d, P[:, 1])], d[-1]
def cat(pts, n=30):
    P = [np.array(p, float) for p in pts]; out = []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]
        for t in np.linspace(0, 1, n, endpoint=False): out.append(.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    return np.array(out + [P[-1]])
def frame(C): T = np.gradient(C, axis=0); T /= np.hypot(T[:, 0], T[:, 1])[:, None] + 1e-12; return T, np.c_[-T[:, 1], T[:, 0]]
def blade(R, C, W, Z, k=1.0, groove=0.0, gw=0.3, flat=0.0):
    """round-backed blade along C (n×2): half width W(t), base height Z(t); its rise is k·W; groove = a hollow down its middle (the carver's gouge)"""
    C, L = resample(C, 160); t = np.linspace(0, 1, 160); w = W(t) if callable(W) else np.full(160, W); _, N = frame(C); e = max(np.hypot(*np.diff(C + N * (w * q)[:, None], axis=0).T).max() for q in (-1, 0, 1)); n = max(8, int(160 * e * R.ppm * 2.3)); C, _ = resample(C, n); t = np.linspace(0, 1, n)
    w = W(t) if callable(W) else np.full(n, W); z = Z(t) if callable(Z) else np.full(n, Z); m = max(5, int(2 * w.max() * R.ppm * 1.7)); s = np.linspace(-1, 1, m); _, N = frame(C)
    X = C[:, 0:1] + N[:, 0:1] * w[:, None] * s; Y = C[:, 1:2] + N[:, 1:2] * w[:, None] * s
    p = np.sqrt(np.clip(1 - np.abs(s) ** (2 + 4 * flat), 0, 1)) - groove * np.exp(-(s / gw) ** 2)
    R.splat(X, Y, z[:, None] + k * w[:, None] * p)
def ell(R, x, y, a, b, z, k=1.0, rot=0.0, p=2.0):
    n = max(6, int(2 * a * R.ppm * 1.7)); m = max(6, int(2 * b * R.ppm * 1.7)); u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, m)); q = 1 - np.abs(u) ** p - np.abs(v) ** p; ok = q > 0; c, s = math.cos(rot), math.sin(rot)
    R.splat(x + (u * a * c - v * b * s)[ok], y + (u * a * s + v * b * c)[ok], z + k * np.sqrt(q[ok]))
def leaf(R, C, W, z=0.0, lobes=5, k=1.0, lift=0.0, tipup=0.0, sides=(1, -1), ang=48, fingers=3, seed=0, shape=None, rib=True):
    """an acanthus leaf along the spine C, half width W: lobes of concave fingers on both sides, a ribbed midrib, a tip that turns over"""
    C = np.asarray(C, float); C, L = resample(C, 160); T, N = frame(C); rs = np.random.RandomState(seed)
    shape = shape or (lambda u: np.sin(np.pi * np.clip(0.16 + 0.80 * u, 0, 1)) ** 0.75)
    def at(u, v):
        i = np.clip(u, 0, 1) * 159; j = np.clip(i.astype(int), 0, 158); f = (i - j)[:, None]; p = C[j] * (1 - f) + C[j + 1] * f; nn = N[j] * (1 - f) + N[j + 1] * f; ex = np.maximum(0, u - 1)[:, None] * L; return p + nn * v[:, None] + T[159] * ex
    zb = lambda u: z + lift * u ** 1.5 + tipup * sm((u - 0.72) / 0.28)
    for sd in sides:
        for i in range(lobes):
            u0 = 0.02 + 0.80 * (i / max(1, lobes)); um = u0 + 0.12; ln = W * shape(np.array([um]))[0] * 1.12
            for f in range(fingers):
                q = (f - (fingers - 1) / 2) / max(1, (fingers - 1) / 2) if fingers > 1 else 0.0   # −1 outer (toward the base) … +1 inner (toward the tip)
                a = math.radians(ang - 24 * q); l = ln * (1.0 - 0.20 * abs(q) - 0.05 * q) * (1 + 0.05 * rs.randn()); t = np.linspace(0, 1, 14)
                du = (l * math.cos(a) * t + 0.22 * l * t * t) / L; dv = l * math.sin(a) * (t - 0.14 * t * t)
                P = at(u0 + 0.018 * q + du, sd * (0.02 * W + dv)); wf = 0.235 * ln * (1.12 - 0.12 * abs(q)) * (3 / max(3, fingers + 0.6))
                zz = lambda t, u0=u0, q=q, i=i, ln=ln: zb(u0) + k * ln * (0.10 + 0.30 * np.sin(np.pi * np.clip(t * 0.92 + 0.06, 0, 1)) - 0.10 * abs(q)) + 0.012 * W * (lobes - i)
                blade(R, P, lambda t, wf=wf: wf * np.clip(np.sin(np.pi * np.clip(0.10 + 0.90 * t, 0, 1)), 0, 1) ** 0.72 + 1e-4, zz, k=k * 0.92, groove=0.62, gw=0.42)
    t = np.linspace(0.84, 1.03, 10); blade(R, at(t, t * 0), lambda t: W * 0.30 * np.sin(np.pi * (0.12 + 0.88 * t)) ** 0.8 + 1e-4, zb(1.0) + k * W * 0.16, k=k * 0.9, groove=0.45, gw=0.3)
    if rib:
        for v, w, zz in ((0, 0.075, 0.24), (0.085, 0.034, 0.17), (-0.085, 0.034, 0.17)): blade(R, at(np.linspace(0, 0.93, 40), np.full(40, v * W)), lambda t, w=w: W * w * (1.25 - 0.85 * t), lambda t, zz=zz: zb(t * 0.93) + k * W * zz * (1 - 0.35 * t), k=k * 1.2)
def rosette(R, x, y, r, z=0.0, n=6, k=0.8, rot=0.0, seeds=True):
    for m, (rr, zz, q, nl) in enumerate(((1.0, 0.0, 0.0, 3), (0.70, 0.16, 0.5, 2))):
        for i in range(n):
            a = rot + 2 * math.pi * (i + q) / n; d = np.array([math.cos(a), math.sin(a)]); C = np.array([x, y]) + d * (r * np.linspace(0.12, rr * 0.93, 12))[:, None]
            leaf(R, C, r * rr * 0.40, z + zz * r, lobes=nl, k=k, lift=0.16 * r * (1 if m == 0 else 0.6), tipup=0.08 * r, ang=36, seed=i, shape=lambda u: np.sin(np.pi * np.clip(0.22 + 0.62 * u, 0, 1)) ** 0.8)
    ell(R, x, y, 0.20 * r, 0.20 * r, z + 0.34 * r, k=0.13 * r)
    if seeds:
        for i in range(7): a = i * 2 * math.pi / 6; q = 0 if i == 6 else 0.105 * r; ell(R, x + q * math.cos(a), y + q * math.sin(a), 0.052 * r, 0.052 * r, z + 0.445 * r, k=0.05 * r)
        for i in range(16): a = i * 2 * math.pi / 16; ell(R, x + 0.215 * r * math.cos(a), y + 0.215 * r * math.sin(a), 0.034 * r, 0.034 * r, z + 0.36 * r, k=0.035 * r)
def noise(shape, s, seed, wrap=True): a = gaussian_filter(np.random.RandomState(seed).randn(*shape).astype(np.float32), s, mode="wrap" if wrap else "nearest"); return a / a.std()
GOLD, GOLD2, BOLE, DIRT = [np.array(c, np.float32) / 255 for c in ((226, 172, 74), (190, 132, 44), (116, 42, 22), (30, 17, 9))]
def lin(a): return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
def finish(name, R, depth, ground=0.0, gcol=None, alpha=False, base=None, wear=1.0, q=90, mat="gold", noy=True):
    """height field → maps. depth: metres of the height map's white; ground: its floor; gcol: paint of the ground (else gilt)"""
    H = R.H.reshape(R.Hh, R.W); hole = H < -0.5; g = np.full_like(H, ground) if base is None else base; H = np.where(hole, g, np.maximum(H, g))
    wr = "x" if R.wrap else False; H = G(H, 0.9 * SS / 1.0, wr)   # the splat's grain away
    f = lambda a: a.reshape(R.Hh // SS, SS, R.W // SS, SS).mean((1, 3)); H = f(H[: R.Hh // SS * SS]); cut = f((~hole).astype(np.float32)[: R.Hh // SS * SS]); ppm = R.ppm / SS; h, w = H.shape
    gx = np.gradient(np.pad(H, ((0, 0), (1, 1)), mode="wrap" if R.wrap else "edge"), axis=1)[:, 1:-1] * ppm; gy = -np.gradient(H, axis=0) * ppm; n = np.stack([-gx, -gy, np.ones_like(H)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    # recesses (dirt, bole in shadow) at three scales; rubbed heights
    u = 0.01 * ppm; cav = sum(k * np.clip((G(H, s * u, wr) - H) / (s * 0.01 * 0.62), 0, 1.4) for s, k in ((0.8, 0.34), (2.2, 0.46), (6, 0.52))); cav = np.clip(cav, 0, 1); hi = np.clip((H - G(H, 1.3 * u, wr)) / 0.0042, 0, 1.2)
    a, b, c = noise(H.shape, 5.5 * u, 3), noise(H.shape, 1.4 * u, 5), noise(H.shape, 0.42 * u, 7)
    rub = sm((np.minimum(hi, 1) * 0.72 + 0.10 * a + 0.20 * b + 0.20 * c - (1.10 - 0.12 * wear)) / 0.20) * 0.78
    chip = sm((0.45 * a + 0.55 * b + 0.60 * c - (2.35 - 0.20 * wear)) / 0.18) * 0.9
    col = GOLD * (1 + 0.055 * b[..., None] + 0.05 * c[..., None]) * (1 - sm(0.5 + 0.35 * a)[..., None] * 0.22) + 0; m = (sm(0.45 + 0.4 * a) * 0.35)[..., None]; col = col * (1 - m) + GOLD2 * m
    yy, xx = np.mgrid[0:h, 0:w]; lw = 0.085 * ppm; seam = np.minimum(np.abs((xx + 2.0 * a) % lw - lw / 2), np.abs((yy + 2.0 * b) % lw - lw / 2)); col *= (1 - 0.10 * np.clip(1 - seam / (0.0016 * ppm + 0.6), 0, 1))[..., None]   # the leaves' overlaps
    rough = 0.36 + 0.05 * b + 0.05 * c; metal = np.full_like(H, 0.92)
    r = np.clip(rub + chip, 0, 1); col = col * (1 - r[..., None]) + BOLE * (1 + 0.12 * c[..., None]) * r[..., None]; rough = rough * (1 - r) + 0.7 * r; metal *= 1 - 0.85 * r
    if gcol is not None:   # painted, stippled ground
        gm = sm((ground + 0.010 - H) / 0.008); p = np.array(gcol, np.float32) / 255 * (1 + 0.16 * a[..., None] + 0.12 * c[..., None]); col = col * (1 - gm[..., None]) + p * gm[..., None]; rough = rough * (1 - gm) + 0.75 * gm; metal *= 1 - gm
    d = np.clip(cav * 1.08, 0, 1) ** 1.15; col = col * (1 - 0.90 * d[..., None]) + DIRT * 0.90 * d[..., None]; rough = np.clip(rough * (1 - d) + 0.9 * d, 0.2, 1); metal *= 1 - 0.8 * d; ao = np.clip(1 - 0.95 * cav, 0.05, 1)
    sv = lambda k, x, qq=q: Image.fromarray((np.clip(x, 0, 1) * 255 + 0.5).astype(np.uint8)).save(f"{OUT}/{name}_{k}.jpg", quality=qq, subsampling=0)
    sv("diff", col); sv("nor", n * 0.5 + 0.5); sv("arm", np.stack([ao, rough, metal], -1)); hh = np.clip((H - ground) / depth, 0, 1); sv("hgt", np.stack([hh, cut if alpha else hh * 0 + 1, hh], -1), 92)
    L = np.array([-0.55, 0.62, 0.56]); L /= np.linalg.norm(L); sh = np.clip(n @ L, 0, 1); pv = lin(np.clip(col, 0, 1)) * (0.10 * ao + 1.35 * sh * (0.35 + 0.65 * ao))[..., None] + (np.clip((n @ (L + [0, 0, 1]) / np.linalg.norm(L + [0, 0, 1])), 0, 1) ** 40 * 0.5 * metal * ao)[..., None] * np.array([1, .8, .45]); pv = np.clip(pv, 0, 1) ** (1 / 2.2)
    if alpha: pv = pv * (cut > .5)[..., None] + np.array([.05, .09, .2]) * (cut <= .5)[..., None]
    Image.fromarray((pv * 255).astype(np.uint8)).save(f"out/a50_{name}.png"); print(name, H.shape, "max", round(float(H.max()), 3), flush=True)
JOB = {}
def job(f): JOB[f.__name__] = f; return f
def spiral(cx, cy, r0, r1, a0, turns, n=140): t = np.linspace(0, 1, n); r = r0 + (r1 - r0) * t ** 0.9; a = a0 + turns * 2 * math.pi * t; return np.c_[cx + r * np.cos(a), cy + r * np.sin(a)]
@job
def rinceau():   # the frieze: a running scroll of acanthus, 2.1 × 1.05 m, two scrolls a repeat, rosettes in their hearts, gilt on a blue ground
    w, h = 2.1, 1.05; R = Rel(w, h, 1024); r = 0.40
    for i in (0, 1):
        cx, cy, d = w / 2 * (i + 0.5), h / 2, 1 if i == 0 else -1   # d: turns over the top first or under the bottom first
        a0 = math.pi + d * -0.95   # where the stem from the previous scroll arrives
        S = spiral(cx, cy, r, 0.150, a0, -d * 1.42); px, py = cx - w / 2, cy; pa = -d * 0.42   # leaves the previous scroll on its far side
        p0 = np.array([px + r * 0.98 * math.cos(pa), py + r * 0.98 * math.sin(pa)]); lead = cat([p0 + np.array([-0.03, d * 0.10]), p0, (p0 + S[0]) / 2 + np.array([0.0, 0.0]), S[0], S[6]], 12)[12:-12]
        blade(R, lead, lambda t: 0.026 + 0.006 * np.sin(np.pi * t), 0.012, k=1.25, groove=0.35, gw=0.25); blade(R, S, lambda t: 0.027 - 0.010 * t, lambda t: 0.012 + 0.012 * t, k=1.25, groove=0.35, gw=0.25)
        TU = 1.42
        def along(f0, f1, out, bend=0.0, n=24):   # a leaf spine that leaves the stem at f0 and swings away from / into the scroll
            t = np.linspace(0, 1, n); f = f0 + (f1 - f0) * t; q = r + (0.150 - r) * np.clip(f, 0, 1) ** 0.9 + out * t ** 1.25 + bend * t * (1 - t); a = a0 - d * TU * 2 * math.pi * f; return np.c_[cx + q * np.cos(a), cy + q * np.sin(a)]
        for f0, f1, o, W, lb in ((0.01, 0.13, 0.090, 0.112, 5), (0.15, 0.27, 0.078, 0.112, 5), (0.30, 0.42, 0.075, 0.106, 5), (0.46, 0.57, 0.075, 0.108, 4), (0.02, 0.13, -0.140, 0.084, 4), (0.15, 0.25, -0.120, 0.080, 4), (0.28, 0.38, -0.115, 0.090, 4), (0.42, 0.52, -0.095, 0.082, 4), (0.60, 0.72, 0.070, 0.086, 4), (0.56, 0.66, -0.06, 0.062, 3), (0.76, 0.90, 0.055, 0.066, 3)): leaf(R, along(f0, f1, o), W, 0.020, lobes=lb, k=0.80, lift=0.016, tipup=0.020, seed=int(f0 * 100) + i * 50)
        leaf(R, lead[::-1][8:44] if len(lead) > 60 else lead[::-1], 0.118, 0.018, lobes=5, k=0.8, lift=0.018, tipup=0.02, seed=71 + i)
        rosette(R, cx, cy, 0.158, 0.040, n=6, k=0.72, rot=0.3 + i)
        for sx, sy in ((1, d), (1, -d)):   # tendrils and buds in the corners between two scrolls
            x0, y0 = cx + w / 4, cy + sy * 0.40; C = cat([(x0 - 0.02 * sy * d, cy + sy * 0.12), (x0 + 0.02 * d * sy, cy + sy * 0.25), (x0 - 0.05 * d * sy, y0 + sy * 0.01), (x0 - 0.13 * d * sy, y0 + sy * 0.055)], 14)
            leaf(R, C, 0.092, 0.016, lobes=5, k=0.8, tipup=0.012, seed=9 + i); ell(R, x0 + 0.075 * d * sy, y0 + sy * 0.045, 0.026, 0.026, 0.014, k=0.028)
            C = cat([(x0, cy + sy * 0.20), (x0 + 0.07 * d * sy, cy + sy * 0.32), (x0 + 0.17 * d * sy, cy + sy * 0.435), (x0 + 0.26 * d * sy, cy + sy * 0.455)], 14); leaf(R, C, 0.074, 0.010, lobes=5, k=0.8, seed=19 + i)
    finish("rinceau", R, 0.13, 0.0, (16, 40, 92))
@job
def eggdart():   # ovolo: eggs in their shells, darts between; 0.52 × 0.30 m, two a repeat
    w, h = 0.56, 0.30; R = Rel(w, h, 512)
    for i in range(2):
        x = w / 2 * (i + 0.5); t = np.linspace(-0.12, 1.12, 60); a = math.pi * (0.0 + t)
        ell(R, x, 0.150, 0.072, 0.108, 0.030, k=0.052)
        for rr, ww, z in ((0.099, 0.0135, 0.030), (0.120, 0.0075, 0.016)): P = np.c_[x + rr * np.cos(-a), 0.158 + rr * 1.28 * np.sin(-a) * np.where(a < 0, 0.4, 1) * 1.0 + 0.0]; blade(R, cat([(x - rr * 1.0, 0.275), (x - rr * 1.02, 0.18), (x - rr * 0.80, 0.075), (x, 0.158 - rr * 1.30), (x + rr * 0.80, 0.075), (x + rr * 1.02, 0.18), (x + rr * 1.0, 0.275)], 20), ww, z, k=1.4)
        xd = x + w / 4; blade(R, [(xd, 0.272), (xd, 0.022)], lambda t: 0.0105 * (1.25 - t) + 0.013 * np.exp(-((t - 0.78) / 0.09) ** 2) + 0.0005, 0.022, k=1.5, groove=0.0)
    for y, ww in ((0.287, 0.012), (0.010, 0.009)): blade(R, [(-0.02, y), (w + 0.02, y)], ww, 0.022, k=1.2)
    finish("eggdart", R, 0.09, 0.0, wear=0.8)
@job
def leaftip():   # cyma: upright acanthus with plain water leaves behind; 0.62 × 0.32 m, two a repeat
    w, h = 0.62, 0.34; R = Rel(w, h, 512)
    for i in range(2):
        x = w / 2 * (i + 0.5); xd = x + w / 4
        blade(R, [(xd, 0.0), (xd, 0.315)], lambda t: 0.080 * np.sin(np.pi * np.clip(0.30 + 0.70 * t, 0, 1)) ** 0.8 + 1e-4, 0.0, k=0.35, groove=0.5, gw=0.12)
        leaf(R, [(x, -0.012), (x, 0.30)], 0.150, 0.016, lobes=5, k=0.62, lift=0.030, tipup=0.030, ang=52, seed=i, shape=lambda u: np.sin(np.pi * np.clip(0.24 + 0.66 * u, 0, 1)) ** 0.6)
        ell(R, x, 0.303, 0.034, 0.022, 0.070, k=0.026)
    blade(R, [(-0.02, 0.006), (w + 0.02, 0.006)], 0.010, 0.03, k=1.2)
    finish("leaftip", R, 0.12, 0.0, wear=0.9)
@job
def beads():   # bead and reel; 0.36 × 0.09 m
    w, h = 0.40, 0.10; R = Rel(w, h, 512)
    for i in range(2):
        x = 0.2 * i + 0.075; ell(R, x, 0.05, 0.056, 0.038, 0.006, k=0.036)
        for dx in (0.072, 0.098): ell(R, x + dx, 0.05, 0.0105, 0.036, 0.004, k=0.032, p=2.6)
    for y in (0.006, 0.094): blade(R, [(-0.02, y), (w + 0.02, y)], 0.006, 0.004, k=1.2)
    finish("beads", R, 0.045, 0.0, wear=0.7)
@job
def guilloche():   # beams: two interlaced ribbons round small flowers; 0.9 × 0.45 m
    w, h = 0.9, 0.45; R = Rel(w, h, 768); t = np.linspace(-0.02, 1.02, 400)
    for s in (1, -1):
        y = h / 2 + s * 0.130 * np.cos(2 * np.pi * t); C = np.c_[t * w, y]; over = lambda t, s=s: 0.012 + 0.020 * (0.5 + 0.5 * np.sin(2 * np.pi * (t * 1.04 - 0.02)) * s)
        for o, ww in ((0.030, 0.0125), (0, 0.018), (-0.030, 0.0125)): T, N = frame(C); blade(R, C + N * o, ww, over, k=0.9)
    for x in (0.0, 0.45, 0.9): rosette(R, x, h / 2, 0.088, 0.004, n=5, k=0.7, rot=0.3, seeds=False)
    for x in (0.225, 0.675):
        for s in (1, -1): leaf(R, [(x, h / 2 + s * 0.045), (x, h / 2 + s * 0.170)], 0.060, 0.004, lobes=3, k=0.7, seed=3)
    for y in (0.018, 0.432): blade(R, [(-0.02, y), (w + 0.02, y)], 0.016, 0.004, k=1.0)
    finish("guilloche", R, 0.07, 0.0, (15, 34, 78), wear=0.8)
@job
def rosace():   # the coffers' heart: a great double rosette, 1 × 1 m, cut out
    R = Rel(1, 1, 1024, wrap=False)
    for i in range(8):
        a = 2 * math.pi * (i + 0.5) / 8; d = np.array([math.cos(a), math.sin(a)]); leaf(R, 0.5 + d * np.linspace(0.14, 0.47, 10)[:, None], 0.105, 0.0, lobes=4, k=0.75, lift=0.02, tipup=0.02, seed=40 + i, ang=44)
    rosette(R, 0.5, 0.5, 0.45, 0.018, n=8, k=0.78); finish("rosace", R, 0.24, 0.0, alpha=True)
@job
def capital():   # a Corinthian capital seen from the front: two rows of acanthus, corner volutes, helices, abacus with its flower; 1.5 × 1.2 m, cut out
    R = Rel(1.5, 1.2, 1024, wrap=False); cx = 0.75
    n = 2400; yy = np.linspace(0, 1.03, n); bell = 0.44 + 0.10 * (yy / 1.03) ** 3; s = np.linspace(-1, 1, 2600); R.splat(cx + bell[:, None] * s, np.repeat(yy[:, None], 2600, 1), np.broadcast_to(0.0, (n, 2600)))
    ell(R, cx, 0.52, 0.50, 0.60, 0.0, k=0.05, p=8)
    for x, l, W in ((-0.36, 0.68, 0.185), (0.0, 0.72, 0.200), (0.36, 0.68, 0.185)): leaf(R, cat([(cx + x * 0.86, 0.04), (cx + x * 0.94, 0.30), (cx + x * 1.10, l)], 14), W, 0.060, lobes=5, k=0.72, lift=0.05, tipup=0.06, seed=int(50 + x * 10), ang=52)
    for x in (-0.34, 0.34):   # stalks and the corner volutes with their leaves
        sg = 1 if x > 0 else -1; C = np.r_[cat([(cx + sg * 0.20, 0.42), (cx + sg * 0.26, 0.66), (cx + sg * 0.40, 0.90), (cx + sg * 0.545, 0.965)], 20)[:-1], spiral(cx + sg * 0.560, 0.870, 0.098, 0.018, math.pi / 2, -sg * 1.6)]
        blade(R, C, lambda t: 0.034 - 0.012 * t, lambda t: 0.10 + 0.05 * t, k=1.1, groove=0.5, gw=0.4); ell(R, cx + sg * 0.560, 0.870, 0.024, 0.024, 0.165, k=0.03)
        C = np.r_[cat([(cx + sg * 0.17, 0.42), (cx + sg * 0.15, 0.68), (cx + sg * 0.10, 0.86)], 20)[:-1], spiral(cx + sg * 0.095, 0.800, 0.060, 0.014, math.pi / 2, sg * 1.4)]; blade(R, C, lambda t: 0.024 - 0.008 * t, 0.10, k=1.1, groove=0.45, gw=0.4); ell(R, cx + sg * 0.095, 0.80, 0.017, 0.017, 0.13, k=0.024)
        leaf(R, cat([(cx + sg * 0.22, 0.48), (cx + sg * 0.34, 0.70), (cx + sg * 0.53, 0.80)], 14), 0.085, 0.070, lobes=4, k=0.7, tipup=0.04, seed=77)
    for x in (-0.50, -0.25, 0.0, 0.25, 0.50): leaf(R, cat([(cx + x * 0.84, 0.0), (cx + x * 0.92, 0.18), (cx + x * 1.06, 0.40)], 14), 0.168, 0.105, lobes=5, k=0.72, lift=0.05, tipup=0.075, seed=int(60 + x * 20), ang=52)
    s = np.linspace(-1, 1, 3400)   # abacus: concave plan → proud corners; three steps
    for y0, y1, z, hw in ((0.985, 1.05, 0.13, 0.66), (1.05, 1.085, 0.155, 0.69), (1.085, 1.185, 0.175, 0.72)): v = np.linspace(0, 1, 300); zz = z + 0.09 * np.abs(s) ** 2.2; e = np.sqrt(np.clip(1 - np.abs(2 * v - 1) ** 6, 0, 1)); R.splat(np.repeat((cx + hw * s)[None], 300, 0), np.repeat((y0 + (y1 - y0) * v)[:, None], 3400, 1), zz[None] + 0.02 * e[:, None])
    rosette(R, cx, 1.085, 0.115, 0.17, n=6, k=0.7); finish("capital", R, 0.32, 0.0, alpha=True)
def husk(R, C, w0, w1, z, n):   # a garland of laurel: paired leaves along C with berries
    C, L = resample(C, 200); T, N = frame(C)
    for i in range(n):
        q = i / (n - 1); j = int(6 + q * 186); w = w0 + (w1 - w0) * math.sin(math.pi * q); s = 1 if q <= 0.5 else -1
        for o in (-1, 0, 1):
            d = T[j] * s * 0.86 + N[j] * o * 0.62; d /= np.hypot(*d); P = C[j] + N[j] * o * w * 0.30; blade(R, [P - d * w * 0.55, P + d * w * 0.75], lambda t, w=w: w * 0.27 * np.sin(np.pi * np.clip(0.08 + 0.92 * t, 0, 1)) ** 0.8 + 1e-4, z + w * (0.36 if o == 0 else 0.12) + 0.004 * (i % 2), k=0.9, groove=0.5, gw=0.16)
        if i % 3 == 1: ell(R, *(C[j] + N[j] * w * 0.62 * (1 if i % 2 else -1)), w * 0.17, w * 0.17, z + w * 0.35, k=w * 0.17)
@job
def festoon():   # wall and stage panels: a hanging laurel garland between ribbon bows, tassel ends; 2.4 × 1.2 m, cut out
    R = Rel(2.4, 1.2, 1024, wrap=False); t = np.linspace(0, 1, 60); C = np.c_[0.32 + 1.76 * t, 0.93 - 0.62 * np.sin(np.pi * t) ** 0.85]; husk(R, C, 0.07, 0.16, 0.0, 30)
    for s in (0.32, 2.08):
        g = 1 if s > 1 else -1; husk(R, np.array([(s, 0.92), (s + g * 0.02, 0.5), (s, 0.10)]), 0.05, 0.10, 0.0, 13)
        for q in (1, -1):
            P = cat([(s, 0.93), (s + q * 0.11, 1.07), (s + q * 0.21, 1.03), (s + q * 0.15, 0.92), (s, 0.93)], 14); blade(R, P, lambda t: 0.034 * (0.5 + 0.5 * np.sin(np.pi * t)) + 0.006, 0.06, k=0.7, groove=0.4, gw=0.3); blade(R, cat([(s, 0.92), (s + q * 0.09, 0.82), (s + q * 0.07, 0.70), (s + q * 0.16, 0.58)], 14), lambda t: 0.018 + 0.016 * t, 0.045, k=0.7, groove=0.5, gw=0.4)
        rosette(R, s, 0.94, 0.085, 0.07, n=5, k=0.7)
    rosette(R, 1.2, 0.30, 0.10, 0.10, n=6, k=0.7); finish("festoon", R, 0.26, 0.0, alpha=True)
@job
def cartouche():   # the crest over the stage: a lyre in a laurel wreath on an oval shield, a frame of scrolls, a shell on top, acanthus wings, garlands; 5.2 × 2.9 m, cut out
    R = Rel(5.2, 2.9, 2048, wrap=False); cx, cy = 2.6, 1.42; a = np.linspace(0, 2 * np.pi, 700)
    ox, oy = 0.60, 0.78; u, v = np.meshgrid(np.linspace(-1, 1, 2000), np.linspace(-1, 1, 2600)); q = u * u + v * v; ok = q < 1; R.splat((cx + u * ox)[ok], (cy + v * oy)[ok], 0.10 + 0.085 * np.sqrt(1 - q[ok] * 0.98))   # the domed field
    for i in range(30): t = 2 * math.pi * i / 30; blade(R, [(cx + 0.18 * math.cos(t), cy + 0.10 + 0.20 * math.sin(t)), (cx + ox * 0.93 * math.cos(t), cy + oy * 0.93 * math.sin(t))], lambda t: 0.003 + 0.010 * t, lambda t: 0.183 - 0.052 * t ** 2.2, k=0.6)   # fine rays engraved proud
    for k, w, z in ((1.06, 0.030, 0.15), (1.18, 0.050, 0.17), (1.31, 0.028, 0.13)): blade(R, np.c_[cx + ox * k * np.cos(a), cy + oy * k * 0.985 * np.sin(a)], w, z, k=0.95, groove=0.4 if w > .04 else 0, gw=0.25)
    for i in range(56): t = 2 * math.pi * i / 56; ell(R, cx + ox * 1.18 * math.cos(t), cy + oy * 1.162 * math.sin(t), 0.026, 0.026, 0.205, k=0.030)
    for s in (1, -1):   # the lyre: horns, cross bar, strings; the wreath round it
        C = cat([(cx + s * 0.03, cy - 0.30), (cx + s * 0.16, cy - 0.25), (cx + s * 0.225, cy - 0.10), (cx + s * 0.155, cy + 0.08), (cx + s * 0.165, cy + 0.24), (cx + s * 0.245, cy + 0.335)], 16); blade(R, C, lambda t: 0.042 - 0.020 * t, 0.19, k=1.15, groove=0.4, gw=0.3); ell(R, cx + s * 0.255, cy + 0.335, 0.034, 0.034, 0.20, k=0.04)
        husk(R, cat([(cx + s * 0.03, cy - 0.60), (cx + s * 0.26, cy - 0.50), (cx + s * 0.42, cy - 0.20), (cx + s * 0.44, cy + 0.12), (cx + s * 0.33, cy + 0.46)], 16)[:], 0.085, 0.105, 0.155, 17)
    blade(R, [(cx - 0.20, cy + 0.225), (cx + 0.20, cy + 0.225)], 0.024, 0.215, k=1.2)
    for x in (-0.075, -0.025, 0.025, 0.075): blade(R, [(cx + x, cy - 0.23), (cx + x, cy + 0.225)], 0.0085, 0.20, k=1.6)
    ell(R, cx, cy - 0.315, 0.125, 0.055, 0.19, k=0.06); rosette(R, cx, cy - 0.62, 0.10, 0.20, n=6, k=0.7)
    for i in range(11):   # the shell
        t = math.pi * (0.5 + (i - 5) * 0.098); L = 0.50 * (1 - 0.028 * abs(i - 5) ** 1.35); d = np.array([math.cos(t), math.sin(t)]); p = np.array([cx, 2.24]); blade(R, [p + d * 0.05, p + d * L], lambda t: 0.012 + 0.058 * t ** 0.9 * np.sqrt(np.clip(1 - ((t - 0.90) / 0.100).clip(0) ** 2, 0, 1)) + 1e-4, lambda t: 0.17 + 0.05 * np.sin(np.pi * t * 0.8), k=0.85, groove=0.25, gw=0.12)
    rosette(R, cx, 2.27, 0.135, 0.24, n=6, k=0.8)
    for s in (1, -1):   # C-scrolls round the frame, the wings, the garlands below
        X = lambda x: cx + s * x
        for pts, sp, w in (([(0.12, 2.18), (0.42, 2.30), (0.70, 2.20)], (0.74, 2.03, 0.165, 0.035, math.pi / 2, -1.55), 0.060), ([(0.16, 0.42), (0.40, 0.42), (0.62, 0.50)], (0.72, 0.68, 0.165, 0.035, -math.pi / 2 - 0.35, 1.45), 0.056)):
            q = cat([(X(x), y) for x, y in pts], 16)[:-1]; x0, y0, r0, r1, a0, tn = sp; S = spiral(0, 0, r0, r1, a0, tn); S = np.c_[cx + s * (x0 + S[:, 0]), y0 + S[:, 1]]; C = np.r_[q, S]; blade(R, C, lambda t, w=w: w * (0.55 + 0.45 * np.sin(np.pi * np.clip(0.2 + 0.7 * t, 0, 1))) * (1 - 0.35 * t), 0.17, k=1.0, groove=0.5, gw=0.42); ell(R, cx + s * x0, y0, 0.042, 0.042, 0.215, k=0.05)
        W1 = cat([(X(0.80), 1.30), (X(1.12), 1.62), (X(1.48), 1.60), (X(1.74), 1.36), (X(2.02), 1.20), (X(2.36), 1.24)], 16); blade(R, W1, lambda t: 0.046 - 0.026 * t, 0.05, k=1.2, groove=0.4, gw=0.3)
        S = spiral(0, 0, 0.30, 0.10, math.pi * 0.62, -1.15); S = np.c_[cx + s * (1.40 + S[:, 0]), 1.24 + S[:, 1]]; blade(R, S, lambda t: 0.036 - 0.012 * t, 0.06, k=1.2, groove=0.4, gw=0.3); rosette(R, X(1.40), 1.24, 0.150, 0.06, n=6, k=0.75)
        S2 = spiral(0, 0, 0.185, 0.06, -math.pi * 0.55, 1.1); S2 = np.c_[cx + s * (2.06 + S2[:, 0]), 1.42 + S2[:, 1]]; blade(R, S2, lambda t: 0.026 - 0.008 * t, 0.05, k=1.2, groove=0.4, gw=0.3); rosette(R, X(2.06), 1.42, 0.088, 0.05, n=5, k=0.75)
        for i, (pts, ww) in enumerate((([(0.78, 1.42), (1.00, 1.70), (1.30, 1.83), (1.62, 1.80)], 0.215), ([(0.80, 1.28), (0.96, 1.02), (1.20, 0.84), (1.52, 0.86)], 0.200), ([(1.50, 1.62), (1.78, 1.68), (2.00, 1.80), (2.22, 1.76)], 0.150), ([(1.62, 1.30), (1.82, 1.08), (2.06, 1.02), (2.34, 1.10)], 0.150), ([(2.10, 1.20), (2.28, 1.22), (2.44, 1.32), (2.55, 1.48)], 0.105), ([(0.74, 0.96), (0.90, 0.78), (1.12, 0.66), (1.36, 0.70)], 0.140), ([(0.76, 1.70), (0.90, 1.92), (1.08, 2.03), (1.30, 1.98)], 0.145))): leaf(R, cat([(X(x), y) for x, y in pts], 14), ww, 0.085, lobes=6 if ww > .12 else 5, k=0.78, lift=0.05, tipup=0.05, seed=200 + i)
        husk(R, cat([(X(0.05), 0.40), (X(0.36), 0.18), (X(0.72), 0.22), (X(0.98), 0.62)], 16), 0.06, 0.115, 0.06, 20)
    leaf(R, [(cx, 0.66), (cx, 0.10)], 0.16, 0.16, lobes=5, k=0.78, lift=0.05, tipup=0.05, seed=300); finish("cartouche", R, 0.44, 0.0, alpha=True, q=91)
@job
def lattice():   # organ screens beside the stage: a carved trellis of ogees with small flowers; 1.0 × 1.0 m, cut out
    R = Rel(1.0, 1.0, 768); t = np.linspace(-0.05, 1.05, 260)
    for s in (1, -1):
        for x0 in (0.0, 0.5, 1.0): C = np.c_[x0 + s * 0.125 * np.sin(2 * np.pi * t) , t]; blade(R, C, 0.026, 0.02, k=1.1, groove=0.4, gw=0.3)
    for x, y in ((0.0, 0.0), (0.5, 0.0), (1.0, 0.0), (0.0, 0.5), (0.5, 0.5), (1.0, 0.5), (0.0, 1.0), (0.5, 1.0), (1.0, 1.0)): rosette(R, x, y, 0.105, 0.025, n=5, k=0.75, seeds=False)
    for x, y in ((0.25, 0.25), (0.25, 0.75), (0.75, 0.25), (0.75, 0.75)):
        for i in range(4): t = math.pi / 2 * i; d = np.array([math.cos(t), math.sin(t)]); leaf(R, np.array([x, y]) + d * np.linspace(0.01, 0.105 if i % 2 == 0 else 0.20, 8)[:, None], 0.055, 0.01, lobes=3, k=0.75, seed=i)
    finish("lattice", R, 0.10, 0.0, alpha=True)
@job
def shell():   # a footlight's hood: a small scallop; 0.5 × 0.4 m, cut out
    R = Rel(0.5, 0.4, 512, wrap=False); p = np.array([0.25, 0.05])
    for i in range(9): t = math.pi * (0.5 + (i - 4) * 0.112); L = 0.32 * (1 - 0.020 * abs(i - 4) ** 1.4); d = np.array([math.cos(t), math.sin(t)]); blade(R, [p + d * 0.02, p + d * L], lambda t: 0.008 + 0.052 * t ** 0.9 * np.sqrt(np.clip(1 - ((t - 0.9) / 0.1).clip(0) ** 2, 0, 1)) + 1e-4, lambda t: 0.02 + 0.05 * np.sin(np.pi * t * 0.8), k=0.85, groove=0.25, gw=0.12)
    for q in (1, -1): blade(R, cat([(0.25, 0.04), (0.25 + q * 0.10, 0.035), (0.25 + q * 0.17, 0.06)], 12), lambda t: 0.028 - 0.014 * t, 0.03, k=1.0, groove=0.4)
    ell(R, 0.25, 0.055, 0.045, 0.045, 0.05, k=0.045); finish("shell", R, 0.14, 0.0, alpha=True)
@job
def plain():   # flat gold leaf for fillets, flutes and boxes: overlapping leaves, brush marks, red bole, hairline cracks; 1 × 1 m
    R = Rel(1.0, 1.0, 512); n = noise((R.Hh, R.W), 26, 11) * 0.0011 + noise((R.Hh, R.W), 7, 12) * 0.00035; R.H = n.astype(np.float32).ravel(); finish("plain", R, 0.02, -0.02, wear=1.5)
@job
def tuft():   # the seats' backs: deep-buttoned velvet, one seat wide; 0.47 × 0.30 m (own colours: grey, the shader's red is multiplied in)
    w, h = 0.47, 0.30; px = 512; hh = int(px * h / w); yy, xx = np.mgrid[0:hh, 0:px].astype(np.float32); x = xx / px * w; y = (hh - yy) / px * w; H = np.full((hh, px), 9.0, np.float32); px_, py_ = 0.094, 0.105; B = []
    for j in range(-1, 4):
        for i in range(-1, 7): B.append((i * px_ + (px_ / 2 if j % 2 else 0), j * py_ + 0.045))
    d = np.sort(np.stack([np.hypot(x - a, y - b) for a, b in B]), 0); H = 0.030 * np.sqrt(np.clip(d[0] / 0.075, 0, 1)); u = (x / px_ + (y - 0.045) / py_ * 0.5) % 1; v = (x / px_ - (y - 0.045) / py_ * 0.5) % 1; cr = np.minimum(np.minimum(u, 1 - u), np.minimum(v, 1 - v)) * px_; H = H * (0.55 + 0.45 * sm(cr / 0.022)); H = np.where(d[0] < 0.0095, 0.007 + 0.006 * np.sqrt(np.clip(1 - (d[0] / 0.0095) ** 2, 0, 1)), H); H = G(H, 5.0) + noise(H.shape, 0.7, 4) * 0.00022
    ppm = px / w; gy, gx = np.gradient(H); n = np.stack([-gx * ppm, gy * ppm, np.ones_like(H)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); cav = np.clip(sum(k * np.clip((G(H, s * ppm) - H) / (s * 0.8), 0, 1) for s, k in ((0.006, .5), (0.018, .8))), 0, 1); c = np.clip(0.84 + 0.05 * noise(H.shape, 11, 5) + 0.07 * noise(H.shape, 1.0, 6) - 0.32 * cav, 0.05, 1); c = np.where(d[0] < 0.0105, c * np.where(d[0] < 0.0092, 1.12, 0.45), c)
    sv = lambda k, a: Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(f"{OUT}/tuft_{k}.jpg", quality=90, subsampling=0); sv("diff", np.repeat(c[..., None], 3, -1)); sv("nor", n * .5 + .5); sv("arm", np.stack([1 - cav, 0.9 + 0 * c, 0 * c], -1)); sv("hgt", np.repeat((H / 0.032)[..., None], 3, -1)); print("tuft", H.shape)
@job
def damask():   # the walls' silk: palmettes in an ogee net, satin figure on a matt ground; 1.6 × 1.6 m (diff + nor only)
    R = Rel(1.6, 1.6, 1024); t = np.linspace(-0.03, 1.03, 260)
    for s in (1, -1):
        for x0 in (0.0, 0.8, 1.6): C = np.c_[x0 + s * 0.20 * np.sin(2 * np.pi * t), 1.6 * t]; blade(R, C, 0.022, 0.0, k=0.3); [leaf(R, C[j:j + 22] + np.array([0, 0]), 0.075, 0.0, lobes=3, k=0.4, seed=j) for j in range(6, 236, 26)]
    for x, y in ((0.4, 0.4), (1.2, 0.4), (0.4, 1.2), (1.2, 1.2), (0.0, 0.8), (0.8, 0.8), (1.6, 0.8), (0.0, 0.0), (0.8, 0.0), (1.6, 0.0), (0.0, 1.6), (0.8, 1.6), (1.6, 1.6)):
        big = (x % 0.8) > 0.1; k = 1.0 if not big else 0.92
        for a, L, W in ((90, 0.27, 0.085), (55, 0.21, 0.065), (125, 0.21, 0.065), (18, 0.16, 0.055), (162, 0.16, 0.055), (270, 0.22, 0.060), (235, 0.14, 0.045), (305, 0.14, 0.045)): d = np.array([math.cos(math.radians(a)), math.sin(math.radians(a))]) * k; leaf(R, np.array([x, y]) + d * np.linspace(0.02, L * (0.72 if big else 1), 10)[:, None], W * (0.8 if big else 1), 0.0, lobes=4, k=0.4, seed=a)
        rosette(R, x, y, 0.055, 0.02, n=5, k=0.4, seeds=False)
    H = R.H.reshape(R.Hh, R.W); f = lambda a: a.reshape(R.Hh // SS, SS, R.W // SS, SS).mean((1, 3)); m = G(f((H > -0.5).astype(np.float32)), 0.8, True); h = G(np.where(f(H) > -0.2, f(np.maximum(H, 0)), 0), 1.2, True); yy, xx = np.mgrid[0:m.shape[0], 0:m.shape[1]]; thr = 0.03 * np.sin(yy * 2.1) + 0.035 * noise(m.shape, 1.2, 8) + 0.05 * noise(m.shape, 40, 9)
    ln = np.clip(m * (0.80 + 5 * (h - G(h, 6, True))), 0, 1); col = np.array([0.52, 0.57, 0.68]) * (1 + thr)[..., None] * (1 - ln[..., None]) + np.array([0.80, 0.83, 0.90]) * (1 + thr)[..., None] * ln[..., None]; gy, gx = np.gradient(m * 1.6 + h * 40); n = np.stack([-gx * 0.5, gy * 0.5, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    for k, a in (("diff", col), ("nor", n * .5 + .5)): Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(f"{OUT}/damask_{k}.jpg", quality=88)
    print("damask", col.shape)
for n in (sys.argv[1:] or list(JOB)): JOB[n]()
