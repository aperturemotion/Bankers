// @ts-nocheck
// ★ V49 builder B — THE STREET ON PAPER (plain data and maths, no three.js scene): where everything stands, the ticket strip's road through the
//   air, how much of it has been printed at a frame, and the camera. Local metres: the alley runs away from the lens along −z, its house fronts
//   are the planes x = ±HW, the strip crosses it from the kiosk on the left to the dark doorway on the right, at z ≈ 0.
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
export const O = [1000, 0, 0], HW = 2.1;
export const W0 = () => WIN().street;
export const AT = () => { const s = W0().start; return { s, e: W0().end, big: wAt("$1.08 billion", s), of: wAt("of", wAt("$1.08 billion", s)), ww: wAt("worldwide.", s) }; };
export const DOOR = { x: HW, z0: -1.5, z1: 0.42, h: 2.36 };
export const KIOSK = { x: -1.82, z: 0, w: 0.46, d: 0.52, h: 1.62 };      // w along x (its depth), d along z (its width); it faces +x
export const SLOT = { x: -1.53, y: 1.03 };
// ── the strip's road ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const STRIP_H = 0.28, PANEL = 0.46, HERO = 4, YTOP = 1.63, R = 0.17;
const LA = YTOP - R - SLOT.y, X0 = SLOT.x + R, LARC = (R * Math.PI) / 2;
const sm = (t) => { const x = Math.max(0, Math.min(1, t)); return x * x * x * (x * (x * 6 - 15) + 10); };
/** the strip's line over the street at x: y, z and how far it has turned to face the lens (0 lying flat … 1 standing) */
const road = (x) => { const u = x - X0; return { y: YTOP + 0.018 * Math.sin(u * 1.9 - 0.6) * sm(u / 0.9), z: -0.05 * Math.sin((u - 1.3) * 1.55) * sm(u / 0.8) - 0.10 * sm((x - 1.5) / 1.4), tw: sm((u + 0.03) / 0.86) }; };
const XS = [], LS = []; (() => { let L = 0, p = null; for (let i = 0; i <= 1400; i++) { const x = X0 + (i / 1400) * 5.6, r = road(x); if (p) L += Math.hypot(x - p.x, r.y - p.y, r.z - p.z); p = { x, ...r }; XS.push(x); LS.push(L); } })();
const xOfL = (L) => { let lo = 0, hi = LS.length - 1; if (L <= 0) return X0; if (L >= LS[hi]) return XS[hi] + L - LS[hi]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (LS[m] < L) lo = m; else hi = m; } return XS[lo] + ((XS[hi] - XS[lo]) * (L - LS[lo])) / (LS[hi] - LS[lo]); };
const lOfX = (x) => { const i = Math.max(0, Math.min(LS.length - 2, Math.floor(((x - X0) / 5.6) * 1400))); return LS[i] + ((LS[i + 1] - LS[i]) * (x - XS[i])) / (XS[i + 1] - XS[i]); };
export const S_FLAT = LA + LARC, sOfX = (x) => S_FLAT + (x < X0 ? x - X0 : lOfX(x));
/** the centre line at length s from the slot: { p, tw } */
export const lineAt = (s) => {
  if (s <= LA) return { p: [SLOT.x, SLOT.y + s, 0], tw: 0 };
  if (s <= S_FLAT) { const a = (s - LA) / R; return { p: [SLOT.x + R - R * Math.cos(a), SLOT.y + LA + R * Math.sin(a), 0], tw: 0 }; }
  const x = xOfL(s - S_FLAT), r = road(x); return { p: [x, r.y, r.z], tw: r.tw };
};
// ── the camera: one glide from the kiosk, across the mouth of the alley, into the dark doorway ─────────────────────────────────────────
const aim = (x, y, z, yaw, pitch, d, fov = 50) => { const a = (yaw * Math.PI) / 180, b = (pitch * Math.PI) / 180; return { pos: [O[0] + x, y, O[2] + z], target: [O[0] + x + d * Math.sin(a) * Math.cos(b), y + d * Math.sin(b), O[2] + z - d * Math.cos(a) * Math.cos(b)], fov }; };
export const KEYS = () => [
  aim(-1.33, 1.36, 1.56, -7.6, 3.4, 1.8), aim(-0.80, 1.35, 1.37, -4.0, 4.4, 1.9), aim(-0.10, 1.34, 1.05, 1.5, 4.8, 2.1), aim(0.42, 1.34, 0.99, 11, 4.8, 2.7), aim(1.16, 1.36, 0.96, 37, 4.2, 3.2), aim(1.24, 1.36, 0.92, 40, 4.1, 3.2),
];
let _s = null; export const shots = () => (_s ??= (() => { const { s, e } = AT(); return glide(KEYS(), { a: s, e: e + 8, v0: 6, ramp: [0.10, 0.12] }); })());
const DR = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
/** the camera as seen, local */
export const camAt = (f) => { const S = shots(), k = S[Math.max(0, Math.min(S.length - 1, Math.round(f) - S[0].b))], d = DR(k.b); return { pos: [k.pos[0] + d[0] - O[0], k.pos[1] + d[1], k.pos[2] + d[2] - O[2]], target: [k.target[0] - O[0], k.target[1], k.target[2] - O[2]], fov: k.fov }; };
/** where the middle of the frame meets the strip's plane */
export const midX = (f) => { const k = camAt(f), t = k.pos[2] / (k.pos[2] - k.target[2]); return k.pos[0] + (k.target[0] - k.pos[0]) * t; };
// ── the printing: paper out of the slot at frame f ───────────────────────────────────────────────────────────────────────────────────
//   it shoots out, then runs a little faster than the lens so the panels slide by, and the hero panel comes to rest in the middle of the frame ON
//   "$1.08 billion"; it stays there while the street streams past, then races ahead into the doorway.
export const heroX = (f) => {
  const { big, e } = AT(), fh = big + 1, t = fh - f, hold = big + Math.round((e - big) * 0.44);
  let rel; if (t >= 0) { rel = -(0.0135 * t * t) / (t + 12); const q = Math.max(0, t - 60); rel -= 0.0013 * q * q; } else { const q = Math.max(0, f - hold); rel = 0.0006 * -t + 0.00034 * q * q; }
  return midX(f) + rel;
};
export const paperAt = (f) => { const x = heroX(f), s = x > X0 ? sOfX(x) : S_FLAT + (x - X0); return s + (HERO + 0.5) * PANEL; };
/** local point → frame px */
export const px = (p, f) => { const k = camAt(f), sub = (a, b) => a.map((v, i) => v - b[i]), n = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); }, cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const fw = n(sub(k.target, k.pos)), r = n(cr(fw, [0, 1, 0])), u = cr(r, fw), q = sub(p, k.pos), z = dt(q, fw), F = 960 / Math.tan((k.fov * Math.PI) / 360); return [540 + (F * dt(q, r)) / z, 960 - (F * dt(q, u)) / z, z]; };
