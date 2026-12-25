// @ts-nocheck
// ★ V49 builder E — the stadium's clockwork: the camera, the number of lit seats, the scoreboard's pages. Everything keyed to words or to fractions of the window.
//   The bowl is built in real metres inside a group of scale SC (so 2 km of city fit in front of the far plane and the depth buffer keeps its steps small).
import { WIN, wAt } from "./windows";
import { SEATLIST, BAYS, at, rowY, LIT, D2 } from "./e49_bowl";
export const O = [4000, 0, 600], SC = 0.25;
const W0 = WIN().stadium; export const A = W0.start, E = W0.end, LEN = E - A;
export const T_SOLD = wAt("numbers", A), T_FILL = wAt("it", T_SOLD), T_NEEDS = wAt("$2.5 billion", A), T_43 = wAt("sales", T_NEEDS);   // the stop: early enough that 43% stands ≥ 1.5 s
export const BOARD = { w: 92, h: 57, y: 52, z: -90 };
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
const mix = (a, b, t) => a + (b - a) * t;
/** seats lit at frame f: 0 before "it needs", an even run with a soft start and stop, exactly 17,200 from "sales" on */
export const lit = (f) => { const t = Math.max(0, Math.min(1, (f - T_FILL) / (T_43 - T_FILL))), e = t < 0.12 ? (t * t) / 0.24 : t <= 0.88 ? t - 0.06 : 0.88 - ((1 - t) * (1 - t)) / 0.24; return Math.min(LIT, (LIT * e) / 0.88); };
const hs = SEATLIST.list[SEATLIST.hero];
export const HS = { ...hs, ...at(BAYS[hs.bi], hs.d, hs.u) };
/** the hero seat's number plate (on the back of the backrest) */
export const PL = { w: 0.28, h: 0.184, out: 0.258, up: 0.69 };
export const H = [HS.x + HS.ox * PL.out, HS.y + PL.up, HS.z + HS.oz * PL.out];
// the log-distance to the plate: a slow high drift, then one long dive that eases out on the plate
const KN = [[0, 168], [0.12, 136], [0.24, 101], [0.34, 65.5], [0.44, 35], [0.54, 17.2], [0.64, 8.4], [0.74, 4.15], [0.84, 2.08], [0.93, 1.15], [1.0, 0.69], [1.06, 0.49], [1.18, 0.29]];
const TAB = (() => { const X = KN.map((k) => k[0]), Y = KN.map((k) => Math.log(k[1])), n = X.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i])); m.push(d[0]); for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])); m.push(d[n - 2]);
  const raw = (x) => { let i = 0; while (i < n - 2 && x > X[i + 1]) i++; const h = X[i + 1] - X[i], t = (x - X[i]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h * m[i + 1]; };
  return (x) => { let s = 0, w = 0; for (let k = -12; k <= 12; k++) { const g = Math.exp(-(k * k) / 60); s += g * raw(x + k * 0.006); w += g; } return s / w; }; })();
export const distAt = (f) => Math.exp(TAB((f - A) / LEN));
const AZ1 = Math.atan2(-H[0], H[2] - BOARD.z) / D2;
const dirTo = (p, q) => { const v = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...v); return v.map((x) => x / l); };
/** camera in REAL metres */
export const poseM = (f) => {
  const n = (f - A) / LEN, d = distAt(f), ld = Math.log(d);
  const az = mix(AZ1, -42, sm((ld - Math.log(14)) / (Math.log(215) - Math.log(14)))) * D2;       // the arc: from the right-hand side round to behind the seat, in line with the board
  const el = (mix(16.5, 33, sm((ld - Math.log(0.55)) / (Math.log(5) - Math.log(0.55)))) + 6 * sm((ld - Math.log(14)) / 2.3)) * D2;
  const pos = [H[0] - Math.sin(az) * Math.cos(el) * d, H[1] + Math.sin(el) * d, H[2] + Math.cos(az) * Math.cos(el) * d];
  const fov = mix(62, 58, sm((n - 0.1) / 0.8)), fpx = 960 / Math.tan((fov / 2) * D2);
  // the aim: the scoreboard's middle stays at one height in the frame, and rises a little as the seat comes up under it
  const b = dirTo(pos, [0, BOARD.y, BOARD.z]), ya = Math.atan2(b[0], -b[2]), pi = Math.asin(b[1]);
  const yb = mix(mix(560, 505, sm(n / 0.4)), 335, sm((n - 0.52) / 0.54)), tp = pi - Math.atan((960 - yb) / fpx);
  const D = [Math.sin(ya) * Math.cos(tp), Math.sin(tp), -Math.cos(ya) * Math.cos(tp)];
  const L = Math.exp(mix(Math.log(175), ld, sm((n - 0.29) / 0.74)));                                 // the aim's distance: the far stand, then the seat
  return { pos, dir: D, d, fov, target: [pos[0] + D[0] * L, pos[1] + D[1] * L, pos[2] + D[2] * L] };
};
export const pose = (f) => { const k = poseM(f), w = (p) => [O[0] + p[0] * SC, O[1] + p[1] * SC, O[2] + p[2] * SC]; return { pos: w(k.pos), target: w(k.target), fov: k.fov }; };
