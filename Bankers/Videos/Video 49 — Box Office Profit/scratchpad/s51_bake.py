# V49 splice scene, round 3 (client: "increase the textureness of the plate … details to the golden bars … small carvings in the signs"):
#   bakes the cast bed (rear + front), the two brass plaques, the brass gate rails, the milled steel bed, the blade and a tile of the same enamelled iron.
#   Ornament vocabulary = scratchpad/a50_bake.py (our own acanthus). PYTHONPATH=out/py python3 scratchpad/s51_bake.py [name …] → public/tex/s51/s51_<name>_{diff,nor,arm,hgt}.jpg
import sys, math, os, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt as EDT
A = {"__name__": "a50"}; exec(compile(open("scratchpad/a50_bake.py").read().split("\nfor n in (sys.argv[1:]")[0], "a50", "exec"), A)
Rel, blade, ell, leaf, rosette, cat, spiral, G, sm = [A[k] for k in ("Rel", "blade", "ell", "leaf", "rosette", "cat", "spiral", "G", "sm")]
CAP = {}; A["finish"] = lambda name, R, *a, **k: CAP.__setitem__(name, R)
OUT = "public/tex/s51"; os.makedirs(OUT, exist_ok=True); FONT = "public/fonts/Figtree-ExtraBold.ttf"
def orn(n):
    if n not in CAP: A["JOB"][n]()
    R = CAP[n]; return R.H.reshape(R.Hh, R.W), R.w, R.h, R.ppm, R.wrap
def nz(shape, s, seed):   # cheap wide noise: drawn small, enlarged
    k = max(1, int(s / 3)); h, w = shape[0] // k + 3, shape[1] // k + 3; a = gaussian_filter(np.random.RandomState(seed).randn(h, w).astype(np.float32), s / k, mode="wrap"); a /= a.std()
    if k == 1: return a[: shape[0], : shape[1]]
    yy, xx = np.meshgrid(np.arange(shape[0]) / k, np.arange(shape[1]) / k, indexing="ij"); return map_coordinates(a, [yy, xx], order=1).astype(np.float32)
class Fld:
    """height field, x0 … x0 + w, y (up) 0 … h, in scene units"""
    def __init__(s, x0, w, h, ppm): s.x0, s.w, s.h, s.ppm = x0, w, h, ppm; s.W, s.Hh = int(round(w * ppm)), int(round(h * ppm)); s.H = np.zeros((s.Hh, s.W), np.float32); s.X = x0 + (np.arange(s.W) + .5) / ppm; s.Y = h - (np.arange(s.Hh) + .5) / ppm
    def grid(s): return np.meshgrid(s.X, s.Y)
    def paste(s, src, cx, cy, W, amp, base=0.0, fx=1, u=None, box=None, rot=0.0):
        """a motif of `orn`, W units wide (its own height in proportion), centre cx, cy; amp: scale of its height; box: clip [x0, x1, y0, y1]; returns its mask"""
        H, w, h, ppm, wrap = src; k = W / w; X0, X1, Y0, Y1 = box or (cx - W / 2, cx + W / 2, cy - h * k / 2, cy + h * k / 2)
        i0, i1 = max(0, int((X0 - s.x0) * s.ppm)), min(s.W, int((X1 - s.x0) * s.ppm) + 1); j0, j1 = max(0, int((s.h - Y1) * s.ppm)), min(s.Hh, int((s.h - Y0) * s.ppm) + 1); M = np.zeros_like(s.H)
        if i1 <= i0 or j1 <= j0: return M
        x, y = np.meshgrid(s.X[i0:i1] - cx, s.Y[j0:j1] - cy); c, q = math.cos(rot), math.sin(rot); x, y = (x * c + y * q), (-x * q + y * c); u = (fx * x / k + w / 2) * ppm - .5; v = (h / 2 - y / k) * ppm - .5; st = max(0.6, ppm / k / s.ppm * 0.5)
        F = gaussian_filter(np.maximum(H, 0), st, mode="wrap" if wrap else "constant"); m = gaussian_filter((H > -0.5).astype(np.float32), st, mode="wrap" if wrap else "constant"); mode = "grid-wrap" if wrap else "constant"
        z = map_coordinates(F, [v, u], order=1, mode=mode); mm = map_coordinates(m, [v, u], order=1, mode=mode); mm = sm((mm - 0.35) / 0.3); t = s.H[j0:j1, i0:i1]; n = base + z * k * amp; t[:] = np.where(mm > 0.02, np.maximum(t, n * mm + t * (1 - mm)), t); M[j0:j1, i0:i1] = mm * sm(z * k * amp / 0.0006); return M
    def rel(s, fn, ss=1):   # draw with the a50 blades straight in scene units, x measured from x0
        R = Rel(s.w, s.h, s.W, wrap=False); fn(R); H = R.H.reshape(R.Hh, R.W); f = lambda a: a[: s.Hh * 2, : s.W * 2].reshape(s.Hh, 2, s.W, 2).mean((1, 3)); m = f((H > -0.5).astype(np.float32)); return f(np.maximum(H, 0)) / np.maximum(m, 1e-3) * (m > 0.01), m
    def caps(s, C, r, z, k=1.0):   # beads
        for x, y in C:
            i, j = (x - s.x0) * s.ppm, (s.h - y) * s.ppm; q = int(r * s.ppm) + 2; i0, j0 = int(i), int(j); a, b = max(0, j0 - q), min(s.Hh, j0 + q + 1); c, d = max(0, i0 - q), min(s.W, i0 + q + 1)
            if b <= a or d <= c: continue
            jj, ii = np.mgrid[a:b, c:d]; e = 1 - ((ii + .5 - i) ** 2 + (jj + .5 - j) ** 2) / (r * s.ppm) ** 2; t = s.H[a:b, c:d]; np.maximum(t, np.where(e > 0, z + k * r * np.sqrt(np.clip(e, 0, 1)), -1), out=t)
def text(F, s, cx, base, cap, sx=1.0, track=0.0, fat=0.0):
    """distance (units) inside (+) / outside (−) of the word s: cap height `cap`, its foot at y = base; returns (d, width)"""
    q = 2; px = cap / 0.70 * F.ppm * q; f = ImageFont.truetype(FONT, int(px)); b = f.getbbox("H"); capx = b[3] - b[1]; f = ImageFont.truetype(FONT, int(round(px * (cap * F.ppm * q) / capx))); b = f.getbbox("H")
    adv = []; x = 0
    for i, ch in enumerate(s): adv.append(x); x += f.getlength(s[i:i + 2]) - (f.getlength(s[i + 1]) if i + 1 < len(s) else 0) + track * F.ppm * q / sx
    wd = x - track * F.ppm * q / sx; im = Image.new("L", (int(wd) + 80, b[3] + 60), 0); d = ImageDraw.Draw(im)
    for ch, a in zip(s, adv): d.text((40 + a, 0), ch, font=f, fill=255)
    W2, H2 = int(im.width / q * sx), im.height // q; im = np.asarray(im.resize((W2, H2), Image.LANCZOS), np.float32) / 255; M = np.zeros_like(F.H); i0 = int((cx - F.x0) * F.ppm - W2 / 2); j0 = int((F.h - base) * F.ppm - b[3] / q); a, bb, c, dd = max(0, j0), min(F.Hh, j0 + H2), max(0, i0), min(F.W, i0 + W2)
    M[a:bb, c:dd] = im[a - j0:bb - j0, c - i0:dd - i0]; D = (EDT(M > 0.5) - EDT(M <= 0.5)) / F.ppm + (M - 0.5) * 0 + fat; return D, wd / q * sx / F.ppm
def scratches(F, n, seed, lmin, lmax, wmin=1, wmax=2, ang=None, spread=0.4):
    im = Image.new("L", (F.W, F.Hh), 0); d = ImageDraw.Draw(im); r = np.random.RandomState(seed)
    for _ in range(n):
        x, y = r.rand() * F.W, r.rand() * F.Hh; a = r.rand() * 6.28 if ang is None else ang + spread * r.randn(); L = (lmin + (lmax - lmin) * r.rand() ** 2.5) * F.ppm; c = r.randn() * 0.12; P = [(x + math.cos(a + c * t) * L * t, y + math.sin(a + c * t) * L * t) for t in np.linspace(0, 1, 7)]; d.line(P, fill=int(70 + 185 * r.rand()), width=r.randint(wmin, wmax + 1))
    return gaussian_filter(np.asarray(im, np.float32) / 255, 0.6)
def save(name, F, col, rough, metal, ao, H, depth, floor=0.0, nk=1.0, q=88, alpha=None):
    gx = np.gradient(H, axis=1) * F.ppm * nk; gy = -np.gradient(H, axis=0) * F.ppm * nk; n = np.stack([-gx, -gy, np.ones_like(H)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    sv = lambda k, x, qq=q, ss=0: Image.fromarray((np.clip(x, 0, 1) * 255 + 0.5).astype(np.uint8)).save(f"{OUT}/s51_{name}_{k}.jpg", quality=qq, subsampling=ss)
    sv("diff", col); sv("nor", n * .5 + .5, 90); sv("arm", np.stack([ao, rough, metal], -1), 85, 2); hh = np.clip((H - floor) / depth, 0, 1); hh = gaussian_filter(hh, 1.0); hs = Image.fromarray((hh * 255 + .5).astype(np.uint8)); hs.resize((max(8, F.W // 2), max(8, F.Hh // 2)), Image.LANCZOS).save(f"{OUT}/s51_{name}_hgt.jpg", quality=94)
    if alpha is not None: Image.fromarray((np.clip(alpha, 0, 1) * 255).astype(np.uint8)).save(f"{OUT}/s51_{name}_cut.png")
    L = np.array([-0.72, 0.30, 0.52]); L /= np.linalg.norm(L); V = np.array([0, -0.3, 1.0]); V /= np.linalg.norm(V); hv = (L + V) / np.linalg.norm(L + V); lin = lambda a: np.clip(a, 0, 1) ** 2.2
    pv = lin(col) * (0.18 * ao + 1.3 * np.clip(n @ L, 0, 1) * (0.4 + 0.6 * ao))[..., None] + lin(col * 0.5 + 0.5) * (np.clip(n @ hv, 0, 1) ** (8 / np.clip(rough, .15, 1) ** 2) * (0.10 + 0.9 * metal) * 0.8 * ao)[..., None]; pv = np.clip(pv, 0, 1) ** (1 / 2.2)
    if alpha is not None: pv = pv * alpha[..., None] + 0.12 * (1 - alpha[..., None])
    Image.fromarray((pv * 255).astype(np.uint8)).save(f"out/s51_{name}.png"); print(name, H.shape, "h", round(float(H.min()), 4), round(float(H.max()), 4), flush=True)
def cavity(H, ppm, scales): c = 0
def cav_of(H, ppm, L): return np.clip(sum(k * np.clip((G(H, s * ppm) - H) / z, 0, 1.4) for s, k, z in L), 0, 1)
mix = lambda a, b, m: a * (1 - m[..., None]) + np.asarray(b, np.float32) * m[..., None]
C = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
# ── enamelled cast iron: H = the casting; gilt = mask of what is picked out in gold ───────────────────────────────────────────────────
def enamel(name, F, H, gilt, depth, touch, seed=1, wearbias=0.0, nk=1.0, rub=1.0, soil=0.0):
    p = F.ppm; sh = H.shape; X, Y = F.grid(); r = np.random.RandomState(seed)
    n1, n2, n3, n4, n5 = nz(sh, 0.10 * p, seed), nz(sh, 0.030 * p, seed + 1), nz(sh, 0.0085 * p, seed + 2), nz(sh, 0.0026 * p, seed + 3), nz(sh, 0.0009 * p, seed + 4)
    cv = cav_of(H, p, ((0.0022, .45, .0011), (0.006, .45, .0028), (0.018, .35, .0060))); hi = np.clip((H - G(H, 0.0040 * p)) / 0.0011, 0, 1.3)     # recesses, proud edges
    chipf = 0.22 * n1 + 0.40 * n2 + 0.42 * n3 + 0.22 * n4 + 0.80 * hi * rub * (1 - 0.45 * gilt) + 0.9 * touch + wearbias; T = 1.74; iron = sm((chipf - T) / 0.05); prim = sm((chipf - (T - 0.17)) / 0.05) * (1 - iron)
    hair, deep, scuff = scratches(F, int(150 * F.w * F.h * 6), seed + 9, 0.01, 0.16, 1, 1), scratches(F, int(16 * F.w * F.h * 6), seed + 10, 0.015, 0.16, 1, 2), scratches(F, int(520 * F.w * F.h * 4), seed + 11, 0.003, 0.02)
    # the brush: long soft streaks of a hand-laid enamel, orange peel, craze lines
    br = map_coordinates(nz((sh[0], sh[1] // 14 + 4), 0.0011 * p, seed + 5), [np.repeat(np.arange(sh[0])[:, None], sh[1], 1), np.repeat((np.arange(sh[1]) / 14)[None], sh[0], 0)], order=1); a = nz(sh, 0.0085 * p, seed + 21); b = nz(sh, 0.0085 * p, seed + 22); craze = np.exp(-(np.abs(a) / 0.035) ** 2) * sm((n2 + 0.2) / 0.8) * 0.8 + np.exp(-(np.abs(b) / 0.028) ** 2) * sm((n1 + 0.1) / 0.8) * 0.6; craze = np.clip(craze, 0, 1)
    col = np.empty(sh + (3,), np.float32); col[:] = C("#205640"); col = mix(col, C("#143C2B"), sm(0.5 + 0.40 * n1)); col = mix(col, C("#437D58"), sm(0.35 * n2 + 0.25 * n1 - 0.05) * 0.55); col *= (1 + 0.045 * br + 0.03 * n4 + 0.02 * n5)[..., None]
    rough = 0.40 + 0.06 * n2 + 0.05 * br * 0.5 + 0.03 * n4; metal = np.zeros(sh, np.float32); Hm = H + 0.00022 * n2 + 0.00013 * n3 + 0.00005 * br - 0.00016 * craze + 0.00004 * n5
    col = mix(col, C("#0C1F18"), craze * 0.75); col = mix(col, C("#6E9A7E"), np.clip(scuff * 0.34 + hair * 0.26, 0, 1))
    g = gilt * (1 - 0.0); gd = np.empty_like(col); gd[:] = C("#D9A64C"); gd = mix(gd, C("#A8752A"), sm(0.4 + 0.4 * n2 + 0.2 * n3)); gd *= (1 + 0.05 * n4 + 0.05 * n5)[..., None]; col = mix(col, gd, g); rough = rough * (1 - g) + (0.36 + 0.05 * n3) * g; metal = np.maximum(metal, 0.88 * g)
    # chips: red-lead primer at the rim, iron inside, bright where hands polish it
    col = mix(col, C("#5C2A1B"), prim * 0.95); rough = rough * (1 - prim) + 0.8 * prim; metal *= 1 - prim; pol = sm(touch * 0.9 + 0.35 * n1 + 0.5 * hi); ir = np.empty_like(col); ir[:] = C("#4E4A46"); ir = mix(ir, C("#837B6E"), np.clip(pol, 0, 1)); ir = mix(ir, C("#6B3C22"), sm(0.55 * n3 + 0.3 * n2 - 0.35) * 0.6 * (1 - pol)); ir *= (1 + 0.08 * n4 + 0.06 * n5)[..., None]
    col = mix(col, ir, iron); rough = rough * (1 - iron) + (0.52 - 0.18 * np.clip(pol, 0, 1) + 0.05 * n4) * iron; metal = metal * (1 - iron) + 0.9 * iron; Hm -= 0.00055 * iron + 0.00022 * prim
    d = np.clip(deep, 0, 1); col = mix(col, C("#8F8878"), d * 0.7); metal = metal * (1 - d) + 0.85 * d; rough = rough * (1 - d) + 0.4 * d; Hm -= 0.00035 * d + 0.00007 * hair
    # grime and oil: in the recesses, and a few soft pools
    ground = np.clip(cv * 1.15, 0, 1) ** 1.1; ground = np.clip(ground + soil * (0.75 + 0.25 * n3), 0, 1); oil = sm((0.75 * n1 + 0.45 * n2 - 1.05) / 0.5) * 0.65; col = mix(col, C("#0E0B07"), np.clip(0.86 * ground, 0, 1)); rough = rough * (1 - ground) + 0.72 * ground; metal *= 1 - 0.75 * ground; col = mix(col, C("#14120A"), oil * 0.55); rough = rough * (1 - oil) + 0.17 * oil
    save(name, F, col, np.clip(rough, .13, 1), np.clip(metal, 0, 1), np.clip(1 - 0.85 * cv, .1, 1), Hm, depth, nk=nk)
# ── old brass: brass where `en` = 0, enamel (colour ecol) where en = 1 ────────────────────────────────────────────────────────────────
def brass(name, F, H, depth, en=None, ecol=None, seed=1, alpha=None, dirt=1.0, along=None, nk=1.0, tone=("#D8A24A", "#B27C30", "#F3CF86"), pol=0.0, blot=1.0):
    p = F.ppm; sh = H.shape; n1, n2, n3, n4, n5 = nz(sh, 0.08 * p, seed), nz(sh, 0.022 * p, seed + 1), nz(sh, 0.006 * p, seed + 2), nz(sh, 0.0018 * p, seed + 3), nz(sh, 0.0006 * p, seed + 4); en = np.zeros(sh, np.float32) if en is None else en
    cv = cav_of(H, p, ((0.0012, .55, .0010), (0.0036, .50, .0022), (0.010, .35, .0050))); hi = np.clip((H - G(H, 0.0030 * p)) / 0.0011, 0, 1.2)
    hair = scratches(F, int(2600 * F.w * F.h * 6), seed + 9, 0.006, 0.07, 1, 1, along, 0.30 if along is not None else 0.4); deep = scratches(F, int(60 * F.w * F.h * 6), seed + 10, 0.01, 0.09, 1, 2)
    col = np.empty(sh + (3,), np.float32); col[:] = C(tone[0]); col = mix(col, C(tone[1]), sm(0.45 + 0.35 * n1 + 0.30 * n2) * 0.65 * blot); col = mix(col, C(tone[2]), np.clip(hi * 0.75 + pol, 0, 1) * 0.75); col *= (1 + 0.035 * n3 + 0.03 * n4)[..., None]; col = mix(col, C("#FFE6AE"), np.clip(hair * 0.28 + deep * 0.5, 0, 1))
    rough = 0.33 + 0.05 * n2 + 0.05 * n3 + 0.05 * hair - 0.10 * np.clip(hi, 0, 1) - 0.05 * pol; metal = np.full(sh, 0.96, np.float32); Hm = H + 0.00004 * n3 + 0.00002 * n4 - 0.00003 * hair - 0.00010 * deep
    # tarnish: brown film that hugs the reliefs, a breath of green in the deepest corners
    tn = np.clip(cv * 1.25 * dirt + 0.16 * blot * sm(0.4 * n1 + 0.4 * n2 - 0.1) * dirt * (1 - hi.clip(0, 1)), 0, 1); col = mix(col, C("#2A1708"), np.clip(tn, 0, 1) ** 0.85 * 0.93); col = mix(col, C("#3E5B48"), sm((cv + 0.18 * n3 - 0.72) / 0.3) * 0.35); rough = rough * (1 - tn) + 0.78 * tn; metal *= 1 - 0.72 * tn
    if ecol is not None:
        e = np.empty_like(col); e[:] = C(ecol[0]); e = mix(e, C(ecol[1]), sm(0.5 + 0.35 * n1 + 0.35 * n2) * 0.8); e *= (1 + 0.05 * n3 + 0.04 * n4)[..., None]; chip = sm((0.55 * n2 + 0.55 * n3 + 0.2 * n4 - 2.55) / 0.12); e = mix(e, C("#0A0605"), np.clip(cv * 0.9, 0, 1) * 0.8); col = mix(col, mix(e, C("#8A5E26"), chip), en); er = 0.37 + 0.05 * n3; rough = rough * (1 - en) + (er * (1 - chip) + 0.5 * chip) * en; metal = metal * (1 - en) + 0.8 * chip * en; Hm += en * (0.00010 * n3 + 0.00005 * n4 - 0.0003 * chip)
    save(name, F, col, np.clip(rough, .15, 1), np.clip(metal, 0, 1), np.clip(1 - 0.8 * cv, .12, 1), Hm, depth, nk=nk, alpha=alpha)
JOB = {}
def job(f): JOB[f.__name__] = f; return f
line = lambda v, c, w: np.sqrt(np.clip(1 - ((v - c) / w) ** 2, 0, 1))   # a round bar
SF, SR = 0.578, 0.352; XH = 0.66      # the bed: x −0.66 … 0.66; front map 0.578 long (from the front rail over the slope, the nose and the fascia to the plinth); rear map 0.352
@job
def front():
    F = Fld(-XH, 2 * XH, SF, 2900); X, Y = F.grid(); S = SF - Y; H = F.H; gilt = np.zeros_like(H)
    # slope 0.035 … 0.410: a raised double border, the panel within it 2 mm deeper and stippled
    pan = sm((S - 0.052) / 0.003) * sm((0.402 - S) / 0.003); st = nz(H.shape, 0.0016 * F.ppm, 31); H += 0.0030 * (1 - pan) + pan * 0.00030 * st
    for c, w, a, gl in ((0.0445, 0.0042, 0.0050, 1), (0.0520, 0.0018, 0.0022, 0), (0.4100, 0.0042, 0.0050, 1), (0.4025, 0.0018, 0.0022, 0)): q = line(S, c, w) * a; H[:] = np.maximum(H, 0.0030 * (q > 0) + q); gilt = np.maximum(gilt, sm(q / 0.0012) * gl)
    # acanthus sprays in the four spandrels beside the plaques' crests, a rosette between the plaques, a small one at each outer corner
    y0 = SF - 0.0
    def sprays(R):
        for cx in (-0.284, 0.284):
            for sg in (-1, 1):
                x = lambda u: XH + cx + sg * u; Yb = SF - 0.212; k = 1.0
                S1 = spiral(x(0.208), Yb + 0.080, 0.036, 0.010, math.pi * 1.5 if sg > 0 else math.pi * 1.5, sg * 1.15); blade(R, S1, lambda t: 0.0052 - 0.0022 * t, 0.0008, k=0.75, groove=0.35, gw=0.25); ell(R, x(0.208), Yb + 0.080, 0.0095, 0.0095, 0.002, k=0.0065)
                lead = cat([(x(0.262), Yb + 0.024), (x(0.238), Yb + 0.036), (x(0.208), Yb + 0.044)], 12); blade(R, lead, 0.0050, 0.0008, k=0.75, groove=0.35, gw=0.25)
                for (a, b, c), W, lb, sd in ((((0.232, 0.040), (0.252, 0.066), (0.262, 0.100)), 0.021, 5, 3), (((0.205, 0.044), (0.180, 0.050), (0.158, 0.074)), 0.019, 5, 4), (((0.240, 0.085), (0.226, 0.112), (0.200, 0.128)), 0.017, 4, 5), (((0.178, 0.092), (0.170, 0.112), (0.176, 0.132)), 0.013, 4, 6), (((0.262, 0.024), (0.272, 0.036), (0.274, 0.056)), 0.012, 4, 7)): leaf(R, cat([(x(p[0]), Yb + p[1]) for p in (a, b, c)], 12), W, 0.0008, lobes=lb, k=0.62, tipup=0.0016, seed=sd)
    z, m = F.rel(sprays); sp = pan * sm(m); H[:] = np.maximum(H, (z + 0.0004) * (sp > 0.02)); gilt = np.maximum(gilt, sm((z * sp) / 0.0010))
    # nose and fascia: laurel between two fillets, running out from a rosette in the middle, tied with crossed ribbons
    a, b = 0.443, 0.531; mid = SF - (a + b) / 2
    for c, w, h in ((a - 0.003, 0.0034, 0.0036), (b + 0.003, 0.0034, 0.0036)): q = line(S, c, w) * h; H[:] = np.maximum(H, q); gilt = np.maximum(gilt, sm(q / 0.0010))
    H[(S > a) & (S < b)] += (0.00025 * st)[(S > a) & (S < b)]
    def laurel(R):
        for sg in (-1, 1):
            blade(R, [(XH + sg * 0.03, mid), (XH + sg * 0.655, mid)], 0.0028, 0.0010, k=1.1); n = 0; x = 0.052
            while x < 0.650:
                for sd in (-1, 0, 1):
                    L, an = (0.034, 0.62) if sd else (0.030, 0.0); r = np.random.RandomState(int(x * 1e4) + sd + 5).randn(3) * 0.04; an = an * sd + r[0]; t = np.linspace(0, 1, 12); cx = x + (0.006 if sd == 0 else 0); P = np.c_[XH + sg * (cx + L * t * math.cos(an) + 0.0), mid + sd * 0.004 + L * (t * math.sin(an) - 0.18 * sd * t * t)]
                    blade(R, P, lambda t: 0.0078 * np.sin(np.pi * np.clip(0.06 + 0.94 * t, 0, 1)) ** 0.8 + 1e-5, 0.0010 + (0.0016 if sd == 0 else 0), k=0.46, groove=0.42, gw=0.10)
                if n % 2 == 0:
                    for sd in (-1, 1): ell(R, XH + sg * (x + 0.004), mid + sd * 0.0262, 0.0044, 0.0044, 0.0006, k=0.0044); blade(R, [(XH + sg * (x - 0.002), mid + sd * 0.014), (XH + sg * (x + 0.003), mid + sd * 0.024)], 0.0011, 0.0006, k=1.2)
                n += 1; x += 0.0212
                if n % 11 == 0:
                    for q in (-1, 0, 1): blade(R, [(XH + sg * (x + 0.006 * q - 0.003), mid - 0.030), (XH + sg * (x + 0.006 * q + 0.007), mid + 0.030)], 0.0034, 0.0026, k=0.5, flat=0.6)
                    x += 0.016
        rosette(R, XH, mid, 0.036, 0.0010, n=8, k=0.40, rot=0.3)
    z, m = F.rel(laurel); H[:] = np.maximum(H, z * (m > 0.02)); gilt = np.maximum(gilt, sm(z * sm(m) / 0.0010))
    q = line(S, 0.558, 0.0040) * 0.0026; H[:] = np.maximum(H, q)
    touch = 0.55 * np.exp(-((S - 0.424) / 0.016) ** 2) + 0.75 * np.exp(-((S - 0.030) / 0.012) ** 2) + 0.55 * np.exp(-((S - 0.560) / 0.018) ** 2) + 0.35 * np.exp(-((X - 0.60) / 0.10) ** 2 - ((S - 0.30) / 0.16) ** 2)
    ros = np.exp(-(np.hypot(X, S - (a + b) / 2) / 0.034) ** 4); touch = touch - 1.6 * ros   # the middle rosette keeps its gilding
    dq = np.minimum(outline(X + 0.284, 0.396 - S), outline(X - 0.284, 0.396 - S)); soil = 0.85 * np.exp(-np.clip(dq, 0, None) / 0.0055) * (S > 0.05) + 0.40 * np.exp(-np.clip(dq, 0, None) / 0.020) + 0.45 * np.exp(-((S - 0.3985) / 0.006) ** 2) + 0.35 * np.exp(-((S - 0.057) / 0.006) ** 2)
    enamel("front", F, H, gilt, 0.016, touch, 1, wearbias=0.09, soil=np.clip(soil, 0, 1) - 0.45 * ros)
@job
def rear():
    F = Fld(-XH, 2 * XH, SR, 2900); X, Y = F.grid(); S = SR - Y; H = F.H; gilt = np.zeros_like(H); st = nz(H.shape, 0.0016 * F.ppm, 41); ax = np.abs(X)
    # S = 0 at the back edge … 0.352 at the rear rail. A bead-and-reel along the back edge, two sunk panels with acanthus scrolls, an oval cartouche in the middle of each
    for c, w, h, gl in ((0.030, 0.0050, 0.0052, 0), (0.0665, 0.0030, 0.0034, 1)): q = line(S, c, w) * h; H[:] = np.maximum(H, q); gilt = np.maximum(gilt, sm(q / 0.001) * gl)
    B = orn("beads")
    for i in range(-7, 8): m = F.paste(B, i * 0.108, SR - 0.0485, 0.108, 1.25, box=(i * 0.108 - 0.054, i * 0.108 + 0.054, SR - 0.0625, SR - 0.0345)); gilt = np.maximum(gilt, m)
    d = np.minimum(np.minimum(ax - 0.176, 0.652 - ax), np.minimum(S - 0.092, 0.318 - S)); rr = 0.022; cx, cy = np.minimum(ax - 0.176, 0.652 - ax), np.minimum(S - 0.092, 0.318 - S); d = np.minimum(d, np.hypot(cx, cy) - rr)   # corners cut in with a quarter circle
    H += 0.0046 * (1 - sm((d - 0.001) / 0.004)); q = line(d, -0.0075, 0.0040) * 0.0040; H[:] = np.maximum(H, 0.0046 * (q > 0) + q); gilt = np.maximum(gilt, sm(q / 0.001)); H += sm(d / 0.004) * 0.00032 * st
    for sx in (-1, 1):   # in each cut corner a small rosette
        for x in (0.176, 0.652):
            for s in (0.092, 0.318): m = F.paste(orn("rosace"), sx * x, SR - s, 0.030, 0.42, base=0.0046); gilt = np.maximum(gilt, m)
    keep = H.copy(); R = orn("rinceau")
    for sx in (-1, 1):
        x0, x1 = (0.186, 0.642) if sx > 0 else (-0.642, -0.186); m = F.paste(R, sx * 0.414, SR - 0.205, 0.384, 0.80, fx=sx, box=(x0, x1, SR - 0.304, SR - 0.106)); inn = sm((d - 0.006) / 0.004); H[:] = keep + (H - keep) * inn; gilt = np.maximum(gilt, m * inn)
        # the maker's oval
        ex, ey = (X - sx * 0.414) / 0.104, (S - 0.205) / 0.070; e = (1 - np.sqrt(ex * ex + ey * ey)) * 0.080; body = sm(e / 0.0025); H[:] = H * (1 - body) + body * 0.0058; q = line(e, 0.0050, 0.0044) * 0.0044; H[:] = np.maximum(H, (0.0058 + q) * (q > 0)); gilt = gilt * (1 - body); gilt = np.maximum(gilt, sm(q / 0.001))
        for w_, yb, cp in ((("FILM", 0.0085, 0.0290), ("SPLICER", -0.0350, 0.0290)) if sx < 0 else (("35 MM", 0.0085, 0.0290), ("GAUGE", -0.0350, 0.0290))): D, _ = text(F, w_, sx * 0.414, SR - 0.205 + yb, cp, 0.92, 0.0016, 0.0004); q = sm(D / 0.0016) * 0.0034; H[:] = np.maximum(H, 0.0058 * (q > 0) + q); gilt = np.maximum(gilt, sm((D + 0.0002) / 0.0006))
    q = line(d * 0 + S, 0.337, 0.0040) * 0.0030; H[:] = np.maximum(H, q)
    touch = 0.55 * np.exp(-((S - 0.012) / 0.012) ** 2) + 0.55 * np.exp(-(X / 0.15) ** 2) * sm((S - 0.10) / 0.1) + 0.45 * np.exp(-((S - 0.345) / 0.012) ** 2)
    enamel("rear", F, H, gilt, 0.018, touch, 57)
def trace(mask):   # outline of a mask as ordered points (Moore neighbours)
    ys, xs = np.nonzero(mask); s = (ys[0], xs[np.nonzero(ys == ys[0])[0][0]]); D = [(0, -1), (-1, -1), (-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1)]; P = [s]; c, d = s, 0
    for _ in range(100000):
        for k in range(8):
            q = (d + 6 + k) % 8 if len(P) > 1 else k; n = (c[0] + D[q][0], c[1] + D[q][1])
            if 0 <= n[0] < mask.shape[0] and 0 <= n[1] < mask.shape[1] and mask[n]: c, d = n, q; break
        if c == s: break
        P.append(c)
    return np.array(P, float)
def outline(X, Y):
    ax = np.abs(X); smin = lambda a, b, k: np.minimum(a, b) - np.maximum(k - np.abs(a - b), 0) ** 2 / (4 * k); box = np.maximum(ax - 0.266, np.abs(Y - 0.096) - 0.086); ear = np.minimum(np.hypot(ax - 0.262, Y - 0.0205), np.hypot(ax - 0.262, Y - 0.174)) - 0.0185
    q = np.sqrt((X / 0.132) ** 2 + ((Y - 0.190) / 0.136) ** 2); arch = np.maximum((q - 1) * 0.133, 0.10 - Y); return np.minimum(smin(box, arch, 0.030), ear)
PW, PH = 0.572, 0.336      # plaque map, x −0.286 … 0.286, y 0 … 0.336
def plaque(name, word, ecol, motif, sx, track, seed):
    F = Fld(-PW / 2, PW, PH, 4000); X, Y = F.grid()
    f = outline(X, Y); M = f < 0; d = (EDT(M) - EDT(~M)) / F.ppm; H = F.H
    pr = lambda *P: np.interp(d, [p[0] for p in P], [p[1] for p in P]); H[:] = pr((0, 0), (0.0006, 0.0050), (0.0014, 0.0078), (0.0028, 0.0094), (0.0056, 0.0098), (0.0066, 0.0088), (0.0072, 0.0060), (0.0082, 0.0052), (0.0186, 0.0052), (0.0194, 0.0084), (0.0204, 0.0090), (0.0216, 0.0088), (0.0232, 0.0060), (0.0252, 0.0034), (0.0262, 0.0024)); H[:] = gaussian_filter(H, 1.4); en = sm((d - 0.0258) / 0.0007)
    P = trace((d > 0.0134)[::4, ::4]); P = np.c_[F.x0 + (P[:, 1] * 4 + 2) / F.ppm, PH - (P[:, 0] * 4 + 2) / F.ppm]; k = 9; P = np.stack([np.convolve(np.r_[P[-k:, i], P[:, i], P[:k, i]], np.ones(2 * k + 1) / (2 * k + 1), "valid") for i in (0, 1)], 1); s = np.r_[0, np.cumsum(np.hypot(*np.diff(np.r_[P, P[:1]], axis=0).T))]; n = int(round(s[-1] / 0.0126)); t = np.arange(n) * s[-1] / n; Q = np.r_[P, P[:1]]; F.caps(np.c_[np.interp(t, s, Q[:, 0]), np.interp(t, s, Q[:, 1])], 0.0050, 0.0048, 1.0)
    # carved corners: a rosette seat with a slotted screw in each ear
    r = np.random.RandomState(seed)
    for x in (-0.262, 0.262):
        for y in (0.0205, 0.174):
            rr = np.hypot(X - x, Y - y); a = r.rand() * 3.1; H[:] = np.where(rr < 0.0150, 0.0070, H); en[rr < 0.0152] = 0; th = np.arctan2(Y - y, X - x); petal = 0.0070 + 0.0028 * np.clip(np.sin((rr - 0.0098) / 0.0050 * np.pi), 0, 1) * (0.55 + 0.45 * np.abs(np.cos(th * 6))); H[:] = np.where((rr > 0.0098) & (rr < 0.0148), petal, H); sc = 0.0088 + 0.0040 * np.sqrt(np.clip(1 - (rr / 0.0112) ** 2, 0, 1)); sl = np.abs((X - x) * math.sin(a) - (Y - y) * math.cos(a)); sc = np.where(sl < 0.00155, 0.0072, sc); H[:] = np.where(rr < 0.0094, sc, H)
    # small acanthus leaves in the inner corners of the word's field and at the crest's shoulders
    st = nz(H.shape, 0.0011 * F.ppm, seed + 70); H += en * 0.00013 * st
    def draw(R): motif(R, PW / 2)
    z, m = F.rel(draw); z = z + 0.0024; mm = sm((m - 0.3) / 0.4) * (d > 0.0245); H[:] = H * (1 - mm) + np.maximum(H, z) * mm; en = en * (1 - mm)
    D, wd = text(F, word, 0, 0.0545, 0.0800, sx, track, 0.0010); q = np.interp(D, [0, 0.0008, 0.0026, 0.0040, 0.012], [0, 0.0034, 0.0084, 0.0094, 0.0102]); lm = sm((D + 0.0001) / 0.0005); H[:] = np.maximum(H, (0.0022 + gaussian_filter(q, 0.8)) * (D > 0)); en = en * (1 - lm); moat = np.exp(-((D + 0.0016) / 0.0011) ** 2) * (D < 0); H -= en * moat * 0.0007
    alpha = np.clip(0.5 + d * F.ppm / 2.5, 0, 1); print(name, "word width", round(wd, 4), "field", round(2 * (0.266 - 0.026), 3)); brass(name, F, np.maximum(H, 0), 0.016, en, ecol, seed, alpha, dirt=0.9, pol=0.55 * lm)
def theater(R, c):   # a movie theater's proscenium: steps, fluted columns, the arch with its keystone, drawn curtains with a swag, the lit screen between them, footlights
    E = lambda x, y, a, b, z, k, p=2.0: ell(R, c + x, y, a, b, z, k, 0, p); B = lambda P, W, Z, **k: blade(R, np.array([(c + x, y) for x, y in P]), W, Z, **k)
    for y, w, z in ((0.1560, 0.104, 0.0022), (0.1625, 0.097, 0.0036)): E(0, y, w, 0.0034, z, 0.0012, 12)
    a = np.linspace(0, np.pi, 60)
    E(0, 0.2045, 0.0335, 0.0235, 0.0020, 0.0014, 14)   # the screen
    for sg in (-1, 1):
        for i in range(7):   # curtain folds, gathered at the tie-back
            u = i / 6; xt, xk, xb = 0.0245 + 0.043 * u, 0.0470 + 0.0205 * u, 0.0420 + 0.0255 * u; P = cat([(sg * xt, 0.253 - 0.020 * u * 0 + 0.010 * (1 - u)), (sg * (xt * 0.72 + xk * 0.28 + 0.002), 0.232), (sg * xk, 0.2045), (sg * (xb + 0.001), 0.188), (sg * xb, 0.1675)], 14); B(P, lambda t: 0.0036 - 0.0010 * np.exp(-((t - 0.56) / 0.13) ** 2), 0.0022 + 0.0008 * u, k=0.85)
        B([(sg * 0.0440, 0.2010), (sg * 0.0570, 0.2075), (sg * 0.0700, 0.2060)], 0.0026, 0.0056, k=0.9); E(sg * 0.0440, 0.1965, 0.0022, 0.0055, 0.0052, 0.0020)
        x = sg * 0.0800; E(x, 0.2020, 0.0082, 0.0330, 0.0030, 0.0010, 12)
        for q in (-1, 0, 1): B([(x + q * 0.0046, 0.1735), (x + q * 0.0046, 0.2300)], 0.0021, 0.0038, k=0.9)
        for y, w, h in ((0.1690, 0.0120, 0.0030), (0.1735, 0.0102, 0.0020), (0.2335, 0.0105, 0.0022), (0.2385, 0.0125, 0.0030)): E(x, y, w, h, 0.0042, 0.0018, 6)
        for q in (-1, 1): E(x + q * 0.0075, 0.2305, 0.0034, 0.0034, 0.0048, 0.0022)
    for r0, w, z, k in ((0.0, 0.0030, 0.0046, 1.0), (0.0062, 0.0022, 0.0034, 1.0), (-0.0058, 0.0020, 0.0030, 1.0)): B(np.c_[np.cos(a) * (0.0800 + r0), 0.2410 + np.sin(a) * (0.0455 + r0)], w, z, k=k)
    for i in range(11):   # rays of the arch
        t = np.pi * (i + 0.5) / 11
    for i in range(5):   # the swag
        x0, x1 = -0.066 + i * 0.0264, -0.066 + (i + 1) * 0.0264; xm = (x0 + x1) / 2; ty = lambda x: 0.2425 + 0.0385 * math.sqrt(max(0, 1 - (x / 0.0745) ** 2))
        for j in range(4): dp = 0.0045 + 0.0046 * j; t = np.linspace(0, 1, 14); xs = x0 + (x1 - x0) * t; ys = ty(x0) * (1 - t) + ty(x1) * t - dp * np.sin(np.pi * t) * 1.15 - 0.002; B(np.c_[xs, ys], 0.0024, 0.0058 - 0.0004 * j, k=0.85)
        if i: E(x0, ty(x0) - 0.0065, 0.0024, 0.0072, 0.0066, 0.0024)
    E(0, 0.2885, 0.0085, 0.0080, 0.0050, 0.0030, 3); B([(0, 0.283), (0, 0.294)], 0.0024, 0.0078, k=0.8)
    for i in range(9): E(-0.040 + 0.010 * i, 0.1695, 0.0032, 0.0028, 0.0052, 0.0024)
def studio(R, c):   # a studio film camera on its tripod: two magazines, lens with matte box, crank; a sprig of laurel on both sides
    E = lambda x, y, a, b, z, k, p=2.0: ell(R, c + x, y, a, b, z, k, 0, p); B = lambda P, W, Z, **k: blade(R, np.array([(c + x, y) for x, y in P]), W, Z, **k)
    for x1, x2 in ((-0.050, 0), (0.042, 0), (-0.004, 0)): B([(-0.004, 0.1880), (x1 * 0.55 - 0.002, 0.172), (x1, 0.1530)], lambda t: 0.0031 - 0.0008 * t, 0.0026, k=0.9); E(x1, 0.1530, 0.0045, 0.0022, 0.0034, 0.0014)
    B([(-0.030, 0.1665), (0.023, 0.1665)], 0.0014, 0.0024, k=0.9)
    E(-0.004, 0.1895, 0.0140, 0.0042, 0.0050, 0.0014, 6); E(-0.004, 0.1950, 0.0220, 0.0026, 0.0056, 0.0014, 8)
    E(-0.006, 0.2150, 0.0380, 0.0185, 0.0060, 0.0012, 16); E(-0.006, 0.2150, 0.0335, 0.0142, 0.0076, 0.0010, 14)
    n = 40; a = np.linspace(0, 2 * np.pi, n)
    for x, y, r in ((-0.0290, 0.2590, 0.0245), (0.0190, 0.2560, 0.0215)):
        E(x, y, r, r, 0.0030, 0.0006, 2.0)
        for q, w, z in ((0.93, 0.0022, 0.0046), (0.30, 0.0020, 0.0048)): B(np.c_[x + np.cos(a) * r * q, y + np.sin(a) * r * q], w, z, k=1.0)
        for i in range(5): t = i / 5 * 6.283 + 0.3; B([(x + math.cos(t) * r * 0.30, y + math.sin(t) * r * 0.30), (x + math.cos(t) * r * 0.90, y + math.sin(t) * r * 0.90)], lambda u: 0.0026 + 0.0014 * np.abs(2 * u - 1) ** 2, 0.0036, k=0.7)
        E(x, y, 0.0040, 0.0040, 0.0062, 0.0026)
    B([(-0.020, 0.2350), (0.012, 0.2350)], 0.0030, 0.0052, k=0.8)
    for x, w, h in ((0.0360, 0.0050, 0.0105), (0.0445, 0.0042, 0.0125), (0.0520, 0.0038, 0.0108)): E(x, 0.2140, w, h, 0.0066, 0.0030, 5)
    for i in range(5): t = i / 4; E(0.0585 + 0.0200 * t, 0.2140, 0.0040, 0.0120 + 0.0110 * t, 0.0056 + 0.0010 * t, 0.0014, 9)
    E(-0.0160, 0.2140, 0.0088, 0.0088, 0.0090, 0.0012, 2.0); E(-0.0160, 0.2140, 0.0030, 0.0030, 0.0104, 0.0022); B([(-0.0160, 0.2140), (-0.0095, 0.2200), (-0.0075, 0.2240)], 0.0017, 0.0104, k=0.9); E(-0.0070, 0.2250, 0.0028, 0.0028, 0.0108, 0.0020)
    for x, y in ((0.0100, 0.2205), (0.0100, 0.2095), (0.0190, 0.2205), (0.0190, 0.2095)): E(x, y, 0.0018, 0.0018, 0.0088, 0.0014)
    B([(-0.0440, 0.2190), (-0.0600, 0.2205)], lambda t: 0.0036 + 0.0014 * t, 0.0058, k=0.8); E(-0.0625, 0.2207, 0.0026, 0.0062, 0.0060, 0.0024, 4)
    for sg in (-1, 1):   # laurel sprigs hugging the arch
        P = cat([(sg * 0.050, 0.1600), (sg * 0.082, 0.1720), (sg * 0.0985, 0.1980), (sg * 0.0965, 0.2300)], 16); B(P, 0.0015, 0.0022, k=1.0); L = len(P)
        for i in range(7):
            j = int((0.10 + 0.128 * i) * (L - 1)); p0 = P[j]; t = P[min(L - 1, j + 2)] - P[max(0, j - 2)]; t /= np.hypot(*t); nn = np.array([-t[1], t[0]])
            for sd in (-1, 1): e = p0 + t * 0.0135 + nn * sd * 0.0072; B([tuple(p0), tuple((p0 + e) / 2 + nn * sd * 0.0014), tuple(e)], lambda u: 0.0037 * np.sin(np.pi * np.clip(0.08 + 0.92 * u, 0, 1)) ** 0.8 + 1e-5, 0.0024, k=0.75, groove=0.4, gw=0.12)
    for sg in (-1, 1):   # beside the shorter word: a small lozenge flower
        rosette(R, c + sg * 0.2185, 0.0945, 0.0150, 0.0010, n=6, k=0.7, rot=0.0, seeds=False)
@job
def theaters(): plaque("theaters", "THEATERS", ("#4C0A12", "#2C050A"), theater, 0.822, -0.0012, 11)
@job
def studio_(): plaque("studio", "STUDIO", ("#0E2A52", "#071730"), studio, 0.875, 0.0050, 23)
RL, RS = 0.72, 0.158      # a rail: 0.72 long, 0.158 of unrolled section (inner wall, bead bed, engraved band, ovolo, outer wall)
@job
def rail():
    F = Fld(0, RL, RS, 2850); X, Y = F.grid(); S = RS - Y; H = F.H; H += 0.004   # S = 0 at the film's side
    H[:] = np.where((S > 0.0335) & (S < 0.0520), 0.0022, H); F.caps([(0.009 + 0.0138 * i, RS - 0.04275) for i in range(53)], 0.0064, 0.0024, 1.05)
    band = (S > 0.0585) & (S < 0.0935); H[:] = np.where(band, 0.0026, H); u = 2 * np.pi * X / 0.0480; mid = 0.0760; wv = 0.0098 * np.sin(u)
    for sg in (1, -1):   # guilloche: two interlaced ribbons round small bosses, over and under
        for o, w, a in ((0.0, 0.00135, 0.0019), (0.0030, 0.0008, 0.0013), (-0.0030, 0.0008, 0.0013)):
            c = np.sqrt(1 + (0.0098 * 2 * np.pi / 0.0480 * np.cos(u)) ** 2); q = line((S - mid - sg * wv) / c + o, 0, w) * a; lift = 0.0009 * (0.5 + 0.5 * np.cos(u) * sg); H[:] = np.maximum(H, (0.0026 + q + lift) * (q > 0))
    F.caps([(0.0120 + 0.024 * i, RS - mid) for i in range(30)], 0.0043, 0.0026, 0.55); F.caps([(0.0240 * i, RS - mid + s * 0.0132) for i in range(31) for s in (-1, 1)], 0.0019, 0.0026, 0.9)
    for c, w, dp in ((0.0310, 0.0009, 0.0011), (0.0550, 0.0011, 0.0014), (0.0970, 0.0011, 0.0014), (0.1190, 0.0010, 0.0012), (0.1265, 0.0010, 0.0012), (0.1500, 0.0012, 0.0012)): H -= dp * np.exp(-((S - c) / w) ** 2)
    k = np.abs(((X / 0.0092) % 1) - 0.5); H[:] = np.where((S > 0.1300) & (S < 0.1460), 0.0040 - 0.0016 * sm((k - 0.30) / 0.14), H)   # a run of small flutes on the outer wall
    brass("rail", F, H, 0.012, seed=77, along=0.0, dirt=1.0, pol=0.12, blot=0.35)
@job
def steel():   # the milled bed: overlapping cutter arcs, a ruler's ticks along both edges, the splice line's arrow; x 0 … 0.74 from the cut
    F = Fld(0, 0.74, 0.40, 2000); X, Y = F.grid(); p = F.ppm; H = F.H; n1, n2, n3, n4 = nz(H.shape, 0.08 * p, 3), nz(H.shape, 0.02 * p, 4), nz(H.shape, 0.004 * p, 5), nz(H.shape, 0.0008 * p, 6)
    R0 = 0.150; yc = Y - 0.20; arc = X - np.sqrt(np.clip(R0 ** 2 - (yc * 0.60) ** 2, 0, None)); ph = arc / 0.0135; step = np.floor(ph); fr = ph - step; g = np.sin(arc * 2 * np.pi / 0.00125 + 2.0 * rnd1(step)) ; H += 0.000012 * g + 0.00004 * (fr < 0.05) + 0.000004 * n4 + 0.00006 * (fr - 0.5) ** 2; tone = (rnd1(step) - 0.5) * 0.20 - 0.22 * (fr < 0.05)
    im = Image.new("L", (F.W, F.Hh), 0); dr = ImageDraw.Draw(im)
    for s in (1,):   # front edge only: at the rear they would show through the film holes
        for i in range(0, 149): L = 0.030 if i % 10 == 0 else (0.022 if i % 5 == 0 else 0.013); x = (0.0 + i * 0.005) * p; y = 0.032 * p; dr.rectangle([x - 1, y if s == 0 else F.Hh - y - L * p, x + 1, y + L * p if s == 0 else F.Hh - y], fill=255)
    eng = gaussian_filter(np.asarray(im, np.float32) / 255, 0.7); sc = scratches(F, 500, 8, 0.02, 0.25, 1, 1, 0.0, 0.5); dp = scratches(F, 26, 9, 0.03, 0.2, 1, 2); H -= 0.0010 * eng + 0.00006 * sc + 0.0002 * dp
    col = np.empty(H.shape + (3,), np.float32); col[:] = C("#AEB4BA"); col *= (1 + tone + 0.10 * g + 0.03 * n2 + 0.02 * n4)[..., None]; col = mix(col, C("#7C6A54"), sm(0.5 * n1 + 0.4 * n2 - 0.95) * 0.25); col = mix(col, C("#E6EAEE"), np.clip(sc * 0.35 + dp * 0.6, 0, 1)); col = mix(col, C("#14110E"), eng * 0.95); rough = 0.34 + 0.03 * n2 + 0.03 * g + 0.4 * eng; metal = 0.95 - 0.8 * eng
    save("steel", F, col, np.clip(rough, .2, 1), np.clip(metal, 0, 1), 1 - 0.7 * eng, H, 0.004, nk=1.0)
def rnd1(a): x = np.sin(a * 127.1 + 311.7) * 43758.5453; return x - np.floor(x)
@job
def blade_():   # the blade's cheek: ground steel, a hollow-ground bright bevel, an etched running scroll above it; x along the blade 0 … 0.80, y 0 (edge) … 0.24
    F = Fld(0, 0.80, 0.24, 1800); X, Y = F.grid(); p = F.ppm; H = F.H; n2, n4 = nz(H.shape, 0.02 * p, 4), nz(H.shape, 0.0008 * p, 6); br = map_coordinates(nz((F.Hh // 24 + 4, F.W), 0.0010 * p, 5), [np.repeat((np.arange(F.Hh) / 24)[:, None], F.W, 1), np.repeat(np.arange(F.W)[None], F.Hh, 0)], order=1)
    E_ = np.zeros_like(H)
    for i in range(5): E_ = np.maximum(E_, F.paste(orn("rinceau"), 0.10 + 0.19 * i, 0.125, 0.19, 0.3))
    F.H = H = np.zeros_like(H); ln = sum(np.exp(-((Y - c) / 0.0011) ** 2) for c in (0.066, 0.072, 0.178, 0.184)); eng = np.clip(0.9 * E_ + ln, 0, 1); bev = sm((0.046 - Y) / 0.002); H += 0.00005 * br - 0.0006 * eng
    col = np.empty(H.shape + (3,), np.float32); col[:] = C("#B9BFC7"); col *= (1 + 0.05 * br + 0.04 * n2)[..., None]; col = mix(col, C("#F2F5F8"), bev * 0.8); col = mix(col, C("#1B1A1C"), eng * 0.86); rough = 0.36 + 0.05 * br - 0.16 * bev + 0.3 * eng; metal = 0.96 - 0.6 * eng
    save("blade", F, col, np.clip(rough, .15, 1), np.clip(metal, 0, 1), 1 - 0.6 * eng, H, 0.004)
@job
def iron():   # a seamless-looking piece of the same enamelled iron for the arm, the hinge and the lamp's foot; 0.6 × 0.6
    F = Fld(0, 0.6, 0.6, 1706); enamel("iron", F, F.H, np.zeros_like(F.H), 0.004, np.zeros_like(F.H) + 0.10, 91, 0.10)
if __name__ == "__main__":
    for n in (sys.argv[1:] or list(JOB)): JOB[n]()
