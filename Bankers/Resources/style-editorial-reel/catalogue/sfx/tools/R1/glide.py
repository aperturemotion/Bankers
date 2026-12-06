# detect descending low glides (808 drops / sub drops) in MID: peak freq in 35-400 Hz falls from >140 to <75 Hz
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); from common import *
SR, au = load(); mid = (au[:, 0] + au[:, 1]) / 2
HOP = 200; P_ = stft(mid, 2048, HOP); fr = np.fft.rfftfreq(2048, 1 / SR)
band = (fr >= 35) & (fr <= 400); fb = fr[band]; B = 10 * np.log10(P_[:, band] + 1e-12)
dt = HOP / SR
# per hop: energy below 75 Hz, energy 75-140, 140-400 (dB)
def be(lo, hi): m = (fb >= lo) & (fb < hi); return 10 * np.log10(P_[:, band][:, m].sum(1) + 1e-12)
lo_e, mi_e, hi_e = be(35, 75), be(75, 140), be(140, 400)
Pg, PHg = 19.855, 10.8
rows = cuts()
# glide = within 12 frames before a sub (35-75) onset, the band centroid (35-400, weighted to strong bins) falls monotonically
on = []
k = 20
sm = np.convolve(lo_e, np.ones(5) / 5, mode="same")
while k < len(sm) - 5:
    if sm[k] - sm[k - 12] > 10 and sm[k] > np.percentile(sm, 60):
        j = k
        while j + 1 < len(sm) and sm[j + 1] > sm[j]: j += 1
        on.append(j); k = j + int(0.15 / dt)
    else: k += 1
for j in on:
    # centroid track for the 0.35 s before j
    a = j - int(0.35 / dt)
    S_ = P_[a:j + 1, band]
    pkf = fb[np.argmax(S_, axis=1)]
    # find earliest time where the peak freq > 140 and path to j mostly descending
    hi_idx = [i for i in range(len(pkf)) if pkf[i] > 130]
    glide = ""
    if hi_idx:
        i0 = hi_idx[-1]; path = pkf[i0:]
        if len(path) > 2 and (np.diff(path) <= 12).mean() > 0.8 and path[-1] < 80:
            glide = f"glide {pkf[i0]:.0f}->{path[-1]:.0f} Hz from f{(a+i0)*dt*FPS:.1f} ({(len(path)-1)*dt*FPS:.1f} f)"
    f = j * dt * FPS; ph = ((f - PHg) / Pg)
    pics = []
    for ff in range(int(f) - 4, int(f) + 5):
        if 0 <= ff < len(rows):
            if float(rows[ff]["negcorr"]) < -0.5: pics.append(f"N{ff}")
            elif float(rows[ff]["diff"]) > 25: pics.append(f"C{ff}")
    print(f"sub-top f{f:7.1f} {lo_e[j]:6.1f} dB  beat {ph:6.2f}  {glide}  | {' '.join(pics)}")
