// @ts-nocheck
// ★ V48 builder B: a copy of cp_cam.ts with centripetal knots.
// ★ V47 rev 3 builder CP — ONE SMOOTH MOVE PER SHOT (CLAUDE.md 2026-12-22 camera law). A shot is a spline through a few poses, travelled
//   at a designed IMAGE speed: the path is re-parametrised by what the viewer sees (the median px/f of a cloud round the aim, the same maths
//   as scratchpad/camsmooth.py), and a smooth speed profile (knots [frame, relative speed], monotone-cubic, ≥ 0) is laid along it. So the
//   picture eases in, glides and eases out exactly as the profile says — never key-to-key, never faster than the profile's peak.
//   Poses are interpolated in camera space (aim point, view direction as yaw/pitch, log distance, fov) with a Catmull-Rom spline.
//   The engine's idle drift (kit.makeCam) is taken out per frame, so the camera that renders is this path exactly (shots are `raw`).
const smoother = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10));
export const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const toCS = (k) => {
  const dx = k.pos[0] - k.target[0], dy = k.pos[1] - k.target[1], dz = k.pos[2] - k.target[2], d = Math.hypot(dx, dy, dz);
  return [k.target[0], k.target[1], k.target[2], Math.atan2(dx, dz), Math.asin(dy / d), Math.log(d), k.fov ?? 40];
};
const fromCS = (v) => {
  const d = Math.exp(v[5]), cp = Math.cos(v[4]);
  return { pos: [v[0] + d * cp * Math.sin(v[3]), v[1] + d * Math.sin(v[4]), v[2] + d * cp * Math.cos(v[3])], target: [v[0], v[1], v[2]], fov: v[6] };
};
// the viewer's image speed between two poses: the camsmooth.py cloud (40 points in a cube ±0.35·d round the aim), 1080×1920
// the exact cloud of camsmooth.py (numpy default_rng(1).uniform(-1, 1, (40, 3)))
const CLOUD = [[0.023643, 0.900927, -0.711681], [0.897299, -0.376337, -0.153347], [0.655405, -0.181602, 0.099187], [-0.944882, 0.507026, 0.076287], [-0.340537, 0.576857, -0.393610], [-0.093004, -0.731917, -0.193774], [-0.593090, -0.475373, 0.500729], [-0.439182, -0.029618, 0.961474], [0.923314, 0.449580, 0.082454], [-0.446218, -0.678696, 0.939851], [0.032137, -0.768269, 0.246980], [0.553366, 0.226007, 0.834595], [-0.920814, 0.057179, -0.081328], [-0.875301, 0.282656, 0.705266], [0.185882, -0.479805, 0.679763], [0.018992, 0.021778, 0.506060], [-0.704156, 0.639253, 0.366574], [0.574194, -0.616767, 0.604728], [-0.617352, -0.836895, 0.710454], [0.722567, 0.753074, -0.056181], [-0.451903, -0.985816, 0.291442], [0.439819, 0.671138, -0.436244], [-0.569564, 0.278663, 0.610110], [0.927342, -0.698950, -0.035575], [0.789432, -0.154566, 0.179004], [-0.951019, 0.346920, 0.838177], [0.653651, 0.771041, 0.320711], [-0.508895, 0.537034, -0.576651], [0.662550, -0.874564, 0.650976], [-0.670985, -0.249706, -0.366524], [0.382674, -0.642856, -0.207488], [-0.988351, -0.475011, -0.157622], [-0.788158, 0.266320, -0.239151], [0.450588, 0.307732, -0.137547], [0.734641, 0.264270, 0.620549], [-0.316411, 0.087339, -0.607406], [0.992282, -0.513569, -0.486265], [-0.853620, -0.484394, 0.526257], [0.395787, -0.742654, -0.247523], [-0.158157, 0.329968, -0.088142]];
const cloud = () => CLOUD;
const proj = (k, p) => {
  const P = k.pos, A = k.target; let f = [A[0] - P[0], A[1] - P[1], A[2] - P[2]]; const fl = Math.hypot(...f); f = f.map((x) => x / fl);
  let rt = [f[1] * 0 - f[2] * 1, f[2] * 0 - f[0] * 0, f[0] * 1 - f[1] * 0]; const rl = Math.hypot(...rt); rt = rt.map((x) => x / rl);   // fwd × up(0,1,0)
  const up = [rt[1] * f[2] - rt[2] * f[1], rt[2] * f[0] - rt[0] * f[2], rt[0] * f[1] - rt[1] * f[0]];
  const rel = [p[0] - P[0], p[1] - P[1], p[2] - P[2]];
  const z = rel[0] * f[0] + rel[1] * f[1] + rel[2] * f[2], x = rel[0] * rt[0] + rel[1] * rt[1] + rel[2] * rt[2], y = rel[0] * up[0] + rel[1] * up[1] + rel[2] * up[2];
  const th = Math.tan(((k.fov ?? 40) * Math.PI) / 360);
  return [(x / (z * th * (1080 / 1920))) * 540, -(y / (z * th)) * 960, z];
};
export const imgSpeed = (k0, k1) => {
  const d = Math.hypot(k0.pos[0] - k0.target[0], k0.pos[1] - k0.target[1], k0.pos[2] - k0.target[2]);
  const m = [];
  for (const c of cloud()) {
    const p = [k0.target[0] + c[0] * d * 0.35, k0.target[1] + c[1] * d * 0.35, k0.target[2] + c[2] * d * 0.35];
    const a = proj(k0, p), b = proj(k1, p);
    if (a[2] > 0.05 && b[2] > 0.05) m.push(Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  m.sort((x, y) => x - y);
  if (m.length < 5) return 0; const h = m.length >> 1; return m.length % 2 ? m[h] : (m[h - 1] + m[h]) / 2;   // numpy median
};
// monotone cubic (Fritsch–Carlson) through the profile knots
const mono = (K) => {
  const n = K.length, x = K.map((k) => k[0]), y = K.map((k) => k[1]);
  const dl = []; for (let i = 0; i < n - 1; i++) dl.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  const m = y.map((_, i) => (i === 0 ? dl[0] : i === n - 1 ? dl[n - 2] : dl[i - 1] * dl[i] <= 0 ? 0 : (dl[i - 1] + dl[i]) / 2));
  for (let i = 0; i < n - 1; i++) { if (dl[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / dl[i], b = m[i + 1] / dl[i]; const s = a * a + b * b; if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * dl[i]; m[i + 1] = t * b * dl[i]; } }
  m[0] = 0; m[n - 1] = 0;   // the profile starts and ends flat (ease)
  return (f) => {
    if (f <= x[0]) return y[0]; if (f >= x[n - 1]) return y[n - 1];
    let i = 0; while (f > x[i + 1]) i++;
    const h = x[i + 1] - x[i], t = (f - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return Math.max(0, (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h * m[i + 1]);
  };
};
/** keys: poses {pos, target, fov}; a, b: frames (pose 0 at a, the last key reached at b only if the profile ends at 0 there);
 *  prof: [[frame, relative speed], …]. Returns { shots (per frame a+1…b, raw), at(f) → pose, info: { L, peak, keyAt[] } } */
export const camGlide = ({ keys, a, b, prof, raw = true }) => {
  const V = keys.map(toCS);
  for (let i = 1; i < V.length; i++) { while (V[i][3] - V[i - 1][3] > Math.PI) V[i][3] -= 2 * Math.PI; while (V[i][3] - V[i - 1][3] < -Math.PI) V[i][3] += 2 * Math.PI; }
  const n = V.length;
  // ★ builder B: centripetal knots (√ of the camera-space distance), so a long leg beside a short one never overshoots; u runs along the knots (0 … KN)
  const gap = (p, q) => Math.sqrt(Math.max(1e-6, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / Math.exp(Math.min(p[5], q[5])) + Math.abs(p[5] - q[5]) + Math.abs(p[3] - q[3]) + Math.abs(p[4] - q[4])));
  const K = [0]; for (let i = 1; i < n; i++) K.push(K[i - 1] + gap(V[i - 1], V[i]));
  const mix = (A, B, ta, tb, t) => A.map((x, j) => ((tb - t) * x + (t - ta) * B[j]) / (tb - ta));
  const KN = K[n - 1];
  const at = (t) => {
    let i = 0; while (i < n - 2 && t > K[i + 1]) i++; const P1 = V[i], P2 = V[i + 1], t1 = K[i], t2 = K[i + 1];
    const P0 = i > 0 ? V[i - 1] : P1.map((x, j) => 2 * x - P2[j]), P3 = i + 2 < n ? V[i + 2] : P2.map((x, j) => 2 * x - P1[j]), t0 = i > 0 ? K[i - 1] : 2 * t1 - t2, t3 = i + 2 < n ? K[i + 2] : 2 * t2 - t1;
    const A1 = mix(P0, P1, t0, t1, t), A2 = mix(P1, P2, t1, t2, t), A3 = mix(P2, P3, t2, t3, t);
    return fromCS(mix(mix(A1, A2, t0, t2, t), mix(A2, A3, t1, t3, t), t1, t2, t));
  };
  // the path's image length, sampled finely
  const NS = 2400, U = [0], Lc = [0];
  let prev = at(0);
  for (let s = 1; s <= NS; s++) { const u = (s / NS) * KN, k = at(u); Lc.push(Lc[s - 1] + imgSpeed(prev, k)); U.push(u); prev = k; }
  const L = Lc[Lc.length - 1];
  const uAt = (len) => { if (len <= 0) return 0; if (len >= L) return KN; let lo = 0, hi = Lc.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (Lc[mid] < len) lo = mid; else hi = mid; } const t = (len - Lc[lo]) / Math.max(1e-9, Lc[hi] - Lc[lo]); return U[lo] + t * (U[hi] - U[lo]); };
  // the speed profile, scaled so its integral over a…b is the path's image length
  const p = mono(prof), sp = []; let tot = 0;
  for (let f = a; f < b; f++) { const v = p(f + 0.5); sp.push(v); tot += v; }
  const k = L / Math.max(1e-9, tot), S = [0]; for (let i = 0; i < sp.length; i++) S.push(S[i] + sp[i] * k);
  // per-frame correction: the median of a frame-sized step is not exactly the sum of the fine steps' medians, so the frame steps are
  // rescaled (a few fixed-point passes) until each frame's measured image speed is the profile's
  const Uf = S.map(uAt);
  for (let it = 0; it < 14; it++) {
    const du = [];
    for (let i = 0; i < Uf.length - 1; i++) { const want = sp[i] * k, d0 = Uf[i + 1] - Uf[i]; const got = d0 > 1e-9 ? imgSpeed(at(Uf[i]), at(Uf[i + 1])) : 0; du.push(got > 1e-6 ? d0 * (want / got) : d0); }
    const sum = du.reduce((x, y) => x + y, 0), sc = KN / Math.max(1e-9, sum);
    for (let i = 0; i < du.length; i++) Uf[i + 1] = Uf[i] + du[i] * sc;
  }
  const pose = (f) => at(Uf[Math.max(0, Math.min(Uf.length - 1, f - a))]);
  const shots = [];
  for (let f = a + 1; f <= b; f++) {
    const q = pose(f), dr = drift(f);
    shots.push({ a: f - 1, b: f, pos: [q.pos[0] - dr[0], q.pos[1] - dr[1], q.pos[2] - dr[2]], target: q.target, fov: q.fov, ...(raw ? { raw: true } : {}) });
  }
  const keyAt = V.map((_, i) => { let f = a; while (f < b && Uf[f - a + 1] < K[i] - 1e-9) f++; return f; });
  const first = pose(a), dr0 = drift(a);
  return { shots, first: { pos: [first.pos[0] - dr0[0], first.pos[1] - dr0[1], first.pos[2] - dr0[2]], target: first.target, fov: first.fov }, pose, info: { L, peak: Math.max(...sp) * k, keyAt } };
};
