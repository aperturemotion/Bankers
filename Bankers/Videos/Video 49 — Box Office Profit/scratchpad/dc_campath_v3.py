# ★ V47 rev 3 builder DC — designs the ONE camera move of dates + cables (235 → 454) and writes src/w3d/dc_campath.ts.
#   Timur (2026-12-22): "make it a lot more smoother … and also longer, so the camera spends time under the ground on the wires … then
#   jump out of the hole, while moving with a wire, and then face the computer … camera movements should be smooth without any shakiness
#   and too fast movements". One continuous path (no cut from 235 to 454): calendar → down cold aisle 1 → the crash cart's laptop (the
#   alert on "coding issue") → down through the lifted tile → under the floor along the lender trunk → up out of the floor box WITH the
#   blue cable into the lender's branch → settles on the loan officer's monitor.
#   Keys (positions + aim points) → two centripetal Catmull-Rom curves on one parameter; the parameter is re-timed so that the IMAGE SPEED
#   (scratchpad/camsmooth.py's metric, exactly: the median flow of the same 40-point cloud round the aim) follows a designed smooth profile
#   that reaches each anchored key on its word.
#   python3 scratchpad/dc_campath.py  [--check]
import json, sys, numpy as np

rng = np.random.default_rng(1); cloud = rng.uniform(-1, 1, (40, 3))
def proj(P, A, fov, pts):
    fwd = A - P; fwd = fwd / np.linalg.norm(fwd); up0 = np.array([0.0, 1.0, 0.0])
    right = np.cross(fwd, up0); right /= np.linalg.norm(right); up = np.cross(right, fwd)
    rel = pts - P; z = rel @ fwd; x = rel @ right; y = rel @ up
    th = np.tan(np.radians(fov) / 2); asp = 1080 / 1920
    return np.stack([(x / (z * th * asp)) * 540 + 540, 960 - (y / (z * th)) * 960], 1), z
def flow(k0, k1):
    P0, A0, f0 = k0; P1, A1, f1 = k1
    d = np.linalg.norm(P0 - A0); pts = A0 + cloud * d * 0.35
    a, za = proj(P0, A0, f0, pts); b, zb = proj(P1, A1, f1, pts); ok = (za > 0.05) & (zb > 0.05)
    if ok.sum() < 5: return 0.0, np.zeros(2)
    m = b[ok] - a[ok]; return float(np.median(np.linalg.norm(m, axis=1))), np.median(m, axis=0)

# ── the keys (server-room local metres; floor top y 0, slab −0.6). B(x, y, z) = a point in the lender's branch (its own local frame) ──
OB = np.array([0.52, 0.0, -7.05])            # the branch's origin in server-room local (dc_dc.BR_O): its floor box sits at (0.57, −5.66)
def B(x, y, z): return [x + OB[0], y + OB[1], z + OB[2]]
SCR = B(-0.05, 1.065, -0.19)                     # the officer's monitor, screen centre
LAP = [0.60, 1.045, -3.89]                     # the crash cart's laptop, screen centre
# each key: (anchor frame | None, position, look-at point, D, fov). The camera looks from the position toward the look-at point; the AIM it
# reports sits D metres along that ray — the distance of what the eye is on (the calendar, the laptop, the plenum ahead, the far wall of
# the branch, the screen). Moving the aim along its own ray changes nothing in the picture, so D is set per key to keep the image-speed
# metric honest about what the viewer watches.
KEYS = [
    (235, [0.68, 1.52, 0.35], [0.60, 1.10, -0.96], 1.37, 40),    # the desk calendar, straight on (the cut from the $100M lobby)
    (279, [0.67, 1.525, 0.24], [0.60, 1.12, -1.00], 1.42, 40),   # a slow push while the pages turn (APRIL 8 2022 lands on 274)
    (None, [0.635, 1.47, -0.95], [0.60, 0.80, -6.0], 9.0, 45),    # over the calendar, down the aisle
    (None, [0.605, 1.24, -1.85], [0.60, 0.90, -6.0], 7.0, 44),    # through the open containment doors
    (336, [0.60, 1.10, -2.42], LAP, 1.47, 41),                   # the crash cart's laptop framed (the alert pops on "coding" 337)
    (344, [0.60, 1.055, -2.505], [0.60, 0.999, -3.89], 1.37, 41),  # a slow push on: the alert read (343–348, the sink eases in)
    (None, [0.60, 0.62, -2.80], [0.60, 0.55, -9.0], 9.0, 43),    # sinking in front of the cart: it rises out of the frame
    (None, [0.60, -0.07, -2.68], [0.60, -0.30, -9.0], 6.0, 45),    # through the lifted tile's opening (the tile edge wipes up)
    (None, [0.58, -0.19, -3.2], [0.63, -0.38, -7.5], 3.5, 47),  # under the floor, over the lender trunk
    (None, [0.555, -0.21, -4.0], [0.65, -0.33, -8.0], 4.0, 47),  # along the trunk: the LENDER TRUNK flag, tags, pulses
    (None, [0.55, -0.21, -4.75], [0.64, -0.03, -8.5], 4.0, 47),  # pedestals, the tray off to the right, perforated light; red on "wrong"
    (None, [0.56, -0.19, -5.40], [0.58, 0.40, -9.0], 3.8, 47),   # tilting up after the blue cable as it peels up into the floor box
    (None, [0.57, 0.02, -5.66], [0.53, 0.90, -9.0], 6.0, 47),    # up through the floor box with the cable, looking up at the desk
    (None, [0.585, 0.55, -5.77], [0.50, 1.30, -9.5], 5.5, 48),   # rising: the desk edge, the monitor, the windows (the branch reads)
    (None, [0.585, 1.08, -5.82], [0.48, 1.08, -7.3], 4.0, 49),   # levelling onto the screen
    (None, B(-0.01, 1.14, 1.24), SCR, None, 51),                  # settling on the screen (the wrong score lands 431–445)
    (454, B(-0.015, 1.135, 1.19), SCR, None, 52),                  # a last slow drift in to the cut
]
F0, F1 = KEYS[0][0], KEYS[-1][0]

def crom(pts, alpha=0.5):
    """centripetal Catmull-Rom through pts (n × 3); returns g(u) for u in [0, n−1] (THREE-style extrapolated ends)"""
    P = np.array(pts, float); n = len(P)
    ext = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]])
    def g(u):
        i = min(int(np.floor(u)), n - 2); t = u - i
        p0, p1, p2, p3 = ext[i], ext[i + 1], ext[i + 2], ext[i + 3]
        def tj(ti, a, b): return ti + max(np.linalg.norm(b - a), 1e-6) ** alpha
        t0 = 0; t1 = tj(t0, p0, p1); t2 = tj(t1, p1, p2); t3 = tj(t2, p2, p3)
        tt = t1 + (t2 - t1) * t
        A1 = (t1 - tt) / (t1 - t0) * p0 + (tt - t0) / (t1 - t0) * p1
        A2 = (t2 - tt) / (t2 - t1) * p1 + (tt - t1) / (t2 - t1) * p2
        A3 = (t3 - tt) / (t3 - t2) * p2 + (tt - t2) / (t3 - t2) * p3
        B1 = (t2 - tt) / (t2 - t0) * A1 + (tt - t0) / (t2 - t0) * A2
        B2 = (t3 - tt) / (t3 - t1) * A2 + (tt - t1) / (t3 - t1) * A3
        return (t2 - tt) / (t2 - t1) * B1 + (tt - t1) / (t2 - t1) * B2
    return g

# ONE knot vector for every channel (centripetal over a combined pose vector), Barry–Goldman Catmull-Rom on it: every channel is C1 in
# the same parameter, so position, view direction, aim distance and fov change at rates that stay in step through the keys
FOV = [k[4] for k in KEYS]
DIRS = [np.subtract(k[2], k[1]) / np.linalg.norm(np.subtract(k[2], k[1])) for k in KEYS]
DL = [np.log(k[3] if k[3] else np.linalg.norm(np.subtract(k[2], k[1]))) for k in KEYS]
X = [np.r_[np.array(k[1]), 0.9 * DIRS[i], 0.12 * DL[i], FOV[i] / 120] for i, k in enumerate(KEYS)]
KN = [0.0]
for i in range(1, len(X)): KN.append(KN[-1] + max(np.linalg.norm(X[i] - X[i - 1]), 1e-4) ** 0.5)
KN = np.array(KN)
def bg(vals):
    V = [np.atleast_1d(np.array(v, float)) for v in vals]; n = len(V)
    T = np.r_[2 * KN[0] - KN[1], KN, 2 * KN[-1] - KN[-2]]; E = [2 * V[0] - V[1]] + V + [2 * V[-1] - V[-2]]
    def g(t):
        i = int(np.clip(np.searchsorted(KN, t, side="right") - 1, 0, n - 2))
        t0, t1, t2, t3 = T[i], T[i + 1], T[i + 2], T[i + 3]; p0, p1, p2, p3 = E[i], E[i + 1], E[i + 2], E[i + 3]
        A1 = (t1 - t) / (t1 - t0) * p0 + (t - t0) / (t1 - t0) * p1
        A2 = (t2 - t) / (t2 - t1) * p1 + (t - t1) / (t2 - t1) * p2
        A3 = (t3 - t) / (t3 - t2) * p2 + (t - t2) / (t3 - t2) * p3
        B1 = (t2 - t) / (t2 - t0) * A1 + (t - t0) / (t2 - t0) * A2
        B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3
        return (t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2
    return g
gP = bg([k[1] for k in KEYS]); gD = bg(DIRS); gL = bg(DL); gF = bg(FOV)
def fovAt(u): return float(gF(u)[0])
def aimAt(u):
    p = gP(u); d = gD(u); d = d / np.linalg.norm(d); return p + d * np.exp(float(gL(u)[0]))
def pose(u): return (gP(u), aimAt(u), fovAt(u))

# cumulative path "length" in the metric (+ a looming term: travel along the view is invisible to the cloud metric)
LOOM = float(sys.argv[sys.argv.index('--loom') + 1]) if '--loom' in sys.argv else 20.0
NS = 9000; us = np.linspace(KN[0], KN[-1], NS + 1); cum = np.zeros(NS + 1); prev = pose(0.0)
for i in range(1, NS + 1):
    k = pose(us[i]); v, _ = flow(prev, k); cum[i] = cum[i - 1] + v + LOOM * np.linalg.norm(k[0] - prev[0]); prev = k
def sAtKey(i): return cum[int(round((KN[i] - KN[0]) / (KN[-1] - KN[0]) * NS))]
anch = [(k[0], sAtKey(i)) for i, k in enumerate(KEYS) if k[0] is not None]

# designed speed: a hand-shaped smooth profile (speed control points, monotone cubic between them, a light Gaussian), scaled per
# anchor span (anchors sit where the camera is slow, so the scale steps are a fraction of a px/f)
frames = np.arange(F0, F1 + 1)
VK = [(235, 0.3), (250, 0.5), (265, 0.7), (271, 0.9), (279, 2.2), (286, 11), (295, 21), (305, 23), (315, 20), (325, 11), (336, 6.5), (340, 6.4), (344, 7.0),
      (348, 13), (353, 20), (359, 23), (365, 23), (371, 21), (385, 14.5), (398, 14.5), (406, 17), (413, 20), (420, 17), (428, 10), (438, 4), (454, 1.4)]
def pchip(xs, ys):
    n = len(xs); d = [(ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]) for i in range(n - 1)]; m = [0.0] * n
    for i in range(1, n - 1): m[i] = 0 if d[i - 1] * d[i] <= 0 else 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])
    def f(x):
        i = max(0, min(n - 2, int(np.searchsorted(xs, x, side="right") - 1))); h = xs[i + 1] - xs[i]; s = (x - xs[i]) / h
        return (2*s**3 - 3*s**2 + 1) * ys[i] + (s**3 - 2*s**2 + s) * h * m[i] + (-2*s**3 + 3*s**2) * ys[i + 1] + (s**3 - s**2) * h * m[i + 1]
    return f
def profile(sig):
    g = pchip([k[0] for k in VK], [k[1] for k in VK]); v = np.array([g(f + 0.5) for f in frames])
    pad = int(3 * sig); x = np.arange(-pad, pad + 1); w = np.exp(-0.5 * (x / sig) ** 2); w /= w.sum()
    v = np.convolve(np.r_[np.full(pad, v[0]), v, np.full(pad, v[-1])], w, "same")[pad:-pad]
    for (fa, sa), (fb, sb) in zip(anch[:-1], anch[1:]):
        m = (frames >= fa) & (frames < fb); v[m] *= (sb - sa) / v[m].sum()
    return v
SIG = float(sys.argv[sys.argv.index("--sig") + 1]) if "--sig" in sys.argv else 3.0
v = profile(SIG)
S = anch[0][1] + np.r_[0, np.cumsum(v[:-1])]
uf = np.interp(np.clip(S, 0, cum[-1]), cum, us)
out = []
for f, u in zip(frames, uf):
    p, a, fv = pose(u); out.append({"f": int(f), "p": [round(float(x), 5) for x in p], "a": [round(float(x), 5) for x in a], "fov": round(float(fv), 3)})

# a light Gaussian on the per-frame pose channels (position, view direction, log aim distance, fov): melts the last kinks in the image speed
PS = float(sys.argv[sys.argv.index("--ps") + 1]) if "--ps" in sys.argv else 2.5
if PS > 0:
    Pp = np.array([o["p"] for o in out]); Aa = np.array([o["a"] for o in out]); Ff = np.array([o["fov"] for o in out])
    Dd = Aa - Pp; Ll = np.log(np.linalg.norm(Dd, axis=1)); Dd = Dd / np.linalg.norm(Dd, axis=1)[:, None]
    R = int(3 * PS); x = np.arange(-R, R + 1); w = np.exp(-0.5 * (x / PS) ** 2); w /= w.sum()
    def g1(c):
        pad = np.r_[2 * c[0] - c[R:0:-1], c, 2 * c[-1] - c[-2:-R - 2:-1]]
        return np.convolve(pad, w, "valid")
    Pp = np.stack([g1(Pp[:, j]) for j in range(3)], 1); Dd = np.stack([g1(Dd[:, j]) for j in range(3)], 1); Dd /= np.linalg.norm(Dd, axis=1)[:, None]
    Ll = g1(Ll); Ff = g1(Ff); Aa = Pp + Dd * np.exp(Ll)[:, None]
    for i, o in enumerate(out): o["p"] = [round(float(v), 5) for v in Pp[i]]; o["a"] = [round(float(v), 5) for v in Aa[i]]; o["fov"] = round(float(Ff[i]), 3)
# ── a final re-timing: measure the image speed the frames really have, smooth it (Gaussian RS, sums kept between anchored keys so every
#   beat stays on its word), and re-sample the poses along the same path at those times; a few passes melt the last kinks ──
RT = int(sys.argv[sys.argv.index("--rt") + 1]) if "--rt" in sys.argv else 4
RS = float(sys.argv[sys.argv.index("--rs") + 1]) if "--rs" in sys.argv else 5.0
AF = [k[0] for k in KEYS if k[0] is not None]
for _ in range(RT):
    Pp = np.array([o["p"] for o in out]); Aa = np.array([o["a"] for o in out]); Ff = np.array([o["fov"] for o in out])
    Dd = Aa - Pp; Ll = np.log(np.linalg.norm(Dd, axis=1)); Dd = Dd / np.linalg.norm(Dd, axis=1)[:, None]
    V = np.array([flow((Pp[i], Aa[i], Ff[i]), (Pp[i + 1], Aa[i + 1], Ff[i + 1]))[0] for i in range(len(out) - 1)])
    R = int(3 * RS); x = np.arange(-R, R + 1); w = np.exp(-0.5 * (x / RS) ** 2); w /= w.sum()
    Vt = np.convolve(np.r_[V[R:0:-1], V, V[-2:-R - 2:-1]], w, "valid")
    F0r = out[0]["f"]
    for fa, fb in zip(AF[:-1], AF[1:]):
        m = slice(fa - F0r, fb - F0r); n = fb - fa; bump = np.sin(np.pi * (np.arange(n) + 0.5) / n) ** 2
        Vt[m] += (V[m].sum() - Vt[m].sum()) * bump / bump.sum()   # the span's sum kept by a smooth bump (no step at the anchors)
    C = np.r_[0, np.cumsum(V)]; Ct = np.r_[0, np.cumsum(Vt)]
    sidx = np.interp(Ct, C, np.arange(len(out)))
    for i, si in enumerate(sidx):
        j = min(int(np.floor(si)), len(out) - 2); t = si - j
        p = Pp[j] * (1 - t) + Pp[j + 1] * t; d = Dd[j] * (1 - t) + Dd[j + 1] * t; d /= np.linalg.norm(d)
        l = Ll[j] * (1 - t) + Ll[j + 1] * t; fv = Ff[j] * (1 - t) + Ff[j + 1] * t; aa = p + d * np.exp(l)
        out[i]["p"] = [round(float(v), 5) for v in p]; out[i]["a"] = [round(float(v), 5) for v in aa]; out[i]["fov"] = round(float(fv), 3)
# ── the camsmooth check on the path alone (same rules) ──
def check(a, b):
    C = [o for o in out if a <= o["f"] <= b]; V = []; D = []
    for k0, k1 in zip(C[:-1], C[1:]):
        vv, dd = flow((np.array(k0["p"]), np.array(k0["a"]), k0["fov"]), (np.array(k1["p"]), np.array(k1["a"]), k1["fov"])); V.append(vv); D.append(dd)
    V = np.array(V); D = np.array(D); bad = []
    for f in range(len(V)):
        if V[f] > 30: bad.append(f"FAST {a+f} {V[f]:.1f}"); break
    for f in range(2, len(V) - 2):
        if V[f] <= V[f - 1] and V[f] <= V[f + 1]:
            l = V[:f].max(); r = V[f:].max()
            if min(l, r) > 3 and V[f] < 0.6 * min(l, r): bad.append(f"STEP {a+f} {V[f]:.1f} {l:.1f}/{r:.1f}"); break
    for f in range(1, len(V) - 1):
        j = abs(V[f + 1] - 2 * V[f] + V[f - 1])
        flip = V[f] > 1.5 and V[f + 1] > 1.5 and np.dot(D[f], D[f + 1]) < -0.2 * np.linalg.norm(D[f]) * np.linalg.norm(D[f + 1])
        if j > 1.5 or flip: bad.append(f"SHAKE {a+f} {j:.2f}{' flip' if flip else ''}"); break
    return V, bad
for (a, b) in ((235, 327), (328, 453)):
    V, bad = check(a, b)
    print(f"[{a},{b}] max {V.max():.1f} px/f  {'PASS' if not bad else bad}")
    if "--v" in sys.argv: print(" ".join(f"{a+i}:{x:.1f}" for i, x in enumerate(V)))
# metres per frame (the looming a viewer feels), for the log
st = [np.linalg.norm(np.array(out[i + 1]["p"]) - np.array(out[i]["p"])) for i in range(len(out) - 1)]
print("max travel m/f", round(max(st), 3), "at", out[int(np.argmax(st))]["f"])
if "--m" in sys.argv: print(" ".join(f"{out[i]['f']}:{x:.3f}" for i, x in enumerate(st)))
for o in out:
    if "--y" in sys.argv: continue
    if o["f"] in (262, 280, 300, 315, 330, 345, 352, 358, 364, 368, 372, 380, 388, 396, 404, 408, 412, 416, 424, 432, 440, 453) or "--all" in sys.argv: print(o["f"], o["p"], o["a"], o["fov"])
    if False and o["f"] in (283, 300, 320, 334, 340, 350, 356, 362, 366, 380, 396, 405, 412, 420, 430, 440, 453): print(o["f"], o["p"], o["a"], o["fov"])

if "--write" in sys.argv:
    hdr = ("// @ts-nocheck\n// GENERATED by scratchpad/dc_campath.py (V47 rev 3, builder DC) — do not edit by hand: change the keys there and re-run\n"
           "//   `python3 scratchpad/dc_campath.py --write`. ONE camera move, frames 235–454, in the server room's local metres (O_D):\n"
           "//   [f, px, py, pz, ax, ay, az, fov] per frame.\n")
    rows = ",\n".join("  [" + ", ".join([str(o["f"])] + [f"{x:.5f}" for x in o["p"] + o["a"]] + [f"{o['fov']:.3f}"]) + "]" for o in out)
    open("src/w3d/dc_campath.ts", "w").write(hdr + "export const DC_PATH = [\n" + rows + "\n];\n")
    print("wrote src/w3d/dc_campath.ts", len(out))
if "--spans" in sys.argv:
    for i in range(len(KEYS) - 1):
        a = sAtKey(i); b = sAtKey(i + 1); print("key", i, "→", i + 1, KEYS[i][0], KEYS[i + 1][0], "len", round(b - a), "px")

if "--y" in sys.argv:
    ys = [(o["f"], o["p"][1]) for o in out]
    u = [f for f, y in ys if y < -0.07]; print('under (y<-0.07):', u[:1], u[-1:], ' up past y 0.6 at', [f for f, y in ys if y > 0.6 and f > u[-1]][:1])
if "--diag" in sys.argv:
    a, b = int(sys.argv[sys.argv.index("--diag") + 1]), int(sys.argv[sys.argv.index("--diag") + 2])
    C = [o for o in out if a <= o["f"] <= b]
    for k0, k1 in zip(C[:-1], C[1:]):
        vv, dd = flow((np.array(k0["p"]), np.array(k0["a"]), k0["fov"]), (np.array(k1["p"]), np.array(k1["a"]), k1["fov"]))
        print(k0["f"], round(vv, 2), np.round(dd, 2), k0["p"], k0["a"], k0["fov"])
