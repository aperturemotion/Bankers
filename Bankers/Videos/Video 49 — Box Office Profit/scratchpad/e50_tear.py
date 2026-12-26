# V49 builder E (build 2): bakes public/tex/e50_tear.jpg (torn paper edges: 3 tears x 2 sides, R = paper there, G = bare white fibre, B = shade) and public/tex/e50_env.jpg
# (an old foyer in the evening, what brass and gold reflect). Own drawing, no photographs. PYTHONPATH=<scipy> python3 scratchpad/e50_tear.py
import numpy as np, math
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1
import os, sys; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../public/tex/"); W, HH, MM = 4096, 128, 6.4; r = np.random.default_rng(23); LEN = [65.7, 65.7, 156.0]; rows = []
def n1(sig, amp, n=W): a = g1(r.standard_normal(n + 400), sig)[200:-200]; return amp * a / a.std()
for k in range(3):
    px = W / LEN[k]; J = n1(1.1 * px, 0.20) + n1(0.42 * px, 0.13) + n1(0.13 * px, 0.075) + n1(0.045 * px, 0.035); w = np.tanh(1.5 * n1(3.6 * px, 1.0) + 0.5 * n1(0.9 * px, 1.0)); y = (np.arange(HH) + 0.5) / HH * MM - MM / 2; Y = y[:, None]
    for s in (-1, 1):   # the piece on the minus side, then the piece on the plus side
        m = 0.38 + np.maximum(0, -s * w) * (1.30 + 0.35 * n1(0.5 * px, 1.0)); m = np.maximum(0.24, m) ; fr = n1(0.030 * px, 0.055) + n1(0.10 * px, 0.06); edge = J - s * (m * 0.62 + fr); prt = J + s * (m * 0.38 + n1(0.05 * px, 0.03)); D = (Y - edge[None]) * s; P = (Y - prt[None]) * s   # D > 0 inside the paper, P > 0 printed
        S2 = 2; im = Image.new("L", (W * S2, HH * S2)); d = ImageDraw.Draw(im); nh = int(LEN[k] * 7)
        for i in range(nh):   # hanging fibres
            x = r.random() * W; l = (0.35 + 1.5 * r.random() ** 2.4); a = -s * (math.pi / 2) + r.normal() * 0.75; c = r.normal() * 0.9; q = []; X, Yp = x, edge[int(x)] + s * 0.25
            for t in range(9): q.append((X * S2, (Yp + MM / 2) / MM * HH * S2)); X += math.cos(a) * l / 8 * px; Yp += math.sin(a) * l / 8; a += c / 8
            d.line(q, fill=int(120 + 135 * r.random()), width=1 if r.random() < 0.7 else 2)
        hair = np.asarray(im.resize((W, HH), Image.BOX)).astype(float) / 255; hair = np.clip(hair * 1.9, 0, 1)
        A = np.clip(D * 20 + 0.5, 0, 1); thin = np.clip(D / 0.35, 0, 1); A = np.maximum(A, hair); G = np.clip(0.5 - P * 16 + gf(r.standard_normal((HH, W)), (0.8, 1.6)) * 1.4, 0, 1); f = gf(r.standard_normal((HH, W)), (2.2, 0.9)); f /= f.std(); B = np.clip(0.80 + 0.09 * f - 0.14 * (1 - thin) + 0.08 * hair, 0, 1)
        for i in range(3 if k < 2 else 5):   # nicks: short side tears in from the edge
            x0 = int((0.12 + 0.76 * r.random()) * W); l = 0.7 + 1.1 * r.random(); sl = r.normal() * 0.5
            for t in np.linspace(0, 1, 60): yy = edge[x0] + s * l * t; j = int((yy + MM / 2) / MM * HH); x = int(x0 + sl * l * t * px + 1.5 * math.sin(t * 9)); ww = int((1 - t) * 0.16 * px) + 1; A[max(0, j - 1):j + 1, max(0, x - ww):x + ww] = 0; G[max(0, j - 2):j + 2, max(0, x - 3 * ww):x + 3 * ww] = 1
        rows.append(np.stack([A, G, B], -1))
I = np.concatenate(rows, 0); Image.fromarray(np.uint8(I * 255)).save(OUT + "e50_tear.jpg", quality=91, subsampling=0); print("tear", I.shape)
if 'env' not in sys.argv: sys.exit()   # python3 e50_tear.py env: also the light picture
# ── the foyer as a light source ──
w, h = 1536, 768; yy, xx = np.mgrid[0:h, 0:w]; u = (xx + 0.5) / w; el = (0.5 - (yy + 0.5) / h) * 180; az = u * 360   # az 270 = towards the customer's side (+z), 180 = +x, 0 = −x, 90 = −z
C = np.zeros((h, w, 3)); up = np.clip(el / 90, -1, 1)[..., None]; C += np.array([58, 32, 20.]) * (0.7 + 0.5 * up); C = np.where(up < 0, np.array([64, 20, 18.]) * (1 + 0.5 * up), C)
def soft(a, e, wa, he, col, k=1.0, s=1.5): d = np.abs((az - a + 180) % 360 - 180); m = np.clip((wa - d) / s + 0.5, 0, 1) * np.clip((he - np.abs(el - e)) / s + 0.5, 0, 1); C[:] = C * (1 - m[..., None]) + np.array(col, float) * k * m[..., None]
soft(318, 38, 17, 21, (255, 236, 204), s=5); soft(338, 30, 0.8, 24, (60, 36, 22)); soft(318, 38, 0.7, 24, (90, 60, 36)); soft(318, 38, 20, 0.7, (90, 60, 36))   # the big lit fanlight, upper left behind the customer
for a in (236, 252, 268, 284): soft(a, 6, 6.2, 17, (92, 120, 176), s=2); soft(a, 6, 0.4, 17, (30, 22, 20))         # the glass doors to the street: dusk outside
for a in np.arange(200, 341, 5.0): soft(a, 27 if a < 300 else 60, 0.95, 0.95, (255, 224, 160), s=0.8)              # a row of bulbs over the doors
for a in np.arange(0, 360, 12.0): soft(a, 66, 2.2, 2.6, (255, 214, 150), s=1.6)                                    # ceiling lamps
soft(196, 12, 5, 9, (255, 196, 120), s=3); soft(20, 14, 5, 9, (255, 196, 120), s=3); soft(90, 10, 30, 7, (120, 74, 40), s=8); soft(270, -28, 60, 12, (120, 28, 30), s=14)
C = gf(C, (1.6, 1.6, 0), mode=("nearest", "wrap", "nearest")); Image.fromarray(np.uint8(np.clip(C, 0, 255))).save(OUT + "e50_env.jpg", quality=92)
