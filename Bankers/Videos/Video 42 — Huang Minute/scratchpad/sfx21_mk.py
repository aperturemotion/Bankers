# V42 rev 21 — cuts the four new kit files (python3 -I scratchpad/sfx21_mk.py public/sfx). The sources are the Openverse HQ previews downloaded
# to the session scratchpad (sfx/cand/, gone with the container); their pages are in SFX_SOURCES.md.
# rev 21: the new kinds Timur asked for ("those kinds of sound effects" — the references' risers, glitches, ticks).
# riser/swell: cut so the build ENDS on the file's last sample (R1/R3/R5 cut the riser dead on the picture cut), shaped in from silence.
import sys, subprocess, wave, numpy as np
FF = "/home/user/ffbin/ffmpeg"; SR = 48000
C = "/tmp/claude-0/-home-user-bankers/26026911-a434-57ce-aef5-bcf8c1cbe056/scratchpad/sfx/cand/"
OUT = sys.argv[1]
def load(p):
    return np.frombuffer(subprocess.run([FF, "-v", "error", "-i", p, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
def hp(y, hz):  # 4-pole high-pass via ffmpeg
    raw = subprocess.run([FF, "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", f"highpass=f={hz}:poles=2,highpass=f={hz}:poles=2", "-f", "f32le", "-"], input=y.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def save(name, y, note):
    pk = np.abs(y).max(); y = y * (0.89 / pk) if pk > 0.89 else y
    w = wave.open(f"{OUT}/{name}.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
    m = y.mean(1); e = np.array([np.mean(m[i:i + 480] ** 2) for i in range(0, len(m) - 480, 480)]); db = 10 * np.log10(e + 1e-12)
    act = db > db.max() - 30; mean_db = 10 * np.log10(np.mean(10 ** (db[act] / 10)))
    print(f"{name}: {len(y) / SR * 1000:.0f} ms, LEN {int(np.ceil(len(y) / SR * 30))} f, active {mean_db:.1f} dB, peak {20 * np.log10(np.abs(y).max()):.1f} dBFS, EVEN {10 ** ((-35 - mean_db) / 20):.4f} — {note}")
def tail(y, ms):  # a few-ms fade at the very end so the dead stop does not click
    k = int(ms / 1000 * SR); y[-k:] *= np.linspace(1, 0, k)[:, None]; return y
def shape_in(y, ms):
    k = min(len(y), int(ms / 1000 * SR)); y[:k] *= (np.linspace(0, 1, k) ** 2)[:, None]; return y
# 1. ov_riser — rhythmpeople "Rpeople_RevCrash2" (CC0): the last 1.40 s (42 f) of the reverse crash, −33 → −12 dB, full band, cut dead
x = load(C + "riser/8ea16107.mp3"); n = int(1.40 * SR); y = x[-n:].copy(); y = shape_in(y, 500); save("ov_riser", tail(y, 4), "42-f reverse crash, ends on its peak")
# 2. ov_swell — burnttoys "cymbal-reversed-glassy-resonance" (CC0): 1.73–2.13 s, the glassy reverse cymbal's 12-f climb (R2's 10-f riser)
x = load(C + "riser/1349736d.mp3"); y = x[int(1.73 * SR):int(2.13 * SR)].copy(); y = shape_in(y, 150); save("ov_swell", tail(y, 4), "12-f glassy swell, ends on its peak")
# 3. ov_glitch — JacksonMiller0 "Glitch 01" (CC0): 33–233 ms, a 6-f digital burst (R1's glitch on negative blocks)
x = load(C + "glitch/52980dee.mp3"); y = x[int(0.033 * SR):int(0.233 * SR)].copy(); y[:48] *= np.linspace(0, 1, 48)[:, None]
k = int(0.05 * SR); y[-k:] *= (np.linspace(1, 0, k) ** 2)[:, None]; save("ov_glitch", y, "6-f digital burst")
# 4. ov_tick — the kit's ov_click (Gee-Jay, CC0) high-passed at 3 kHz and cut to 22 ms (R1's 0.6–1.3-f tick / pop)
x = load(OUT + "/ov_click.wav"); y = hp(x, 3000)[:int(0.022 * SR)].copy(); k = int(0.012 * SR); y[-k:] *= (np.linspace(1, 0, k) ** 2)[:, None]; save("ov_tick", y, "HF tick")
