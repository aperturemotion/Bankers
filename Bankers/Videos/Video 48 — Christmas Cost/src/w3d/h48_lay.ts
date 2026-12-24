// @ts-nocheck
// ★ V48 HOOK "THE FALLING GIFT TOWER" (Timur picked it 2026-12-24) — the one clock and layout: the tower's boxes, how it sways, when it goes.
//   Pure maths (no three.js), shared by the pictures (h48_tower.tsx) and by the offline physics (scratchpad/h48_fall.mjs → h48_fall.ts).
//   Room units: metres, floor y = 0, the tower's axis x = z = 0, the camera on +z.
import { WIN, wAt } from "./windows";
export const T = () => { const h = WIN().hook, d = WIN().depart, n = Math.round(wAt("9.1%")); return { a: h.start, nine: n, cut: Math.round(wAt("main", d.start)) - 1, R: Math.round(wAt("earlier.")) + 9, the: wAt("the", d.start), end: d.end }; };
export const STOOL = { y: 0.46, w: 0.74, d: 0.52 };
// bottom → top. l = layer, x = offset in the layer, yaw; paper and ribbon; bow: "top" | "front" | "corner"
const L = [
  [{ w: 0.88, h: 0.42, d: 0.50, x: 0, yaw: 0.03, paper: "plaid", rib: "#E9DCC0", bow: "front" }],
  [{ w: 0.70, h: 0.30, d: 0.56, x: 0.03, yaw: -0.09, paper: "winter", rib: "#D9DEE6", bow: "front" }],
  [{ w: 0.38, h: 0.27, d: 0.46, x: -0.195, yaw: 0.05, paper: "stripe", rib: "#1F5A3E", bow: "front" }, { w: 0.34, h: 0.27, d: 0.44, x: 0.185, yaw: -0.06, paper: "gold", rib: "#A81F2A", bow: "front" }],
  [{ w: 0.66, h: 0.21, d: 0.48, x: -0.01, yaw: 0.10, paper: "holly", rib: "#A81F2A", bow: "none" }],
  [{ w: 0.52, h: 0.34, d: 0.46, x: 0.02, yaw: -0.07, paper: "check", rib: "#EADBB6", bow: "flat" }],
  [{ w: 0.60, h: 0.19, d: 0.44, x: 0.0, yaw: 0.06, paper: "candy", rib: "#F1ECE0", bow: "flat" }],
  [{ w: 0.29, h: 0.24, d: 0.36, x: -0.155, yaw: -0.08, paper: "flakes", rib: "#E4E9F1", bow: "front" }, { w: 0.27, h: 0.24, d: 0.34, x: 0.145, yaw: 0.09, paper: "pines", rib: "#A81F2A", bow: "front" }],
  [{ w: 0.46, h: 0.26, d: 0.36, x: 0.0, yaw: -0.05, paper: "stars", rib: "#E6C878", bow: "none" }],
  [{ w: 0.36, h: 0.17, d: 0.32, x: 0.01, yaw: 0.12, paper: "dots", rib: "#1D4078", bow: "none" }],
  [{ w: 0.28, h: 0.22, d: 0.27, x: 0.0, yaw: -0.08, paper: "goldred", rib: "#C9252F", bow: "top" }],
];
export const BOX = (() => { let y = STOOL.y + 0.004; const o = []; L.forEach((row, l) => { row.forEach((b) => o.push({ ...b, l, y: y + b.h / 2 })); y += row[0].h + 0.0035; }); return o; })();
export const TOP = BOX[BOX.length - 1].y + BOX[BOX.length - 1].h / 2, H = TOP - STOOL.y;
// presents on the floor round the stool (they get knocked)
export const FLOOR = [
  { w: 0.44, h: 0.30, d: 0.38, p: [-0.86, 0.15, 0.30], yaw: 0.35, paper: "stars", rib: "#E6C878", bow: "top" }, { w: 0.34, h: 0.42, d: 0.32, p: [-0.98, 0.21, -0.42], yaw: -0.2, paper: "candy", rib: "#F1ECE0", bow: "top" },
  { w: 0.50, h: 0.24, d: 0.36, p: [0.90, 0.12, 0.26], yaw: -0.3, paper: "flakes", rib: "#E4E9F1", bow: "top" }, { w: 0.30, h: 0.20, d: 0.28, p: [0.72, 0.10, 0.62], yaw: 0.45, paper: "pines", rib: "#A81F2A", bow: "top" },
  { w: 0.36, h: 0.36, d: 0.34, p: [0.98, 0.18, -0.36], yaw: 0.15, paper: "holly", rib: "#1F5A3E", bow: "top" },
];
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
const TAU = Math.PI * 2;
/** the tower's top, metres off its axis: a lean that grows with every swing; the tag's jerk at the end of its ribbon sets off a shudder */
export const topAt = (f) => {
  const { nine, R } = T(), k = f / R, e = Math.max(0, f - nine);
  const x = 0.15 + 0.10 * k + (0.055 + 0.15 * k * k) * Math.sin((TAU * (f - (R - 79.6))) / 38) + 0.055 * Math.exp(-e / 13) * Math.sin((TAU * e) / 17) * Math.min(1, e / 2);
  const z = 0.13 + 0.05 * k + (0.02 + 0.03 * k) * Math.sin((TAU * (f - 12)) / 33);
  // the last swing does not come back: an upside-down pendulum running away, over to the front and the right
  const g = 0.46 * Math.exp((Math.min(f, R) - R) / 9);
  return [x - 0.02 * g, z + 1.12 * g];
};
const P = 1.3;
// euler → quaternion for R = Rz(roll)·Rx(pitch)·Ry(yaw)
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const ax = (i, t) => { const q = [0, 0, 0, Math.cos(t / 2)]; q[i] = Math.sin(t / 2); return q; };
/** box poses while it stands: each box rides on the bent column. [{ p:[x,y,z], q:[x,y,z,w] }] */
export const stand = (f) => {
  const [X, Z] = topAt(f);
  return BOX.map((b) => {
    const s = (b.y - STOOL.y) / H, g = Math.pow(s, P), gp = (P * Math.pow(s, P - 1)) / H, rl = -X * gp, pt = Z * gp;
    const c = Math.cos(rl), sn = Math.sin(rl);
    return { p: [X * g + b.x * c, b.y + b.x * sn - 0.18 * (X * X + Z * Z) * g, Z * g], q: mul(mul(ax(2, rl), ax(0, pt)), ax(1, b.yaw)) };
  });
};
export const rot = (q, v) => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]; };
// ── the tag: a big card on a long ribbon from the top present's front edge; at frame 0 the ribbon is unwinding: the card twirls once and comes to
//    face us on "9.1%", then swings like a pendulum on a moving hand ─────────────────────────────────────────────────────────────────────────
export const TAG = { w: 0.74, h: 0.46, len: 0.98 };          // len = ribbon from the top box's front edge to the eyelet
export const hangAt = (f) => { const q = stand(f)[BOX.length - 1], b = BOX[BOX.length - 1], v = rot(q.q, [0, b.h / 2 + 0.004, b.d / 2 + 0.012]); return [q.p[0] + v[0], q.p[1] + v[1], q.p[2] + v[2]]; };
let _tag = null;
/** eyelet position, roll (about z) and spin (about the ribbon) per frame, integrated once from frame 0 */
export const tagTrack = () => {
  if (_tag) return _tag;
  const { nine, R } = T(), o = [], sub = 20, dt = 1 / 30 / sub, g = 9.81, Lp = TAG.len + TAG.h * 0.42; let th = -0.13, om = 0.55, vx = 0;
  const hx = (t) => { const a = Math.floor(t); return hangAt(a)[0] + (hangAt(a + 1)[0] - hangAt(a)[0]) * (t - a); }, A = []; for (let f = -1; f <= R + 3; f++) A.push(hangAt(Math.max(0, f))[0]);
  const acc = (f) => (A[f + 2] - 2 * A[f + 1] + A[f]) * 900;
  for (let f = 0; f <= R + 1; f++) {
    const h = hangAt(f); if (f) for (let k = 0; k < sub; k++) { om += (-(g / Lp) * Math.sin(th) - (Math.max(-5, Math.min(5, acc(f))) / Lp) * Math.cos(th) - 0.7 * om) * dt; th += om * dt; }
    const n = nine - 1, e = f - n, spin = f < n ? -Math.PI * 1.12 * Math.pow(1 - f / n, 1.55) : 0.16 * Math.exp(-e / 16) * Math.sin(e / 5.5);
    o.push({ e: [h[0] + Math.sin(th) * TAG.len, h[1] - Math.cos(th) * TAG.len, Math.max(h[2] + 0.045, 0.385)], roll: th, spin, h });
  }
  return (_tag = o);
};
// ── the ticket: a paper jacket pinched under the bottom gift, let out a little on every swing (centimetres of paper past the stool's edge) ─────
export const TICKET = { w: 0.46, h: 0.24 };
export const ticketOut = (f) => { const { R } = T(); let s = 0.085; for (const [t, d] of [[4, 0.018], [26, 0.022], [45, 0.024], [62, 0.026], [80, 0.026]]) s += d * sm((f - t) / 10); return s + 0.055 * Math.pow(Math.max(0, Math.min(1, (f - R + 8) / 8)), 1.8); };
/** after the release: the ticket is flicked up as the bottom gift shoots back, hangs in the air over the crash and sails down in front of the lens.
 *  k = [frames after R, x, y, z, pitch, yaw, roll]; poses of its centre, face +z at zero */
export const TK = [[0, 0, 0.352, 0.292, 0.02, 0, 0], [5, -0.10, 0.37, 0.52, -0.6, 0.15, 0.1], [12, -0.55, 0.80, 0.72, -2.2, 0.35, 0.3], [20, -0.36, 1.46, 0.92, -4.2, 0.35, 0.22], [28, -0.06, 1.42, 1.38, -5.75, 0.15, -0.16], [35, 0.15, 1.06, 1.86, -6.36, -0.08, -0.07], [42, 0.20, 0.87, 2.05, -6.283, 0, 0.015], [52, 0.20, 0.82, 2.1, -6.25, 0, 0.02]];
export const ticketAt = (f) => { const { R } = T(), u = f - R, n = TK.length; let i = 0; while (i < n - 2 && u > TK[i + 1][0]) i++; const t0 = TK[i][0], h = TK[i + 1][0] - t0, x = Math.max(0, Math.min(1, (u - t0) / h)), x2 = x * x, x3 = x2 * x;
  const sl = (j, c) => (j <= 0 ? (TK[1][c] - TK[0][c]) / (TK[1][0] - TK[0][0]) * 0.6 : j >= n - 1 ? 0 : (TK[j + 1][c] - TK[j - 1][c]) / (TK[j + 1][0] - TK[j - 1][0]));
  return [1, 2, 3, 4, 5, 6].map((c) => (2 * x3 - 3 * x2 + 1) * TK[i][c] + (x3 - 2 * x2 + x) * h * sl(i, c) + (3 * x2 - 2 * x3) * TK[i + 1][c] + (x3 - x2) * h * sl(i + 1, c)); };
