// @ts-nocheck
// ★ V45 builder D — THE TWO STOCKS: the one clock of the room (swings 802–1022 + dec4 1022–1202). Every frame comes from a spoken word
//   (windows.wAt) — the numbers in the comments are for orientation only. Pure functions of the frame (deterministic in every render tab).
import { WIN, wAt, wEndAt } from "./windows";
import { spring, wobble, breathe, anticipate } from "./mx";
import { clamp01, ease } from "./kit";

let _t = null;
export const T = () => {
  if (_t) return _t;
  const w = WIN(), s0 = w.swings.start, dS = w.dec4.start, end = w.dec4.end;
  const spacex = wAt("SpaceX", s0), tesla = wAt("Tesla", s0), so = wAt("so", s0), every = wAt("every", s0), day = wAt("day.", s0);
  const inOct = wAt("In", day), oct = wAt("October,", s0), tril = wAt("trillionaire", s0), again = wAt("again,", s0), d3 = wAt("3 days.", s0), d3e = wEndAt("3 days.", s0);
  const dec = wAt("December 4,", dS), both = wAt("both", dS), stocks = wAt("stocks", dS), fell = wAt("fell,", dS), fellE = wEndAt("fell,", dS);
  const lost = wAt("lost", dS), b36 = wAt("$36 billion", dS), in1 = wAt("in", b36), single = wAt("single", b36), day2 = wAt("day.", b36);
  return (_t = { s0, dS, end, spacex, tesla, so, every, day, inOct, oct, tril, again, d3, d3e, dec, both, stocks, fell, fellE, lost, b36, in1, single, day2 });
};

// ── the flip calendar: trading days of 2026 (weekdays computed, never typed) ─────────────────────────────────────────────────
// [month (0-based), day]; the riffle shows consecutive trading days, the last thumb-riffle skips through the weeks to DEC 4
export const PAGES = [
  [8, 21], [8, 22], [8, 23], [8, 24], [8, 25], [8, 28], [8, 29], [8, 30], [9, 1], [9, 2],
  [9, 5], [9, 6], [9, 7], [9, 8],
  [9, 20], [10, 3], [10, 17], [11, 1], [11, 2], [11, 3], [11, 4],
];
export const I_OCT5 = 10, I_OCT8 = 13, I_DEC4 = PAGES.length - 1;
export const FLIP_DUR = 13;          // frames a page takes over the rings (333° → ≤ 30°/f at its fastest)
let _fl = null;
/** FLIPS()[i] = the frame page i−1 starts to flip away (so page i shows from ≈ +3 f); FLIPS()[0] = −∞ */
export const FLIPS = () => {
  if (_fl) return _fl;
  const t = T(), F = [-1e9];
  const n1 = 8, a = t.so, b = t.day - 3;                       // "so it moves every day." — eight pages, one every ≈ 4 f
  for (let k = 0; k < n1; k++) F.push(Math.round(a + (k * (b - a)) / (n1 - 1)));
  F.push(t.inOct - 8);                                         // → OCT 2 (under "In October,")
  F.push(t.tril - 13);                                         // → OCT 5 (settled as "trillionaire" is said)
  F.push(t.again - 3);                                         // → OCT 6
  F.push(t.d3 - 10);                                           // → OCT 7 (the third day, in place before "3 days.")
  F.push(t.d3 + 8);                                            // → OCT 8 (the needle falls back under the mark)
  const r0 = t.d3e - 4, r1 = t.dec - 4;                        // the thumb riffle through the weeks → DEC 4 showing ON "December 4,"
  for (let k = 0; k < 7; k++) F.push(r0 + (k * (r1 - r0)) / 6);
  return (_fl = F);
};
/** the frame page i is first SEEN (the page before it has lifted clear) — the day's price lands on the dials here */
export const JUMP = (i) => FLIPS()[i] + 3;

// ── the needles (−1 … +1 across each dial's arc; no numbers anywhere — LOWER … HIGHER) ─────────────────────────────────────────
const VS = [0.05, 0.30, -0.15, 0.22, -0.30, 0.10, 0.36, -0.05, 0.28, 0.42, 0.62, 0.74, 0.60, 0.36, 0.10, 0.30, -0.05, 0.22, 0.34, 0.40, -0.42];
const VT = [-0.10, 0.25, 0.40, -0.20, 0.15, -0.35, 0.05, 0.30, -0.15, 0.20, 0.45, 0.30, 0.50, 0.10, -0.25, 0.20, 0.35, -0.10, 0.25, 0.30, -0.18];
// TOTAL: 0 = the engraved $1 TRILLION mark. Above it ONLY on OCT 5, 6 and 7 (Fortune, Oct 9: regained Monday, $1.05 trillion Tuesday,
// under it again by Thursday); highest on OCT 6.
const VTOT = [-0.30, -0.20, -0.34, -0.24, -0.40, -0.28, -0.16, -0.30, -0.19, -0.10, 0.12, 0.21, 0.11, -0.15, -0.30, -0.22, -0.36, -0.26, -0.20, -0.17, -0.40];
/** the December 4 fall (wind-up on "both", the swing through "stocks", settled as "fell," is said) */
export const FALL = () => { const t = T(); return [t.both - 2, t.stocks + 7]; };
const walk = (f, arr, per, damp, lag = 0) => {
  let v = arr[0];
  const last = arr.length - 1;
  for (let i = 1; i < last; i++) v += (arr[i] - arr[i - 1]) * spring(f, JUMP(i) + lag, per, damp);
  const [a, b] = FALL();
  v += (arr[last] - arr[last - 1]) * anticipate(f, a + lag, b + lag, 0.1, 0.14);
  return v;
};
// the quiver after every jump (a second, faster mode of the needle) and the tiny idle life between them
const quiver = (f, amp, lag = 0) => {
  let q = 0;
  for (let i = 1; i < PAGES.length - 1; i++) q += wobble(f, JUMP(i) + lag, amp * (i % 2 ? 1 : -1), 5.3, 0.3);
  q += wobble(f, FALL()[1] + lag, -amp * 1.6, 5.3, 0.2);
  return q;
};
export const needleS = (f) => walk(f, VS, 9, 0.24) + quiver(f, 0.035) + 0.006 * breathe(f * 2.3, 1);
export const needleT = (f) => walk(f, VT, 8, 0.27, 1) + quiver(f, 0.04, 1) + 0.006 * breathe(f * 2.3, 2);
export const needleTot = (f) => {
  const t = T();
  let v = VTOT[0];
  const last = VTOT.length - 1;
  // heavier, slower movement (a bigger instrument); the OCT 5 crossing is timed to LAND on "trillionaire"
  for (let i = 1; i < last; i++) v += (VTOT[i] - VTOT[i - 1]) * spring(f, i === I_OCT5 ? t.tril - 7 : JUMP(i) + 2, 13, 0.2);
  const [a, b] = FALL();
  v += (VTOT[last] - VTOT[last - 1]) * anticipate(f, a + 3, b + 4, 0.08, 0.1);
  return v + 0.004 * breathe(f * 1.9, 3);
};
/** the lamp behind the $1 TRILLION mark: lit while the needle is above it (eased, never a pop) */
export const lampOn = (f) => { const t = T(); return ease(f, t.tril - 4, t.tril + 5) * (1 - ease(f, JUMP(I_OCT8) + 5, JUMP(I_OCT8) + 13)); };
/** the platform's dip (m): a hair with every jump, a clear dip and rebound on the fall */
export const dip = (f, k = 0) => {
  let d = 0;
  for (let i = 1; i < PAGES.length - 1; i++) d += wobble(f, JUMP(i) + k, 0.0011 * (((i + k) % 2) ? 1 : -1), 7, 0.24);
  d += wobble(f, FALL()[1] - 4 + k, 0.0032, 9, 0.16);
  return d;
};
/** 0…1 pulses that shake the loose top sheets (one per jump) */
export const tremble = (f, k = 0) => {
  let d = 0;
  for (let i = 1; i < PAGES.length - 1; i++) d += wobble(f, JUMP(i) + k, (i % 2 ? 1 : -1), 6, 0.3);
  d += wobble(f, FALL()[1] - 3 + k, 2.2, 6.5, 0.2);
  return d;
};

// ── the three-day tally and the hinged plates ───────────────────────────────────────────────────────────────────────────────
export const TALLY_DUR = 12;                              // a tile turns its 180° in 12 f (≤ 28.2°/f at its fastest)
export const TALLY = () => { const t = T(); return [t.tril - 2, t.again - 1, t.d3 - 11]; };   // each tile starts here; the third reads "3" ON "3 days."
/** a tile's turn 0…1 (eased), with a small knock back off its stop as it lands (never through it) */
export const shutter = (f, a) => ease(f, a, a + TALLY_DUR) - Math.abs(wobble(f, a + TALLY_DUR - 1, 0.03, 7, 0.3));
/** ★ integrator: the three day tiles turn back to their blanks, one after another, once the calendar has left October (so OCT 5 · 6 · 7 do
 *  not stand beside DECEMBER 4) — the same 12-f turn, eased, 3 f apart, as TRILLIONAIRE AGAIN drops back */
export const tallyBack = (f, i) => { const a = AGAIN_DOWN() + 2 + 3 * i; return ease(f, a, a + TALLY_DUR); };
export const AGAIN = () => T().tril - 2;                 // TRILLIONAIRE AGAIN starts up here; upright by "trillionaire", quivering to "again,"
export const FLAG_DUR = 12;                               // 180° in 12 f (≤ 28.2°/f)
export const FLAGS = () => { const t = T(); return [t.fell - TALLY_DUR, t.fell - TALLY_DUR + 2]; };   // ★ upgrade: each tile knocks home ON "fell," (+0 / +2 f)   // the DAY CHANGE tiles turn to ABOUT −5 % / ABOUT −3 % as "fell," is said
/** TRILLIONAIRE AGAIN drops back onto its arms on OCT 8 (the needle is under the mark again) */
export const AGAIN_DOWN = () => JUMP(I_OCT8) + 4;
// MORE THAN $36 BILLION is a DROP LEAF: its lower leaf is folded up over the upper one (both faces hidden) and latched; the latch flips
// back, a leaf spring starts it, and it swings out and down through 180° as a pendulum on a friction hinge and knocks home on its stops.
const leafSim = (t) => {
  let th = Math.PI - 0.006, om = -0.04; const k = 0.065, n = Math.round(t * 8), dt = 1 / 8;     // θ from hanging (0) to folded up (π)
  for (let i = 0; i < n; i++) { om += -k * Math.sin(th) * dt; om *= 0.9995; th += om * dt; if (th < 0) { th = -th; om = -om * 0.16; if (Math.abs(om) < 0.004) { th = 0; om = 0; break; } } }
  return th;
};
let _f36 = null;
/** frames from the release to the first knock */
export const FALL36 = () => (_f36 ??= (() => { let t = 1; while (leafSim(t + 1) < leafSim(t) && t < 60) t++; return t; })());
export const PLATE36 = () => T().b36 - FALL36();          // released here, so that it knocks home ON "$36 billion"
export const plate36 = (f) => { const t = f - PLATE36(); return t <= 0 ? Math.PI : leafSim(t); };

// ── the day candle ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const BURN = () => { const t = T(); return [t.in1 - 8, t.day2 + 1]; };   // the whole day in one go: "in a single" … burnt down as "day." is said
/** 0 (OPEN, full height) … 1 (CLOSE): smootherstep through the burn */
export const burn = (f) => { const [a, b] = BURN(); return ease(f, a, b); };
/** the flame: 1 alive; gutters (sinks, flutters) on "day." and is out, a smoke wisp rising, before the cut */
export const GUTTER = () => { const t = T(); return [t.day2, t.day2 + 6]; };
export const flameK = (f) => { const [a, b] = GUTTER(); return 1 - ease(f, a, b); };
