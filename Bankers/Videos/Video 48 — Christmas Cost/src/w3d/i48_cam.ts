// @ts-nocheck
// ★ V48 hook "the cracking ice" — the diver's camera (lake units): one unbroken arc: it drifts and closes in while the crack runs and the ice groans, then tips down
//   with everything that falls in (under 30 px a frame). e = how steeply it looks up (degrees), yaw to the right, one smooth curve.
import { T } from "./i48_lay";
const K = () => { const { R, cut } = T(); return [
  // f, x, y, z, e, yaw, fov: straight lines between these, rounded by the smoothing below, so it never stops at a key
  [-40, -0.17, -1.65, 0.98, 43.8, 4.0, 53.4], [0, -0.16, -1.64, 1.0, 45.6, 3.5, 52.6], [48, -0.12, -1.60, 0.99, 48.2, 2.8, 51], [R - 8, 0.05, -1.54, 0.97, 50.2, -2.6, 49.6], [R + 6, 0.08, -1.57, 1.02, 45.8, -3.4, 50.2], [cut + 2, 0.07, -1.76, 1.36, 20, -2.4, 52.5], [cut + 40, 0.07, -1.96, 1.66, -5, -1.4, 55] ]; };
let _c = null;
const table = () => {
  if (_c) return _c; const k = K(), A = -40, N = T().cut + 80, raw = [];
    for (let i = 0; i < N; i++) { const f = i + A; let j = 0; while (j < k.length - 2 && f > k[j + 1][0]) j++; const a = k[j], b = k[j + 1], t = Math.max(0, Math.min(1, (f - a[0]) / (b[0] - a[0]))); raw.push(a.map((v, q) => v + (b[q] - v) * t)); }
  const S = 7, out = raw.map((_, i) => { const o = new Array(7).fill(0); let w = 0; for (let d = -20; d <= 20; d++) { const g = Math.exp(-(d * d) / (2 * S * S)), r = raw[Math.max(0, Math.min(N - 1, i + d))]; w += g; for (let q = 0; q < 7; q++) o[q] += g * r[q]; } return o.map((v) => v / w); });
  return (_c = { A, out });
};
export const camI = (f) => { const { A, out } = table(), [, x, y, z, e, yaw, fov] = out[Math.max(0, Math.min(out.length - 1, Math.round(f) - A))], E = (e * Math.PI) / 180, Y = (yaw * Math.PI) / 180, D = 2; return { pos: [x, y, z], target: [x + D * Math.cos(E) * Math.sin(Y), y + D * Math.sin(E), z - D * Math.cos(E) * Math.cos(Y)], fov }; };
