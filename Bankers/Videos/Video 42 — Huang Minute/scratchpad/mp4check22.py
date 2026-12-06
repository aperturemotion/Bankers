# rev 22 (2026-12-06): the preview's MP4 check against the last swept preview.
#   python3 -I scratchpad/mp4check22.py <new.mp4> <old.mp4> <shots_old.json> <shots_new.json>
# 1. decodes both MP4s to 135x240 grey; per-frame mean-abs difference new vs old; runs of frames that differ > 2 levels, each with the
#    shots under it and whether that shot changed between the two shot dumps (a run on an UNCHANGED shot is a defect to look at);
# 2. on the new MP4: one-frame dark dips (> 40 levels below both neighbours), and frozen runs (≥ 4 identical frames in a row) inside
#    footage shots (the stepped cadence repeats a frame 1–2 times);
# 3. the frame count.
import json, subprocess, sys
import numpy as np

FF = "/home/user/ffbin/ffmpeg"
W, H = 135, 240


def decode(p):
    raw = subprocess.run([FF, "-v", "error", "-i", p, "-vf", f"scale={W}:{H}:flags=area,format=gray", "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)


def shots(p):
    d = json.load(open(p))
    return d["shots"] if isinstance(d, dict) else d


def key(s):
    return json.dumps({k: v for k, v in s.items() if k not in ("from", "to")}, sort_keys=True)


new, old = decode(sys.argv[1]), decode(sys.argv[2])
so, sn = shots(sys.argv[3]), shots(sys.argv[4])
print("frames new", len(new), "old", len(old))
n = min(len(new), len(old))
diff = np.abs(new[:n] - old[:n]).mean(axis=(1, 2))
old_at = {}
for s in so:
    for f in range(s["from"], s["to"]):
        old_at.setdefault(f, []).append(key(s))


def shots_at(f):
    return [s for s in sn if s["from"] <= f < s["to"]]


def changed(s, f):
    return key(s) not in old_at.get(f, [])


runs, cur = [], None
for f in range(n):
    if diff[f] > 2:
        if cur and f == cur[1] + 1:
            cur[1] = f
        else:
            cur = [f, f]; runs.append(cur)
bad = []
for a, b in runs:
    ss = {}
    for f in range(a, b + 1):
        for s in shots_at(f):
            ss[(s.get("k") or s.get("card"), s["from"], s["to"])] = ss.get((s.get("k") or s.get("card"), s["from"], s["to"]), False) or changed(s, f)
    tag = "changed" if any(ss.values()) else "UNCHANGED-SHOT"
    mx = float(diff[a:b + 1].max())
    print(f"diff run {a}-{b} max {mx:.1f}  {tag}  " + ", ".join(f"{k}[{x}-{y}]{'*' if c else ''}" for (k, x, y), c in ss.items()))
    if tag != "changed":
        bad.append((a, b, mx))
print("runs", len(runs), "on unchanged shots", len(bad), bad[:20])

m = new.mean(axis=(1, 2))
dips = [f for f in range(1, len(m) - 1) if m[f] < m[f - 1] - 40 and m[f] < m[f + 1] - 40]
print("one-frame dark dips:", dips)
step = np.abs(new[1:] - new[:-1]).mean(axis=(1, 2))
foot = set()
for s in sn:
    if s.get("k") and not s.get("card"):
        foot.update(range(s["from"], s["to"]))
fro, run = [], 0
for f in range(1, len(new)):
    if step[f - 1] < 0.05 and f in foot and (f - 1) in foot:
        run += 1
        if run == 3:
            fro.append(f - 3)
    else:
        run = 0
print("frozen runs (>= 4 identical frames inside footage shots) start at:", fro)
