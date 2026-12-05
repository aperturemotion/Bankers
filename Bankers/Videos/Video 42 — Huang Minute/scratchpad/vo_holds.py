#!/usr/bin/env python3
# V42 rev 13: insert the HOLD pauses (src/er/holds.ts) into the voiceover — each at the quietest 10 ms between word k−1's end and word k's
# onset — and write public/vo_r13.wav + scratchpad/fw_words_r13.json (the word times shifted) for the SRT.
import re, json, wave, os, sys
import numpy as np
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
H = {int(a): int(b) for a, b in re.findall(r"(\d+):\s*(\d+)", re.search(r"HOLD = \{([^}]*)\}", open("src/er/holds.ts").read()).group(1))}
W = [(m[0], int(m[1]), int(m[2])) for m in re.findall(r'\["([^"]+)", (\d+), (\d+)\]', open("src/er/take.ts").read())]
r = wave.open("public/vo_trimmed.wav"); sr = r.getframerate(); x = np.frombuffer(r.readframes(r.getnframes()), np.int16).astype(np.int32); r.close()
fps = 30; spf = sr / fps
pieces, last, cuts = [], 0, []
for k in sorted(H):
    a = int(W[k - 1][2] * spf); b = int(W[k][1] * spf)
    if b - a < int(0.02 * sr): a = b - int(0.06 * sr)
    win = int(0.01 * sr)
    e = np.convolve(np.abs(x[a:b]), np.ones(win), "valid")
    p = a + int(np.argmin(e)) + win // 2
    pieces += [x[last:p], np.zeros(int(round(H[k] * spf)), np.int32)]; last = p; cuts.append((k, p / sr, H[k]))
pieces.append(x[last:])
y = np.concatenate(pieces).astype(np.int16)
o = wave.open("public/vo_r13.wav", "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
print("inserted", len(cuts), "pauses,", round(sum(h for _, _, h in cuts) / fps, 2), "s; new length", round(len(y) / sr, 2), "s")
fw = json.load(open("scratchpad/fw_words.json"))
for wd in fw["words"]:
    sh = sum(h for _, t, h in cuts if t <= wd["a"] + 1e-6) / fps
    wd["a"] = round(wd["a"] + sh, 3); wd["b"] = round(wd["b"] + sh, 3)
json.dump(fw, open("scratchpad/fw_words_r13.json", "w"), ensure_ascii=False)
for k, t, h in cuts: print(k, W[k][0], round(t, 2), h)
