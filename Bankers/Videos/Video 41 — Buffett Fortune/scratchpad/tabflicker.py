#!/usr/bin/env python3
"""tabflicker.py <decoded-frames-dir> [--from N --to M] — find TEXTURE FLICKER in a rendered MP4 (V40 rev 3d, Timur 2026-12-01).

The glitch: a canvas print (the $10,000 straps) was drawn with the fallback font in some render tabs and with Anton in others, so
consecutive frames — rendered by different tabs — swapped between two looks of the same surface. Popscan flags such frames as BLIPs
among real motion, and they were waved off as "bounce contacts". This check targets the flicker's own signature:

  stage 1 (cheap) — a tile that LEAVES and COMES BACK.  For tile t and frame f, with run length r in {1, 2}:
      jump_in  = d(f-1, f)          (it changes)
      jump_out = d(f+r-1, f+r)      (it changes back)
      span     = d(f-1, f+r)        (the frames either side of the run agree)
  flicker when jump_in, jump_out > T and span < K * min(jump_in, jump_out).
  Real motion fails it: across a moving edge the span over r+1 frames is LARGER than one step, never much smaller.
  Hard cuts fail it (the frames either side differ).

stage 2 (motion-compensated, on stage 1's tiles) — the frame still differs from BOTH neighbours after the best shift within ±12 px,
  while the neighbours either side of the run align with each other: min(r_in, r_out) > 6 and > 2.5·r_span + 2. Repeating patterns
  (floor tiles, grain, lettering) and fast moves fooled stage 1 alone (611 false hits on V40 v2); alignment removes them.
A frame is reported when >= 3 tiles in one 3×3-tile neighbourhood flicker. Canary: a synthetic A-B-A swap of one patch, and a
synthetic slide, are run first — the swap must be caught and the slide must not.
Exit 1 when anything flickers (REFUSED), 0 when CLEAN.
"""
import sys, os, glob, re
import numpy as np
from PIL import Image

T, K, TILE, MIN_TILES = 10.0, 0.35, 24, 3
B, SH = 32, 40            # stage 2: 64-px blocks (half-size B), motion search ±SH px (fast objects — the apple, the typeball, a
                          #   chain — cross a block at 20–40 px a frame at 540 wide; a real texture swap stays unexplained at any shift)

def best_shift_res(a, b, cy, cx, sh):
    """lowest mean |a − b shifted| over integer shifts within ±sh, for the block of a centred on (cy, cx); grayscale arrays."""
    h, w = a.shape
    y0, y1, x0, x1 = cy - B, cy + B, cx - B, cx + B
    if y0 < 0 or x0 < 0 or y1 > h or x1 > w:
        return None
    blk = a[y0:y1, x0:x1]
    pad = np.pad(b, sh, mode="edge"); y0 += sh; y1 += sh; x0 += sh; x1 += sh; b = pad; h, w = b.shape
    best = 1e9
    step = 3 if sh > 12 else 1
    grid = sorted(set(range(0, sh + 1, step)) | set(range(0, -sh - 1, -step)))   # centred on 0 (a −40, −37 … grid missed shift 0)
    for dy in grid:
        for dx in grid:
            r = np.abs(blk - b[y0 + dy: y1 + dy, x0 + dx: x1 + dx]).mean()
            if r < best:
                best, by, bx = r, dy, dx
    if step > 1:   # refine around the coarse best
        for dy in range(by - 2, by + 3):
            for dx in range(bx - 2, bx + 3):
                if y0 + dy < 0 or x0 + dx < 0 or y1 + dy > h or x1 + dx > w: continue
                best = min(best, np.abs(blk - b[y0 + dy: y1 + dy, x0 + dx: x1 + dx]).mean())
    return best

def confirm(gray, f, r, cands):
    """stage 2: motion-compensated. A texture swap differs from BOTH neighbours even after aligning for motion, while the
    neighbours either side of the run align with each other. Motion and repeating patterns align away."""
    for cy, cx in cands:
        r_in = best_shift_res(gray[f], gray[f - 1], cy, cx, SH)
        r_out = best_shift_res(gray[f + r - 1], gray[f + r], cy, cx, SH)
        r_span = best_shift_res(gray[f - 1], gray[f + r], cy, cx, SH)
        if None in (r_in, r_out, r_span):
            continue
        m = min(r_in, r_out)
        if m > 6.0 and m > 2.5 * r_span + 2.0:
            return (cy, cx, m, r_span)
    return None

def tiles(a):
    h, w = a.shape[:2]
    a = a[: h // TILE * TILE, : w // TILE * TILE]
    return a.reshape(h // TILE, TILE, w // TILE, TILE, 3).mean(axis=(1, 3))

def tdiff(a, b):
    return np.abs(a - b).mean(axis=2) if a.ndim == 3 else np.abs(a - b)

def scan(frames, base=0, gray=None):
    """frames: list of per-frame tile arrays (h, w, 3). Returns [(frame, run, ntiles, (ty, tx), level)]."""
    out = []
    n = len(frames)
    for f in range(1, n - 1):
        for r in (1, 2):
            if f + r >= n:
                continue
            ji = tdiff(frames[f - 1], frames[f])
            jo = tdiff(frames[f + r - 1], frames[f + r])
            sp = tdiff(frames[f - 1], frames[f + r])
            m = (ji > T) & (jo > T) & (sp < K * np.minimum(ji, jo))
            if r == 2:   # the two frames of the run agree with each other
                m &= tdiff(frames[f], frames[f + 1]) < K * np.minimum(ji, jo)
            if m.sum() < MIN_TILES:
                continue
            ys, xs = np.nonzero(m)
            best = None
            for y, x in zip(ys, xs):
                c = m[max(0, y - 1): y + 2, max(0, x - 1): x + 2].sum()
                if c >= MIN_TILES and (best is None or c > best[0]):
                    best = (c, y, x)
            if best:
                if gray is not None:
                    cands = sorted(zip(ys, xs), key=lambda t: -float(np.minimum(ji, jo)[t]))[:12]
                    ok = confirm(gray, f, r, [(int(y * TILE + TILE // 2), int(x * TILE + TILE // 2)) for y, x in cands])
                    if not ok:
                        continue
                out.append((base + f, r, int(m.sum()), (int(best[1]), int(best[2])), float(np.minimum(ji, jo)[m].max())))
                break
    return out

def canary():
    rng = np.random.default_rng(1)
    bg = rng.uniform(40, 200, (480, 270, 3))
    A = bg.copy(); B = bg.copy(); B[96:192, 96:192] = 255 - B[96:192, 96:192]
    sw = (A, A, B, A, A)
    swap = [tiles(x) for x in sw]; swap_g = [x.mean(2) for x in sw]
    slide, slide_g = [], []
    stripes = np.tile((np.arange(270) // 6 % 2 * 160 + 40)[None, :, None], (480, 1, 3)).astype(float)
    for k in range(6):   # a repeating pattern sliding 6 px a frame (half its period: the cheap test alone is fooled by it)
        im = np.roll(stripes, 6 * k, axis=1); im[96:192, 20 + 30 * k: 116 + 30 * k] = 250; slide.append(tiles(im)); slide_g.append(im.mean(2))
    ok_swap = any(o[0] == 2 for o in scan(swap, 0, swap_g))
    ok_slide = not scan(slide, 0, slide_g)
    if not (ok_swap and ok_slide):
        print(f"canary FAILED (swap caught: {ok_swap}, slide clean: {ok_slide}) — refusing"); sys.exit(2)

def main():
    args = sys.argv[1:]
    d = args[0]
    lo = int(args[args.index("--from") + 1]) if "--from" in args else 0
    hi = int(args[args.index("--to") + 1]) if "--to" in args else 10 ** 9
    canary()
    files = sorted(glob.glob(os.path.join(d, "*.jpeg")) + glob.glob(os.path.join(d, "*.png")), key=lambda p: int(re.findall(r"(\d+)\.\w+$", p)[0]))
    nums = [int(re.findall(r"(\d+)\.\w+$", p)[0]) for p in files]
    sel = [(n, p) for n, p in zip(nums, files) if lo - 1 <= n <= hi + 2]
    hits, W = [], 200   # windows of 200 frames (overlapping by 4) so a full film fits in memory
    for i0 in range(0, len(sel), W):
        part = sel[max(0, i0 - 2): i0 + W + 2]
        rgb = [np.asarray(Image.open(p).convert("RGB"), np.float32) for _, p in part]
        frames = [tiles(x) for x in rgb]
        gray = [x.mean(2) for x in rgb]; del rgb
        for h in scan(frames, part[0][0], gray):
            if part[0][0] < h[0] < part[-1][0] - 1 and lo <= h[0] <= hi and all(h[0] != g[0] for g in hits):
                hits.append(h)
        del frames, gray
    hits.sort()
    sc = 1080 / np.asarray(Image.open(sel[0][1])).shape[1]
    for f, r, nt, (ty, tx), lev in hits:
        print(f"FLICKER frame {f}{'-' + str(f + 1) if r == 2 else ''}  {nt} tile(s) near x {int(tx * TILE * sc)}, y {int(ty * TILE * sc)}  (up to {lev:.0f} levels, run {r})")
    print(f"tabflicker: {len(sel)} frames scanned, canaries ok — " + ("CLEAN" if not hits else f"REFUSED — {len(hits)} flickering frame(s)"))
    sys.exit(1 if hits else 0)

if __name__ == "__main__":
    main()
