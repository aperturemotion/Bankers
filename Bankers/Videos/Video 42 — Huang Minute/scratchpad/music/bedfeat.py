# bed features: tempo (low-band + full flux autocorrelation), hat grid (16ths vs triplets), 808/sub sustain, stereo pad width,
# darkness (centroid of the side channel = the music without the centred voice), bass notes (30–200 Hz chroma).
import subprocess, sys, json, numpy as np
FF = "/home/user/ffbin/ffmpeg"; SR = 22050; N = 2048; HOP = 256
NOTES = "C C# D D# E F F# G G# A A# B".split()
def load(p, ss=None, t=None):
    cmd = [FF, "-v", "error"] + (["-ss", str(ss)] if ss is not None else []) + ["-i", p] + (["-t", str(t)] if t else []) + ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    return x
def stft(x):
    w = np.hanning(N).astype(np.float32); n = 1 + (len(x) - N) // HOP
    fr = np.lib.stride_tricks.as_strided(x, (n, N), (x.strides[0] * HOP, x.strides[0]))
    return np.abs(np.fft.rfft(fr * w, axis=1))
def band(S, lo, hi):
    f = np.fft.rfftfreq(N, 1 / SR); return S[:, (f >= lo) & (f < hi)]
def flux(B):
    d = np.diff(np.log1p(B * 50), axis=0); return np.r_[0, np.maximum(d, 0).sum(1)]
def acf(env):
    e = env - env.mean(); e /= (np.linalg.norm(e) + 1e-9); n = len(e)
    a = np.fft.irfft(np.abs(np.fft.rfft(e, 2 * n)) ** 2)[:n]; return a / (a[0] + 1e-9)
def tempo(env):
    fps = SR / HOP; a = acf(env); best = None
    for bpm in np.arange(55, 190, 0.05):
        lag = 60 * fps / bpm; i = int(lag); fr = lag - i
        if i + 1 >= len(a): continue
        v = a[i] * (1 - fr) + a[i + 1] * fr
        # comb: the beat and its double
        lag2 = 2 * lag; j = int(lag2); f2 = lag2 - j; v2 = a[j] * (1 - f2) + a[j + 1] * f2 if j + 1 < len(a) else 0
        s = v + 0.5 * v2
        if best is None or s > best[0]: best = (s, bpm)
    return best[1]
def at(a, lag):
    i = int(lag); fr = lag - i; return a[i] * (1 - fr) + a[i + 1] * fr if i + 1 < len(a) else 0
def feats(x):
    L, R = x[:, 0], x[:, 1]; M = (L + R) / 2; Sd = (L - R) / 2
    SM = stft(np.ascontiguousarray(M)); SS = stft(np.ascontiguousarray(Sd))
    low = band(SM, 30, 150); hf = band(SM + SS, 6000, 11000)
    envL = flux(low); envF = flux(np.hstack([band(SM, 30, 150), band(SM + SS, 2000, 11000)]))
    bpm = tempo(envL + envF)
    fps = SR / HOP; beat = 60 * fps / bpm; ah = acf(flux(hf))
    h16 = at(ah, beat / 4); h12 = at(ah, beat / 3); h8 = at(ah, beat / 2)
    hfE = (hf ** 2).sum(1); lowE = (low ** 2).sum(1); allE = (SM ** 2).sum(1) + (SS ** 2).sum(1)
    hat_db = 10 * np.log10(np.median(hfE) / (np.median(allE) + 1e-12) + 1e-12)
    sub = band(SM, 30, 90); subE = (sub ** 2).sum(1)
    sustain = float(np.percentile(subE, 20) / (np.percentile(subE, 90) + 1e-12))  # high = a sustained sub, low = short kicks only
    low_db = 10 * np.log10(lowE.mean() / (allE.mean() + 1e-12))
    pM = (band(SM, 200, 4000) ** 2).sum(); pS = (band(SS, 200, 4000) ** 2).sum(); width = 10 * np.log10(pS / pM + 1e-12)
    f = np.fft.rfftfreq(N, 1 / SR); cS = float((SS * f).sum() / (SS.sum() + 1e-9)); cM = float((SM * f).sum() / (SM.sum() + 1e-9))
    # bass notes 30–160 Hz from a long FFT (1.3 Hz bins; the short STFT's 10.8-Hz bins pinned every song to F/C/A)
    NL = 16384; wl = np.hanning(NL).astype(np.float32); fl = np.fft.rfftfreq(NL, 1 / SR); sel = (fl >= 30) & (fl < 160)
    P = np.zeros(sel.sum())
    for s in range(0, len(M) - NL, NL // 2): P += np.abs(np.fft.rfft(M[s:s + NL] * wl))[sel] ** 2
    chroma = np.zeros(12)
    for fq, p in zip(fl[sel], P): chroma[int(round(12 * np.log2(fq / 440) + 69)) % 12] += p
    chroma /= chroma.sum() + 1e-12; top = [f"{NOTES[i]} {chroma[i]:.0%}" for i in np.argsort(chroma)[::-1][:3]]
    return dict(bpm=round(float(bpm), 1), hats16=round(float(h16), 3), hats12=round(float(h12), 3), hats8=round(float(h8), 3), hat_db=round(float(hat_db), 1),
                sub_sustain=round(sustain, 3), low_db=round(float(low_db), 1), width_db=round(float(width), 1), centroid_side=round(cS), centroid_mid=round(cM), bass=top)
if __name__ == "__main__":
    out = {}
    for arg in sys.argv[1:]:
        p, _, rng = arg.partition("@")
        ss, t = (float(v) for v in rng.split("+")) if rng else (None, None)
        out[arg] = feats(load(p, ss, t)); print(arg.split("/")[-1], out[arg], flush=True)
    json.dump(out, open(__file__.rsplit("/", 1)[0] + "/feats.json", "a"))
