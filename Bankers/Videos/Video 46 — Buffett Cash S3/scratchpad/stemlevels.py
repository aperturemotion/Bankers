# The voice / song / effects levels of a film, K-weighted (BS.1770), from its audio-only pass.
#   stemlevels.py <name> <mix.wav | sfx:stem.wav> <vo file> <vo gain> <bed file> <bed start f> <bed vol>
# With a mix, the voice and the song are found in it (lag + gain) and subtracted: what is left is the effects.
import sys, subprocess, numpy as np
SR = 48000; F = SR // 30
def rd(p): return np.frombuffer(subprocess.run(["/home/user/ffbin/ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout, np.float32).reshape(-1, 2).astype(float)
def bq(b, a, w): z = np.exp(-1j * w); return (b[0] + b[1] * z + b[2] * z * z) / (1 + a[0] * z + a[1] * z * z)
def K(x):
    n = len(x); w = 2 * np.pi * np.fft.rfftfreq(n)
    h = bq([1.53512485958697, -2.69169618940638, 1.19839281085285], [-1.69065929318241, 0.73248077421585], w) * bq([1, -2, 1], [-1.99004745483398, 0.99007225036621], w)
    return np.fft.irfft(np.fft.rfft(x, axis=0) * h[:, None], n, axis=0)
def mom(x):   # momentary loudness, 400 ms windows every 100 ms
    e = np.cumsum(np.r_[0, (K(x) ** 2).sum(1)]); s = np.arange(0, len(x) - 19200, 4800); return -0.691 + 10 * np.log10((e[s + 19200] - e[s]) / 19200 + 1e-12)
en = lambda l: 10 * np.log10(np.mean(10 ** (l / 10)))
def gated(l): l = l[l > -70]; return en(l[l > en(l) - 10])
def lag(m, r):   # samples by which r sits late in m
    n = 1 << 22; c = np.fft.irfft(np.fft.rfft(m[:, 0], n) * np.conj(np.fft.rfft(r[:, 0], n)), n); w = 4000; c = np.r_[c[-w:], c[:w]]; return int(np.argmax(np.abs(c))) - w
def shift(r, k, n): o = np.zeros((n, 2)); a = max(0, k); b = max(0, -k); m = min(n - a, len(r) - b); o[a:a + m] = r[b:b + m]; return o
name, src, vo, vg, bed, bs, bv = sys.argv[1:]; only = src.startswith("sfx:"); M = rd(src[4:] if only else src); n = len(M)
V = rd(vo); B = rd(bed)[int(bs) * F:]
if only: V = shift(V * float(vg), 0, n); B = shift(B * float(bv), 0, n); S = M; note = "stem"
else:
    V = shift(V, lag(M, V), n); B = shift(B, lag(M - V, B), n)
    g = np.linalg.lstsq(np.c_[V.ravel(), B.ravel()], M.ravel(), rcond=None)[0]; V *= g[0]; B *= g[1]; S = M - V - B; note = f"gains found: voice {g[0]:.3f}, song {g[1]:.3f} (code {vg}, {bv})"
lv, lb, ls = mom(V), mom(B), mom(S); sp = lv > gated(lv) - 10
gv, gb = gated(lv), en(lb[sp]); act = ls[ls > -60]
top = np.sort(ls)[::-1]
print(f"{name}: voice {gv:.1f} LUFS | song {gb:.1f} ({gb - gv:+.1f} vs voice) | effects: on average {en(ls):.1f} ({en(ls) - gv:+.1f}), typical {np.median(act):.1f} ({np.median(act) - gv:+.1f}), loud ones (top 10%) {np.percentile(ls, 90):.1f} ({np.percentile(ls, 90) - gv:+.1f}), loudest {top[0]:.1f} ({top[0] - gv:+.1f}), quiet floor {np.percentile(ls, 5):.0f} | film {gated(mom(M + (V + B if only else 0))):.1f} LUFS, peak {20 * np.log10(np.abs(M + (V + B if only else 0)).max()):.1f} | {note}")
