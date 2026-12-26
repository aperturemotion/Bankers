// @ts-nocheck
// ★ V49 builder E (build 2) — THE BOOTH'S ACTION, frame by frame, as pure arithmetic on the voice's words (Node checks the very same numbers: scratchpad/e50_check.ts).
//   "what almost nobody understands" the clerk pushes the $100 over the brass lip, it bends, slides down and settles · "Box" the left third is torn off · "profit." the right third ·
//   "isn't (even)" the front strip · "studio takes home" the clerk pushes what is left into the brass slot marked STUDIO.
import { WIN, wAt } from "./windows";
import * as Y from "./e50_tray";
import { LOW } from "./e50_handlow";
const { sm, lerp, clamp01, BW, BH, TH, TZ, FLOOR, SX, SW, SLOT_L, H } = Y;
const W0 = WIN().booth; export const START = W0.start, END = W0.end;
export const HERE = wAt("Here's", START), WHAT = wAt("what", HERE), BOX = wAt("Box", START), ISNT = wAt("isn't", BOX), PROFIT = wAt("profit.", BOX), ISNT2 = wAt("isn't", PROFIT), TAKES = wAt("takes", ISNT2);
export const SLA = WHAT + 5, SLN = Math.min(36, BOX - 12 - SLA);                     // the slide: first frame, length
let tab = null; const rows = () => tab || (tab = Y.slide(SLN, 24));
export const row = (f) => { const t = rows(); return t[Math.max(0, Math.min(t.length - 1, Math.round(f - SLA)))]; };
// ── the rips ──
const GRIP = { L: [-0.0665, 0.009], R: [0.0665, 0.009], B: [0.014, 0.0262], S: [-0.004, -BH / 2 + Y.FING] };
export const RIP = [{ k: "L", t: BOX, n: 17 }, { k: "R", t: PROFIT, n: 14 }, { k: "B", t: ISNT2, n: 17 }];
const DIR = { L: [-0.84, 0.54], R: [0.84, 0.54], B: [-0.20, 0.98] }, GO = 0.40;
const E0 = 0.0012;
/** the tip of rip i at frame f, in the coordinate it runs along (it starts at the + end) */
export const tipQ = (i, f) => { const r = RIP[i], a = i < 2 ? BH / 2 + E0 : Y.TEAR[1].at + 0.0046, b = i < 2 ? -BH / 2 - E0 : Y.TEAR[0].at - 0.0046; return f <= r.t - 1 ? a + 0.02 : lerp(a, b, Y.run((f - r.t + 1) / (r.n + 1))); };
export const tips = (f) => [0, 1, 2].map((i) => tipQ(i, f));
const phi = (i, f) => { const r = RIP[i], t = f - r.t + 1; return 0.17 * sm(t / 6) + 0.15 * sm(t / (r.n + 1)) + 0.16 * sm((t - r.n) / 16); };
const free = (i, f) => { const r = RIP[i], t = f - (r.t + r.n); return { k: sm(t / 8), d: t <= 0 ? 0 : (() => { const q = clamp01(t / 19); return q * q * (1.9 - 0.9 * q); })() }; };
export const gone = (k, f) => { const i = RIP.findIndex((r) => r.k === k); return i >= 0 && free(i, f).d >= 0.999; };
// ── the studio's piece ──
export const STUDIO = wAt("studio", ISNT2), S0 = Math.min(TAKES, STUDIO + 2), S1 = Math.min(END - 5, S0 + 29), TRAVEL = 0.176;
export const sx = (f) => { const t = clamp01((f - S0) / (S1 - S0)); return TRAVEL * (0.42 * t * t + 0.58 * sm(t)); };
const edgeCurl = (k, u, v, T) => { let e = 0; for (let i = 0; i < 3; i++) { if (k !== "S" && k !== "B" && RIP[i].k !== k) continue; if (k === "B" && i === 2 ? false : k === "S" || k === "B" || RIP[i].k === k) { const q = i < 2 ? v : u, c = i < 2 ? u : v, d = Math.abs(c - Y.cur(i, q)), t = sm((q - T[i]) / 0.009); e += 0.0017 * Math.exp(-d / 0.0036) * (0.62 + 0.38 * Math.sin(q * 230 + i * 2 + (k === "S" ? 1.4 : 0))) * t * (k === "S" ? 0.55 : 1); } } return e; };
/** material point (u, v) of piece k at frame f → [x, y, z] from the counter's origin (the bill's middle ends at x 0, z TZ) */
export const place = (k, u, v, f, T = tips(f)) => {
  if (f < BOX - 1 || (k === "S" && f < S0 + 0.5) || (k !== "S" && f < RIP.find((r) => r.k === k).t)) {   // still one sheet: the strip
    const a = row(f), s = v + BH / 2, [z, y, g] = Y.strip(a, Math.max(0, Math.min(BH, s))), n = Y.wave(u, v) + edgeCurl(k, u, v, T); return [u - n * 0, y + n * Math.cos(g), z - n * Math.sin(g) + (s > BH ? s - BH : s < 0 ? s : 0)];
  }
  if (k === "S") { const d = sx(f); let x = u + d, z = TZ + v, y = H(Math.min(x, SLOT_L - 0.0012), z) + TH + Y.wave(u, v) * 0.8 + edgeCurl(k, u, v, T) * (1 - sm((x - SLOT_L + 0.03) / 0.03)); const xl = SLOT_L - 0.0012; if (x > xl) { const q0 = x - xl, r = SW + 0.0012, q = q0 / r, y0 = H(xl, z) + TH + 0.0003; if (q < Math.PI / 2) { x = xl + r * Math.sin(q); y = y0 - r * (1 - Math.cos(q)); } else { x = SX; y = y0 - r - (q0 - (r * Math.PI) / 2); } } return [x, y, z]; }
  const i = RIP.findIndex((r) => r.k === k), tq = Math.max(-0.05, T[i]), tip = i < 2 ? [Y.cur(i, tq), tq] : [tq, Y.cur(2, tq)], ahead = i < 2 ? [0, -1] : [-1, 0], side = k === "L" ? [-1, 0] : k === "R" ? [1, 0] : [0, 1], F = free(i, f), [pu, pv, h] = Y.flap(u, v, tip, ahead, side, phi(i, f), F.k), D = DIR[k], x = pu + D[0] * GO * F.d, z = TZ + pv + D[1] * GO * F.d;
  const lift = 0.055 * sm(F.d * 2.6), up = FLOOR + lift, g = H(x, z) + 0.0006 * F.k, y = Math.max(g, up) + 0.004 * Math.exp(-Math.abs(g - up) / 0.004) * sm(F.d * 8) + TH + Y.wave(u, v) + h + edgeCurl(k, u, v, T) * (1 - 0.3 * F.k); return [x, y, z];
};
// ── the hands ──
const out3 = (t) => { t = clamp01(t); return 1 - (1 - t) ** 3; };
const SPOT = [[-0.040, -0.052], [-0.024, -0.020], [0, 0], [0, -0.012], [0.016, -0.016]];
const BND = { L: [-BW / 2, Y.TEAR[0].at, -BH / 2, BH / 2], R: [Y.TEAR[1].at, BW / 2, -BH / 2, BH / 2], B: [Y.TEAR[0].at, Y.TEAR[1].at, Y.TEAR[2].at, BH / 2], S: [Y.TEAR[0].at, Y.TEAR[1].at, -BH / 2, Y.TEAR[2].at] };
/** the fingertips' height on piece k: the highest of the five pads' spots (paper or bare brass) */
const rest = (k, g, ry0, f, T, w, ry) => { const c = Math.cos(ry0), s = Math.sin(ry0), c1 = Math.cos(ry), s1 = Math.sin(ry); let y = -9; for (const [a, b] of SPOT) { const u = g[0] + a * c + b * s, v = g[1] - a * s + b * c, B = BND[k], X = w[0] + a * c1 + b * s1, Z = w[2] - a * s1 + b * c1; if (u > B[0] && u < B[1] && v > B[2] && v < B[3]) y = Math.max(y, place(k, u, v, f, T)[1]); } return Math.max(y, H(w[0], w[2])); };
export const HANDS = { L: { key: "left", ry: Math.PI / 2 + 0.62 }, R: { key: "right", ry: -Math.PI / 2 - 0.62 }, B: { key: "near", ry: Math.PI - 0.20 } };
const rawHands = (f) => {
  const T = tips(f), O = [];
  { // the clerk: fingertips on the note from the desk to the tray, then holding the studio's part while the others tear, then pushing it to the slot
    const turn = sm((f - (S0 - 13)) / 14), ry = 0.03 + 0.62 * turn, d = f > S0 ? sx(f) : 0, dl = 0.080, lim = GRIP.S[0] + Math.min(d, dl), g = GRIP.S; let p; const a = sm((f - S1 + 9) / 12);
    if (f <= SLA + SLN + 24) { const r = row(f), s = Y.strip(r, Y.FING); p = [g[0], s[1] + Y.wave(g[0], g[1]), s[0]]; } else { const w = place("S", g[0], g[1], Math.min(f, S0)); p = [lim, w[1], w[2]]; p[1] = Math.max(p[1], H(lim, w[2]) + TH + 0.0008); }
    O.push({ id: "S", key: "clerk", p: [p[0] - 0.02 * a, p[1] + 0.0003 + 0.030 * a, p[2] - 0.02 * a], ry, gap: 0.0016 }); }
  for (let i = 0; i < 3; i++) { const { k, t, n } = RIP[i], h = HANDS[k], F = free(i, f), A = t - 15; if (f < A || F.d >= 0.999) continue; const g = GRIP[k], q = 0.004, w = place(k, g[0], g[1], f, T), w2 = place(k, g[0] + q, g[1], f, T), rot = f < t ? 0 : -Math.atan2(w2[2] - w[2], w2[0] - w[0]), ry = h.ry + rot, a = 1 - out3((f - A) / 14); const y = rest(k, g, h.ry, f, T, w, ry);
    O.push({ id: k, key: h.key, p: [w[0] + DIR[k][0] * 0.34 * a, y + 0.0003 + 0.125 * a ** 0.8, w[2] + DIR[k][1] * 0.34 * a], ry, gap: 0.0016 }); }
  return O;
};
const tiltOf = (h) => Y.tilt(LOW[h.key], h.p[0], h.p[1], h.p[2], h.ry, h.gap);
const R0 = 4, tc = new Map(); const tl = (f, id) => { const k = f + id; if (!tc.has(k)) { const g = rawHands(f).find((q) => q.id === id); tc.set(k, g ? tiltOf(g) : null); } return tc.get(k); };
const hi = (f, id) => { let m = 0; for (let d = -R0; d <= R0; d++) { const t = tl(f + d, id); if (t !== null) m = Math.max(m, t); } return m; };
/** every hand on screen at frame f: { id, key, p, ry, rx }. The wrist's tilt always clears the brass and is evened out over the neighbouring frames */
export const hands = (f) => rawHands(f).map((h) => { let s = 0; for (let d = -R0; d <= R0; d++) s += hi(f + d, h.id); return { ...h, rx: s / (2 * R0 + 1) }; });
