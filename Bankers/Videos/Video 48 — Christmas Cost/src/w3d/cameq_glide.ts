// @ts-nocheck
// ★ V47 rev 3 builder CAM — ONE SMOOTH MOVE per shot (Timur 2026-12-22: "camera movements should be smooth without any shakiness and too
//   fast movements … it should be one smooth movement"; CLAUDE.md "CAMERA: ONE SMOOTH MOVE").
//   glide(keys, opt) → per-frame raw shots. The key poses (WORLD coords) are joined by ONE centripetal Catmull-Rom curve (pos, target, fov),
//   and the camera travels it with a designed IMAGE SPEED (px/f at 1080×1920, measured exactly as scratchpad/camsmooth.py measures it: the
//   median flow of a cloud round the aim): it leaves at v0, rises in one smooth swell to its peak and eases down to the slow tail push (vt)
//   that it reaches exactly as it lands on key `settle.k` at frame `settle.f`, then glides on at vt to the last key. No key is a stop, so
//   the move never goes "by point"; the speed has one peak, so it never dips; the path is C1 and the speed C1, so it never shakes.
//   The engine's idle drift (kit.makeCam) is subtracted, so what is authored is what is seen. The first frame is the station's cut.
const CLOUD = [[0.023643, 0.900927, -0.711681], [0.897299, -0.376337, -0.153347], [0.655405, -0.181602, 0.099187], [-0.944882, 0.507026, 0.076287], [-0.340537, 0.576857, -0.39361], [-0.093004, -0.731917, -0.193774], [-0.59309, -0.475373, 0.500729], [-0.439182, -0.029618, 0.961474], [0.923314, 0.44958, 0.082454], [-0.446218, -0.678696, 0.939851], [0.032137, -0.768269, 0.24698], [0.553366, 0.226007, 0.834595], [-0.920814, 0.057179, -0.081328], [-0.875301, 0.282656, 0.705266], [0.185882, -0.479805, 0.679763], [0.018992, 0.021778, 0.50606], [-0.704156, 0.639253, 0.366574], [0.574194, -0.616767, 0.604728], [-0.617352, -0.836895, 0.710454], [0.722567, 0.753074, -0.056181], [-0.451903, -0.985816, 0.291442], [0.439819, 0.671138, -0.436244], [-0.569564, 0.278663, 0.61011], [0.927342, -0.69895, -0.035575], [0.789432, -0.154566, 0.179004], [-0.951019, 0.34692, 0.838177], [0.653651, 0.771041, 0.320711], [-0.508895, 0.537034, -0.576651], [0.66255, -0.874564, 0.650976], [-0.670985, -0.249706, -0.366524], [0.382674, -0.642856, -0.207488], [-0.988351, -0.475011, -0.157622], [-0.788158, 0.26632, -0.239151], [0.450588, 0.307732, -0.137547], [0.734641, 0.26427, 0.620549], [-0.316411, 0.087339, -0.607406], [0.992282, -0.513569, -0.486265], [-0.85362, -0.484394, 0.526257], [0.395787, -0.742654, -0.247523], [-0.158157, 0.329968, -0.088142]];
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const nrm = (a) => Math.hypot(a[0], a[1], a[2]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const proj = (k, p) => {
  let fw = sub(k.target, k.pos); fw = fw.map((v) => v / nrm(fw));
  let r = cross(fw, [0, 1, 0]); r = r.map((v) => v / nrm(r)); const up = cross(r, fw);
  const rel = sub(p, k.pos), z = dot(rel, fw), th = Math.tan((k.fov * Math.PI) / 360), asp = 1080 / 1920;
  return [(dot(rel, r) / (z * th * asp)) * 540 + 540, 960 - (dot(rel, up) / (z * th)) * 960, z];
};
/** image speed (px) between two poses, as camsmooth.py */
export const imgStep = (k0, k1) => {
  const d = nrm(sub(k0.pos, k0.target)), m = [];
  for (const c of CLOUD) {
    const p = [k0.target[0] + c[0] * d * 0.35, k0.target[1] + c[1] * d * 0.35, k0.target[2] + c[2] * d * 0.35];
    const a = proj(k0, p), b = proj(k1, p);
    if (a[2] > 0.05 && b[2] > 0.05) m.push(Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  if (m.length < 5) return 0;
  m.sort((x, y) => x - y); const n = m.length;
  return n % 2 ? m[(n - 1) / 2] : (m[n / 2 - 1] + m[n / 2]) / 2;
};
const vec = (k) => [...k.pos, ...k.target, k.fov ?? 40];
const pose = (v) => ({ pos: [v[0], v[1], v[2]], target: [v[3], v[4], v[5]], fov: v[6] });
// centripetal Catmull-Rom (Barry–Goldman) through V with knots T
const crAt = (V, T, u) => {
  const n = V.length; if (n === 1) return V[0];
  let i = 0; while (i < n - 2 && u > T[i + 1]) i++;
  const P0 = i > 0 ? V[i - 1] : V[0].map((x, j) => 2 * x - V[1][j]), P1 = V[i], P2 = V[i + 1], P3 = i + 2 < n ? V[i + 2] : V[n - 1].map((x, j) => 2 * x - V[n - 2][j]);
  const t1 = T[i], t2 = T[i + 1], t0 = i > 0 ? T[i - 1] : t1 - (t2 - t1), t3 = i + 2 < n ? T[i + 2] : t2 + (t2 - t1);
  const L = (A, B, ta, tb, t) => A.map((x, j) => (tb - t) / (tb - ta) * x + (t - ta) / (tb - ta) * B[j]);
  const A1 = L(P0, P1, t0, t1, u), A2 = L(P1, P2, t1, t2, u), A3 = L(P2, P3, t2, t3, u);
  const B1 = L(A1, A2, t0, t2, u), B2 = L(A2, A3, t1, t3, u);
  return L(B1, B2, t1, t2, u);
};
/**
 * keys: [{pos, target, fov}] WORLD; a: cut frame; e: the station's last frame (window end); settle: { k, f } key k reached at frame f
 * (default: the last key at e); v0: speed (px/f) at a; ramp: [rise, fall] fractions of the main move (the rest glides at the peak).
 */
export const glide = (keys, { a, e, settle = null, v0 = 0, ramp = [0.5, 0.5], report = false }) => {
  const V = keys.map(vec), n = V.length;
  // knots: centripetal (√ of the image distance between keys, so a long flight and a small reframe weigh alike)
  const T = [0]; for (let i = 1; i < n; i++) T.push(T[i - 1] + Math.max(1e-3, Math.sqrt(Math.max(1, imgStep(pose(V[i - 1]), pose(V[i]))))));
  const M = 3000, U = [], C = [0];
  for (let s = 0; s <= M; s++) U.push((T[n - 1] * s) / M);
  let prev = pose(crAt(V, T, 0));
  for (let s = 1; s <= M; s++) { const p = pose(crAt(V, T, U[s])); C.push(C[s - 1] + imgStep(prev, p)); prev = p; }
  const lenAt = (u) => { const x = (u / T[n - 1]) * M, s = Math.min(M - 1, Math.floor(x)); return C[s] + (C[s + 1] - C[s]) * (x - s); };
  const uAt = (L) => { let lo = 0, hi = M; if (L <= 0) return 0; if (L >= C[M]) return T[n - 1]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (C[m] < L) lo = m; else hi = m; } return U[lo] + (U[hi] - U[lo]) * ((L - C[lo]) / Math.max(1e-9, C[hi] - C[lo])); };
  const sk = settle ? settle.k : n - 1, fs = settle ? settle.f : e;
  const Lm = lenAt(T[sk]), Lt = C[M] - Lm, vt = fs < e ? Lt / (e - fs) : 0;
  const sm = (t) => t * t * (3 - 2 * t);
  const base = (x) => v0 + (vt - v0) * sm((x - a) / (fs - a));
  // the swell: a smoothstep rise over ramp[0] of the move, a glide, a smoothstep fall over ramp[1] (ramps 0.5/0.5 = one round bump)
  const bump = (x) => { const t = (x - a) / (fs - a); return Math.min(t < ramp[0] ? sm(t / ramp[0]) : 1, 1 - t < ramp[1] ? sm((1 - t) / ramp[1]) : 1); };
  let sb = 0, sp = 0; for (let g = a; g < fs; g++) { sb += base(g + 0.5); sp += bump(g + 0.5); }
  const P = (Lm - sb) / sp;
  const v = (x) => (x < fs ? base(x) + P * bump(x) : vt);
  // the schedule: cumulative path length per frame; then corrected (3 passes) so the speed MEASURED frame to frame (a median, which a
  //   sum of sub-steps does not equal where the move turns, e.g. a pull-back becoming a tilt) follows the designed profile
  const Lf = [0]; for (let f = a + 1; f <= e + 1; f++) Lf.push(Lf[Lf.length - 1] + v(f - 0.5));
  const at = (L) => pose(crAt(V, T, uAt(L)));
  const i_s = Math.min(Lf.length - 1, fs - a);
  for (let it = 0; it < 3; it++) {
    const inc = []; let P0 = at(Lf[0]);
    for (let i = 1; i < Lf.length; i++) { const P1 = at(Lf[i]), m = imgStep(P0, P1), want = v(a + i - 0.5); inc.push(m > 1e-6 ? (Lf[i] - Lf[i - 1]) * want / m : Lf[i] - Lf[i - 1]); P0 = P1; }
    const fix = (i0, i1, total) => { let sm2 = 0; for (let i = i0; i < i1; i++) sm2 += inc[i]; const k = sm2 > 0 ? total / sm2 : 1; for (let i = i0; i < i1; i++) inc[i] *= k; };
    fix(0, i_s, Lf[i_s]); fix(i_s, inc.length, Lf[Lf.length - 1] - Lf[i_s]);
    for (let i = 1; i < Lf.length; i++) Lf[i] = Lf[i - 1] + inc[i - 1];
  }
  const out = []; let vmax = 0, prevK = null;
  for (let f = a; f <= e + 1; f++) {
    const k = at(Lf[f - a]), d = DRIFT(f);
    if (prevK) vmax = Math.max(vmax, imgStep(prevK, k)); prevK = k;
    out.push({ a: f === a ? f : f - 1, b: f, ...(f === a ? { cut: true } : {}), pos: sub(k.pos, d), target: k.target, fov: k.fov, raw: true });
  }
  if (report) console.error(`glide a=${a} e=${e}: length ${C[M].toFixed(0)} px, main ${Lm.toFixed(0)} by ${fs}, tail ${vt.toFixed(2)} px/f, swell ${P.toFixed(2)}, peak ${vmax.toFixed(1)} px/f, keys at ${T.map((t) => { const l = lenAt(t); let i = 0; while (i < Lf.length - 1 && Lf[i] < l) i++; return a + i; }).join(" ")}`);
  return out;
};
