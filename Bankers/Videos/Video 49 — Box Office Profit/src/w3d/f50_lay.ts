// @ts-nocheck
// ★ V49 rev 2 builder F (press) — one source for numbers: places (station-local metres), the paper's path through the press, the towers, the beats, the camera keys.
import { WIN, wAt } from "./windows";
import { lerp } from "./kit";
import { glide } from "./cameq_glide";
export const O = [5000, 0, 400], W0 = WIN().press, t0 = W0.start, END = W0.end, LEN = END - t0;
export const IN = wAt("In", t0), BIL = wAt("$2.8 billion", t0), DEAD = wAt("Deadline", t0), SHARE = wAt("$1.18 billion.", t0);
// ── the press stands turned to the left behind the table ──
export const TH = -Math.PI / 6, PO = [-0.10, 0, -1.06];
export const pw = (x, y, z) => [PO[0] + x * Math.cos(TH) + z * Math.sin(TH), PO[1] + y, PO[2] - x * Math.sin(TH) + z * Math.cos(TH)];   // press-local → station-local
// ── tickets: 3 : 1; the web carries two side by side, cream gutters with the perforations between them ──
export const TW = 0.21, THt = 0.07, CW = 0.217, CH = 0.073, V = 0.0215;   // V = metres of paper a frame
export const TC = [1.255, 0.205, 0.07], IC = [1.255, 0.062, 0.07], RL = [1.478, 0.0, 0.1], SLY = 1.10, SLZ = 0.345, KZ = 0.56, BE = [0.915, 0.72];
/** the paper's path in the press's own (z, y), from the roll to the board's end */
export const PATH = (() => { const P = []; const L = (a, b, n) => { for (let i = 0; i <= n; i++) P.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]); };
  L([RL[1] + RL[2] + 0.001, RL[0]], [0.1335, TC[0]], 10); const nip = P.length - 1; L([0.1335, 1.24], [0.1335, 1.132], 6); for (let i = 1; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; P.push([0.1615 - 0.028 * Math.cos(a), 1.128 - 0.028 * Math.sin(a)]); }
  L([0.18, SLY], [SLZ, SLY], 8); const s = Math.atan2(SLY - 0.0 - BE[0], BE[1] - SLZ - 0.02), R = 0.09; for (let i = 1; i <= 10; i++) { const a = (i / 10) * s; P.push([SLZ + R * Math.sin(a), SLY - R * (1 - Math.cos(a))]); } const q = P[P.length - 1]; L([q[0] + 0.004 * Math.cos(s), q[1] - 0.004 * Math.sin(s)], [q[0] + 0.40 * Math.cos(s), q[1] - 0.40 * Math.sin(s)], 24);
  const C = [0]; for (let i = 1; i < P.length; i++) C.push(C[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, C, nip, slope: s }; })();
export const pathAt = (s) => { const { P, C } = PATH; let i = 1; while (i < C.length - 1 && C[i] < s) i++; const t = (s - C[i - 1]) / (C[i] - C[i - 1] || 1e-9), a = P[i - 1], b = P[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { z: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, tz: (b[0] - a[0]) / d, ty: (b[1] - a[1]) / d }; };
export const sAtZ = (z) => { const { P, C } = PATH; for (let i = 20; i < P.length; i++) if (P[i][0] >= z && P[i][1] < 1.12) { const a = P[i - 1], b = P[i], t = (z - a[0]) / (b[0] - a[0] || 1e-9); return C[i - 1] + (C[i] - C[i - 1]) * t; } return C[C.length - 1]; };
// ── the table and the two towers, exactly 2.797 : 1.18 as tall: seven rows of ticket bundles against three ──
export const TOP = 0.90, TZ = [-0.27, 0.34], H1 = 0.49, H2 = (H1 * 1.18) / 2.797, N1 = 7, N2 = 3, X1 = -0.205, X2 = 0.198, BT = 0.075;
export const C1 = [0.36, 0.194], C2 = [0.42, 0.238];   // the two signs, outer size
// ── the camera (station-local) ──
const sl = pw(0, SLY, SLZ);
export const KEYS = [
  { pos: [sl[0] - 0.20, sl[1] + 0.21, sl[2] + 0.44], target: [sl[0] + 0.055, sl[1] - 0.020, sl[2] + 0.03], fov: 46 },
  { pos: [-0.56, 1.50, 0.55], target: [-0.14, 1.41, -0.80], fov: 47 },
  { pos: [-0.46, 1.52, 1.40], target: [-0.105, 1.41, -0.10], fov: 44.5 },
  { pos: [-0.10, 1.45, 2.02], target: [-0.035, 1.235, 0], fov: 40 },
  { pos: [0.24, 1.40, 2.10], target: [0.005, 1.205, 0], fov: 39.6 },
  { pos: [0.40, 1.37, 2.04], target: [0.012, 1.203, 0], fov: 39.6 },
];
/** the shot (one eased glide), and the pose the lens really has: the engine adds its idle drift (cameq_glide.ts) */
const w = (p) => [O[0] + p[0], O[1] + p[1], O[2] + p[2]]; let SH = null;
export const shots = () => SH || (SH = glide(KEYS.map((k) => ({ ...k, pos: w(k.pos), target: w(k.target) })), { a: t0, e: END + 8, settle: { k: 4, f: SHARE - 26 }, v0: 6, ramp: [0.10, 0.70], report: true }));
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const poseAt = (f) => { const L = shots(), s = L.find((q) => q.b === f && !q.cut) || (f <= t0 + 1 ? L[0] : L[L.length - 1]), d = DRIFT(f), g = (v) => v.map((x, i) => x + d[i] - O[i]); return { pos: g(s.pos), target: s.target.map((x, i) => x - O[i]), fov: s.fov }; };   // station-local
/** a station-local point on the 1080 × 1920 picture: [x, y, depth, px per metre there] */
export const onScreen = (k, p) => { const s = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], n = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const F = n(s(k.target, k.pos)), R = n(cr(F, [0, 1, 0])), U = cr(R, F), d = s(p, k.pos), z = dot(d, F), m = 960 / (Math.max(0.02, z) * Math.tan((k.fov * Math.PI) / 360)); return [540 + dot(d, R) * m, 960 - dot(d, U) * m, z, m]; };
export const PG0 = END - 14;   // the paper sweeps up
