# -*- coding: utf-8 -*-
# V42 rev 22 (Timur, 2026-12-06: "the main subject is actually centered on the video") — SUBJECT AUDIT SHEETS.
#   node scratchpad/dump22.mjs > shots.json && python3 -I scratchpad/audit22.py shots.json outdir [first last]
# For every picture shot: the SOURCE frame at the shot's middle with the 9:16 window the film shows drawn on it (r11 Pic's geometry:
# object-fit cover/contain at focus %, then scale(push) about the focus point), and the crop itself at the shot's start, middle and end.
import json, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
FF = "/home/user/ffbin/ffmpeg"; FP = "/home/user/ffbin/ffprobe"
d = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
shots = [s for s in d["shots"] if s.get("k")]
lo, hi = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, len(shots))
NF = d["nf"]
def probe(p):
    r = json.loads(subprocess.run([FP, "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "json", p], capture_output=True).stdout)["streams"][0]
    return r["width"], r["height"]
def frame(p, t):
    if not p.endswith(".mp4"): return Image.open(p).convert("RGB")
    r = subprocess.run([FF, "-v", "error", "-ss", f"{max(0, t):.3f}", "-i", p, "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True)
    from io import BytesIO
    return Image.open(BytesIO(r.stdout)).convert("RGB")
def window(W, H, s, lf, ln):
    fx, fy = (s.get("focus") or [50, 50]); fit = s.get("fit") or "cover"
    push = s.get("push") or [1.03, 1.1]; video = s["path"].endswith(".mp4")
    if not video and not s.get("step") and abs(push[1] - push[0]) > 0.03: push = [push[0], push[0] + 0.03 * (1 if push[1] > push[0] else -1)]
    t = min(1, max(0, lf / max(1, ln)))
    sc = push[0] + (push[1] - push[0]) * t if (not video or s.get("move")) else push[0]
    c = max(1080 / W, 1920 / H) if fit == "cover" else min(1080 / W, 1920 / H)
    offx = (1080 - W * c) * fx / 100; offy = (1920 - H * c) * fy / 100
    ox, oy = 10.8 * fx, 19.2 * fy
    q0x, q1x = ox - ox / sc, ox + (1080 - ox) / sc; q0y, q1y = oy - oy / sc, oy + (1920 - oy) / sc
    return ((q0x - offx) / c, (q0y - offy) / c, (q1x - offx) / c, (q1y - offy) / c)
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 15) if os.path.exists("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf") else ImageFont.load_default()
SW, SH_, CW = 560, 315, 177
cells = []
for i, s in enumerate(shots[lo:hi], lo):
    p = "public/" + d["media"][s["k"]]; s["path"] = p; W, H = probe(p); ln = s["to"] - s["from"]
    start = s.get("start") or 0
    rate = min(1, (NF[s["k"]] - start - 2) / (ln + 4)) if s["k"] in NF else 1
    crops = []
    for lf in (0, ln // 2, max(0, ln - 1)):
        im = frame(p, (start + lf * rate) / 30)
        if im.size != (W, H): im = im.resize((W, H))
        x0, y0, x1, y1 = window(W, H, s, lf, ln)
        crop = Image.new("RGB", (CW, SH_), "black")
        cx0, cy0, cx1, cy1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
        part = im.crop((int(cx0), int(cy0), int(cx1), int(cy1)))
        sx = CW / (x1 - x0); sy = SH_ / (y1 - y0)
        part = part.resize((max(1, int((cx1 - cx0) * sx)), max(1, int((cy1 - cy0) * sy))))
        crop.paste(part, (int((cx0 - x0) * sx), int((cy0 - y0) * sy)))
        dr = ImageDraw.Draw(crop); dr.line([(CW / 2, 0), (CW / 2, SH_)], fill=(255, 0, 255), width=1)
        crops.append(crop)
        if lf == ln // 2: mid, win = im, (x0, y0, x1, y1)
    k = SW / W; srcim = mid.resize((SW, int(H * k)))
    dr = ImageDraw.Draw(srcim); x0, y0, x1, y1 = win
    for g in range(1, 10):  # a 10 % grid to read the subject's box off the source
        gx, gy = srcim.width * g / 10, srcim.height * g / 10
        dr.line([(gx, 0), (gx, srcim.height)], fill=(0, 255, 255), width=1); dr.line([(0, gy), (srcim.width, gy)], fill=(0, 255, 255), width=1)
        dr.text((gx + 2, 2), str(g), fill=(0, 255, 255), font=font); dr.text((2, gy + 1), str(g), fill=(0, 255, 255), font=font)
    dr.rectangle([x0 * k, y0 * k, x1 * k, y1 * k], outline=(255, 0, 255), width=3)
    cell = Image.new("RGB", (SW + 3 * (CW + 6) + 6, max(SH_, srcim.height) + 26), (40, 40, 40))
    cell.paste(srcim, (0, 26)); [cell.paste(c, (SW + 6 + j * (CW + 6), 26)) for j, c in enumerate(crops)]
    ImageDraw.Draw(cell).text((4, 4), f"#{i} f{s['from']}-{s['to']} {s['k']} st{start} foc{s.get('focus')} push{s.get('push')} {s.get('fit') or ''} {W}x{H} {s.get('look')}", fill="white", font=font)
    cells.append(cell)
for n in range(0, len(cells), 6):
    grp = cells[n:n + 6]; cw = max(c.width for c in grp); ch = max(c.height for c in grp)
    sheet = Image.new("RGB", (2 * cw + 10, 3 * (ch + 8)), (20, 20, 20))
    for j, c in enumerate(grp): sheet.paste(c, ((j % 2) * (cw + 10), (j // 2) * (ch + 8)))
    sheet.save(f"{out}/audit_{lo + n:02d}.jpg", quality=85)
print("sheets:", sorted(os.listdir(out)))
