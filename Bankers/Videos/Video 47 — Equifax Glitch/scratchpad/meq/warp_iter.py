# refine the hook's time warp: merge measured (key-frame g, travel S) samples from every camera dump, re-solve g for the target profile
import numpy as np, json, sys, os, re
def speeds(path):
    src = open('scratchpad/camsmooth.py').read().split('cutset =')[0]
    ns = {}; sys.argv = ['x', path]; exec(src, ns); return ns['V']
SAMP = '/dev/shm/tmp47/warp_samples.json'
samples = json.load(open(SAMP)) if os.path.exists(SAMP) else []
if not samples:
    V0 = speeds('out/cam_orig.json'); S0 = np.concatenate([[0], np.cumsum(V0[:120])])
    samples = [[float(f), float(S0[f])] for f in range(0, 101)]
cur = json.load(open('/dev/shm/tmp47/warp.json'))
Vn = speeds('out/cam_s.json'); Sn = np.concatenate([[0], np.cumsum(Vn[:94])])
for F in range(0, 95):
    if F not in (0, 94): samples.append([cur[F], float(Sn[F])])
samples.sort(); g_ = np.array([s[0] for s in samples]); S_ = np.maximum.accumulate(np.array([s[1] for s in samples]))
json.dump(samples, open(SAMP, 'w'))
# anchor the end: S at g=94 from the latest full dump
tot = float(Sn[94]); 
v0, Vp, T1 = 22, 27.5, 10
def plan(P, end=94, vend=0.3):
    f = np.arange(0, end + 1, 0.25)
    up = np.where(f < T1, v0 + (Vp - v0) * (0.5 - 0.5 * np.cos(np.pi * f / T1)), Vp)
    dn = np.where(f > P, vend + (Vp - vend) * (0.5 + 0.5 * np.cos(np.pi * np.clip((f - P) / (end - P), 0, 1))), Vp)
    return f, np.minimum(up, dn)
for P in np.arange(20, 90, 0.25):
    f, v = plan(P); s = np.concatenate([[0], np.cumsum((v[1:] + v[:-1]) / 2 * 0.25)])
    if s[-1] >= tot: break
s *= tot / s[-1]
gk = np.linspace(0, 94, 3761); Sk = np.interp(gk, g_, S_)
tab = [round(float(np.interp(np.interp(F, f, s), Sk, gk)), 4) for F in range(0, 95)]
tab[0] = 0.0; tab[94] = 94.0
json.dump(tab, open('/dev/shm/tmp47/warp.json', 'w'))
p = 'src/w3d/meq_geo.ts'; t = open(p).read()
t = re.sub(r'const WARP = \[[^\]]*\];', 'const WARP = ' + json.dumps(tab) + ';', t); open(p, 'w').write(t)
print('P', P, 'tot', round(tot, 1), 'g@', {F: tab[F] for F in (14, 25, 40, 45, 53, 60)})
