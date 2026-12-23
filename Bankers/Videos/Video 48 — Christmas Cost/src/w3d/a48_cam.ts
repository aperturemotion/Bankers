// @ts-nocheck
// ★ V48 builder A — ONE MOVE through hook and depart (no cut): the poses are joined by one Catmull-Rom curve in camera space (aim, yaw, pitch,
//   log distance, fov); each pose has the FRAME it is reached at (word-relative), the image length between poses gives the schedule, a Gaussian
//   makes the speed one smooth curve, and a few correction passes make the speed measured frame to frame (camsmooth's median) follow it.
import { imgSpeed, drift } from "./cp_cam";
import { WIN, wAt } from "./windows";

const toCS = (k) => { const dx = k.pos[0] - k.target[0], dy = k.pos[1] - k.target[1], dz = k.pos[2] - k.target[2], d = Math.hypot(dx, dy, dz); return [k.pos[0], k.pos[1], k.pos[2], Math.atan2(dx, dz), Math.asin(dy / d), Math.log(d), k.fov]; };
const fromCS = (v) => { const d = Math.exp(v[5]), cp = Math.cos(v[4]); return { pos: [v[0], v[1], v[2]], target: [v[0] - d * cp * Math.sin(v[3]), v[1] - d * Math.sin(v[4]), v[2] - d * cp * Math.cos(v[3])], fov: v[6] }; };
// centripetal-ish spline: knots from the image distance between poses
const crAt = (V, T, u) => {
  const n = V.length; let i = 0; while (i < n - 2 && u > T[i + 1]) i++;
  const P0 = i > 0 ? V[i - 1] : V[0].map((x, j) => 2 * x - V[1][j]), P1 = V[i], P2 = V[i + 1], P3 = i + 2 < n ? V[i + 2] : V[n - 1].map((x, j) => 2 * x - V[n - 2][j]);
  const t1 = T[i], t2 = T[i + 1], t0 = i > 0 ? T[i - 1] : t1 - (t2 - t1), t3 = i + 2 < n ? T[i + 2] : t2 + (t2 - t1);
  const L = (A, B, ta, tb) => A.map((x, j) => ((tb - u) * x + (u - ta) * B[j]) / (tb - ta));
  const A1 = L(P0, P1, t0, t1), A2 = L(P1, P2, t1, t2), A3 = L(P2, P3, t2, t3);
  return L(L(A1, A2, t0, t2), L(A2, A3, t1, t3), t1, t2);
};
export const T48 = () => {
  const h = WIN().hook, d = WIN().depart;
  return { a: h.start, cut: d.start, e: d.end + 8, nine: wAt("9.1%"), more: wAt("more"), year: wAt("year"), the: wAt("the", d.start), gifts: wAt("gifts", d.start), arent: wAt("aren't", d.start), main: wAt("main", d.start), end: d.end };
};
export const KEYS = () => {
  const t = T48(), mix = (a, b, k) => a + (b - a) * k;
  return [
    { f: t.a, pos: [-0.35, 4.62, 8.4], target: [-0.05, 2.42, -0.9], fov: 50 },
    { f: t.nine + 2, pos: [-0.13, 2.45, 3.3], target: [0.04, 1.5, -0.95], fov: 50 },
    { f: t.nine + 29, pos: [0.06, 1.79, 1.72], target: [0.10, 1.40, -0.95], fov: 44 },
    { f: mix(t.more, t.cut, 0.52), pos: [0.66, 1.76, -0.30], target: [1.05, 1.42, -7.5], fov: 46 },
    { f: mix(t.more, t.the, 0.90), pos: [1.02, 1.80, -5.3], target: [1.9, 1.05, -23], fov: 46 },
    { f: t.arent - 6, pos: [1.6, 1.72, -13.6], target: [2.15, 0.84, -38], fov: 46 },
    { f: t.main, pos: [2.18, 0.62, -26.9], target: [2.2, 0.78, -38], fov: 45 },
    { f: mix(t.main, t.end, 0.55), pos: [2.2, 0.28, -30.8], target: [2.2, 0.68, -38], fov: 45 },
    { f: t.e, pos: [2.2, 0.25, -31.45], target: [2.2, 0.66, -38], fov: 45 },
  ];
};
let _c = null;
export const path48 = (report = false) => {
  if (_c && !report) return _c;
  const K = KEYS(), V = K.map(toCS), n = K.length, a = Math.round(K[0].f), e = Math.round(K[n - 1].f);
  const T = [0]; for (let i = 1; i < n; i++) T.push(T[i - 1] + Math.max(1, Math.sqrt(imgSpeed(K[i - 1], K[i]) || 1)));
  const M = 4000, C = [0]; let prev = fromCS(crAt(V, T, 0)); const um = T[n - 1];
  for (let s = 1; s <= M; s++) { const p = fromCS(crAt(V, T, (um * s) / M)); C.push(C[s - 1] + imgSpeed(prev, p)); prev = p; }
  const lenAt = (u) => { const x = (u / um) * M, s = Math.min(M - 1, Math.floor(x)); return C[s] + (C[s + 1] - C[s]) * (x - s); };
  const uAt = (L) => { if (L <= 0) return 0; if (L >= C[M]) return um; let lo = 0, hi = M; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (C[m] < L) lo = m; else hi = m; } return (um / M) * (lo + (L - C[lo]) / Math.max(1e-9, C[hi] - C[lo])); };
  const X = K.map((k) => k.f), Y = T.map(lenAt);
  // piecewise mean speeds between the poses, smoothed into one curve (Gaussian), then nudged so each pose is still met on its frame
  const N = e - a, sp = new Array(N); for (let i = 0; i < N; i++) { const f = a + i + 0.5; let j = 0; while (j < n - 2 && f > X[j + 1]) j++; sp[i] = (Y[j + 1] - Y[j]) / (X[j + 1] - X[j]); }
  const gauss = (v, sg) => v.map((_, i) => { let s = 0, w = 0; for (let k = -Math.ceil(3 * sg); k <= 3 * sg; k++) { const q = Math.max(0, Math.min(N - 1, i + k)), g = Math.exp(-(k * k) / (2 * sg * sg)); s += g * v[q]; w += g; } return s / w; });
  let v = gauss(sp, 7);
  for (let it = 0; it < 6; it++) {   // the length error at each pose, spread over its neighbourhood
    const S = [0]; v.forEach((x) => S.push(S[S.length - 1] + x));
    const add = new Array(N).fill(0);
    for (let j = 1; j < n; j++) { const i0 = Math.round(X[j - 1] - a), i1 = Math.round(X[j] - a), want = Y[j] - Y[j - 1], got = S[i1] - S[i0]; for (let i = i0; i < i1; i++) add[i] = (want - got) / (i1 - i0); }
    const g = gauss(add, 7); v = v.map((x, i) => Math.max(0.6, x + g[i]));
  }
  const tot = v.reduce((x, y) => x + y, 0); v = v.map((x) => x * C[M] / tot);
  const S = [0]; v.forEach((x) => S.push(S[S.length - 1] + x));
  const U = S.map(uAt), at = (u) => fromCS(crAt(V, T, u));
  for (let it = 0; it < 12; it++) {
    const du = []; for (let i = 0; i < N; i++) { const d0 = U[i + 1] - U[i], g = d0 > 1e-9 ? imgSpeed(at(U[i]), at(U[i + 1])) : 0; du.push(g > 1e-6 ? d0 * (0.4 + 0.6 * v[i] / g) : d0); }
    const r = new Array(N).fill(1);   // each pose interval keeps its length (a smooth factor, so no step at a pose)
    for (let j = 1; j < n; j++) { const i0 = Math.round(X[j - 1] - a), i1 = Math.round(X[j] - a); let q = 0; for (let i = i0; i < i1; i++) q += du[i]; for (let i = i0; i < i1; i++) r[i] = (T[j] - T[j - 1]) / q; }
    const rg = gauss(r, 7); for (let i = 0; i < N; i++) du[i] *= rg[i];
    const s = du.reduce((x, y) => x + y, 0); for (let i = 0; i < N; i++) U[i + 1] = U[i] + (du[i] * um) / s;
  }
  const pose = (f) => at(U[Math.max(0, Math.min(N, Math.round(f - a)))]);
  const sh = (f, first = false) => { const q = pose(f), d = drift(f); return { a: first ? f : f - 1, b: f, ...(first ? { cut: true } : {}), pos: [q.pos[0] - d[0], q.pos[1] - d[1], q.pos[2] - d[2]], target: q.target, fov: q.fov, raw: true }; };
  const shots = [sh(a, true)]; for (let f = a + 1; f <= e; f++) shots.push(sh(f));
  if (report) console.log("segments", Y.slice(1).map((y, j) => X[j].toFixed(0) + "-" + X[j + 1].toFixed(0) + ": " + (y - Y[j]).toFixed(0) + "px @" + ((y - Y[j]) / (X[j + 1] - X[j])).toFixed(1)).join("  "));
  if (report) for (let f = a; f < e; f += 4) { const p = pose(f), q = pose(f + 1); console.log(f, imgSpeed(p, q).toFixed(1), p.pos.map((x) => x.toFixed(2)).join(" "), "|", p.target.map((x) => x.toFixed(2)).join(" "), p.fov.toFixed(1)); }
  return (_c = { shots, pose, a, e });
};
