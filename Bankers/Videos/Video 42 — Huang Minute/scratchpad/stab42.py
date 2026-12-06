# -*- coding: utf-8 -*-
# V42 rev 20 (Timur, 2026-12-06: "If it is shaky, try to stabilize it yourself") — PASSAGE STABILISER.
#   python3 -I scratchpad/stab42.py q_super:30-43@50 q_super:60-95@50 v_chip=qct_chip:75-80@38 …
#   (clip[:a-b[@focusx]] — one argument per passage the film uses; a clip named twice is one output file)
# → public/media/<clip>_stab.mp4, same size, frame count and rate as the source (media.ts NF and every `start` stay valid).
#
# Why not plain vidstab (tried first: vidstabdetect → vidstabtransform smoothing 60, optzoom 1 — removed): it corrects the WHOLE clip and then zooms 1.3–1.6× to hide the borders of
# its biggest correction anywhere in it — in a 9:16 cover crop that is the softness of a 720p source (I.8). Here:
#  1. the camera motion between frames is measured on a 4×4 grid of blocks (phase correlation, sub-pixel) and a similarity
#     (shift x/y, roll, scale) is fitted to the blocks robustly — the worst block is dropped until the rest agree — so a hand, a card
#     or a sled moving through the shot (the shot's SUBJECT) is not taken for camera shake;
#  2. only the passages the film plays are corrected: per passage (±6 f) each parameter's path is fitted with a quadratic (a line
#     under 14 f) — the deliberate pan / dolly / ease — and each frame is moved back onto that path;
#  3. ONE static zoom per clip (no breathing), the smallest that keeps the frame filled inside the 9:16 window the film actually
#     shows (607 of 1920 px wide at the shot's focus x, +24 px either side) over every corrected frame;
#  4. one bicubic resample per frame (PIL), x264 crf 16 slow.
import subprocess, sys, json, numpy as np
from PIL import Image
FF = "/home/user/ffbin/ffmpeg"; FP = "/home/user/ffbin/ffprobe"; MARGIN = 6; GRID = 4

def probe(p):
    r = json.loads(subprocess.run([FP, "-v", "error", "-select_streams", "v", "-count_frames", "-show_entries",
                                   "stream=width,height,r_frame_rate,nb_read_frames", "-of", "json", p], capture_output=True, check=True).stdout)["streams"][0]
    return int(r["width"]), int(r["height"]), r["r_frame_rate"], int(r["nb_read_frames"])

def grey(p, w, h):
    r = subprocess.run([FF, "-v", "error", "-i", p, "-vf", f"scale={w}:{h},format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(-1, h, w)

def pcorr(a, b, win):
    a = a.astype(np.float32); b = b.astype(np.float32)
    A = np.fft.fft2((a - a.mean()) * win); B = np.fft.fft2((b - b.mean()) * win)
    R = A * np.conj(B); R /= np.abs(R) + 1e-9; c = np.real(np.fft.ifft2(R)); H, W = c.shape
    y, x = np.unravel_index(np.argmax(c), c.shape)
    def sub(m1, m0, p1):
        d = m1 - 2 * m0 + p1; return 0.0 if abs(d) < 1e-12 else 0.5 * (m1 - p1) / d
    dy = y + sub(c[(y - 1) % H, x], c[y, x], c[(y + 1) % H, x]); dx = x + sub(c[y, (x - 1) % W], c[y, x], c[y, (x + 1) % W])
    if dy > H / 2: dy -= H
    if dx > W / 2: dx -= W
    return dx, dy, float(c.max())

def motion(f0, f1):
    """similarity (tx, ty, roll, scale) taking frame f0 to f1, in pixels of the analysis frame, robust to a moving subject"""
    H, W = f0.shape; bh, bw = H // GRID, W // GRID; win = np.outer(np.hanning(bh), np.hanning(bw)).astype(np.float32)
    rows = []
    for r in range(GRID):
        for c in range(GRID):
            a = f0[r * bh:(r + 1) * bh, c * bw:(c + 1) * bw]; b = f1[r * bh:(r + 1) * bh, c * bw:(c + 1) * bw]
            if a.std() < 4: continue  # no texture
            dx, dy, pk = pcorr(b, a, win)
            if pk < 0.06: continue
            rows.append(((c + .5) * bw - W / 2, (r + .5) * bh - H / 2, dx, dy))
    if len(rows) < 3: return np.zeros(4), 0
    v = np.array(rows)
    while True:
        x, y, dx, dy = v.T; n = len(v)
        M = np.zeros((2 * n, 4)); M[:n, 0] = 1; M[:n, 2] = -y; M[:n, 3] = x; M[n:, 1] = 1; M[n:, 2] = x; M[n:, 3] = y
        p, *_ = np.linalg.lstsq(M, np.concatenate([dx, dy]), rcond=None)
        res = np.hypot(dx - (p[0] - p[2] * y + p[3] * x), dy - (p[1] + p[2] * x + p[3] * y))
        if res.max() < 1.0 or n <= 6: return p, n
        v = np.delete(v, np.argmax(res), 0)

def run(clip, passages):
    src = f"public/media/{clip}.mp4"; out = f"public/media/{clip}_stab.mp4"
    W, H, rate, N = probe(src); k = 2 if W >= 1280 else 1  # analyse at half size (960 px wide for 1080p)
    g = grey(src, W // k, H // k)
    path = np.zeros((N, 4)); used = {}
    lo_all = max(0, min(a for a, b, fx in passages) - MARGIN); hi_all = min(N, max(b for a, b, fx in passages) + MARGIN)
    for i in range(lo_all, hi_all - 1):
        p, n = motion(g[i], g[i + 1]); path[i + 1] = path[i] + p * np.array([k, k, 1, 1])
    corr = {}  # frame → deviation (tx, ty, roll, scale) from the passage's smooth path
    for a, b, fx in passages:
        lo = max(0, a - MARGIN); hi = min(N, b + MARGIN); t = np.arange(lo, hi); deg = 2 if hi - lo >= 14 else 1
        sm = np.stack([np.polyval(np.polyfit(t, path[lo:hi, j], deg), t) for j in range(4)], 1)
        for i in range(lo, hi):
            corr[i] = path[i] - sm[i - lo]; used[i] = fx
    vis = H * 1080 / 1920  # the 9:16 window's width in source pixels
    def inv(i, Z):  # output → source affine (PIL's AFFINE data) for frame i at static zoom Z
        tx, ty, th, s = corr.get(i, np.zeros(4)); cx, cy = W / 2, H / 2; f = (1 + s) / Z; co, si = np.cos(th) * f, np.sin(th) * f
        return (co, -si, cx + tx - co * cx + si * cy, si, co, cy + ty - si * cx - co * cy)
    def fills(i, Z):
        a, b, c, d, e, f = inv(i, Z); x0 = used[i] / 100 * (W - vis) - 24 * W / 1920; x1 = x0 + vis + 48 * W / 1920
        for x, y in [(x0, 0), (x1, 0), (x0, H), (x1, H), ((x0 + x1) / 2, 0), ((x0 + x1) / 2, H)]:
            qx, qy = a * x + b * y + c, d * x + e * y + f
            if not (-0.5 <= qx <= W + 0.5 and -0.5 <= qy <= H + 0.5): return False
        return True
    Z = 1.0
    while not all(fills(i, Z) for i in corr) and Z < 1.3: Z += 0.0025
    dec = subprocess.Popen([FF, "-v", "error", "-i", src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    enc = subprocess.Popen([FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", rate, "-i", "-",
                            "-an", "-c:v", "libx264", "-crf", "16", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    for i in range(N):
        buf = dec.stdout.read(W * H * 3)
        if len(buf) < W * H * 3: break
        im = Image.frombuffer("RGB", (W, H), buf, "raw", "RGB", 0, 1)
        enc.stdin.write(im.transform((W, H), Image.AFFINE, inv(i, Z), resample=Image.BICUBIC).tobytes())
    enc.stdin.close(); enc.wait(); dec.wait()
    dev = np.array(list(corr.values()))
    print(f"{clip}: {N} f, passages {[(a, b) for a, b, fx in passages]}, zoom {Z:.3f}, max correction {np.abs(dev[:, 0]).max():.1f}/{np.abs(dev[:, 1]).max():.1f} px, "
          f"roll {np.degrees(np.abs(dev[:, 2]).max()):.2f}°, scale {np.abs(dev[:, 3]).max() * 100:.2f}% → {out}")

def residual(clip, a, b, h=7):
    """camera jitter left in source frames [a, b) of public/media/<clip>.mp4, by the same block-similarity estimator: RMS distance
    (px of a 1920-wide frame) of the shift path from a quadratic fitted to the 15 frames around each frame — a pan/ease is not shake"""
    src = f"public/media/{clip}.mp4"; W, H, rate, N = probe(src); k = 2 if W >= 1280 else 1; g = grey(src, W // k, H // k)
    lo = max(0, a - h); hi = min(N, b + h); tr = np.zeros((hi - lo, 2))
    for i in range(lo, hi - 1): tr[i - lo + 1] = tr[i - lo] + motion(g[i], g[i + 1])[0][:2] * k * 1920 / W
    r = []
    for i in range(a - lo, min(b, N) - lo):
        l2 = max(0, i - h); h2 = min(len(tr), i + h + 1); t = np.arange(l2, h2) - i
        r.append([tr[i, c] - np.polyfit(t, tr[l2:h2, c], 2)[-1] for c in range(2)])
    r = np.array(r); return float(np.sqrt(np.mean(np.sum(r ** 2, 1)))), tr

if __name__ == "__main__" and sys.argv[1] == "--measure":  # --measure clip:a-b …
    for arg in sys.argv[2:]:
        clip, _, rng = arg.partition(":"); a, b = (int(x) for x in rng.split("-")); j, _ = residual(clip, a, b)
        print(f"{arg:28s} jitter {j:5.2f} px  {'SHAKY' if j > 2.5 else ('slight' if j > 1 else 'steady')}")
elif __name__ == "__main__":
    jobs = {}
    for arg in sys.argv[1:]:
        clip, _, rng = arg.partition(":"); rng, _, fx = rng.partition("@"); a, b = (int(x) for x in rng.split("-"))
        jobs.setdefault(clip, []).append((a, b, float(fx) if fx else 50.0))
    for clip, ps in jobs.items(): run(clip, ps)
