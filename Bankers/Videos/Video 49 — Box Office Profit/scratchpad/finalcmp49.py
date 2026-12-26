#!/usr/bin/env python3
# full-quality chunks against the swept preview, every frame, at 540x960:  finalcmp49.py <preview.mp4> <chunk dir> [chunk starts...]
# worst 24-px tile (colour difference, 0-255) per frame; a glitch that only the big render has shows as a tile over LIM.
# Second judge (v2): signed colour shift per tile (sharpness and one-pixel text shifts cancel out), over SH = a real change; and that shift
# jumping for one or two frames against its neighbours, over JP = a glitch only the big render has. "sharper" frames alone are harmless.
# canary: the preview compared with itself one frame late, in a moving part, must be flagged.
import sys, glob, re, os, subprocess, numpy as np
PV, DIR = sys.argv[1:3]; W, H, T, LIM, SH, JP = 540, 960, 24, 14, 7, 4
L = [int(x) for x in sys.argv[3:]] or [int(re.findall(r"c(\d+)\.mp4", p)[0]) for p in sorted(glob.glob(f"{DIR}/c????.mp4"))]
def frames(f, a, n):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-threads", "1", "-ss", f"{max(0, a / 30 - 1e-3):.4f}", "-i", f, "-frames:v", str(n), "-vf", f"scale={W}:{H}:flags=area+accurate_rnd+full_chroma_int", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    for _ in range(n):
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: return
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.float32)
    p.stdout.close(); p.wait()
def tile(a, b): d = np.abs(a - b).mean(2)[:, :528].reshape(H // T, T, 528 // T, T).mean((1, 3)); y, x = np.unravel_index(d.argmax(), d.shape); return d.mean(), d.max(), x * T * 2, y * T * 2
def shift(a, b): return (b - a)[:, :528].reshape(H // T, T, 528 // T, T, 3).mean((1, 3))
c = list(frames(PV, 100, 3)); k = c[0].copy(); k[480:528, 240:288] += 12
if np.abs(shift(c[0], k)).max() <= SH or np.abs(shift(c[0], c[0])).max() > 0: sys.exit("REFUSED: the shift canary failed")
if tile(c[0], c[2])[1] <= LIM: sys.exit("REFUSED: the canary was not flagged")
bad = 0
for a in L:
    f = f"{DIR}/c{a:04d}.mp4"; n = int(subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().strip(","))
    r, D = [], []
    for i, (p, q) in enumerate(zip(frames(PV, a, n), frames(f, 0, n))): r.append((a + i, *tile(p, q), q.mean())); D.append(shift(p, q))
    D = np.array(D); o = np.median(D, (0, 1, 2)); D -= o   # V49: preview v3 went through a coarse colour conversion, one steady offset; it is taken out and printed
    E = np.abs(D); E[:, 30:34] *= .7; s = E.max((1, 2, 3));   # caption rows (y 1440-1632): text sits a pixel higher at full size, limit 10 there
    j = np.zeros(len(D))
    if len(D) > 4: P = np.pad(D, ((3, 3), (0, 0), (0, 0), (0, 0)), "edge"); j = np.abs(D - np.median([P[k:k + len(D)] for k in range(7)], 0)).max((1, 2, 3))
    A, B = [a + int(x) for x in np.where(s > SH)[0]], [a + int(x) for x in np.where(j > JP)[0]]; bad += len(set(A) | set(B)); g = [x[0] for x in r if x[2] > LIM]
    print(f"chunk {a}: {len(r)}/{n} frames, colour shift worst {s.max():.1f} (frame {a + int(s.argmax())}), over {SH}: {A[:16]} | one-frame jump worst {j.max():.1f} (frame {a + int(j.argmax())}), over {JP}: {B[:16]} | offset {o.round(1).tolist()} | darkest {min(x[5] for x in r):.0f} | sharper {len(g)}", flush=True)
    if len(r) != n: bad += 1; print(f"  MISSING FRAMES in chunk {a}")
print("CLEAN" if not bad else f"LOOK at {bad} frames")
