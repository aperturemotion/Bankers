# -*- coding: utf-8 -*-
# V42 rev 19 — OFFLINE REPLICA OF Film11's AUDIO (voice + switched bed + SfxLayer cues), per-cue level vs the voice + bed (rule 16).
#   python3 -I scratchpad/sfxmix42.py <sfxcues.json> [out_prefix]
#   sfxcues.json = {"total", "sfx": Main11 SFXLIST, "bedCuts": Main11 BEDCUTS} (dumped with esbuild from Main11's exports)
# The measure is Video 38's (sfxaudit.py, where rule 16 was set): a cue's loudest 100-ms RMS ALONE vs the RMS of bed + voice over
# the cue's span (at least 250 ms here, so a 2-f click is not judged against one syllable). Rule 16 wants −16…−24 dB.
# Also: the reel-style band check (300 Hz–3 kHz power of the cue vs the voice in the same band), the mix peak, and stems as .wav.
import json, re, subprocess, sys, wave, numpy as np
FF = "/home/user/ffbin/ffmpeg"; SR = 48000; FPS = 30; HOP = SR // FPS; AUDIO_LEAD = 1
# rev 21: the bed (file, volume, start offset in frames) is read from Main11's <Film11 … bed="…" bedVol={…} bedStart={…}>
_m = open("src/er/Main11.tsx").read()
BED = re.search(r'bed="([^"]+)"', _m).group(1); BED_VOL = float(re.search(r"bedVol=\{([0-9.]+)\}", _m).group(1))
_bs = re.search(r"bedStart=\{([0-9]+)\}", _m); BED_START = int(_bs.group(1)) if _bs else 0
# rev 21 (Timur: "a ton more sound effects … those kinds"): each kind's target vs voice + bed = the reels' own level (SFX_R1–5.md)
TARGET = {"click": -11, "dclick": -11, "tick": -15, "glitch": -12, "riser": -7, "swell": -9, "boom": -5, "hit": -7, "impact": -6,
          "subdrop": -7, "thump": -9, "sweep": -10, "whoosh": -10}
def dec(p):
    r = subprocess.run([FF, "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()
def db(x): return 20 * np.log10(max(float(x), 1e-9))
def rms(a): return float(np.sqrt(np.mean(a * a))) if len(a) else 0.0
src = open("src/bnx/SfxLayer.tsx").read()
blk = src[src.index("const EVEN"):src.index("const PRESENCE")]
even = dict((k, float(v)) for k, v in re.findall(r"^\s+([a-z_0-9]+):\s*([0-9.]+)", blk, re.M))
PRES = float(re.search(r"const PRESENCE = ([0-9.]+)", src).group(1))
d = json.load(open(sys.argv[1])); pre = sys.argv[2] if len(sys.argv) > 2 else None
total = d["total"]; L = int(total / FPS * SR)
vo = dec("public/vo_trimmed.wav"); vo = np.pad(vo, (0, max(0, L - len(vo))))[:L]
bed = dec(f"public/{BED}")[BED_START * HOP:]; bed = np.pad(bed, (0, max(0, L - len(bed))))[:L]
g = np.full(total, BED_VOL, np.float32)
for a, b, k in d["bedCuts"]: g[a:b] = BED_VOL * k
bed = bed * np.repeat(g, HOP)[:L]
def band(x, lo=300, hi=3000):
    X = np.abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2; fr = np.fft.rfftfreq(len(x), 1 / SR)
    return 10 * np.log10(X[(fr >= lo) & (fr < hi)].sum() / len(x) + 1e-20)
cache = {}; sfx = np.zeros(L, np.float32); rows = []; grp = {}
for c in d["sfx"]:
    s = c["s"]
    if s not in even: print("NO LEVEL FOR", s); continue
    if s not in cache:
        try: cache[s] = dec(f"public/sfx/{s}.wav")
        except Exception: print("NO FILE", s); cache[s] = None
    a = cache[s]
    if a is None: continue
    at0 = round(c["at"]) - AUDIO_LEAD; trim = max(0, -at0); fr0 = max(0, at0)
    dur = c["dur"] - trim; fade = c.get("fade", 0)
    seg = a[trim * HOP:(trim + dur) * HOP].copy()
    if c.get("rate"): seg = np.interp(np.arange(0, len(seg), c["rate"]), np.arange(len(seg)), seg).astype(np.float32)
    nf = (len(seg) + HOP - 1) // HOP
    ramp = np.array([min(1, max(0, (dur - f) / fade)) if fade > 0 else 1 for f in range(nf)], np.float32)
    seg = seg * np.repeat(ramp, HOP)[:len(seg)] * even[s] * PRES * c.get("vol", 1)
    i = fr0 * HOP; seg = seg[:max(0, L - i)]; sfx[i:i + len(seg)] += seg
    w = int(0.1 * SR); segp = np.pad(seg, (0, max(0, w - len(seg))))
    pk = max(rms(segp[j:j + w]) for j in range(0, max(1, len(segp) - w + 1), w // 4))
    span = max(len(seg), int(0.25 * SR)); ctx = rms(bed[i:i + span] + vo[i:i + span])
    bw = segp[:max(w, len(seg))]; vw = vo[i:i + len(bw)]
    rows.append((c["at"], c.get("kind", s), c.get("vol", 1), db(pk), db(pk) - db(ctx), band(bw) - band(vw) if rms(vw) > 1e-4 else float("nan")))
    grp.setdefault(c["at"], []).append((i, seg, ctx))
print(f"{'frame':>6} {'s':>6}  {'cue':12s} {'vol':>4}  {'peak100':>8}  {'vs vo+bed':>9}  {'band vs vo':>10}")
for r in sorted(rows):
    t = TARGET.get(r[1]); flag = "" if t is None or abs(r[4] - t) <= 3 else ("  << LOUD" if r[4] > t else "  << quiet")
    print(f"{r[0]:6.0f} {r[0]/FPS:6.2f}  {r[1]:12s} {r[2]:4.2f}  {r[3]:7.1f}   {r[4]:+8.1f}   {r[5]:+9.1f}{flag}")
# cues that start on the same frame are ONE moment to the ear: their sum is measured too
for at, g in sorted(grp.items()):
    if len(g) < 2: continue
    i0 = g[0][0]; n = max(len(x[1]) for x in g); sm = np.zeros(n, np.float32)
    for _, sg, _ in g: sm[:len(sg)] += sg
    w = int(0.1 * SR); sm = np.pad(sm, (0, max(0, w - len(sm))))
    pk = max(rms(sm[j:j + w]) for j in range(0, max(1, len(sm) - w + 1), w // 4))
    print(f"  together at {at}: {len(g)} cues, {db(pk) - db(g[0][2]):+.1f} dB vs voice + bed")
import collections
fam = collections.defaultdict(list)
for r in rows: fam[r[1]].append(r[4])
print("\nmedian vs voice+bed by kind:", ", ".join(f"{k} {np.median(v):+.1f} (n={len(v)})" for k, v in sorted(fam.items())))
print("LV × to reach the targets:", ", ".join(f"{k} ×{10 ** ((TARGET[k] - np.median(v)) / 20):.2f}" for k, v in sorted(fam.items()) if k in TARGET))
print(f"bed: {BED} at {BED_VOL} from frame {BED_START}; {len(rows)} cues")
mix = vo + bed + sfx
print(f"voice rms {db(rms(vo)):.1f} | bed rms {db(rms(bed)):.1f} | sfx peak {db(np.abs(sfx).max()):.1f} | mix peak {db(np.abs(mix).max()):.1f} dBFS"
      f" | mix without sfx peak {db(np.abs(vo + bed).max()):.1f}")
if pre:
    for name, x in (("mix", mix), ("sfx", sfx), ("nosfx", vo + bed)):
        y = np.clip(x, -1, 1); wv = wave.open(f"{pre}_{name}.wav", "wb"); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(SR)
        wv.writeframes((y * 32767).astype(np.int16).tobytes()); wv.close()
    print("stems written:", pre + "_{mix,sfx,nosfx}.wav")
