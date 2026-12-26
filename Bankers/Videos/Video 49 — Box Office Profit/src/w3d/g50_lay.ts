// @ts-nocheck
// ★ V49 build 2, builder G — THE LOBBY of a grand movie palace: layout, word clock and the lift's ride. Local metres, floor y = 0, the lift looks along −z.
//   THE BUILDING IS THE SCALE: 1 billion dollars = 4 m above the floor. Popcorn (sold) 1.08 → 4.32 m; the first gallery's front stands between 1.0 (4.0 m)
//   and 1.5 (6.0 m); the upper gallery's rail line is 2.5 (10.0 m).
import { WIN, wAt, wEndAt } from "./windows";
import { imgStep } from "./cameq_glide";
export const O = [6000, 0, 0];
export const B = 4;                                       // metres per billion
export const Y = { sold: 1.08 * B, lo: 1 * B, hi: 1.5 * B, forbes: 2.5 * B };
export const HALL = { x: 4.6, zf: -5.4, zb: 7.2, cor: 12.4 };   // half width, far wall, near wall, main cornice
export const COL = { x: 0, z: -2.1, r: 0.80 };            // the popcorn column
export const LIFT = { x: 0, z: 6.05, gate: 4.30, top: 5.12, w: 1.24, h: 2.42 };   // the cab's middle, the landing gate's plane, its opening
export const STAND = { p: [2.40, 0, 1.35], ry: -0.55 };   // the merch stand
export const T = () => { const w = WIN().lobby, a = w.start, e = w.end; return { a, e,
  far: wAt("far", a), lower: wAt("lower,", a), fig: wAt("$1 billion and $1.5 billion.", a), figE: wEndAt("$1 billion and $1.5 billion.", a), and: wAt("and", a), forbes: wAt("forbes", a), leaves: wAt("leaves", a), out: wAt("out", a), merch: wAt("merchandise.", a) }; };

// ── the ride ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const FPX = (fov) => 960 / Math.tan((fov * Math.PI) / 360);
/** position, yaw (deg, + right), pitch (deg, + up), aim distance, fov */
const P = (pos, yaw, pit, d, fov) => { const p = (pit * Math.PI) / 180, y = (yaw * Math.PI) / 180; return { pos, target: [pos[0] + d * Math.cos(p) * Math.sin(y), pos[1] + d * Math.sin(p), pos[2] - d * Math.cos(p) * Math.cos(y)], fov }; };
const vec = (k) => [...k.pos, ...k.target, k.fov], pose = (v) => ({ pos: [v[0], v[1], v[2]], target: [v[3], v[4], v[5]], fov: v[6] });
const crAt = (V, T, u) => {
  const n = V.length; let i = 0; while (i < n - 2 && u > T[i + 1]) i++;
  const P0 = i > 0 ? V[i - 1] : V[0].map((x, j) => 2 * x - V[1][j]), P1 = V[i], P2 = V[i + 1], P3 = i + 2 < n ? V[i + 2] : V[n - 1].map((x, j) => 2 * x - V[n - 2][j]);
  const t1 = T[i], t2 = T[i + 1], t0 = i > 0 ? T[i - 1] : t1 - (t2 - t1), t3 = i + 2 < n ? T[i + 2] : t2 + (t2 - t1);
  const L = (A, C, ta, tb, t) => A.map((x, j) => ((tb - t) / (tb - ta)) * x + ((t - ta) / (tb - ta)) * C[j]);
  const A1 = L(P0, P1, t0, t1, u), A2 = L(P1, P2, t1, t2, u), A3 = L(P2, P3, t2, t3, u);
  return L(L(A1, A2, t0, t2, u), L(A2, A3, t1, t3, u), t1, t2, u);
};
/** keys [{ f, k, v?, r? }] → poses per frame: one centripetal Catmull-Rom path, C1 image speed, exact arrival at each key's frame */
export const ride = (keys, M = 4000) => {
  const V = keys.map((q) => vec(q.k)), n = V.length, T = [0];
  for (let i = 1; i < n; i++) T.push(T[i - 1] + Math.max(1e-3, Math.sqrt(Math.max(1, imgStep(keys[i - 1].k, keys[i].k)))));
  const C = [0]; let prev = pose(crAt(V, T, 0)); const U = (s) => (T[n - 1] * s) / M;
  for (let s = 1; s <= M; s++) { const p = pose(crAt(V, T, U(s))); C.push(C[s - 1] + imgStep(prev, p)); prev = p; }
  const lenAt = (u) => { const x = (u / T[n - 1]) * M, s = Math.min(M - 1, Math.floor(x)); return C[s] + (C[s + 1] - C[s]) * (x - s); };
  const uAt = (L) => { let lo = 0, hi = M; if (L <= 0) return 0; if (L >= C[M]) return T[n - 1]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (C[m] < L) lo = m; else hi = m; } return U(lo) + (U(hi) - U(lo)) * ((L - C[lo]) / Math.max(1e-9, C[hi] - C[lo])); };
  const X = keys.map((q) => q.f), Yl = T.map(lenAt), m = keys.map((q) => q.v ?? null), d = [];
  for (let i = 0; i < n - 1; i++) d.push((Yl[i + 1] - Yl[i]) / (X[i + 1] - X[i]));
  for (let i = 0; i < n; i++) if (m[i] == null) m[i] = i === 0 ? d[0] : i === n - 1 ? d[n - 2] : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  const sm = (t) => t * t * (3 - 2 * t), out = [];
  const segs = keys.slice(0, -1).map((q, i) => { const a = X[i], b = X[i + 1], r = keys[i + 1].r ?? 0.5, hump = (t) => Math.min(sm(Math.min(1, t / r)), sm(Math.min(1, (1 - t) / r))); let s0 = 0, s1 = 0; for (let g = a; g < b; g++) { const t = (g + 0.5 - a) / (b - a); s0 += m[i] + (m[i + 1] - m[i]) * sm(t); s1 += hump(t); } return { a, b, i, k: (Yl[i + 1] - Yl[i] - s0) / s1, hump }; });
  let L = 0; const sp = [];
  for (let f = X[0]; f <= X[n - 1]; f++) { out.push(pose(crAt(V, T, uAt(L)))); const s = segs.find((g) => f >= g.a && f < g.b); if (s) { const t = (f + 0.5 - s.a) / (s.b - s.a), v = m[s.i] + (m[s.i + 1] - m[s.i]) * sm(t) + s.k * s.hump(t); sp.push(v); L += v; } }
  out.report = `len ${Yl.map((y) => y.toFixed(0)).join(" ")} | mean ${d.map((x) => x.toFixed(1)).join(" ")} | hump ${segs.map((s) => s.k.toFixed(1)).join(" ")} | peak ${Math.max(...sp).toFixed(1)}`;
  return out;
};
export const KEYS = () => { const t = T(), q = (a, b, x) => Math.round(a + (b - a) * x); return [
  { f: t.a, k: P([-0.08, 11.95, 5.95], 0, -15, 11.0, 56), v: 8.0 },
  { f: q(t.a, t.far, 0.58), v: 7.8, k: P([-0.05, 9.70, 5.95], 0, -15.5, 10.6, 56) },
  { f: t.far, v: 8.7, k: P([-0.02, 7.30, 5.95], 0, -10.6, 10.0, 52) },
  { f: t.fig - 4, v: 6.5, k: P([0.0, 5.20, 5.92], 0, -5.4, 9.6, 45) },
  { f: t.figE - 22, v: 5.95, k: P([0.03, 4.28, 5.82], 0.7, -4.2, 9.2, 45) },
  { f: t.leaves + 6, r: 0.30, k: P([0.30, 1.90, 5.08], 29.2, 2.4, 3.86, 50) },
  { f: t.e + 8, k: P([0.43, 1.86, 4.855], 29.2, 4.1, 3.6, 48.6) },
]; };
let _p = null; export const POSES = () => (_p ??= ride(KEYS()));
export const poseAt = (f) => { const a = T().a, p = POSES(); return p[Math.max(0, Math.min(p.length - 1, Math.round(f) - a))]; };
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const rawShots = () => { const a = T().a; return POSES().map((k, i) => { const f = a + i, d = DRIFT(f); return { a: i ? f - 1 : f, b: f, ...(i ? {} : { cut: true }), pos: k.pos.map((x, j) => x + O[j] - d[j]), target: k.target.map((x, j) => x + O[j]), fov: k.fov, raw: true }; }); };
/** the cab floor follows the ride until it stands on the lobby floor */
export const cabY = (f) => Math.max(0, poseAt(f).pos[1] - 1.72);
