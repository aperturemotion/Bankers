// @ts-nocheck
// ★ V49 builder E (round 3) — THE BOOTH'S ACTION on the voice's words. Pure arithmetic, read by the offline bakes (scratchpad/e50_sim.ts the paper, scratchpad/e50_rig.ts the people) and by the film.
//   "what almost nobody understands" the clerk pushes the $100 over the brass lip, it bends, slides down and settles · "Box" a hand from the left tears off the left third · "profit." a hand from the
//   right rips off the right third · "isn't (even)" a third hand pulls the front strip off · "studio takes home" the clerk pushes what is left into the slot marked STUDIO.
//   The takers really hold their piece: `grip(k, f)` is the frame of the pinch (thumb pad under the paper, index pad on it); paper and fingers both follow it.
import { WIN, wAt } from "./windows";
import * as Y from "./e50_tray";
const { sm, lerp, clamp01, BW, BH, TH, TZ, FLOOR, SX, SW, SLOT_L, H } = Y;
const W0 = WIN().booth; export const START = W0.start, END = W0.end;
export const HERE = wAt("Here's", START), WHAT = wAt("what", HERE), BOX = wAt("Box", START), ISNT = wAt("isn't", BOX), PROFIT = wAt("profit.", BOX), ISNT2 = wAt("isn't", PROFIT), TAKES = wAt("takes", ISNT2);
export const SLA = WHAT + 5, SLN = Math.min(36, BOX - 12 - SLA);                     // the slide: first frame, length
let tab = null; const rows = () => tab || (tab = Y.slide(SLN, 24));
export const row = (f) => { const t = rows(), q = Math.max(0, Math.min(t.length - 1, f - SLA)), i = Math.floor(q), k = q - i; if (k < 1e-6) return t[i]; const a = t[i], b = t[Math.min(t.length - 1, i + 1)], o = new Float32Array(a.length); for (let j = 0; j < o.length; j++) o[j] = a[j] + (b[j] - a[j]) * k; return o; };
export const SIM0 = SLA + SLN + 1;                                                     // from here on the paper is the simulated sheet (public/e50_people/bill.bin)
/** the whole note on its way in: material point (u, v) → [x, y, z] */
export const sheet = (u, v, f) => { const a = row(f), s = v + BH / 2, [z, y, g] = Y.strip(a, Math.max(0, Math.min(BH, s))), n = Y.wave(u, v); return [u, y + n * Math.cos(g), z - n * Math.sin(g) + (s > BH ? s - BH : s < 0 ? s : 0)]; };
// ── the studio's piece ──
export const STUDIO = wAt("studio", ISNT2), S0 = Math.min(TAKES, STUDIO + 2), S1 = Math.min(END - 5, S0 + 29), TRAVEL = 0.176;
export const sx = (f) => { const t = clamp01((f - S0) / (S1 - S0)); return TRAVEL * (0.42 * t * t + 0.58 * sm(t)); };
/** pushed by d: along the brass, over the slot's lip, down into it. Every length along the bill is kept */
export const slotted = (u, y, z, d) => { let x = u + d; const xl = SLOT_L - 0.0012; if (x > xl) { const q0 = x - xl, r = SW + 0.0012, q = q0 / r, y0 = Math.max(y, H(xl, z) + TH + 0.0003); if (q < Math.PI / 2) { x = xl + r * Math.sin(q); y = y0 - r * (1 - Math.cos(q)); } else { x = SX; y = y0 - r - (q0 - (r * Math.PI) / 2); } } else y = Math.max(y, H(x, z) + TH); return [x, y, z]; };
// ── the clerk's right hand: where the pad of her middle finger is, and how her hand is turned ──
export const HOLD = [-0.004, -BH / 2 + Y.FING];
const ring = (t, a, w, d) => (t <= 0 ? 0 : a * Math.exp(-t / d) * Math.sin(t * w));
/** the little her hand gives while the others pull, and its recoil when a piece comes off (metres) */
export const give = (f) => { let x = 0, z = 0; for (const [k, r] of Object.entries(RIP)) { const p = sm((f - r.t0 + 4) / Math.max(4, r.t1 - r.t0)) * (f < r.t1 ? 1 : 0), s = f >= r.t1 ? ring(f - r.t1, -0.8, 1.25, 2.6) + Math.exp(-(f - r.t1) / 1.8) : 0, q = 0.0012 * (p + s); x += (k === "L" ? -1 : k === "R" ? 1 : -0.25) * q; z += (k === "B" ? 0.9 : 0.1) * q; } return [x, z]; };
export const clerkTip = (f) => { const g = give(f); if (f <= SIM0 + 3) { const s = Y.strip(row(f), Y.FING); return [HOLD[0] + g[0], s[1], s[0] + g[1]]; } const d = f > S0 ? sx(f) : 0, dl = 0.080, a = sm((f - S1 + 9) / 12); return [HOLD[0] + g[0] + Math.min(d, dl) - 0.02 * a, FLOOR + TH + 0.0002 + 0.030 * a, TZ + HOLD[1] + g[1] - 0.02 * a]; };
export const clerkYaw = (f) => 0.30 + 0.05 * sm((f - SLA) / SLN) + 0.40 * sm((f - (S0 - 13)) / 16);
// ── the rips. t0 = the first fibre goes, t1 = the last one snaps (written by the simulation: scratchpad/e50_sim.ts prints them) ──
export const RIP = { L: { t0: 1114, t1: 1129, on: 1105, col: 0 }, R: { t0: 1150, t1: 1161, on: 1141, col: 1 }, B: { t0: 1173, t1: 1187, on: 1164, col: 2 } };
/** how each tear runs: [share of its time, share of its way]: it starts, sticks, runs, sticks; the last fibres hold longest. L slow and heavy, R in two hard jerks, B a long even pull */
export const RUN = { L: [[0, 0], [0.07, 0.09], [0.20, 0.14], [0.36, 0.42], [0.48, 0.47], [0.66, 0.76], [0.76, 0.80], [0.86, 0.94], [1, 1]], R: [[0, 0], [0.10, 0.20], [0.24, 0.44], [0.30, 0.48], [0.52, 0.52], [0.72, 0.90], [0.80, 0.94], [1, 1]], B: [[0, 0], [0.10, 0.08], [0.28, 0.30], [0.38, 0.34], [0.62, 0.68], [0.70, 0.71], [0.88, 0.95], [1, 1]] };
export const GRIP = { L: [-0.0695, 0.0215], R: [0.0700, 0.0205], B: [-0.0350, 0.0262] };   // the middle of the pinch, on the paper
// the pinch's way: [frame, x, height over the brass, z] in millimetres from the note's middle (z + = the customer), then the paper's turn there (degrees: about x, y, z)
export const PATH = {
  L: [[1092, -333, 150, 95], [1097, -208, 78, 58], [1102, -95, 17, 27], [1105, -69.5, 0.6, 21.5], [1107, -69, 7.4, 21.6], [1110.5, -65.5, 12, 22.5], [1114, -63.4, 16, 23.5], [1118, -63, 17.5, 18.5], [1121, -70, 22, 15.5], [1124, -82, 29.5, 14.5], [1127, -103, 39, 15.5], [1130, -138, 53, 18], [1134, -212, 80, 22], [1138, -300, 112, 26], [1144, -440, 160, 30]],
  R: [[1128, 333, 150, 80], [1133, 208, 78, 52], [1138, 95, 17, 26], [1141, 70, 0.6, 20.5], [1143, 69.2, 7.4, 20.6], [1146.5, 65.4, 14.5, 21.8], [1150, 62.0, 19.6, 23.0], [1152.5, 62.8, 21.2, 14.8], [1155.6, 65.4, 23.0, 8.6], [1158.3, 78.4, 30.4, -5.8], [1161, 87.5, 35.5, -15.4], [1163.5, 100.5, 44, -20], [1167, 146, 61.5, -27], [1171, 237, 97, -35], [1175, 373, 137, -42]],
  B: [[1152, -192.5, 150, 215], [1157, -122.5, 75, 125], [1161, -58.5, 17, 45], [1164, -35, 0.6, 26.2], [1166, -34.8, 7.4, 26.2], [1169.5, -34.8, 11.5, 23.8], [1173, -34.1, 14.5, 22.8], [1177, -32.1, 16.5, 22.6], [1179, -29.1, 18.5, 24], [1181.7, -21.5, 23, 34.5], [1185.3, -13.5, 32, 45.5], [1187, -11.5, 35, 48.5], [1189.5, -18.5, 42, 54], [1193, -56.5, 59, 64], [1198, -172.5, 95, 85], [1203, -342.5, 125, 115]] };
export const TURN = {
  L: [[1092, 0, 0, -20], [1101, 0, 0, -6], [1105, 0, 0, 0], [1110, -7, 2, -19], [1114, -10, 4, -26], [1118, -14, 4, -32], [1122, -22, 2, -39], [1128, -29, -3, -43], [1136, -33, -8, -45], [1144, -25, -10, -45]],
  R: [[1128, 0, 0, 20], [1137, 0, 0, 6], [1141, 0, 0, 0], [1146.5, -12, -3, 17], [1150, -15, -5, 25], [1154, -19, -5, 35], [1158, -25, 0, 44], [1161, -29, 4, 48], [1168, -34, 10, 47], [1175, -25, 10, 45]],
  B: [[1152, -10, 0, 0], [1160, -4, 0, 0], [1164, 0, 0, 0], [1168, -11, 2, -10], [1173, -18, 4, -15], [1177, -23, 8, -17], [1182, -30, 12, -19], [1187, -34, 14, -21], [1193, -34, 14, -23], [1203, -24, 5, -20]] };
/** a C² cubic spline through keys [t, a, b, c] */
const spl = (K) => { const n = K.length, h = [], o = []; for (let i = 0; i < n - 1; i++) h.push(K[i + 1][0] - K[i][0]); for (let c = 1; c <= 3; c++) { const a = K.map((k) => k[c]), l = [1], m = [0], z = [0], M = new Array(n).fill(0); for (let i = 1; i < n - 1; i++) { const al = (3 / h[i]) * (a[i + 1] - a[i]) - (3 / h[i - 1]) * (a[i] - a[i - 1]); l[i] = 2 * (K[i + 1][0] - K[i - 1][0]) - h[i - 1] * m[i - 1]; m[i] = h[i] / l[i]; z[i] = (al - h[i - 1] * z[i - 1]) / l[i]; } for (let j = n - 2; j >= 0; j--) M[j] = (z[j] || 0) - (m[j] || 0) * M[j + 1]; o.push({ a, M }); }
  return (t) => { t = Math.max(K[0][0], Math.min(K[n - 1][0], t)); let i = 0; while (i < n - 2 && t > K[i + 1][0]) i++; const d = t - K[i][0]; return o.map(({ a, M }) => { const b = (a[i + 1] - a[i]) / h[i] - (h[i] * (M[i + 1] + 2 * M[i])) / 3, e = (M[i + 1] - M[i]) / (3 * h[i]); return a[i] + d * (b + d * (M[i] + d * e)); }); }; };
const memo = {}; const S = (o, k, n) => (memo[n + k] ||= spl(o[k]));
export const first = (k) => PATH[k][0][0], last = (k) => PATH[k][PATH[k].length - 1][0];
/** the pinch at frame f (fractions allowed): p = its middle in booth metres, e = the paper's turn there [x, y, z] in radians (order YXZ) */
export const grip = (k, f) => { const [x, y, z] = S(PATH, k, "p")(f), r = S(TURN, k, "r")(f); return { p: [x / 1000, FLOOR + TH + y / 1000, TZ + z / 1000], e: r.map((q) => (q * Math.PI) / 180) }; };
/** 1 = the hand is open round the note's edge, 0 = pinched */
export const open = (k, f) => 1 - sm((f - RIP[k].on + 1) / 5);
export const TAKERS = true;
