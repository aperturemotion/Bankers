// @ts-nocheck
// ★ V49 HOOK v3 "THE CASH FLOOD" (Timur's pick, 2026-12-26): places, times and moves (plain maths, no three.js).
//   Release night in the carved theater. AVENGERS: DOOMSDAY burns on the screen, a film leader counts the six days 6 … 1 while the takings race to $1,000,000,000; with every
//   number something behind the cloth pushes harder. On "billion" the screen bursts and $100 bills flood out over the cheering audience; on "six days" the lights go out.
//   When they come back the theater is empty: one cent on the rail (a51_lay: camIn, CENT, untouched).
import { TM, BLACK, IN0, camIn, dark, sst, sm, cl, rnd, cruise } from "./a51_lay";
import { HL } from "./a49_lay";
export { TM, BLACK, IN0, dark, sst, sm, cl, rnd, HL };
const D2 = Math.PI / 180;
// ── the count: 6 5 4 3 2 1, the billion, a held breath, the burst ─────────────────────────────────────────────────────────────────
export const FULL = TM.billion - 3, STEP = (FULL - TM.a) / 6, BURST = TM.billion + 4;   // the counter is full on the first sound of "billion"; the cloth goes on its middle
export const CNT = Array.from({ length: 6 }, (_, i) => ({ n: 6 - i, at: TM.a + i * STEP }));
export const countAt = (f) => { const i = Math.max(0, Math.min(5, Math.floor((f - TM.a) / STEP + 1e-6))); return { n: 6 - i, t: cl((f - TM.a) / STEP - i), i }; };
/** dollars taken: starts high enough to be read, runs through the six days, exactly 1,000,000,000 from FULL on */
export const takings = (f) => { if (f >= FULL) return 1e9; const t = cl((f - TM.a) / (FULL - TM.a)); return Math.min(1e9 - 1, 168.4e6 + (1e9 - 168.4e6) * (0.62 * t + 0.38 * t * t)); };
// ── the cloth ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const S = HL.screen, RC = [0.35, S.y + 0.25];            // where it gives
/** how far the cloth stands out in the middle (m): a jolt with every number, a last strain, then the burst */
export const push = (f) => { let b = 0.10; const st = [0.20, 0.25, 0.32, 0.40, 0.48, 0.56]; CNT.forEach((c, i) => { const t = f - c.at; if (t > 0) b += st[i] * (1 - Math.exp(-t / 2.4) * Math.cos(t * 0.72)); }); return b + 0.95 * Math.pow(cl((f - FULL) / (BURST - FULL)), 1.6); };
/** radius of the rip (0 … 1.2 of the way to the frame) */
export const ripR = (f) => (f < BURST - 1 ? 0 : 1.25 * (1 - Math.exp(-(f - BURST + 1) / 4.2)));
/** light from behind that finds the seams */
export const leak = (f) => 0.06 + 0.5 * Math.pow(cl((f - TM.a) / (BURST - TM.a)), 1.8) + 0.10 * CNT.reduce((a, c) => a + (f >= c.at ? Math.exp(-(f - c.at) / 3) : 0), 0);
export const blast = (f) => (f < BURST - 1 ? 0 : 0.55 + 0.75 * Math.exp(-(f - BURST + 1) / 7));   // the light behind the torn screen
// ── the camera: over the heads in the middle of the hall, one slow push toward the screen ────────────────────────────────────────────────
export const camFlood = (f) => {
  const u = cruise(f, TM.a - 14, IN0 + 14, 22, 22), pos = [0.10 * (1 - u), 1.55 + 0.30 * u, -13.0 - 2.7 * u], pitch = (-0.6 + 0.2 * u) * D2, D = 10;
  return { pos, target: [pos[0] * 0.4, pos[1] + D * Math.sin(pitch), pos[2] - D * Math.cos(pitch)], fov: 52 };
};
const DR = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const camHook = (f) => (f <= IN0 ? camFlood(f) : camIn(f));
export const SHOTS3 = () => { const L = []; for (let f = TM.a; f <= TM.e + 9; f++) { const c = camHook(f), d = DR(f); L.push({ a: f - 1, b: f, raw: true, pos: [c.pos[0] - d[0], c.pos[1] - d[1], c.pos[2] - d[2]], target: c.target, fov: c.fov }); } return L; };
// ── the bills ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const BILL = { w: 0.250, h: 0.1058 }, NB = 6200;          // a touch over life size, so that they read as hundreds from the seats
const heads = (z) => HL.floorY(z) + 2.12;
export const BILLS = Array.from({ length: NB }, (_, i) => {
  const q = (k) => rnd(i * 3.17 + k * 11.3), first = i < NB * 0.3, near = i % 9 === 0;
  const t0 = first ? BURST - 0.5 + 5 * q(1) : BURST + 3 + (IN0 - BURST - 8) * Math.pow(q(1), 0.85), a = q(2) * 6.283, r = Math.sqrt(q(3));
  // where it would cross the lens's plane: most of them wide, some close to the lens
  const X = near ? (q(4) - 0.5) * 3.4 : (q(4) - 0.5) * 8.6 + (q(14) - 0.5) * 3, Y = near ? 1.75 + 1.9 * q(5) : 0.55 + 5.2 * Math.pow(q(5), 1.25);
  return { t0, a, r, X, Y, v: first ? 27 + 13 * q(6) : 19 + 13 * q(6), vi: 5.5 + 3.8 * q(7), k: 1.35 + 0.5 * q(8), up: 0.5 + 3.4 * q(9), ph: q(10) * 6.283, w: 5 + 9 * q(11), ax: [q(12) - 0.5, q(13) - 0.5, q(15) - 0.5], s: 0.92 + 0.16 * q(16), cl: 0.55 * q(17), b: (q(18) - 0.5) * 2, near };
});
/** centre of bill o at frame f (null before it is out) */
export const billAt = (o, f) => {
  const t = (f - o.t0) / 30; if (t <= 0) return null; const e = (1 - Math.exp(-o.k * t)) / o.k, d = o.vi * t + (o.v - o.vi) * e, z = -38.35 + d, D = 23.2, p = d / D;
  const R0 = Math.min(1, ripR(f)), x0 = RC[0] + o.r * R0 * 4.6 * Math.cos(o.a), y0 = RC[1] + o.r * R0 * 2.7 * Math.sin(o.a);
  const sp = 1 - Math.exp(-2.2 * p), turb = Math.min(1, t / 0.7);
  let x = x0 + (o.X - x0) * (0.32 * sp + 0.68 * p) + turb * (0.34 * Math.sin(t * 2.3 + o.ph) + 0.16 * Math.sin(t * 5.1 + o.ph * 2.3)), y = y0 + (o.Y - y0) * p + o.up * t * Math.exp(-1.1 * t) - 0.42 * t * t * 0.5 + turb * (0.26 * Math.sin(t * 2.9 + o.ph * 1.7) + 0.12 * Math.sin(t * 6.3 + o.ph));
  const lo = heads(Math.min(z, -13)) + o.cl, g = 0.30, u = (y - lo) / g; y = lo + g * (u > 12 ? u : Math.log(1 + Math.exp(u)));        // never into the audience: they ride over the raised hands
  return { x, y, z, t };
};
