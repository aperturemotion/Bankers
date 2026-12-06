# -*- coding: utf-8 -*-
# V42 rev 20 (Timur, 2026-12-06: "the footage … should not be shaky … If it is shaky, try to stabilize it yourself") — CAMERA SHAKE PER CLIP.
#   python3 -I scratchpad/shake42.py media/a.mp4 [media/b.mp4 …]      (paths under public/)
# Global motion between consecutive frames by phase correlation on a 480-px-wide grey decode (translation only, sub-pixel peak),
# scaled to a 1920-wide frame. Trajectory = the running sum; JITTER = RMS of (trajectory − a quadratic fitted to the 15 frames around
# each frame), i.e. the shake left after any deliberate pan/dolly/ease is taken out; PAN = the mean speed in px/f (a move, not shake).
# `media/x.mp4:a-b` measures only source frames a…b−1 (the passage a shot uses).
# In a 9:16 cover crop the picture is enlarged ×1.78, so the jitter seen on the phone is ×1.78 the number printed.
# Reading (calibrated on V42's clips): < 1.0 px steady (tripod/slider) · 1–2.5 px slight handheld · > 2.5 px SHAKY → stabilise.
import subprocess, sys, numpy as np
FF = "/home/user/ffbin/ffmpeg"; W, H = 480, 270
def frames(p):
    r = subprocess.run([FF, "-v", "error", "-i", p, "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(-1, H, W).astype(np.float32)
win = np.outer(np.hanning(H), np.hanning(W)).astype(np.float32)
def shift(a, b):
    A = np.fft.fft2((a - a.mean()) * win); B = np.fft.fft2((b - b.mean()) * win)
    R = A * np.conj(B); R /= np.abs(R) + 1e-9; c = np.real(np.fft.ifft2(R))
    y, x = np.unravel_index(np.argmax(c), c.shape)
    def sub(m1, m0, p1):  # parabolic sub-pixel refinement
        d = m1 - 2 * m0 + p1; return 0.0 if abs(d) < 1e-12 else 0.5 * (m1 - p1) / d
    dy = y + sub(c[(y - 1) % H, x], c[y, x], c[(y + 1) % H, x]); dx = x + sub(c[y, (x - 1) % W], c[y, x], c[y, (x + 1) % W])
    if dy > H / 2: dy -= H
    if dx > W / 2: dx -= W
    return dx, dy, float(c.max())
def trajectory(path):
    """the clip's camera path: cumulative frame-to-frame shift (px of a 1920-wide frame), one row per frame, and the peak strengths"""
    f = frames(path); s = 1920 / W
    m = np.array([shift(f[i + 1], f[i]) for i in range(len(f) - 1)])
    d = m[:, :2] * s; ok = m[:, 2] > 0.1  # a weak peak = a cut, a flash or no texture: not a camera move
    # a step far off its neighbours (a cut, a light flash, a wrong correlation peak) is replaced by the local median
    med = np.array([np.median(d[max(0, i - 3):i + 4][ok[max(0, i - 3):i + 4]], 0) if ok[max(0, i - 3):i + 4].any() else np.zeros(2) for i in range(len(d))])
    bad = ~ok | (np.linalg.norm(d - med, axis=1) > 60); d[bad] = med[bad]
    return np.vstack([[0, 0], np.cumsum(d, 0)]), float(np.mean(bad))
def jitter(tr, a=0, b=None, h=7):
    """RMS distance of each frame in [a, b) from a quadratic fitted to the 15 frames around it (inside the clip, no edge padding):
    a pan, a dolly or an easing move fits the quadratic and is NOT shake; what is left is the wobble (rev 20: the first version took a
    moving average with edge padding, which counted the ends of a fast pan as shake)"""
    b = len(tr) if b is None else min(b, len(tr)); r = []
    for i in range(a, b):
        lo = max(0, i - h); hi = min(len(tr), i + h + 1); t = np.arange(lo, hi) - i
        r.append([tr[i, c] - np.polyfit(t, tr[lo:hi, c], 2)[-1] for c in range(2)])
    r = np.array(r); v = np.diff(tr[a:b], axis=0)
    return float(np.sqrt(np.mean(np.sum(r ** 2, 1)))), float(np.mean(np.linalg.norm(v, axis=1))) if len(v) else 0.0
def measure(path, a=0, b=None):
    tr, weak = trajectory(path); jit, pan = jitter(tr, a, b)
    return len(tr), jit, pan, weak
if __name__ == "__main__":
    for arg in sys.argv[1:]:  # media/x.mp4 or media/x.mp4:a-b (a passage of source frames)
        p, _, rng = arg.partition(":"); a, b = (int(x) for x in rng.split("-")) if rng else (0, None)
        n, jit, pan, weak = measure("public/" + p if not p.startswith("/") else p, a, b)
        flag = "SHAKY" if jit > 2.5 else ("slight" if jit > 1.0 else "steady")
        print(f"{arg:40s} {n:4d} f  jitter {jit:5.2f} px (×1.78 crop {jit*1.78:5.2f})  pan {pan:5.2f} px/f  weak {weak:4.0%}  {flag}")
