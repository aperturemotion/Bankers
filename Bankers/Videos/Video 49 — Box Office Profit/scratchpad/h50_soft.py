# V49 build 2, builder H, offline: the woven carpet (one texel = one tuft of 4 mm), the shape of its tufts, crumpled paper, and the worn parquet edge.
#   PYTHONPATH=<numpy scipy opencv> python3 scratchpad/h50_soft.py [carpet tuft paper city]
import numpy as np, cv2, sys
from scipy.ndimage import gaussian_filter as gf
sys.path.insert(0, "scratchpad"); from h50_carve import noise, normal, OUT, PV
T = 4.0; X0, X1, Z0, Z1 = -1600, 800, -8000, 2640   # mm; rows run along +z
PAL = {k: np.array([int(v[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255 for k, v in dict(g="#17504A", d="#0C302F", s="#3E7664", o="#937638", c="#B3A273", r="#6B262C").items()}
def tile():   # the field, 720 × 720 mm = 180 tufts, drawn eight times finer
    k = 8; n = 180 * k; I = np.zeros((n, n), np.uint8); keys = "gdsocr"; col = lambda c: keys.index(c); u = lambda p: (int(round(p[0] * n)) , int(round(p[1] * n)))
    def every(fn):
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1): fn(np.array([dx, dy], float))
    def leaf(p, a, L, W, c, vein=None):
        t = np.linspace(0, 1, 24); w = W * np.sin(np.pi * t ** .8) ** .8; d, q = np.array([np.cos(a), np.sin(a)]), np.array([-np.sin(a), np.cos(a)]); P = np.vstack([p + np.outer(t * L, d) + np.outer(w, q), (p + np.outer(t * L, d) - np.outer(w, q))[::-1]]); cv2.fillPoly(I, [np.round(P * n).astype(np.int32)], col(c)); 
        if vein: cv2.line(I, u(p + d * L * .08), u(p + d * L * .85), col(vein), k // 1)
    # the ground: a fine diaper of darker points
    for i in range(30):
        for j in range(30):
            if (i + j) % 2 == 0: cv2.circle(I, (int((i + .5) * n / 30), int((j + .5) * n / 30)), int(k * .95), col("d"), -1)
    # trellis of double ribbons through the corners
    def trel(o):
        for a, b in (((0, .5), (.5, 0)), ((.5, 0), (1, .5)), ((1, .5), (.5, 1)), ((.5, 1), (0, .5))):
            t = np.linspace(0, 1, 60)[:, None]; A, B = np.array(a), np.array(b); C = np.array([.5, .5]); P = A * (1 - t) + B * t; m = (P - C); P = P - m / np.linalg.norm(m, axis=1, keepdims=True) * .045 * np.sin(np.pi * t); Q = np.round((P + o) * n).astype(np.int32); cv2.polylines(I, [Q], False, col("d"), 5 * k); cv2.polylines(I, [Q], False, col("o"), 3 * k); cv2.polylines(I, [Q], False, col("d"), k)
    every(trel)
    def med(o, big):
        c = o + (np.array([.5, .5]) if big else np.array([0., 0.])); R = .205 if big else .165
        cv2.circle(I, u(c), int(n * (R + .045)), col("d"), -1)
        m = 22 if big else 16
        for i in range(m): a = 2 * np.pi * i / m; p = c + R * .80 * np.array([np.cos(a), np.sin(a)]); leaf(p, a + .95, .085, .020, "s", "d"); leaf(p, a - .15, .075, .017, "o" if i % 2 else "s", "d")
        cv2.circle(I, u(c), int(n * R * .80), col("d"), -1); cv2.circle(I, u(c), int(n * R * .76), col("o"), 2 * k); 
        if big:   # a film reel
            cv2.circle(I, u(c), int(n * R * .64), col("c"), -1)
            for i in range(5): a = -np.pi / 2 + 2 * np.pi * i / 5; cv2.circle(I, u(c + R * .38 * np.array([np.cos(a), np.sin(a)])), int(n * R * .155), col("d"), -1)
            cv2.circle(I, u(c), int(n * R * .12), col("r"), -1); cv2.circle(I, u(c), int(n * R * .04), col("d"), -1)
        else:
            for i in range(8): leaf(c, 2 * np.pi * i / 8, R * .62, .024, "r" if i % 2 else "c", "d")
            cv2.circle(I, u(c), int(n * .018), col("o"), -1)
    every(lambda o: med(o, False)); med(np.zeros(2), True)
    for e in ((.5, 0), (0, .5)): every(lambda o: [leaf(o + np.array(e), np.pi / 4 + np.pi / 2 * i, .07, .020, "c", "d") for i in range(4)] and cv2.circle(I, u(o + np.array(e)), int(n * .017), col("r"), -1))
    A = np.stack([cv2.resize((I == i).astype(np.float32), (180, 180), interpolation=cv2.INTER_AREA) for i in range(6)], 2); return A.argmax(2)
def carpet():
    keys = "gdsocr"; W, H = int((X1 - X0) / T), int((Z1 - Z0) / T); x = X0 + (np.arange(W) + .5) * T; z = Z0 + (np.arange(H) + .5) * T; XX, ZZ = np.meshgrid(x, z); t = tile(); F = t[((ZZ - 700) / T).astype(int) % 180, ((XX + 20) / T).astype(int) % 180]
    inside = ((XX > -1460) & (XX < 660) & (ZZ > 46)) | ((XX > -1460) & (XX < -740) & (ZZ <= 46)); pad = np.pad(inside.astype(np.uint8), 1); D = cv2.distanceTransform(pad, cv2.DIST_L2, 5)[1:-1, 1:-1] * T
    # which edge is the nearest one runs along x or along z → the running pattern's own coordinate
    along = np.where((np.minimum(np.abs(XX + 1460), np.abs(XX - 660)) < np.abs(ZZ - 46)) | (ZZ < 46), ZZ, XX); d = D; ph = (along / 96.0) % 1; I = keys.index
    q = inside & (d < 128); F[q] = I("d"); F[inside & (((d > 14) & (d < 22)) | ((d > 112) & (d < 121)))] = I("o"); F[inside & ((d > 26) & (d < 30) | (d > 104) & (d < 108))] = I("s")
    c = d - 67; wv = 17 * np.sin(2 * np.pi * ph); F[q & (np.abs(c - wv) < 4.6) & (d > 32) & (d < 102)] = I("s"); 
    for s, p0, kc in ((1, .25, "c"), (-1, .75, "o")):   # leaves and a flower on every wave
        for a0, da in ((-.12, .10), (.12, -.10)): u = (ph - p0 - a0 + .5) % 1 - .5; F[q & ((u * 96 / 13) ** 2 + ((c + s * 6 + 60 * u * np.sign(a0)) / 6.5) ** 2 < 1)] = I("s")
        u = (ph - p0 + .5) % 1 - .5; r = np.hypot(u * 96, c + s * 11); F[q & (r < 10.5)] = I(kc); F[q & (r < 4.2)] = I("r")
    C = np.stack([PAL[k] for k in keys])[F]; rn = np.random.default_rng(3); C *= (1 + .16 * (rn.random((H, W)) - .5) + .05 * noise((H, W), (1.01, 20), 5))[..., None]          # every tuft its own dye, weft by weft
    # the worn path: down the middle and round into the passage; dust, a spill, darker corners
    path = np.maximum(np.exp(-((XX + 60 + 90 * np.sin(ZZ / 700)) / 330) ** 2) * (ZZ > -400), np.exp(-((XX + 1100) / 230) ** 2)); n1, n2 = noise((H, W), 45, 1), noise((H, W), 9, 2); w = np.clip(path * (.72 + .45 * n1 + .25 * n2), 0, 1); w = np.maximum(w, np.clip(1 - np.hypot(XX - 40, (ZZ - 150) * 1.5) / 420, 0, 1) * (.7 + .4 * n1)); w = np.clip(w, 0, 1)
    g = C.mean(2, keepdims=True); C = C * (1 - .30 * w[..., None]) + (g * np.array([1.10, 1.0, .86]) + .022) * .30 * w[..., None]; st = np.clip(1 - np.abs(np.hypot(XX - 430, ZZ - 1130) / 74 - 1 + .18 * n2) * 6, 0, 1) * .22 + np.clip(1 - np.hypot(XX - 430, ZZ - 1130) / 72, 0, 1) ** .3 * .10; C *= (1 - st)[..., None] * (1 + .10 * n1)[..., None]
    h = np.clip(1 - .42 * w + .10 * n2 + .06 * (rn.random((H, W)) - .5), .2, 1); h[~inside] = 0
    out = np.dstack([np.clip(C, 0, 1), h]); im = (out * 255 + .5).astype(np.uint8)[:, :, [2, 1, 0, 3]]; cv2.imwrite(OUT + "carpet.png", im); v = im[int((0 - Z0) / T) - 60:, :, :3]; cv2.imwrite(PV + "carpet.png", cv2.resize(np.clip(v.astype(float) * 1.5, 0, 255).astype(np.uint8), None, fx=2, fy=2, interpolation=cv2.INTER_NEAREST)); print("carpet", im.shape)
def tuft():   # 64 × 64 tufts: each a twist of a dozen fibre tips, leaning with the nap
    n, k = 1024, 16; H = np.zeros((n, n), np.float32); r = np.random.default_rng(12); yy, xx = np.mgrid[-10:11, -10:11]
    for i in range(64):
        for j in range(64):
            cx, cy, hh = (j + .5 + .26 * (r.random() - .5)) * k, (i + .5 + .26 * (r.random() - .5)) * k, .80 + .20 * r.random()
            for f in range(15):
                a, q = r.random() * 6.283, 6.6 * np.sqrt(r.random()); fx, fy = cx + q * np.cos(a), cy + q * np.sin(a) * 1.0; ix, iy = int(fx), int(fy); d = np.hypot(xx + ix - fx, yy + iy - fy); z = hh * (1 - (q / 9.5) ** 2 * .55) * (.82 + .18 * r.random()) * np.clip(1.25 - (d / 2.5) ** 2, 0, 1); rr, cc = (iy + yy) % n, (ix + xx) % n; H[rr, cc] = np.maximum(H[rr, cc], z)
    N = normal(H * 1.6, 1.0, None, 1.0); cv2.imwrite(OUT + "tuft_h.jpg", (np.clip(H, 0, 1) * 255).astype(np.uint8), [1, 92]); cv2.imwrite(OUT + "tuft_nor.jpg", ((N * .5 + .5) * 255).astype(np.uint8)[:, :, ::-1], [1, 90]); print("tuft", H.mean())
def paper():   # envelope paper: fibres, cockle, soft creases, dog-eared corners
    n, m = 1024, 640; h = noise((m, n), 120, 1) * 5 + noise((m, n), 34, 2) * 1.1 + noise((m, n), 3, 3) * .07 + noise((m, n), 1.2, 4) * .05; Y, X = np.mgrid[0:m, 0:n]; r = np.random.default_rng(6)
    for i in range(11):
        a, c = r.random() * np.pi, r.random() * 900 - 100; d = (X * np.cos(a) + Y * np.sin(a) - c); mask = np.clip(noise((m, n), 160, 30 + i) * 2.2, 0, 1); h += mask * .75 * np.exp(-np.abs(d) / 3.2) * (1 if i % 2 else -1)
    for cx, cy, s in ((0, 0, 1), (n, 0, .8), (0, m, .7), (n, m, 1)): d = (np.abs(X - cx) + np.abs(Y - cy)) - 60 * s; h += -1.2 * np.exp(-np.abs(d) / 2.6)
    f = np.zeros((m, n), np.float32)
    for i in range(2600): x, y, a, l = r.random() * n, r.random() * m, r.random() * 6.283, 4 + 14 * r.random(); cv2.line(f, (int(x), int(y)), (int(x + l * np.cos(a)), int(y + l * np.sin(a))), .10, 1, cv2.LINE_AA)
    N = normal(h + f, 1.0, None, .55); cv2.imwrite(OUT + "paper_nor.jpg", ((N * .5 + .5) * 255).astype(np.uint8)[:, :, ::-1], [1, 92]); print("paper")
if __name__ == "__main__":
    for k in (sys.argv[1:] or ["carpet", "tuft", "paper"]): globals()[k]()
