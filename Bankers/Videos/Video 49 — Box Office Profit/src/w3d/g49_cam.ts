// @ts-nocheck
// ★ V49 builder G — THE CAMERA of the running track. One centripetal Catmull-Rom path through the key poses (as cameq_glide.ts) travelled by a
//   speed profile given at frames: v[] = [{ f, v }] image speeds (px/f, measured as camsmooth.py does), eased between; the lengths between two
//   `at` keys are met exactly by scaling the speed inside that stretch. No stop, no dip, one swell (the pan).
import { imgStep } from "./cameq_glide";
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const FPX = (fov) => 960 / Math.tan((fov * Math.PI) / 360);
/** a pose from position, yaw (deg, + = to the right), the horizon's screen height (px at 1920) and the aim distance */
export const poseH = (pos, yaw, hy, d, fov = 40) => { const p = Math.atan((hy - 960) / FPX(fov)), y = (yaw * Math.PI) / 180; return { pos, target: [pos[0] + d * Math.cos(p) * Math.sin(y), pos[1] + d * Math.sin(p), pos[2] - d * Math.cos(p) * Math.cos(y)], fov }; };
const vec = (k) => [...k.pos, ...k.target, k.fov];
const pose = (v) => ({ pos: [v[0], v[1], v[2]], target: [v[3], v[4], v[5]], fov: v[6] });
const crAt = (V, T, u) => {
  const n = V.length; let i = 0; while (i < n - 2 && u > T[i + 1]) i++;
  const P0 = i > 0 ? V[i - 1] : V[0].map((x, j) => 2 * x - V[1][j]), P1 = V[i], P2 = V[i + 1], P3 = i + 2 < n ? V[i + 2] : V[n - 1].map((x, j) => 2 * x - V[n - 2][j]);
  const t1 = T[i], t2 = T[i + 1], t0 = i > 0 ? T[i - 1] : t1 - (t2 - t1), t3 = i + 2 < n ? T[i + 2] : t2 + (t2 - t1);
  const L = (A, B, ta, tb, t) => A.map((x, j) => ((tb - t) / (tb - ta)) * x + ((t - ta) / (tb - ta)) * B[j]);
  const A1 = L(P0, P1, t0, t1, u), A2 = L(P1, P2, t1, t2, u), A3 = L(P2, P3, t2, t3, u);
  return L(L(A1, A2, t0, t2, u), L(A2, A3, t1, t3, u), t1, t2, u);
};
/** keys: [{ f, k: pose }]; returns poses[f - keys[0].f] for every frame up to the last key's f. The speed is a C1 function of time:
 *  a monotone cubic (Fritsch–Carlson) through (frame, path length), so it never stops and never dips between two keys. slopes: optional px/f at each key. */
export const ride = (keys, { M = 4000 } = {}) => {
  const V = keys.map((q) => vec(q.k)), n = V.length, T = [0];
  for (let i = 1; i < n; i++) T.push(T[i - 1] + Math.max(1e-3, Math.sqrt(Math.max(1, imgStep(keys[i - 1].k, keys[i].k)))));
  const C = [0]; let prev = pose(crAt(V, T, 0)); const U = (s) => (T[n - 1] * s) / M;
  for (let s = 1; s <= M; s++) { const p = pose(crAt(V, T, U(s))); C.push(C[s - 1] + imgStep(prev, p)); prev = p; }
  const lenAt = (u) => { const x = (u / T[n - 1]) * M, s = Math.min(M - 1, Math.floor(x)); return C[s] + (C[s + 1] - C[s]) * (x - s); };
  const uAt = (L) => { let lo = 0, hi = M; if (L <= 0) return 0; if (L >= C[M]) return T[n - 1]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (C[m] < L) lo = m; else hi = m; } return U(lo) + (U(hi) - U(lo)) * ((L - C[lo]) / Math.max(1e-9, C[hi] - C[lo])); };
  const X = keys.map((q) => q.f), Y = T.map(lenAt), m = keys.map((q) => q.v ?? null), d = [];
  for (let i = 0; i < n - 1; i++) d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i]));
  for (let i = 0; i < n; i++) if (m[i] == null) m[i] = i === 0 ? d[0] : i === n - 1 ? d[n - 2] : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  // per segment: speed = the two end speeds joined by a smoothstep + a bump b·B(t) that makes the length right (B: smooth hump, flat top)
  const sm = (t) => t * t * (3 - 2 * t), out = [];
  const segs = keys.slice(0, -1).map((q, i) => { const a = X[i], b = X[i + 1], r = keys[i + 1].r ?? 0.42, hump = (t) => Math.min(sm(Math.min(1, t / r)), sm(Math.min(1, (1 - t) / r))); let s0 = 0, s1 = 0; for (let g = a; g < b; g++) { const t = (g + 0.5 - a) / (b - a); s0 += m[i] + (m[i + 1] - m[i]) * sm(t); s1 += hump(t); } return { a, b, i, k: (Y[i + 1] - Y[i] - s0) / s1, hump }; });
  let L = 0; const sp = [];
  for (let f = X[0]; f <= X[n - 1]; f++) { out.push(pose(crAt(V, T, uAt(L)))); const s = segs.find((g) => f >= g.a && f < g.b); if (s) { const t = (f + 0.5 - s.a) / (s.b - s.a), v = m[s.i] + (m[s.i + 1] - m[s.i]) * sm(t) + s.k * s.hump(t); sp.push(v); L += v; } }
  out.report = `len ${Y.map((y) => y.toFixed(0)).join(" ")} | mean speeds ${d.map((x) => x.toFixed(1)).join(" ")} | hump ${segs.map((s) => s.k.toFixed(1)).join(" ")} | peak ${Math.max(...sp).toFixed(1)}`;
  return out;
};
/** per-frame raw shots for the engine (its idle drift subtracted); the first is the station's cut */
export const rawShots = (poses, a, O) => poses.map((k, i) => { const f = a + i, d = DRIFT(f); return { a: i ? f - 1 : f, b: f, ...(i ? {} : { cut: true }), pos: k.pos.map((x, j) => x + O[j] - d[j]), target: k.target.map((x, j) => x + O[j]), fov: k.fov, raw: true }; });
