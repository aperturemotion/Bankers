// @ts-nocheck
// ★ V48 hook "the cracking ice" — the diver's camera (lake units): it follows the crack up to the tag, holds on the number, closes in while the ice groans, then backs
//   off and tips down with everything that falls in. e = how steeply it looks up (degrees), yaw to the right, one smooth curve.
import { T } from "./i48_lay";
const K = () => { const { nine, more, R, cut } = T(); return [
  // f, x, y, z, e, yaw, fov
  [-40, -0.26, -1.64, 0.98, 44, 5.5, 53], [-6, -0.22, -1.64, 1.0, 45, 4.5, 53], [nine + 4, -0.02, -1.62, 1.02, 50, 0.5, 48.5], [more, 0.02, -1.60, 1.04, 51, -0.5, 48], [R - 6, 0.03, -1.40, 0.92, 53, -0.8, 48],
  [R + 8, 0.02, -1.56, 1.12, 43, -0.5, 50], [R + 22, 0.0, -1.74, 1.36, 26, 0, 52], [cut + 2, 0.0, -1.80, 1.46, 18.5, 0, 53], [cut + 40, 0.0, -1.86, 1.52, 10, 0, 53]]; };
let _c = null;
const table = () => {
  if (_c) return _c; const k = K(), A = -40, N = T().cut + 80, raw = [];
  const sm = (t) => t * t * (3 - 2 * t);
  for (let i = 0; i < N; i++) { const f = i + A; let j = 0; while (j < k.length - 2 && f > k[j + 1][0]) j++; const a = k[j], b = k[j + 1], t = sm(Math.max(0, Math.min(1, (f - a[0]) / (b[0] - a[0])))); raw.push(a.map((v, q) => v + (b[q] - v) * t)); }
  const S = 6.5, out = raw.map((_, i) => { const o = new Array(7).fill(0); let w = 0; for (let d = -20; d <= 20; d++) { const g = Math.exp(-(d * d) / (2 * S * S)), r = raw[Math.max(0, Math.min(N - 1, i + d))]; w += g; for (let q = 0; q < 7; q++) o[q] += g * r[q]; } return o.map((v) => v / w); });
  return (_c = { A, out });
};
export const camI = (f) => { const { A, out } = table(), [, x, y, z, e, yaw, fov] = out[Math.max(0, Math.min(out.length - 1, Math.round(f) - A))], E = (e * Math.PI) / 180, Y = (yaw * Math.PI) / 180, D = 2; return { pos: [x, y, z], target: [x + D * Math.cos(E) * Math.sin(Y), y + D * Math.sin(E), z - D * Math.cos(E) * Math.cos(Y)], fov }; };
