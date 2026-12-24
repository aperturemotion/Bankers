// @ts-nocheck
// ★ V48 HOOK — the camera in the room (room units): one move, no stop. The whole leaning tower → in on the tag as the ribbon snaps taut → down the
//   tower to the ticket pinched under it → low under the tower as it comes over the lens → the ticket alone, up to the cut on "main".
import { T } from "./h48_lay";
export const KEYS_H = () => { const { a, nine, R, cut } = T(); return [
  { f: a, pos: [-0.70, 1.30, 4.95], target: [0.16, 1.66, 0], fov: 45 },
  { f: nine + 1, pos: [-0.16, 1.60, 3.75], target: [0.24, 1.76, 0.1], fov: 45 },
  { f: nine + 17, pos: [0.14, 1.36, 3.22], target: [0.19, 1.56, 0.1], fov: 46 },
  { f: nine + 50, pos: [0.36, 0.70, 2.42], target: [0.07, 0.72, 0.2], fov: 48 },
  { f: R - 16, pos: [0.36, 0.52, 2.42], target: [0.07, 0.80, 0.2], fov: 51 },
  { f: R + 4, pos: [0.30, 0.44, 2.92], target: [0.10, 1.14, 0.1], fov: 60 },
  { f: R + 22, pos: [0.26, 0.50, 2.95], target: [0.13, 1.06, 0.1], fov: 60 },
  { f: cut, pos: [0.21, 0.76, 2.88], target: [0.18, 1.02, 0.1], fov: 55 },
]; };
const cr = (p, t, u) => { const n = p.length; let i = 0; while (i < n - 2 && u > t[i + 1]) i++; const h = t[i + 1] - t[i], x = Math.max(0, Math.min(1, (u - t[i]) / h));
  const m = (j) => (j <= 0 ? (p[1] - p[0]) / (t[1] - t[0]) : j >= n - 1 ? (p[n - 1] - p[n - 2]) / (t[n - 1] - t[n - 2]) : (() => { const a = (p[j] - p[j - 1]) / (t[j] - t[j - 1]), b = (p[j + 1] - p[j]) / (t[j + 1] - t[j]); return a * b <= 0 ? 0 : (2 * a * b) / (a + b) * 0.5 + (a + b) / 4; })());
  const x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * p[i] + (x3 - 2 * x2 + x) * h * m(i) + (3 * x2 - 2 * x3) * p[i + 1] + (x3 - x2) * h * m(i + 1); };
let _k = null;
const raw = (f) => { const K = (_k ??= KEYS_H()), t = K.map((k) => k.f), g = (get) => cr(K.map(get), t, f); return [...[0, 1, 2].map((i) => g((k) => k.pos[i])), ...[0, 1, 2].map((i) => g((k) => k.target[i])), g((k) => k.fov)]; };
/** the pose at frame f, smoothed over ±7 frames so the speed has no corners */
export const camH = (f) => { const v = Array(7).fill(0); let w = 0; for (let k = -10; k <= 10; k++) { const g = Math.exp(-(k * k) / 32), r = raw(f + k); w += g; r.forEach((x, i) => (v[i] += g * x)); } const q = v.map((x) => x / w); return { pos: q.slice(0, 3), target: q.slice(3, 6), fov: q[6] }; };
