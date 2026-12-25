# V49 builder D: makes the castle's own maps in public/tex/d50_own/ from CC0 sources (Poly Haven) + drawn relief. python3 scratchpad/d50_maps.py <folder with evening.jpg>
import sys, os, math, numpy as np
from PIL import Image, ImageFilter
Image.MAX_IMAGE_PIXELS = None
SRC = sys.argv[1]; T = "public/tex/"; OUT = T + "d50_own/"; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(5)
def lin(a): return (a / 255.0) ** 2.2
def srgb(a): return (np.clip(a, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)
def blur(a, r):
    R = int(3 * r) + 1; k = np.exp(-0.5 * (np.arange(-R, R + 1) / r) ** 2); k /= k.sum(); a = np.pad(a.astype(np.float32), R, mode="reflect")
    F = lambda m, ax: np.fft.irfft(np.fft.rfft(m, axis=ax) * np.fft.rfft(np.roll(np.pad(k, (0, m.shape[ax] - len(k))), -R))[(slice(None), None) if ax == 0 else (None, slice(None))], n=m.shape[ax], axis=ax)
    return F(F(a, 0), 1)[R:-R, R:-R].astype(np.float32)
# ── sky: evening_road_01_puresky, its blue turned to violet, its clouds to rose and peach ──
im = Image.open(SRC + "/evening.jpg").convert("RGB").crop((1500, 330, 7100, 2110)).resize((2560, 1216), Image.LANCZOS)
a = lin(np.asarray(im).astype(np.float32)); L = a @ np.array([.2126, .7152, .0722]); warm = np.clip((a[..., 0] - 0.55 * a[..., 2]) / (a.max(-1) + 1e-3), 0, 1)   # 0 in the blue, 1 on the clouds
h, w = L.shape; y = np.linspace(0, 1, h)[:, None]
def ramp(t, stops):
    t = np.clip(t, 0, 1); out = np.zeros(t.shape + (3,))
    for i in range(len(stops) - 1):
        a0, c0 = stops[i]; a1, c1 = stops[i + 1]; k = np.clip((t - a0) / (a1 - a0), 0, 1)[..., None]; m = ((t >= a0) & (t <= a1))[..., None]
        c0 = lin(np.array(c0, float)); c1 = lin(np.array(c1, float)); out = np.where(m, c0 + (c1 - c0) * k, out)
    return out
yy = np.repeat(y, w, 1)
clear = ramp(yy, [(0, (66, 52, 128)), (.35, (104, 78, 160)), (.62, (170, 110, 178)), (.82, (240, 158, 170)), (.93, (255, 196, 158)), (1.001, (255, 206, 160))])
cloud = ramp(yy, [(0, (196, 138, 190)), (.35, (232, 150, 186)), (.62, (252, 164, 172)), (.85, (255, 190, 150)), (1.001, (255, 214, 160))])
shade = ramp(yy, [(0, (84, 62, 134)), (.4, (124, 84, 156)), (.75, (190, 116, 158)), (1.001, (226, 150, 150))])
loc = blur(L.astype(np.float32), 40); lit = np.clip(0.5 + (L - loc) / (loc * 0.9 + 0.02), 0, 1); lit = lit * lit * (3 - 2 * lit)
cl = shade + (cloud - shade) * lit[..., None]; k = np.clip((warm - 0.12) / 0.42, 0, 1); k = (k * k * (3 - 2 * k))[..., None]
o = clear + (cl - clear) * k * 0.95; Image.fromarray(srgb(o)).save(OUT + "sky.jpg", quality=90)
# a small equirect of the same sky for reflections: sky above, violet ground below
env = np.zeros((256, 512, 3)); sm = np.asarray(Image.fromarray(srgb(o)).resize((512, 116))).astype(float); env[12:128] = lin(sm); env[:12] = lin(sm[:1]); g = np.linspace(0, 1, 128)[:, None, None]
env[128:] = lin(np.array([[120, 84, 120]], float)) * (1 - g) + lin(np.array([[46, 36, 66]], float)) * g
xx = np.linspace(-1, 1, 512); glow = np.exp(-((xx + 0.45) / 0.16) ** 2)[None, :, None] * np.exp(-((np.linspace(0, 2, 256) - 0.9) / 0.14) ** 2)[:, None, None]; env = env + glow * lin(np.array([255, 205, 150], float)) * 1.0
Image.fromarray(srgb(env)).save(OUT + "env.jpg", quality=92)
# ── slates: the CC0 set carries a lead flashing on top; keep whole rows below it ──
for kk in ("diff", "nor_gl", "rough"):
    p = f"{T}d50_roof_slates_03/d50_roof_slates_03_{kk}_1k.jpg"; q = Image.open(p)
    if q.size[1] == 1024 and not os.path.exists(OUT + "slate_done"): q.crop((0, 74, 1024, 74 + 919)).resize((1024, 1024), Image.LANCZOS).save(p, quality=90)
open(OUT + "slate_done", "w").write("1")
# ── carved relief (height → normal + cavity) ──
def field(w, h): return np.zeros((h, w), np.float32)
def dab(H, x, y, r, z, tile=True):
    hh, ww = H.shape; R = int(r) + 2; ix = int(round(x)); iy = int(round(y)); xs = np.arange(ix - R, ix + R + 1); ys = np.arange(iy - R, iy + R + 1); d = np.hypot(xs[None] - x, ys[:, None] - y) / r
    v = np.where(d < 1, z * np.sqrt(np.clip(1 - d * d, 0, 1)), 0).astype(np.float32); xs = xs % ww
    ok = (ys >= 0) & (ys < hh); ys = ys[ok]; v = v[ok]; H[np.ix_(ys, xs)] = np.maximum(H[np.ix_(ys, xs)], v)
def stroke(H, pts, r0, r1, z0, z1):
    n = len(pts)
    for i, (x, y) in enumerate(pts): t = i / max(1, n - 1); dab(H, x, y, r0 + (r1 - r0) * t, z0 + (z1 - z0) * t)
def leaf(H, x, y, ang, L, curl=0.6, z=1.0):   # an acanthus leaf: a ribbed spine with lobes on both sides
    n = 26; px, py, a = x, y, ang; sp = []
    for i in range(n): sp.append((px, py, a)); a += curl / n; px += math.cos(a) * L / n; py += math.sin(a) * L / n
    for i in range(3, n, 3):
        X, Y, A = sp[i]; t = i / n; l = L * 0.42 * math.sin(math.pi * min(1, t * 0.85 + 0.15)) + L * 0.05
        for s in (-1, 1):
            q = []; aa = A + s * 0.95; X1, Y1 = X, Y
            for j in range(12): q.append((X1, Y1)); aa -= s * 0.075; X1 += math.cos(aa) * l / 12; Y1 += math.sin(aa) * l / 12
            stroke(H, q, L * 0.055, L * 0.030, z * 0.55, z * 0.80)
    stroke(H, [(p[0], p[1]) for p in sp], L * 0.055, L * 0.03, z * 0.95, z * 0.7)
def rose(H, x, y, R, z=1.0, n=6):
    for ring, (rr, m, sz) in enumerate(((0.66, n, 0.36), (0.36, n, 0.26))):
        for i in range(m): a = 2 * math.pi * (i + 0.5 * ring) / m; dab(H, x + math.cos(a) * R * rr, y + math.sin(a) * R * rr, R * sz, z * (0.7 + 0.18 * ring))
    dab(H, x, y, R * 0.2, z * 1.12)
def out(H, name, k, q=90, wrapy=False):
    H = H + blur(rng.random(H.shape).astype(np.float32), 1.2) * 0.05 + blur(rng.random(H.shape).astype(np.float32), 5) * 0.12
    P = np.pad(H, ((0, 0), (8, 8)), mode="wrap"); P = np.pad(P, ((8, 8), (0, 0)), mode="wrap" if wrapy else "edge"); S = blur(P, 1.1); gx = (np.roll(S, -1, 1) - np.roll(S, 1, 1))[8:-8, 8:-8] * k; gy = (np.roll(S, -1, 0) - np.roll(S, 1, 0))[8:-8, 8:-8] * k
    n = np.stack([-gx, gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); Image.fromarray(((n * .5 + .5) * 255).astype(np.uint8)).save(OUT + name + "_nor.jpg", quality=q)
    PB = np.pad(H, ((40, 40), (40, 40)), mode="wrap"); cav = np.clip(1 - 1.15 * np.clip(blur(PB, 16)[40:-40, 40:-40] - H, 0, 1) - 0.5 * np.clip(0.30 - H, 0, 1), 0.28, 1); Image.fromarray((cav * 255).astype(np.uint8)).save(OUT + name + "_ao.jpg", quality=q)
# rinceau: a running vine with spirals, a rose in each spiral, acanthus on the stem; a bead row and a fillet on both edges. 4 : 1, tiles along x
W, Hh = 2048, 512; H = field(W, Hh); P = W / 2
for i in range(2):
    s = 1 if i == 0 else -1; cx = P * (i + 0.5); cy = Hh / 2
    stem = [(P * i + P * t, cy - s * 0.30 * Hh * math.cos(math.pi * (t * 2 - 1) / 2 + math.pi / 2 * 0) * math.sin(math.pi * t) * 0 - s * 120 * math.sin(math.pi * 1 * t)) for t in np.linspace(0, 1, 260)]
    stroke(H, stem, 19, 19, 0.8, 0.8)
    for sgn, ox in ((1, 0.30), (-1, 0.70)):
        X0 = P * i + P * ox; Y0 = cy + s * 38; sp = []
        for t in np.linspace(0, 1, 240): a = (math.pi * 0.5 * s * -1) + sgn * t * 2 * math.pi * 1.25; r = 128 * (1 - t) ** 0.8 + 34; sp.append((X0 + math.cos(a) * r, Y0 + math.sin(a) * r))
        stroke(H, sp, 17, 11, 0.8, 0.75); rose(H, X0, Y0, 50, 1.0, 6)
        for q in (30, 75, 120): a = math.atan2(sp[q + 1][1] - sp[q][1], sp[q + 1][0] - sp[q][0]); leaf(H, sp[q][0], sp[q][1], a - sgn * 0.75, 92, curl=0.9 * sgn, z=0.95)
    for t0 in (0.04, 0.5, 0.9): q = int(t0 * 259); a = math.atan2(stem[min(259, q + 2)][1] - stem[q][1], stem[min(259, q + 2)][0] - stem[q][0] + 1e-6); leaf(H, stem[q][0], stem[q][1], a - 0.7 * s, 120, curl=0.8 * s); leaf(H, stem[q][0], stem[q][1], a + 0.6 * s, 84, curl=-0.7 * s)
for x in range(0, W, 32): dab(H, x + 16, 30, 13, 0.95); dab(H, x + 16, Hh - 30, 13, 0.95)
H[:10] = 1.0; H[50:58] = 0.8; H[-10:] = 1.0; H[-58:-50] = 0.8; out(H, "rinceau", 5.5)
# diaper: quatrefoils in a lattice with a rose in each, 1 : 1, tiles both ways
W = 1024; H = field(W, W)
yy, xx = np.mgrid[0:W, 0:W].astype(np.float32); c = W / 2; u = np.abs(((xx + yy) / c) % 1 - .5) * 2; v = np.abs(((xx - yy) / c) % 1 - .5) * 2; d = np.minimum(1 - u, 1 - v) * c / 2 / math.sqrt(2)
H = np.maximum(H, np.where(d < 26, 0.85 * np.sqrt(np.clip(1 - (d / 26) ** 2, 0, 1)), 0).astype(np.float32))
for (X, Y) in [(0, c), (c, 0), (W, c), (c, W), (0, 0 + c)] + [(c / 1, 0)]:
    pass
cen = [(x * c / 1 + c / 2 * 0, y * c) for x in range(3) for y in range(3)]
def rose2(X, Y):
    for dx in (-W, 0, W):
        for dy in (-W, 0, W):
            if -200 < X + dx < W + 200 and -200 < Y + dy < W + 200:
                rose(H, X + dx, Y + dy, 100, 1.0, 5)
                for a in range(4): leaf(H, X + dx + 96 * math.cos(a * math.pi / 2), Y + dy + 96 * math.sin(a * math.pi / 2), a * math.pi / 2, 84, curl=0.0, z=0.85)
for X, Y in ((c / 2, 0), (0, c / 2), (c, c / 2), (c / 2, c), (c * 1.5, 0), (0, c * 1.5), (c, c * 1.5), (c * 1.5, c)): rose2(X, Y)
out(H, "diaper", 5.0, wrapy=True)
for n in ("rinceau", "diaper"): s = Image.open(OUT + n + "_nor.jpg"); print(n, s.size)
