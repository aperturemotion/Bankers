// @ts-nocheck
// ★ V48 builder B — the store's one clock and one layout (both stations stand in the same store, origin x = 1000). Every frame from wAt / WIN.
import { WIN, wAt } from "./windows";
import { clamp01 } from "./kit";
export const O = [1000, 0, 0];
export const BT = 0.862;                                   // the belt's top
export const PX = 0.53, PITCH = 0.124;                     // the two receipt printers' middle, and their spacing
export const PTOP = 0.982, PZ = 0.03;                      // the printers' top (paper slot) and the slot's z
export const UNIT = 0.0246;                                // ★ ONE SCALE: metres of paper per percent, both receipts
export const PW = 0.104;                                   // 4-inch (104 mm) receipt paper
let _t = null;
export const TB = () => {
  if (_t) return _t;
  const A = WIN().aisle, C = WIN().checkout, la = A.end - A.start, lc = C.end - C.start;
  const xmas = wAt("christmas", A.start), n13 = wAt("13", A.start), from = wAt("from", C.start), nov2 = wAt("november,", from), p91 = wAt("9.1%,", C.start), all = wAt("overall", C.start), p37 = wAt("3.7%.", C.start);
  // the 13 things land from "Christmas" to just after "13" (the sign turns on "13"; the last one settles before "categories")
  const l0 = xmas + 1, l1 = n13 + Math.round(0.35 * (wAt("categories", n13) - n13));
  return (_t = { A, C, la, lc, xmas, n13, from, nov2, p91, all, p37, land: Array.from({ length: 13 }, (_, i) => Math.round(l0 + ((l1 - l0) * i) / 12)), belt0: A.start, belt1: C.start + 0.12 * lc });
};
// the belt runs at one even speed from the first frame and eases to a stop as the basket reaches the scanner
const X0 = -0.99, X1 = -0.17;
export const basketX = (f) => {
  const { belt0: a, belt1: b } = TB(), n = b - a, s = 26, v = (X1 - X0) / (n - s / 2), t = Math.min(f, b) - a;   // s = stopping frames
  if (t <= n - s) return X0 + v * t;
  const q = t - (n - s); return X0 + v * (n - s) + v * (q - (q * q) / (2 * s));
};
// how much paper is out (m). A thermal head feeds at a steady rate: header first, then a wait for the total, then the rest.
const lin = (f, a, b) => { const t = clamp01((f - a) / Math.max(1, b - a)); return t; };
const HEAD = 0.0341;                                        // both print NOV 2025 / TO NOV 2026 together, at the same speed
export const L91 = 9.1 * UNIT, L37 = 3.7 * UNIT;
export const feeds = (f) => {
  const { from, nov2, p91, all, p37 } = TB(), v0 = from + 0.35 * (nov2 - from), v = L91 / (p91 + 1 - v0);
  const a = L91 * lin(f, v0, p91 + 1), h = Math.min(HEAD, v * Math.max(0, f - v0));
  const s0 = all + 0.35 * (p37 - all), b = h + (L37 - HEAD) * lin(f, s0, p37 + 1);
  return [a, b];
};
