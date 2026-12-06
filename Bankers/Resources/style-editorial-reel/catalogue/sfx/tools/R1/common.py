import wave, numpy as np, os
S = "/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad"
FPS = 29.97
def load():
    w = wave.open(S + "/sfx/R1/st.wav"); SR = w.getframerate(); n = w.getnframes()
    au = np.frombuffer(w.readframes(n), np.int16).reshape(-1, 2).astype(np.float32) / 32768
    return SR, au
def stft(x, nfft=2048, hop=200):
    x = np.concatenate([np.zeros(nfft // 2, np.float32), x, np.zeros(nfft, np.float32)])
    nfr = (len(x) - nfft) // hop
    win = np.hanning(nfft).astype(np.float32)
    out = np.empty((nfr, nfft // 2 + 1), np.float32)
    B = 2000
    for i in range(0, nfr, B):
        j = min(nfr, i + B)
        idx = np.arange(nfft)[None, :] + hop * np.arange(i, j)[:, None]
        out[i:j] = np.abs(np.fft.rfft(x[idx] * win, axis=1)) ** 2
    return out
def cuts():
    import csv
    rows = list(csv.DictReader(open(S + "/sfx/R1/frames.csv")))
    return rows
