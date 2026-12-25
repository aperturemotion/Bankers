// @ts-nocheck
// ★ V49 HOOK v2 "THE GIANT PENNY" (Timur's pick, 2026-12-25): places, times and moves (plain maths, no three.js).
//   Theater front z = 0 looking +z, the street is z > 5.2 (level FR.street). A penny 7.8 m tall rolls out beside the premiere toward the lens, swings round in
//   front of us until its face shuts out the lit title and the billion, wobbles, almost falls, holds, and drops on "six days". Black. Then the same face,
//   tiny: one cent spinning on the rail of an empty theater.
import { wAt, WIN } from "./windows";
import { FR, sst, sm, cl, rnd, COIN, COIN_AT, HL, CAM_END, TM as T0 } from "./a49_lay";
export { sst, sm, cl, rnd };
export const TM = { ...T0, doomsday: wAt("doomsday", 0) }, G = { R: 3.9, T: 0.31, y0: FR.street };   // radius, half thickness
export const G_END = { x: 0.55, z: 17.3 };   // where it stops
const D2 = Math.PI / 180, F0 = -12, F1 = 140, SUB = 6;
export const HOLD = TM.six - 5, BLACK = [TM.it - 15, TM.it - 9], IN0 = TM.it - 8;   // it hangs over us until HOLD; the frame is black by BLACK[1]; the hall is there from IN0
// the roof sign: two rows of channel letters and the bulb counter under them
export const SG = { z: -0.6, w: 13.6, av: 23.55, dd: 21.05, em: 2.36, ct: { y: 18.75, h: 1.62 }, y0: 18.2, y1: 25.4 };
// ── speed (m/s), heading (degrees from +x toward +z), lean (radians, + = the top comes toward the lens) ─────────────────────────────────
export const speed = (f) => 6.3 * (1 - sst(f, TM.dollars - 8, HOLD + 1)) + 0.04 * (1 - sst(f, HOLD - 4, HOLD));
export const heading = (f) => 107 + 64 * sst(f, 16, TM.inn + 2);                         // almost straight at us, then swings across and shows its whole face
const leanRoll = (f) => -8 * (1 - sst(f, TM.dollars - 4, TM.inn + 3));                       // into its curve while it still runs
const wob = (f) => {                                                                    // the wobble: toward us (gasp), away, and toward us again, where it hangs
  const a = TM.dollars - 2, u = f - a; if (u <= 0) return 0; const n = Math.max(8, HOLD - a), x = cl(u / n);
  return (4.6 + 3.4 * x) * Math.sin(x * Math.PI * 2.5) * sst(u, 0, 5);
};
export const TAB = (() => {
  const n = (F1 - F0) * SUB + 1, mk = () => new Float64Array(n), x = mk(), z = mk(), roll = mk(), th = mk(), hd = mk(), dt = 1 / 30 / SUB, K = 1.62;   // K: time runs a little faster in the fall
  let X = 0, Z = 0, S = 0, a = null, w = 0; const thF = (f) => (leanRoll(f) + wob(f)) * D2;
  for (let i = 0; i < n; i++) { const f = F0 + i / SUB, v = speed(f), h = heading(f) * D2; if (i) { X += v * Math.cos(h) * dt; Z += v * Math.sin(h) * dt; S += v * dt; } x[i] = X; z[i] = Z; roll[i] = S / G.R; hd[i] = h;
    if (f < HOLD) th[i] = thF(f); else { if (a == null) { a = thF(HOLD); w = 0.02; } th[i] = a; w += ((4 * 9.81) / (5 * G.R)) * Math.sin(a) * dt * K * K; a = Math.min(88 * D2, a + w * dt); } }
  const X1 = x[n - 1], Z1 = z[n - 1], S1 = roll[Math.round((HOLD - F0) * SUB)]; for (let i = 0; i < n; i++) { x[i] += G_END.x - X1; z[i] += G_END.z - Z1; roll[i] -= S1; }
  return { x, z, roll, th, hd, n };
})();
const pick = (A, f) => { const u = Math.max(0, Math.min(TAB.n - 1.001, (f - F0) * SUB)), i = Math.floor(u), t = u - i; return A[i] * (1 - t) + A[i + 1] * t; };
/** contact point, heading, lean, roll (radians; roll 0 = ONE CENT upright) */
export const giant = (f) => ({ x: pick(TAB.x, f), z: pick(TAB.z, f), h: pick(TAB.hd, f), th: pick(TAB.th, f), roll: pick(TAB.roll, f) });
/** metres rolled since the first picture */
export const track = (f) => (pick(TAB.roll, f) - pick(TAB.roll, 0)) * G.R;
/** dollars on the roof counter: exactly 1,000,000,000 from the word "billion" on */
export const counter2 = (f) => { if (f >= TM.billion) return 1e9; const v0 = 412.6e6, t = cl((f - TM.a) / (TM.billion - TM.a)); return Math.min(1e9 - 1, v0 + (1e9 - v0) * (0.72 * t + 0.28 * t * t * t)); };
/** the street's lights: they dip and flare as the ground shakes (soft) */
export const lampK = (f) => 1 - 0.16 * sst(f, 4, 30) * (0.5 + 0.5 * Math.sin(f * 0.62) * Math.sin(f * 0.237 + 1));

// ── the lamp post it bowls over: from the frame the disc's far side touches it, it falls ahead of the coin ─────────────────────────────────
export const LAMP = { x: 4.35, z: 15.5, H: 4.3 };
export const lampFall = (() => { const T = []; let a = 0, w = 0, hit = null; for (let f = 0; f <= F1; f++) { const q = giant(f), nx = Math.sin(q.h), nz = -Math.cos(q.h), dx = LAMP.x - q.x, dz = LAMP.z - q.z, side = dx * nx + dz * nz, along = Math.abs(dx * Math.cos(q.h) + dz * Math.sin(q.h)); if (hit == null && f > 4 && along < 3.7 && side > -0.75) hit = f; if (hit != null) { w += (1.5 * 9.81 / LAMP.H) * Math.sin(Math.max(0.12, a)) / 900 + (f - hit < 5 ? 0.007 : 0); a = Math.min(1.53, a + w); } T.push(a); } return { hit, a: (f) => T[Math.max(0, Math.min(F1, Math.round(f)))], dir: (() => { const q = giant(hit ?? 0); return Math.atan2(Math.cos(q.h), -Math.sin(q.h)); })() }; })();

// ── the camera ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
//   A: low in the street, one slow push that lifts its eyes as the penny comes over us. B: the match: the same face filling the frame, then the camera backs
//   away, the empty theater opens around one cent, and it settles where the scene has always ended.
const DR = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];   // kit's idle drift, taken out again: these paths are exact
export const camAt = (f) => {
  const u = sst(f, -16, TM.inn + 6), q = sst(f, TM.billion - 4, TM.six + 4), w = sst(f, TM.dollars - 22, TM.six + 6);
  const pos = [11.2 - 10.3 * u, 1.08 + 0.16 * u, 28.8 - 1.0 * u - 2.9 * q], pitch = (18.0 + 7.0 * w) * D2, yaw = (-16.6 + 15.4 * u) * D2, D = 10;
  return { pos, target: [pos[0] + D * Math.sin(yaw) * Math.cos(pitch), pos[1] + D * Math.sin(pitch), pos[2] - D * Math.cos(yaw) * Math.cos(pitch)], fov: 60 };
};
/** 0…1 with a level cruise: the speed swells over n1 frames, holds, and dies over n2 (no peak, no kink) */
export const cruise = (f, a, b, n1, n2) => { const L = b - a, V = 1 / (L - (n1 + n2) / 2), t = Math.max(0, Math.min(L, f - a)), R = (x, n) => x / 2 - (n / (2 * Math.PI)) * Math.sin((Math.PI * x) / n); return t < n1 ? V * R(t, n1) : t < L - n2 ? V * (t - n1 / 2) : 1 - V * R(L - t, n2); };
const CC = COIN_AT[1] + COIN.R;   // the penny's centre
export const camIn = (f) => {   // a dolly-zoom: the hall rushes open round the penny while the penny shrinks to its true size
  const u = cruise(f, IN0 + 1, TM.profit + 5, 15, 20), v = sst(f, TM.cent + 3, TM.e + 4), s0 = 0.06, s1 = 0.128, lg = (p, q, t) => Math.exp(Math.log(p) + (Math.log(q) - Math.log(p)) * t);
  const s = lg(s0, s1, u) * Math.pow((CAM_END.s2 + 0.001) / s1, v), h = lg(Math.tan(8.1 * D2), Math.tan(30 * D2), u) * Math.pow(Math.tan(20 * D2) / Math.tan(30 * D2), v);   // h: half picture height per metre of distance
  const y = CC + (COIN_AT[1] + 0.0215 - CC) * u + (CAM_END.y - COIN_AT[1] - 0.0215) * v, x = 0.0004 + 0.0041 * u - 0.0085 * v, pitch = (3.0 * u - 6.35 * v) * D2, D = 2.9 * s;
  return { pos: [x, y, COIN_AT[2] + s], target: [x, y + D * Math.sin(pitch), COIN_AT[2] + s - D * Math.cos(pitch)], fov: (2 * Math.atan(h)) / D2 };
};
/** the little penny starts with its ONE CENT side square to the lens (as the giant fell on us), time picks up, it spins on and is edge-on in the last picture */
export const CENT = (() => { const a = TM.it - 8, w = (x) => 0.02 + 0.98 * sst(x, TM.it + 1, TM.it + 24) * (1 - 0.14 * sst(x, TM.cent, TM.e)); let s = 0; for (let f = a; f < TM.e; f++) s += w(f + 0.5); const k = (2.5 * Math.PI * 2 - 1.5 * Math.PI * 2 + Math.PI * 2 + Math.PI / 2) / s; return { f0: a, rate: (x) => k * w(x), end: TM.e, endPsi: Math.PI / 2 }; })();
export const SHOTS2 = () => { const L = []; for (let f = TM.a; f <= TM.e + 9; f++) { const c = f <= IN0 ? camAt(f) : camIn(f), d = DR(f); L.push({ a: f - 1, b: f, raw: true, pos: [c.pos[0] - d[0], c.pos[1] - d[1], c.pos[2] - d[2]], target: c.target, fov: c.fov }); } return L; };
/** 0…1 darkness: the penny's shadow closes over the lens; then light comes up on one cent */
export const dark = (f) => (f <= IN0 ? sst(f, BLACK[0] - 3, BLACK[1]) : 1 - sst(f, IN0 + 1, TM.it + 3));
