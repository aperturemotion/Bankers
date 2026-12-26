# V49 builder E (build 2): carved and engraved relief for the ticket booth, drawn as shapes, rounded by a distance transform, baked to normal / colour / ORM maps
# plus a height grid for real displaced geometry. Our own ornament (acanthus, rinceaux, egg-and-dart, laurel). Run: PYTHONPATH=<scipy> python3 scratchpad/e50_carve.py [name …]
import sys, os, numpy as np, math
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as gf, zoom
R = "/home/user/m49/E/"; OUT = R + "public/tex/e50_carve/"; os.makedirs(OUT, exist_ok=True); PV = R + "out/carve/"; os.makedirs(PV, exist_ok=True)
SS = 2; rng = np.random.default_rng(7)
class Pad:   # a drawing surface in millimetres, y up, origin at the middle
    def __init__(s, wmm, hmm, px): s.k = px / wmm; s.w, s.h = px, int(round(hmm * s.k)); s.wmm, s.hmm = wmm, hmm; s.H = np.zeros((s.h * SS, s.w * SS), np.float32); s.gild = np.zeros_like(s.H)
    def mask(s): im = Image.new("L", (s.w * SS, s.h * SS)); return im, ImageDraw.Draw(im)
    def P(s, pts): q = np.asarray(pts, float); return [((x + s.wmm / 2) * s.k * SS, (s.hmm / 2 - y) * s.k * SS) for x, y in q]
    def layer(s, polys, r, h, prof="round", op="max", gild=1, base=0.0):
        Q = [np.asarray(s.P(p)) for p in polys]; A = np.vstack(Q); m = 4; x0 = max(0, int(A[:, 0].min()) - m); y0 = max(0, int(A[:, 1].min()) - m); x1 = min(s.w * SS, int(A[:, 0].max()) + m); y1 = min(s.h * SS, int(A[:, 1].max()) + m)
        if x1 <= x0 or y1 <= y0: return
        im = Image.new("L", (x1 - x0, y1 - y0)); d = ImageDraw.Draw(im)
        for q in Q: d.polygon([(a - x0, b - y0) for a, b in q], fill=255)
        s.apply(np.asarray(im) > 127, r, h, prof, op, gild, base, (slice(y0, y1), slice(x0, x1)))
    def apply(s, m, r, h, prof="round", op="max", gild=1, base=0.0, w=(slice(None), slice(None))):
        D = edt(m) / (s.k * SS); t = np.clip(D / r, 0, 1)
        q = np.sqrt(np.maximum(0, 1 - (1 - t) ** 2)) if prof == "round" else t if prof == "bevel" else t * t * (3 - 2 * t) if prof == "soft" else (t > 0).astype(float)
        v = np.where(m, base + h * q, 0).astype(np.float32)
        if op == "max": s.H[w] = np.maximum(s.H[w], v)
        elif op == "sub": s.H[w] = s.H[w] - v
        else: s.H[w] = s.H[w] + v
        if gild and op in ("max", "add", "on"): s.gild[w] = np.maximum(s.gild[w], m.astype(np.float32) * gild)
    def lines(s, L, w, depth, op="sub"):
        for p, ww in L:
            q = np.asarray(s.P(stroke(p, ww if np.ndim(ww) else [ww * w] * len(p)))); a = 3; x0 = max(0, int(q[:, 0].min()) - a); y0 = max(0, int(q[:, 1].min()) - a); x1 = min(s.w * SS, int(q[:, 0].max()) + a); y1 = min(s.h * SS, int(q[:, 1].max()) + a)
            if x1 <= x0 or y1 <= y0: continue
            im = Image.new("L", (x1 - x0, y1 - y0)); ImageDraw.Draw(im).polygon([(u - x0, v - y0) for u, v in q], fill=255); m = np.asarray(im) > 127; D = edt(m) / (s.k * SS); t = np.clip(D / (w / 2), 0, 1); v = depth * t * (2 - t); W = (slice(y0, y1), slice(x0, x1)); s.H[W] = s.H[W] - np.where(m, v, 0) * (s.H[W] > 0)
def bez(p, n=60):
    p = [np.array(q, float) for q in p]; t = np.linspace(0, 1, n)[:, None]
    if len(p) == 3: return (1 - t) ** 2 * p[0] + 2 * t * (1 - t) * p[1] + t * t * p[2]
    return (1 - t) ** 3 * p[0] + 3 * t * (1 - t) ** 2 * p[1] + 3 * t * t * (1 - t) * p[2] + t ** 3 * p[3]
def frame(S): T = np.gradient(S, axis=0); T /= np.maximum(1e-9, np.linalg.norm(T, axis=1))[:, None]; return T, np.stack([-T[:, 1], T[:, 0]], 1)
def stroke(S, w): S = np.asarray(S, float); w = np.asarray(w, float); T, N = frame(S); return np.vstack([S + N * w[:, None] / 2, (S - N * w[:, None] / 2)[::-1]])
def spiral(c, r0, r1, a0, turns, n=220, s=1): t = np.linspace(0, 1, n); r = r0 * (r1 / r0) ** t; a = a0 + s * turns * 2 * np.pi * t; return np.stack([c[0] + r * np.cos(a), c[1] + r * np.sin(a)], 1)
def leaf(S, W, lobes=5, lean=0.55, depth=0.52, sides=(1, -1)):
    """an acanthus leaf along the spine S: (outline polygon, vein lines)"""
    n = len(S); t = np.linspace(0, 1, n); T, N = frame(S); env = W * np.sin(np.pi * np.clip(t, 0, 1) ** 0.62) ** 0.75 * (1 - 0.25 * t); L = np.linalg.norm(np.diff(S, axis=0), axis=1).sum(); out = []; V = [(S[: int(n * 0.97)], np.linspace(1.35, 0.25, int(n * 0.97)))]
    for s in (1, -1):
        if s not in sides: out.append(S); continue
        ph = (t * lobes) % 1.0; lob = np.where(ph < 0.72, np.sin(np.pi * 0.5 * ph / 0.72) ** 0.7, np.cos(np.pi * 0.5 * (ph - 0.72) / 0.28) ** 1.4); r = env * (1 - depth + depth * lob); r[-1] = 0; r[0] = 0
        out.append(S + N * (s * r)[:, None] + T * (lean * r * lob)[:, None])
        for k in range(lobes):
            i0 = int((k + 0.02) / lobes * (n - 1)); i1 = int(min(1, (k + 0.70) / lobes) * (n - 1)); a = S[i0]; b = S[i1] + N[i1] * s * r[i1] * 0.86 + T[i1] * lean * r[i1] * 0.9; m = (a + b) / 2 + T[i0] * 0.12 * W; V.append((bez([a, m, b], 24), np.linspace(0.85, 0.3, 24)))
    return np.vstack([out[0], out[1][::-1]]), V
def disc(c, r, n=40): a = np.linspace(0, 2 * np.pi, n); return np.stack([c[0] + r * np.cos(a), c[1] + r * np.sin(a)], 1)
def rosette(P, c, r, n=6, h=6, a0=0.3):
    for ring, (k, m, hh) in enumerate([(1, n, h * 0.62), (0.66, n, h * 0.85)]):
        for i in range(m):
            a = a0 + ring * np.pi / m + i * 2 * np.pi / m; e = np.array([math.cos(a), math.sin(a)]); p = np.array([-e[1], e[0]]); C = np.array(c, float); R0 = r * k; w = R0 * 0.62 * math.sin(math.pi / m) * 1.75
            pet = np.vstack([bez([C + e * R0 * 0.12, C + e * R0 * 0.35 + p * w * 1.05, C + e * R0 * 0.98 + p * w * 0.55, C + e * R0 * 0.90], 20), bez([C + e * R0 * 0.90, C + e * R0 * 0.98 - p * w * 0.55, C + e * R0 * 0.35 - p * w * 1.05, C + e * R0 * 0.12], 20)])
            P.layer([pet], r * 0.24, hh, base=0.0 if ring == 0 else h * 0.18); P.lines([(np.array([C + e * R0 * 0.2, C + e * R0 * 0.84]), [r * 0.10, r * 0.03])], r * 0.10, h * 0.18)
    P.layer([disc(c, r * 0.22)], r * 0.22, h * 0.75, base=h * 0.35)
def leaves(P, L, r, h, vein=1.1, vd=0.9, gild=1, **k):
    V = []
    for S, W, kw in L: o, v = leaf(S, W, **kw); P.layer([o], r, h, gild=gild); V += v
    for p, w in V: P.lines([(p, np.asarray(w) * vein)], vein, vd)
def scroll(P, c, r0, a0, turns, s, stem=5, h=5, ros=0.42, nl=5, lw=0.40):
    S = spiral(c, r0, r0 * 0.30, a0, turns, s=s); P.layer([stroke(S, np.linspace(stem, stem * 0.62, len(S)))], stem * 0.5, h); P.lines([(S, np.linspace(stem * 0.22, stem * 0.12, len(S)))], stem * 0.22, h * 0.22); L = []
    for k in range(nl):
        i = int(len(S) * (0.06 + 0.66 * k / nl)); T, N = frame(S); p = S[i]; t = T[i]; o = (p - np.array(c)); o /= np.linalg.norm(o); q = r0 * lw * (1 - 0.45 * k / nl); w = q * 0.42
        L.append((bez([p, p + t * q * 0.75 + o * q * 0.05, p + t * q * 1.15 + o * q * 0.72], 70), w, dict(lobes=4, sides=(1, -1))))
        if k < nl - 1: L.append((bez([p, p + t * q * 0.45 - o * q * 0.1, p + t * q * 0.62 - o * q * 0.42], 60), w * 0.6, dict(lobes=3)))
    leaves(P, L, w * 0.85 + 1.0, h * 1.05, vein=max(0.7, stem * 0.22), vd=h * 0.2); rosette(P, c, r0 * ros, 6, h * 1.25, a0)
def down(a): return a.reshape(a.shape[0] // SS, SS, a.shape[1] // SS, SS).mean((1, 3))
def fbm(h, w, s0, seed=0, oct=4, wrap=False):
    r = np.random.default_rng(seed); o = np.zeros((h, w), np.float32); a = 1
    for i in range(oct): s = s0 / 2 ** i; n = r.standard_normal((h, w)).astype(np.float32); q = gf(n, s, mode="wrap" if wrap else "reflect"); o += a * q / q.std(); a *= 0.55
    return o / o.std()
def finish(P, name, look="gilt", flat=0.0, grid=None, alpha=False, wood=None, strength=1.0, wrap=False, extra=None, q=85, chat=1.0):
    H = np.maximum(P.H, -9); H = gf(H, 0.8 * SS * 0.7, mode="wrap" if wrap else "reflect"); H = down(H); G = down(P.gild); h, w = H.shape; k = P.k; n1 = fbm(h, w, 26, 3, 5, wrap); n2 = fbm(h, w, 2.2, 4, 3, wrap)
    Hd = H + chat * (0.018 * n2 * (0.4 + 0.6 * (G > 0.5)) + 0.03 * n1)   # hand-cut: fine tool chatter and unevenness (mm)
    gy, gx = np.gradient(Hd * k * strength); nn = np.stack([-gx, gy, np.ones_like(gx)], -1); nn /= np.linalg.norm(nn, axis=-1)[..., None]; Image.fromarray(np.uint8(np.clip(nn * 127.5 + 128, 0, 255))).save(OUT + name + "_n.jpg", quality=85, subsampling=0)
    top = max(1e-6, H.max()); cav = np.clip((gf(H, 9 * k / 6, mode="wrap" if wrap else "reflect") - H) / (0.16 * top) + 0.10, 0, 1); fine = np.clip((gf(H, 2.4 * k / 6) - H) / (0.05 * top), 0, 1); hi = np.clip((H - gf(H, 6 * k / 6)) / (0.10 * top), 0, 1); ao = np.clip(1 - 0.75 * cav - 0.35 * fine, 0.12, 1)
    if look == "gilt": gold = np.array([233, 182, 84.]); bole = np.array([128, 48, 30.]); dirt = np.array([46, 28, 14.])
    wear = np.clip((hi * 1.1 + 0.42 * n1 + 0.22 * n2 - 1.05) * 2.2, 0, 1); var = 1 + 0.07 * n1[..., None] + 0.035 * n2[..., None]
    gold = np.array([236, 186, 88.]) * var; C = gold * (1 - wear[..., None]) + np.array([142, 58, 34.]) * wear[..., None]; C = C * (0.30 + 0.70 * ao[..., None]) ; dk = np.clip(cav * 1.15 + fine * 0.5 - 0.25, 0, 1)[..., None]; C = C * (1 - 0.8 * dk) + np.array([52, 30, 15.]) * 0.8 * dk
    met = np.clip(1 - 0.85 * wear - 0.75 * dk[..., 0], 0, 1); rough = np.clip(0.27 + 0.07 * n1 * 0.5 + 0.05 * n2 + 0.45 * wear + 0.5 * dk[..., 0], 0.14, 1)
    if wood is not None:
        W = np.asarray(Image.open(R + "public/tex/" + wood[0]).convert("RGB")).astype(float); th = int(W.shape[0] * wood[1]); im = Image.fromarray(np.uint8(W)).resize((max(8, int(W.shape[1] * wood[1])), max(8, th)), Image.LANCZOS); W = np.asarray(im).astype(float); W = np.tile(W, (h // W.shape[0] + 2, w // W.shape[1] + 2, 1))[:h, :w]; W = W * np.array(wood[2])
        Wd = np.clip(W * (0.16 + 0.84 * ao[..., None]) * (1 + 0.32 * hi[..., None]) * (1 + 0.05 * n1[..., None]), 0, 255); g = np.clip((gf(G, 0.8) - 0.5) * 6 + 0.5, 0, 1)[..., None]; C = Wd * (1 - g) + C * g; met = met * g[..., 0]; rough = (np.clip(0.36 + 0.05 * n1 + 0.4 * dk[..., 0], 0.2, 1)) * (1 - g[..., 0]) + rough * g[..., 0]
    if extra: C, met, rough = extra(P, C, met, rough, H, k)
    Image.fromarray(np.uint8(np.clip(C, 0, 255))).save(OUT + name + "_c.jpg", quality=q, subsampling=0); Image.fromarray(np.uint8(np.clip(np.stack([ao, rough, met], -1) * 255, 0, 255))).save(OUT + name + "_orm.jpg", quality=74, subsampling=0)
    if alpha is not False: a = down((P.H > flat + 1e-4).astype(np.float32)); Image.fromarray(np.uint8(a * 255)).save(OUT + name + "_a.jpg", quality=88)
    if grid: gx, gy = grid; g = gf(H, (h / gy) * 0.35); ys = np.linspace(0, h - 1, gy + 1); xs = np.linspace(0, w - 1, gx + 1); from scipy.ndimage import map_coordinates as mc; Y, X = np.meshgrid(ys, xs, indexing="ij"); np.asarray(mc(g, [Y, X], order=1), np.float32).tofile(OUT + name + "_h.bin")
    # preview: raking light from the upper left
    L = np.array([-0.62, 0.55, 0.56]); L /= np.linalg.norm(L); d = np.clip((nn * L).sum(-1), 0, 1); V = np.array([0, 0, 1.]); Hh = (L + V) / np.linalg.norm(L + V); s = np.clip((nn * Hh).sum(-1), 0, 1) ** (18 / np.maximum(0.12, rough)) ; pv = C * (0.18 + 0.95 * d[..., None]) + 200 * (s * (1 - rough) * (0.3 + 0.7 * met))[..., None]; Image.fromarray(np.uint8(np.clip(pv, 0, 255))).save(PV + name + ".png"); print(name, w, h, "mm", P.wmm, P.hmm, "top", round(float(top), 2), "k", round(k, 2))
WAL = ("walnut_veneer/walnut_veneer_diff_1k.jpg", 1.0, (0.86, 0.50, 0.36))
def rinceau(P, n, A, H, stem=4.2, flip=1, h=5):
    W = P.wmm; p = W / n; xs = np.linspace(-W / 2, W / 2, 900); y = flip * A * np.sin((xs + W / 2) / p * np.pi); P.layer([stroke(np.stack([xs, y], 1), np.full(900, stem))], stem / 2, h)
    for k in range(n):
        s = flip * (1 if k % 2 == 0 else -1); c = (-W / 2 + (k + 0.5) * p, -s * H * 0.055); r = min(p, H) * 0.40; scroll(P, c, r, s * np.pi * 0.5 + (0.5 if s > 0 else -0.5) * 0 + np.pi * 0.0, 1.05, -s, stem=stem, h=h, ros=0.44, nl=5, lw=0.50)
        x0 = -W / 2 + k * p
        for q in (1, -1): b = np.array([x0, 0.0]); leaves(P, [(bez([b, b + [q * p * 0.05, H * 0.20 * q * s], b + [q * p * 0.20 * 0.6, H * 0.43 * q * s]], 70), H * 0.105, dict(lobes=5))], H * 0.05, h, vein=stem * 0.2, vd=h * 0.18)
def do_frieze():
    P = Pad(420, 118, 2560); rinceau(P, 4, 30, 104, stem=5, h=6.2); finish(P, "frieze", grid=(420, 118), wrap=True, wood=WAL)
def egg_strip():
    P = Pad(120, 30, 1536); n = 4; p = 120 / n
    for i in range(-1, n + 1):
        x = -60 + (i + 0.5) * p; e = lambda k: np.stack([x + 9.2 * k * np.cos(np.linspace(0, 2 * np.pi, 60)) * (1 - 0.16 * np.sin(np.linspace(0, 2 * np.pi, 60)) * -1), 1.5 + 12.6 * k * np.sin(np.linspace(0, 2 * np.pi, 60))], 1)
        P.layer([e(1.28)], 2.6, 3.4); m = Pad(120, 30, 1536); m.layer([e(1.08)], 1, 1, "flat"); P.H = np.where(m.H > 0.5, np.minimum(P.H, 0.8), P.H); P.layer([e(0.88)], 8.5, 7.0)
        d = x + p / 2; P.layer([np.array([[d - 1.0, 13], [d + 1.0, 13], [d + 1.4, -6], [d + 3.4, -7], [d, -14.5], [d - 3.4, -7], [d - 1.4, -6]])], 1.6, 4.2)
    P.layer([np.array([[-60, 15], [60, 15], [60, 12.6], [-60, 12.6]])], 1.2, 4.5, base=1.5); finish(P, "egg", grid=(160, 40), wrap=True)
def bead_strip():
    P = Pad(80, 12, 1024)
    for i in range(-1, 5):
        x = -40 + i * 20; P.layer([disc((x, 0), 4.6)], 4.6, 4.6)
        for dx in (8.0, 12.0): P.layer([np.stack([x + dx + 1.35 * np.cos(np.linspace(0, 6.283, 30)), 3.9 * np.sin(np.linspace(0, 6.283, 30))], 1)], 1.35, 3.0)
    finish(P, "bead", grid=(120, 18), wrap=True)
def laurel(P, c, r, h, n=13, w=1.0):
    for s in (1, -1):
        A = np.linspace(-np.pi / 2, np.pi / 2 - 0.16, 120); S = np.stack([c[0] + s * r * np.cos(A), c[1] + r * np.sin(A)], 1); P.layer([stroke(S, np.full(120, r * 0.035))], r * 0.0175, h * 0.6); L = []; T, N = frame(S)
        for i in range(n):
            j = int(4 + 112 * i / (n - 1))
            for q in (1, -1): p = S[j]; e = T[j] * 0.80 + N[j] * q * 0.62; l = r * 0.25 * w; L.append((bez([p, p + e * l * 0.55 + T[j] * l * 0.06, p + e * l * 0.95 + T[j] * l * 0.28], 40), l * 0.20, dict(lobes=1, depth=0.12, lean=0.1)))
        leaves(P, L, r * 0.045, h, vein=r * 0.018, vd=h * 0.25)
def do_base():
    P = Pad(1000, 620, 2560); W, H = 1000, 620
    def rr(w, h, r=10): return np.vstack([disc((sx * (w / 2 - r), sy * (h / 2 - r)), r, 41)[i0:i0 + 11] for sx, sy, i0 in ((1, 1, 0), (-1, 1, 10), (-1, -1, 20), (1, -1, 30))])
    im, d = P.mask(); d.rectangle([0, 0, P.w * SS, P.h * SS], fill=255); d.polygon(P.P(rr(900, 520, 26)), fill=0); P.apply(np.asarray(im) > 127, 16, 15, "round", "max", 0)      # the frame of the panel
    im, d = P.mask(); d.polygon(P.P(rr(926, 546, 34)), fill=255); d.polygon(P.P(rr(906, 526, 28)), fill=0); P.apply(np.asarray(im) > 127, 5, 9, "round", "on", 1)                      # a gilt torus round it
    P.layer([rr(800, 420, 20)], 34, 9, "soft", "max", 0)                                                                                                                   # the raised field
    Q = P; laurel(Q, (0, 0), 148, 16, 15); Q.layer([disc((0, 0), 104, 90)], 9, 14, "round", "max", 1); m = [disc((0, 0), 91, 90)]; Q.layer(m, 5, 5, "soft", "sub", 0)
    holes = [disc((52 * math.cos(a), 52 * math.sin(a)), 21, 50) for a in np.arange(5) * 2 * np.pi / 5 + np.pi / 2]; Q.layer(holes, 5, 8.5, "soft", "sub", 0); Q.layer([disc((0, 0), 17, 40)], 8, 7, "round", "on", 1); Q.layer([disc((0, 0), 6, 30)], 3, 8, "round", "sub", 0)
    for i in range(48): a = i * 2 * np.pi / 48; Q.layer([disc((97.5 * math.cos(a), 97.5 * math.sin(a)), 3.4, 20)], 3.4, 4.6, "round", "on", 1)
    for s in (1, -1):
        for t in (1, -1): scroll(Q, (s * 262, t * 84), 86, (0 if s > 0 else np.pi) + t * s * 2.5, 1.12, -t * s, stem=13, h=15, ros=0.44, nl=5, lw=0.62); leaves(Q, [(bez([(s * 160, t * 10), (s * 190, t * 60), (s * 168, t * 168)], 80), 24, dict(lobes=6)), (bez([(s * 330, t * 8), (s * 372, t * 40), (s * 366, t * 176)], 80), 24, dict(lobes=6))], 11, 15, vein=3, vd=3)
        leaves(Q, [(bez([(s * 170, 0), (s * 260, 0), (s * 352, 0)], 90), 26, dict(lobes=7))], 11, 16, vein=3, vd=3)
        for t in (1, -1): leaves(Q, [(bez([(s * 436, t * 246), (s * 430, t * 215), (s * 415, t * 160)], 70), 16, dict(lobes=5)), (bez([(s * 436, t * 246), (s * 405, t * 240), (s * 350, t * 226)], 70), 16, dict(lobes=5))], 8, 9, vein=2.2, vd=2)
    finish(P, "base", grid=(400, 248), wood=WAL)
def do_ped():   # the crest over the sign: two broken scrolls over a carved wooden field, a cartouche with a ticket, a crown of acanthus; cut out by its own outline
    P = Pad(1500, 560, 3072); y0 = -262; SC = {}
    for s in (1, -1): SC[s] = np.vstack([bez([(s * 730, y0 + 30), (s * 560, y0 + 60), (s * 420, y0 + 235), (s * 250, y0 + 330)], 160), bez([(s * 250, y0 + 330), (s * 215, y0 + 352), (s * 190, y0 + 362), (s * 150, y0 + 352)], 40)[1:]])
    P.layer([np.vstack([SC[1], SC[-1][::-1]])], 3, 5, "soft", "max", 0); P.layer([np.array([[-742, y0 - 18], [742, y0 - 18], [742, y0 + 26], [-742, y0 + 26]])], 12, 16)
    for s in (1, -1):
        S = SC[s]; T, N = frame(S); L = []
        for i, l, w in ((22, 74, 15), (46, 104, 21), (70, 134, 27), (96, 150, 30), (124, 160, 32), (152, 150, 30)):
            up = np.array([0, 1.0]); t = -T[i] if T[i][1] < 0 else T[i]; p = S[i] - up * 4; L.append((bez([p, p + up * l * 0.55 + np.array([s * l * 0.05, 0]), p + up * l * 0.80 + np.array([s * l * 0.62, 0])], 90), w, dict(lobes=6)))
        leaves(P, L, 13, 21, vein=4, vd=4)
        P.layer([stroke(S, np.linspace(30, 40, len(S)))], 15, 28); P.lines([(S, np.full(len(S), 9.0))], 9, 6)
        scroll(P, (s * 186, y0 + 262), 84, np.pi / 2 + s * 0.2, 1.25, s, stem=26, h=30, ros=0.46, nl=4, lw=0.5); scroll(P, (s * 392, y0 + 118), 84, -s * 0.3 + (0 if s > 0 else np.pi), 1.15, s, stem=16, h=22, ros=0.46, nl=5, lw=0.55); scroll(P, (s * 566, y0 + 78), 40, -s * 0.3 + (0 if s > 0 else np.pi), 1.1, s, stem=10, h=18, ros=0.5, nl=4, lw=0.6)
        leaves(P, [(bez([(s * 190, y0 + 28), (s * 262, y0 + 60), (s * 268, y0 + 176)], 90), 30, dict(lobes=6)), (bez([(s * 190, y0 + 28), (s * 250, y0 + 40), (s * 320, y0 + 36)], 90), 20, dict(lobes=6)), (bez([(s * 490, y0 + 28), (s * 486, y0 + 70), (s * 505, y0 + 130)], 80), 20, dict(lobes=5)), (bez([(s * 690, y0 + 30), (s * 655, y0 + 36), (s * 618, y0 + 50)], 80), 11, dict(lobes=5))], 13, 22, vein=4, vd=4)
    O = np.array([0, y0 + 226.]); L = []
    for a in (0.17, 0.83, 0.30, 0.70, 0.41, 0.59, 0.5): e = np.array([math.cos(np.pi * a), math.sin(np.pi * a)]); n = np.array([-e[1], e[0]]) * (0.5 - a) * 2; l = 200 + 98 * math.sin(np.pi * a) ** 3; L.append((bez([O + e * 80, O + e * l * 0.72 + n * 6, O + e * l - n * 30], 90), 34, dict(lobes=6)))
    for q in L: leaves(P, [q], 15, 27, vein=4.4, vd=4.6)
    c = np.array([0, y0 + 222.]); el = lambda rx, ry: np.stack([c[0] + rx * np.cos(np.linspace(0, 6.283, 90)), c[1] + ry * np.sin(np.linspace(0, 6.283, 90))], 1)
    P.layer([el(108, 132)], 26, 36); P.layer([el(86, 108)], 9, 12, "soft", "sub", 0)
    for i in range(40): a = i * 2 * np.pi / 40; P.layer([disc((c[0] + 94 * math.cos(a), c[1] + 117 * math.sin(a)), 5.4, 18)], 5.4, 6, "round", "on", 1)
    tk = np.array([[-62, 36], [62, 36], [62, 12], [52, 0], [62, -12], [62, -36], [-62, -36], [-62, -12], [-52, 0], [-62, 12]]) + c; P.layer([tk], 6, 11, "round", "on", 1); P.layer([np.array([[-40, 22], [40, 22], [40, -22], [-40, -22]]) + c], 4, 4, "soft", "sub", 0)
    for q in (-1, 1): leaves(P, [(bez([(q * 14, y0 + 92), (q * 70, y0 + 46), (q * 166, y0 + 66)], 90), 30, dict(lobes=6)), (bez([(q * 6, y0 + 100), (q * 20, y0 + 58), (q * 64, y0 + 30)], 80), 18, dict(lobes=5))], 13, 30, vein=4, vd=4)
    finish(P, "ped", grid=(500, 186), alpha=True, wood=WAL)
def do_leafcap():
    P = Pad(66, 104, 1024); S = np.stack([np.zeros(120), np.linspace(-51, 50, 120)], 1); o, V = leaf(S, 30, lobes=6, lean=0.75, depth=0.55); P.layer([o], 12, 6.5)
    for p, w in V: P.lines([(p, np.asarray(w) * 1.6)], 1.6, 1.3)
    P.layer([stroke(S[:100], np.linspace(6, 2, 100))], 3, 2.2, "round", "on"); finish(P, "leafcap", alpha=True)
def do_pil():
    P = Pad(96, 640, 640); H = 640; P.H[:] = 0
    P.layer([np.array([[-48, 320], [48, 320], [48, -320], [-48, -320]])], 6, 6, "round", "max", 0); P.layer([np.array([[-37, 309], [37, 309], [37, -309], [-37, -309]])], 5, 5, "soft", "sub", 0); y = -292
    P.layer([stroke(np.array([[0, -300], [0, 300.]]), [4, 4])], 2, 5)
    for k in range(6):
        c = -270 + k * 102; L = []
        for s in (1, -1): L += [(bez([(0, c), (s * 20, c + 8), (s * 30, c + 46)], 70), 10, dict(lobes=5)), (bez([(0, c + 34), (s * 12, c + 46), (s * 26, c + 86)], 70), 8, dict(lobes=4))]
        leaves(P, L, 5, 7, vein=1.4, vd=1.3); rosette(P, (0, c + 62), 12.5, 6, 7)
    finish(P, "pil", grid=(48, 320), wood=WAL)
def do_spand():
    P = Pad(200, 200, 1024); scroll(P, (-28, 30), 52, 0.4, 1.2, 1, stem=8, h=9, ros=0.46, nl=5, lw=0.62); leaves(P, [(bez([(-92, 92), (-20, 100), (70, 88)], 90), 15, dict(lobes=7)), (bez([(-92, 92), (-100, 20), (-88, -80)], 90), 15, dict(lobes=7)), (bez([(-92, 92), (-70, 50), (-62, -30)], 80), 10, dict(lobes=5))], 7, 8.5, vein=2, vd=1.8); finish(P, "spand", grid=(120, 120), alpha=True)
def do_tray():   # engraved brass: cut lines in the metal, a guilloche band, scrolls in the corners, a century of wear
    P = Pad(372, 244, 2560); P.H[:] = 4.0; E = []
    def rect(x, y): return np.array([[-x, -y], [x, -y], [x, y], [-x, y], [-x, -y]], float)
    dn = lambda p: np.vstack([np.linspace(p[i], p[i + 1], 200) for i in range(len(p) - 1)])
    for x, y, w in ((181, 117, 0.9), (178.6, 114.6, 0.45), (165.6, 101.6, 0.45), (163.4, 99.4, 0.8)): E.append((dn(rect(x, y)), w))
    for ph in (0, np.pi):   # the plaited band on the flange
        for (L0, L1, ax, off) in ((-158, 158, 0, 108.2), (-158, 158, 0, -108.2), (-94, 94, 1, 172.2), (-94, 94, 1, -172.2)):
            t = np.linspace(L0, L1, 1600); v = off + 3.9 * np.sin(t / (L1 - L0) * 2 * np.pi * round((L1 - L0) / 15.8) + ph); E.append((np.stack([t, v] if ax == 0 else [v, t], 1), 0.8))
    for (L0, L1, ax, off) in ((-158, 158, 0, 108.2), (-158, 158, 0, -108.2), (-94, 94, 1, 172.2), (-94, 94, 1, -172.2)):
        n = round((L1 - L0) / 7.9)
        for i in range(n): t = L0 + (i + 0.5) * (L1 - L0) / n; E.append((disc((t, off) if ax == 0 else (off, t), 1.05, 24), 0.6))
    F = []
    for sx in (1, -1):
        for sy in (1, -1):
            c = np.array([sx * 112, sy * 50.0]); f = lambda p: np.array([[q[0] * sx, q[1] * sy] for q in p], float) 
            for r0, a0, tn, cc in ((13, -0.6, 1.5, (106, 45)), (8.5, 2.4, 1.3, (84, 55)), (8.5, -2.0, 1.3, (117, 26))): S = spiral(cc, r0, r0 * 0.12, a0, tn, 200); F.append((f(S), np.linspace(1.5, 0.35, 200)))
            for p in ([(106, 58), (92, 60), (62, 57)], [(118, 45), (120, 30), (118, 8)], [(94, 48), (84, 44), (70, 48)], [(110, 34), (106, 22), (110, 10)], [(98, 38), (88, 30), (84, 20)], [(62, 57), (52, 55), (40, 58)]):
                S = bez(p, 70); o, V = leaf(f(S), 4.6, lobes=5); F.append((np.vstack([o, o[:1]]), 0.45)); F += [(q, np.asarray(w) * 0.42) for q, w in V]
                T, N = frame(f(S))
                for i in range(6, 64, 3): F.append((np.array([f(S)[i] + N[i] * 0.3, f(S)[i] + N[i] * 1.9 + T[i] * 1.2]), [0.3, 0.12]))
    im, d = P.mask()
    for p, w in E + F: ww = np.full(len(p), w) if np.ndim(w) == 0 else np.asarray(w); d.polygon(P.P(stroke(p, ww * 0.8)), fill=255)
    m = np.asarray(im) > 127; D = edt(m) / (P.k * SS); P.H -= (np.minimum(D, 0.35) * 0.9).astype(np.float32); cut = down(m.astype(np.float32))
    def ex(P, C, met, rough, H, k):
        h, w = H.shape; yy, xx = np.mgrid[0:h, 0:w]; X = (xx / k - P.wmm / 2) ; Y = (P.hmm / 2 - yy / k); n1 = fbm(h, w, 60, 11, 5); n2 = fbm(h, w, 5, 12, 4); r = np.hypot(X / 150, (Y + 8) / 78); use = np.clip(1.15 - r, 0, 1)
        base = np.array([226, 176, 88.]) * (1 + 0.05 * n1[..., None] + 0.025 * n2[..., None]); pol = np.array([250, 214, 138.]); C = base * (1 - 0.55 * use[..., None]) + pol * 0.55 * use[..., None]
        n3 = fbm(h, w, 130, 13, 3); tarn = np.clip(0.16 + 0.12 * n1 + 0.10 * n3 + 0.0 * n2 + (r - 0.86) * 0.62, 0, 0.8)[..., None]; C = C * (1 - 0.50 * tarn) + np.array([134, 84, 38.]) * 0.50 * tarn
        im = Image.new("L", (w, h)); d = ImageDraw.Draw(im); g = np.random.default_rng(5)   # scratches: coins and nails, mostly the way the money slides
        for i in range(2600): x, y = g.random() * w, g.random() * h; l = (6 + 70 * g.random() ** 3) * k / 6; a = np.pi / 2 + g.normal() * 0.35 if g.random() > 0.25 else g.random() * 3.1; b = g.normal() * 0.12; p = [(x + l * t * math.cos(a + b * t), y + l * t * math.sin(a + b * t)) for t in np.linspace(0, 1, 7)]; d.line(p, fill=int(60 + 190 * g.random() ** 2), width=1 if g.random() > 0.12 else 2)
        sc = gf(np.asarray(im).astype(float) / 255, 0.6); C = C * (1 + 0.30 * sc[..., None]); rough = np.clip(0.27 - 0.08 * use + 0.025 * n2 + 0.26 * tarn[..., 0] + 0.20 * sc, 0.13, 0.9); c = np.clip(cut * 1.35, 0, 1)[..., None]; C = C * (1 - 0.86 * c) + np.array([44, 24, 10.]) * 0.86 * c; rough = np.maximum(rough, 0.85 * c[..., 0]); met = np.clip(1 - 0.8 * c[..., 0] - 0.25 * tarn[..., 0], 0, 1); return C, met, rough
    finish(P, "tray", extra=ex, strength=0.9, chat=0.07)
def do_etch():   # etched glass: 1 = frosted ground, 0 = clear polished ornament (one mask); the words are set in the film
    P = Pad(500, 300, 2048)
    P.layer([np.array([[-236, 136], [236, 136], [236, -136], [-236, -136]])], 0.5, 1); fr = P.H.copy(); Q = Pad(500, 300, 2048)
    for w, h, t in ((226, 126, 2.4), (219, 119, 1.0)):
        for a, b in (((-w, h), (w, h)), ((w, h), (w, -h)), ((w, -h), (-w, -h)), ((-w, -h), (-w, h))): Q.layer([stroke(np.array([a, b], float), [t, t])], 1, 1, "flat")
    for sx in (1, -1):
        for sy in (1, -1):
            f = lambda p: np.array([[q[0] * sx, q[1] * sy] for q in p], float); L = []
            for cc, r0, a0, tn in (((178, 78), 34, -0.6, 1.5), ((124, 96), 20, 2.4, 1.3), ((196, 32), 20, -2.0, 1.3)): S = spiral(cc, r0, r0 * 0.12, a0, tn, 240); Q.layer([stroke(f(S), np.linspace(4.6, 1.2, 240))], 1, 1, "flat")
            for p, w in (([(176, 112), (140, 118), (86, 108)], 9), ([(212, 76), (214, 40), (206, 4)], 9), ([(148, 84), (120, 74), (84, 84)], 8), ([(186, 46), (176, 24), (186, 2)], 7), ([(86, 108), (60, 104), (30, 112)], 7)): o, V = leaf(f(bez(p, 80)), w, lobes=6); Q.layer([o], 1, 1, "flat"); L += V
            im, d = Q.mask(); [d.polygon(Q.P(stroke(p, np.asarray(w) * 1.1)), fill=255) for p, w in L]; Q.H = np.where(np.asarray(im) > 127, 0, Q.H)
    a = down(np.clip(fr, 0, 1)) * (1 - down(np.clip(Q.H, 0, 1))); Image.fromarray(np.uint8(a * 255)).save(OUT + "etch.jpg", quality=95); print("etch", a.shape)
def do_tile():   # glazed wall tiles, 150 mm, with an embossed band every sixth course: colour (white glaze, tinted in the film), normal, ORM
    n = 6; P = Pad(900, 900, 1536); T = 150
    for i in range(n):
        for j in range(n):
            x, y = -450 + (i + 0.5) * T, -450 + (j + 0.5) * T; q = np.array([[x - 73.6, y - 73.6], [x + 73.6, y - 73.6], [x + 73.6, y + 73.6], [x - 73.6, y + 73.6]]); P.layer([q], 7, 6, "round", "max", 0, 2)
            if j == n - 1:
                for s in (1, -1): scroll(P, (x + s * 36, y), 24, np.pi / 2, 1.1, s, stem=6, h=4.2 + 5, ros=0.45, nl=3, lw=0.6)
                P.layer([disc((x, y + 48), 7), disc((x, y - 48), 7)], 7, 13)
    def ex(P, C, met, rough, H, k):
        h, w = H.shape; r = np.random.default_rng(9); v = np.kron(r.random((n, n)), np.ones((h // n, w // n))); v2 = np.kron(r.random((n, n, 3)), np.ones((h // n, w // n, 1))); g = H > 1.5; n1 = fbm(h, w, 40, 21, 4, True); cav = np.clip((gf(H, 10, mode="wrap") - H) / 1.6, 0, 1)
        C = np.ones((h, w, 3)) * 218 * (0.80 + 0.26 * v[..., None] + 0.05 * (v2 - 0.5)) * (1 + 0.05 * n1[..., None]); C *= (1 - 0.52 * cav[..., None]); C = np.where(g[..., None], C, np.array([196, 188, 172.]) * 0.62 * (1 + 0.1 * n1[..., None])); return C, np.zeros((h, w)), np.where(g, 0.10 + 0.05 * v + 0.03 * n1 * 0.5, 0.92)
    finish(P, "tile", extra=ex, wrap=True)
def do_floor():   # event flooring for the grass: white interlocking 300 mm plastic tiles, ribbed and pierced, scuffed
    P = Pad(1200, 1200, 1536); T = 300; r = np.random.default_rng(3)
    for i in range(4):
        for j in range(4):
            x, y = -600 + (i + 0.5) * T, -600 + (j + 0.5) * T; P.layer([np.array([[x - 147, y - 147], [x + 147, y - 147], [x + 147, y + 147], [x - 147, y + 147]])], 5, 5, "round", "max", 0, 4)
            for a in range(6):
                for b in range(6): u, v = x - 125 + a * 50, y - 125 + b * 50; P.layer([stroke(np.array([[u - 14, v], [u + 14, v]]) if (a + b) % 2 else np.array([[u, v - 14], [u, v + 14.]]), [9, 9])], 2.5, 6, "soft", "sub", 0)
    def ex(P, C, met, rough, H, k):
        h, w = H.shape; v = np.kron(r.random((4, 4)), np.ones((h // 4, w // 4))); n1 = fbm(h, w, 60, 31, 5, True); n2 = fbm(h, w, 7, 32, 3, True); cav = np.clip((gf(H, 5, mode="wrap") - H) / 3, 0, 1); C = np.ones((h, w, 3)) * np.array([222, 224, 226.]) * (0.90 + 0.10 * v[..., None]) * (1 + 0.05 * n1[..., None] + 0.03 * n2[..., None]); d = np.clip(0.5 * n1 + 0.3 * n2 - 0.35, 0, 1)[..., None]; C = C * (1 - 0.32 * d) + np.array([120, 108, 88.]) * 0.32 * d; C *= 1 - 0.75 * cav[..., None]; return C, np.zeros((h, w)), np.clip(0.55 + 0.15 * d[..., 0] + 0.05 * n2, 0, 1)
    finish(P, "floor", extra=ex, wrap=True, strength=0.8)
ALL = dict(frieze=do_frieze, egg=egg_strip, bead=bead_strip, base=do_base, ped=do_ped, leafcap=do_leafcap, pil=do_pil, spand=do_spand, tray=do_tray, etch=do_etch, tile=do_tile, floor=do_floor)
for n in (sys.argv[1:] or ALL): ALL[n]()
