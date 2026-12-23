# V48 builder E: bakes the runway's ridges, dawn sky, drifting-snow print and the leather case's hide (own work, numpy only, seeded).
#   python3 scratchpad/e48_bake.py ridges sky marks hide
import sys, numpy as np
from PIL import Image
OUT = "public/tex/e48_baked/"; AZ0, AZ1 = -28.0, 42.0      # the panels' azimuths (deg, + = right of the runway's axis)
F = np.float32
def hx(s): return np.array([int(s[i:i+2], 16) for i in (1, 3, 5)], F) / 255
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def perlin(x, y, seed, px=0, py=0):
    xi = np.floor(x).astype(np.int64); yi = np.floor(y).astype(np.int64); xf = (x - xi).astype(F); yf = (y - yi).astype(F)
    def g(ix, iy, dx, dy):
        if px: ix = ix % px
        if py: iy = iy % py
        h = (ix * 374761393 + iy * 668265263 + seed * 1274126177) & 0xffffffff; h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff; h = h ^ (h >> 16)
        a = (h & 1023).astype(F) * F(2 * np.pi / 1024); return np.cos(a) * dx + np.sin(a) * dy
    u = xf**3 * (xf * (xf * 6 - 15) + 10); v = yf**3 * (yf * (yf * 6 - 15) + 10)
    a = g(xi, yi, xf, yf); b = g(xi + 1, yi, xf - 1, yf); c = g(xi, yi + 1, xf, yf - 1); d = g(xi + 1, yi + 1, xf - 1, yf - 1)
    return ((a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v) * F(1.5)
def fbm(x, y, o, seed, px=0, py=0, gain=0.5):
    s = 0; a = 1; n = 0
    for i in range(o): s = s + a * perlin(x * 2**i, y * 2**i, seed + i * 17, px * 2**i, py * 2**i); n += a; a *= gain
    return s / n
def ridged(x, y, o, seed):
    s = 0; a = 0.5; w = 1.0
    for i in range(o):
        n = 1 - np.abs(perlin(x * 2.03**i, y * 2.03**i, seed + i * 31)); n = n * n * w; s = s + n * a; w = np.clip(n * 1.7, 0, 1); a *= 0.5
    return s
def save(a, name, dither=0, **k):
    n = (np.random.default_rng(5).random(a.shape) - 0.5) if dither else 0
    Image.fromarray(np.clip(a * 255 + n + 0.5, 0, 255).astype(np.uint8)).save(OUT + name, **k)

def ridges():
    E0, E1 = -0.8, 13.2; W, H = 3360, 672; SSY = 2; ppx = W / (AZ1 - AZ0)
    az = np.radians(np.linspace(AZ0, AZ1, W)).astype(F); D = np.geomspace(700, 11000, 2400).astype(F)
    d, a = np.meshgrid(D, az, indexing="ij"); x = d * np.sin(a); z = d * np.cos(a); deg = np.degrees(a)
    p = perlin(x / 1500, z / 1500, 3); q = perlin(x / 1500, z / 1500, 4)
    r = ridged((x + 260 * p) / 2300, (z + 260 * q) / 2300, 9, 40); del p, q     # 0..~1, sharp crests
    # three belts: foothills, the main range (a notch over the runway's end), the far range
    side = ss(1.0, 13, np.abs(deg - 3.0))
    foot = 210 * ss(1300, 2500, d) * (1 - ss(2700, 3700, d)) * (0.35 + 0.65 * side)
    main = 1190 * ss(3000, 5600, d) * (1 - ss(6000, 7600, d)) * (0.38 + 0.62 * side) * (1 + 0.16 * np.sin(deg / 5.2 + 0.8))
    far = 1500 * ss(7400, 9600, d) * (0.62 + 0.2 * np.sin(deg / 7 + 2.2))
    h = ((foot + main + far) * (0.22 + 1.02 * r) + 14 * fbm(x / 240, z / 240, 3, 9) * ss(900, 1500, d)).astype(F); del foot, main, far, side, r
    gx = np.gradient(h, axis=1) / (d * (az[1] - az[0])); gz = np.gradient(h, axis=0) / np.gradient(D)[:, None]
    nx = -(gx * np.cos(a) + gz * np.sin(a)); nz = -(-gx * np.sin(a) + gz * np.cos(a)); L = np.sqrt(nx * nx + nz * nz + 1); nx /= L; nz /= L; ny = 1 / L; del gx, gz, L
    S = np.array([-0.74, 0.42, -0.52]); S = S / np.linalg.norm(S); lam = np.clip(nx * S[0] + ny * S[1] + nz * S[2], 0, 1).astype(F); del nx, nz
    n1 = fbm(x / 60, h / 26 + z / 90, 4, 77); n2 = fbm(x / 190, z / 190, 4, 88).astype(F)
    rock = (ss(0.0, 0.1, (0.70 - ny) + 0.13 * n1 + 0.10 * n2) * ss(120, 330, h)).astype(F)
    strata = (0.5 + 0.5 * np.clip(fbm(x / 150, h / 13, 4, 99) * 1.6, -1, 1)).astype(F)
    dens = (ss(-0.12, 0.3, fbm(x / 420, z / 420, 4, 123) + 0.22) * (1 - ss(210, 390, h + 90 * n2)) * ss(0.62, 0.8, ny) * ss(820, 1150, d)).astype(F); del x, z, n1, ny, deg
    el = np.degrees(np.arctan2(h - 6, d)); cm = np.maximum.accumulate(el, axis=0)
    rows = np.linspace(E1, E0, H * SSY).astype(F); idx = np.empty((H * SSY, W), np.int32)
    for c in range(W): idx[:, c] = np.searchsorted(cm[:, c], rows)
    hit = idx < len(D); idc = np.minimum(idx, len(D) - 1); cc = np.arange(W)[None]; pk = lambda A_: A_[idc, cc][..., None]
    l_, n_, k_, t_, f_ = pk(lam), pk(n2), pk(rock), pk(strata), pk(dens)
    snow = (hx("#7F9CCB") * (1 - l_) + hx("#FFF1E2") * l_) * (0.94 + 0.10 * n_); rk = (hx("#28344A") * (1 - t_) + hx("#535C6E") * t_) * (0.62 + 0.95 * l_)
    img = snow * (1 - k_) + rk * k_; img = (img * (1 - 0.5 * f_) + hx("#30485C") * 0.5 * f_).astype(F)
    dep = np.where(hit, D[idc], 1e9); hh = h[idc, cc]
    def haze(c, dd, hh): k = 1 - np.exp(-(dd + 900) / 7000); low = 0.42 * np.exp(-np.maximum(hh, 0) / 55) * ss(900, 3200, dd); k = 1 - (1 - k) * (1 - low); return c * (1 - k[..., None]) + hx("#9FB7D8") * k[..., None]
    img = haze(img, np.where(hit, dep, 1000), hh).astype(F); A = hit.astype(F)
    # conifers, far to near, with a depth test against the ground
    R = np.random.default_rng(48); N = 360000; td = np.sqrt(R.random(N)) * 4300 + 900; ta = R.random(N) * W; o = np.argsort(-td); td = td[o]; ta = ta[o]; vr = R.random(N)
    di = np.searchsorted(D, td).clip(1, len(D) - 1); ci = ta.astype(int); keep = (R.random(N) < dens[di, ci]) & (el[di, ci] >= cm[di - 1, ci] - 0.25); ppd = H * SSY / (E1 - E0)
    cnt = 0; sh = {}
    for q in np.where(keep)[0]:
        dd = td[q]; th = 13 + 13 * vr[q]; hp = np.degrees(th / dd) * ppd; wp = np.degrees(th * 0.2 / dd) * ppx; hi = max(3, int(round(hp))); b = int((E1 - el[di[q], ci[q]]) * ppd) + 1; t = b - hi
        if t < 1 or b >= H * SSY: continue
        wi = max(1, int(np.ceil(wp))); x0 = ci[q] - wi; x1 = ci[q] + wi + 1
        if x0 < 0 or x1 > W: continue
        key = (hi, wi, q % 7)
        if key not in sh:
            yy = (np.arange(hi) + 0.5)[:, None] / hi; sgn = np.arange(-wi, wi + 1)[None] / (wp + 1e-6); xx = np.abs(sgn); tier = yy * 6 % 1; half = yy * (0.55 + 0.45 * tier) + 0.02
            m = np.clip((half - xx) * wp + 0.6, 0, 1); lit = np.clip(0.5 - sgn * 0.9, 0, 1) * (1 - tier) * (0.55 + 0.45 * np.random.default_rng(q % 7).random((hi, 2 * wi + 1))); sh[key] = (m.astype(F), lit.astype(F))
        m, lit = sh[key]; sl = (slice(t, b), slice(x0, x1)); m = m * (dep[sl] > dd * 0.97)
        c = hx("#16283A") * (1 - lit[..., None]) + hx("#D5E0EE") * lit[..., None]
        c = haze(c, np.full(m.shape, dd, F), np.full(m.shape, h[di[q], ci[q]], F)); img[sl] = img[sl] * (1 - m[..., None]) + c * m[..., None]; A[sl] = np.maximum(A[sl], m); cnt += 1
    print("trees", cnt)
    A2 = A.reshape(H, SSY, W).mean(1); P = (img * A[..., None]).reshape(H, SSY, W, 3).mean(1) / np.maximum(A2, 1e-3)[..., None]
    for r_ in range(H - 2, -1, -1): e = A2[r_] < 0.02; P[r_][e] = P[r_ + 1][e]     # bleed colour under the transparent edge
    save(np.dstack([P, A2]), "ridges.png")

def sky():
    W, H = 2800, 1280; E0, E1 = -1.0, 31.0
    a = np.radians(np.linspace(AZ0, AZ1, W)).astype(F)[None]; e = np.linspace(E1, E0, H).astype(F)[:, None]
    c = np.interp(e[:, 0], [-1, 1, 5, 10, 17, 31], [0, 1, 2, 3, 4, 5]); st = np.array([hx(s) for s in ("#E3C4A6", "#E9C7A4", "#DDC2B4", "#AFB9CC", "#7FA0C9", "#4676AE")]); i = np.minimum(c.astype(int), 4); f = (c - i)[:, None]; f = f * f * (3 - 2 * f) * 0.4 + f * 0.6
    base = (st[i] * (1 - f) + st[i + 1] * f)[:, None, :].repeat(W, 1).astype(F)
    az = np.degrees(a); glow = np.exp(-((az - 7) / 15) ** 2 - ((e - 2.0) / 5.5) ** 2)[..., None]; base = base * (1 - 0.6 * glow) + hx("#FFD9A8") * 0.6 * glow
    def deck(hgt, sx, sz, seed, o):
        t = hgt / np.tan(np.radians(np.maximum(e, 0) + 1.6)); X = t * np.tan(a); Z = t * np.ones_like(X)
        def den(X, Z): wx = 0.6 * perlin(X * sx * 0.7, Z * sz * 0.7, seed + 7); return fbm(X * sx + wx, Z * sz + 0.5 * wx, o, seed, gain=0.52)
        n = den(X, Z); return n, n - den(X, Z + 0.16 / sz)
    out = base
    for (hgt, sx, sz, seed, o, lo, hi, op) in ((9.0, 0.16, 0.36, 210, 6, -0.02, 0.5, 0.5), (3.2, 0.26, 0.62, 300, 7, 0.0, 0.42, 0.88)):
        n, lt = deck(hgt, sx, sz, seed, o); k = ss(lo, hi, n) * op * ss(0.8, 4.5, e) * (1 - 0.35 * ss(19, 31, e)); thick = ss(0.12, 0.6, n)
        warm = np.exp(-(e / 11.0) ** 2) * (0.55 + 0.45 * np.exp(-((az - 7) / 20) ** 2)); lit = np.clip(0.5 + 1.7 * lt, 0, 1)
        shade = hx("#8494B4") * (1 - warm[..., None]) + hx("#A893A6") * warm[..., None]; hi_c = hx("#E4E9F2") * (1 - warm[..., None]) + hx("#FFDDBB") * warm[..., None]
        q = np.clip(lit * (1 - 0.55 * thick) + 0.12, 0, 1)[..., None]; cl = shade * (1 - q) + hi_c * q; out = out * (1 - k[..., None]) + cl * k[..., None]
    save(out, "sky.png", dither=1)

def marks():
    W, H = 1536, 3072; x = (np.arange(W) + 0.5) / W * 16; y = (np.arange(H) + 0.5) / H * 32; X, Y = np.meshgrid(x.astype(F), y.astype(F))
    u = X + 0.5 * Y + 0.35 * perlin(X / 4, Y / 4, 5, 4, 8)                      # across the wind (periodic 16 m), Y along it (periodic 32 m)
    n = 0
    for (fu, fv, amp, sd) in ((1, 0.125, 1.0, 1), (2, 0.25, 0.8, 2), (5, 0.5, 0.55, 3), (12, 1, 0.34, 4), (28, 2, 0.2, 5)): n = n + amp * perlin(u * fu, Y * fv, sd, int(16 * fu), int(32 * fv))
    big = perlin(u * 0.25, Y * 0.125, 9, 4, 4); edge = np.abs(X - 8) / 8; grain = perlin(X * 22, Y * 22, 11, 352, 704) * 0.5 + perlin(X * 44, Y * 44, 12, 704, 1408) * 0.5
    s = ss(0.35, 0.95, n + 0.55 * big + 1.05 * ss(0.5, 1.0, edge) - 0.18 + 0.34 * grain) * (0.42 + 0.42 * ss(0.4, 1.0, edge)) * np.clip(0.82 + 0.5 * grain, 0, 1)
    R = np.random.default_rng(7); ty = np.zeros((H, W), F)
    for i in range(70):
        cx = 8 + (1 if R.random() > 0.5 else -1) * (1.2 + 1.9 * R.random()); w = 0.05 + 0.09 * R.random(); y0 = R.random() * 32; L = 5 + 14 * R.random(); yy = (Y - y0) % 32; ty += np.exp(-((X - cx - 0.05 * np.sin(Y / 32 * 2 * np.pi)) / w) ** 2) * ss(0, 2.5, yy) * (1 - ss(L - 3, L, yy)) * (0.1 + 0.13 * R.random())
    ty = np.clip(ty * (0.8 + 0.5 * grain), 0, 0.5); al = 1 - (1 - s) * (1 - ty); L_ = (s * 0.91 + (1 - s) * ty * 0.05) / np.maximum(al, 1e-4); L_ = np.where(al < 0.004, 0.9, L_)
    save(np.dstack([L_ * 0.97, L_ * 0.985, L_, al]), "marks.png")

def cells(x, y, seed, px, py):
    xi = np.floor(x).astype(np.int64); yi = np.floor(y).astype(np.int64); f1 = np.full(x.shape, 9, F); f2 = f1.copy()
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            a = xi + i; b = yi + j; h = ((a % px) * 374761393 + (b % py) * 668265263 + seed * 144269) & 0xffffffff; h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff; h ^= h >> 16
            d = np.hypot(a + (h & 1023) / 1024 - x, b + ((h >> 10) & 1023) / 1024 - y).astype(F); f2 = np.where(d < f1, f1, np.minimum(f2, d)); f1 = np.minimum(f1, d)
    return f1, f2
def hide():
    N = 2048; v, u = np.meshgrid(((np.arange(N) + 0.5) / N).astype(F), ((np.arange(N) + 0.5) / N).astype(F), indexing="ij"); v = 1 - v
    X = (u - 0.5) / 1.5; Y = (v - 0.5) / 1.5                                 # metres on the case's front (|X| <= .34, |Y| <= .235)
    wx = 0.35 * perlin(u * 60, v * 60, 1, 60, 60); f1, f2 = cells(u * 230 + wx, v * 230 + wx, 3, 230, 230); crease = 1 - ss(0.02, 0.26, f2 - f1)
    blot = fbm(u * 5, v * 5, 5, 11, 5, 5); fine = fbm(u * 40, v * 40, 3, 21, 40, 40)
    ex = np.abs(X) / 0.34; ey = np.abs(Y) / 0.235; edge = np.maximum(ss(0.9, 1.0, ex), ss(0.86, 1.0, ey)); corner = ss(0.62, 1.0, ex) * ss(0.55, 1.0, ey)
    rub = np.clip((0.6 * edge + 0.75 * corner) * ss(-0.35, 0.4, fbm(u * 26, v * 26, 4, 31, 26, 26)), 0, 1)
    # scuffs: small soft patches of short parallel rubs, felt more in the sheen than in the colour
    sc = np.zeros((N, N), F); R = np.random.default_rng(12)
    for i in range(46):
        cx = R.random(); cy = 0.16 + 0.68 * R.random() ** (0.7 if i % 2 else 1.6); r = 0.012 + 0.03 * R.random(); an = R.random() * 3.14; a, b = np.cos(an), np.sin(an); x0, x1 = [int(np.clip(q, 0, 1) * N) for q in (cx - 3 * r, cx + 3 * r)]; y0, y1 = [int(np.clip(q, 0, 1) * N) for q in (1 - cy - 3 * r, 1 - cy + 3 * r)]
        du = u[y0:y1, x0:x1] - cx; dv = v[y0:y1, x0:x1] - cy; p = du * a + dv * b; q = -du * b + dv * a; e = np.exp(-(p / r) ** 2 - (q / (0.45 * r)) ** 2); st = ss(0.05, 0.5, perlin(p * 26, q * 420, 50 + i) + 0.25 * perlin(p * 300, q * 300, 90 + i)); sc[y0:y1, x0:x1] = np.maximum(sc[y0:y1, x0:x1], e * st * (0.35 + 0.65 * R.random()))
    c = hx("#C98F56") * (1 + 0.17 * blot[..., None] + 0.05 * fine[..., None]); c = c * (1 - 0.26 * crease[..., None]); c = c * (1 - 0.18 * ss(0.8, 1.0, np.maximum(ex, ey))[..., None])
    c = c * (1 - 0.42 * rub[..., None]) + hx("#E3BE92") * 0.42 * rub[..., None]; c = c * (1 - 0.13 * sc[..., None]) + hx("#E8C49A") * 0.13 * sc[..., None]
    ro = 0.56 + 0.10 * blot + 0.16 * crease + 0.30 * sc + 0.22 * rub; save(np.clip(c, 0, 1), "hide_diff.jpg", quality=93); save(np.dstack([ro] * 3), "hide_rough.jpg", quality=92)
for n in sys.argv[1:]: globals()[n]()
