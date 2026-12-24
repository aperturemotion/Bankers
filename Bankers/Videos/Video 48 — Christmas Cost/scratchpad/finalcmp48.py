#!/usr/bin/env python3
# full-quality chunks against the swept preview, every frame, at 540x960:  finalcmp48.py <preview.mp4> <chunk dir> [chunk starts...]
# worst 24-px tile (colour difference, 0-255) per frame; a glitch that only the big render has shows as a tile over LIM.
# canary: the preview compared with itself one frame late, in a moving part, must be flagged.
import sys, glob, re, os, subprocess, numpy as np
PV, D = sys.argv[1:3]; W, H, T, LIM = 540, 960, 24, 14
L = [int(x) for x in sys.argv[3:]] or [int(re.findall(r"c(\d+)\.mp4", p)[0]) for p in sorted(glob.glob(f"{D}/c????.mp4"))]
def frames(f, a, n):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-threads", "1", "-ss", f"{max(0, a / 30 - 1e-3):.4f}", "-i", f, "-frames:v", str(n), "-vf", f"scale={W}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    for _ in range(n):
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: return
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.float32)
    p.stdout.close(); p.wait()
def tile(a, b): d = np.abs(a - b).mean(2)[:, :528].reshape(H // T, T, 528 // T, T).mean((1, 3)); y, x = np.unravel_index(d.argmax(), d.shape); return d.mean(), d.max(), x * T * 2, y * T * 2
c = list(frames(PV, 100, 3)); 
if tile(c[0], c[2])[1] <= LIM: sys.exit("REFUSED: the canary was not flagged")
bad = 0
for a in L:
    f = f"{D}/c{a:04d}.mp4"; n = int(subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip().strip(","))
    r = [(a + i, *tile(p, q), q.mean()) for i, (p, q) in enumerate(zip(frames(PV, a, n), frames(f, 0, n)))]
    w = [x for x in r if x[2] > LIM]; bad += len(w); m = max(r, key=lambda x: x[2])
    print(f"chunk {a}: {len(r)}/{n} frames, mean difference {np.mean([x[1] for x in r]):.2f}, worst tile {m[2]:.1f} at frame {m[0]} (x {m[3]}, y {m[4]}), darkest frame {min(x[5] for x in r):.0f}, over {LIM}: {len(w)} {[x[0] for x in w][:20]}", flush=True)
print("CLEAN" if not bad else f"LOOK at {bad} frames")
