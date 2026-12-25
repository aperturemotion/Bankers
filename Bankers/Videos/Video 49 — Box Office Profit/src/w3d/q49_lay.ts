// @ts-nocheck
// ★★ FROZEN COPY for the LAST SCENE only (Timur 2026-12-25: "no matter what, we need to keep the last scene. It's awesome"). Never edit; the hook uses the a49_ files.
// ★ V49 builder A — THE HOOK: places, times and moves (plain data and maths, no three.js; shared by the scene, the camera and the offline checks).
//   Metres; the theater's front wall is z = 0 and looks toward +z (the street, where the camera comes from); the hall lies behind it, −z.
import { wAt, WIN } from "./windows";
import { glide } from "./cameq_glide";
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const cl = (v) => Math.max(0, Math.min(1, v));
export const sm = (t) => { const x = cl(t); return x * x * (3 - 2 * x); };
export const sst = (f, a, b) => sm((f - a) / Math.max(1e-6, b - a));

const H = WIN().hook;
export const TM = (() => { const made = wAt("made", H.start), six = wAt("six", made), it = wAt("it", six); return { a: H.start, e: H.end, made, billion: wAt("billion", made), dollars: wAt("dollars", made), inn: wAt("in", made), six, days: wAt("days.", six), it, cent: wAt("cent", it), profit: wAt("profit.", it) }; })();
// three shakes on "made", "dollars", "in", each harder; then the counter stops on "six"
export const SHAKES = [{ at: TM.made, k: 0.42 }, { at: TM.dollars, k: 0.7 }, { at: TM.inn, k: 1 }];

// ── the front ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const FR = { halfW: 5.3, signZ: 3.0, soffit: 4.74, door: { w: 1.4, h: 3.1, z: -0.5, t: 0.06 }, wallBack: -0.78, street: -0.14, curb: 5.2 };
export const MQ = { title: { y0: 5.02, y1: 7.2, w: 6.1 }, ctr: { y: 4.27, h: 0.92, w: 5.3 }, days: { y: 3.31, h: 0.84, w: 3.42 } };

// ── the hall ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const HL = { halfW: 11.5, back: -0.78, rail: { z: -4.6, top: 1.02, w: 0.092, near: 0.062 }, screen: { z: -38, y: 3.05, w: 11.6, h: 6.7 }, stageZ: -34.6, port: [-0.9, 3.72, -0.76], ceil: 13.2,
  floorY: (z) => (z > -5.35 ? 0 : -0.6 - 0.06 * (-z - 6.2)) };
export const COIN = { R: 0.009525, T: 0.00152 };
export const COIN_AT = [0, HL.rail.top, HL.rail.z];   // the contact point's home on the rail

// ── the door leaves: opening angle (radians, outward) at frame f, and how much light gets out ─────────────────────────────────
export const doorA = (f) => {
  let a = 0.0035;   // the hairline gap of an old pair of doors
  for (const s of SHAKES) { const t = f - s.at; if (t >= 0 && t < 26) a += s.k * 0.062 * Math.exp(-t / 5.2) * Math.abs(Math.sin((Math.PI * (t + 0.55)) / (3.6 - 0.5 * s.k))); }
  if (f > TM.days + 8 && f <= TM.it) a += 0.02 * Math.pow(cl((f - TM.days - 8) / (TM.it - TM.days - 8)), 2.2);   // the pressure builds behind them
  const t = f - TM.it + 1;
  if (t > 0) { const w = 1.86, o = 1 - Math.exp(-t / 2.1) * Math.cos(t / 3.4); a = 0.0235 + w * Math.min(1.02, Math.max(0, o)); }
  return a;
};
export const doorJolt = (f) => { let v = 0; for (const s of SHAKES) { const t = f - s.at; if (t >= 0 && t < 22) v += s.k * Math.exp(-t / 4.4) * Math.sin((Math.PI * (t + 0.6)) / 1.9); } return v; };
/** 0…1: the golden light behind the doors (rises a step with every shake, swells before "It", floods out, then it is gone) */
export const goldK = (f) => {
  let k = 0.16; for (const s of SHAKES) k += 0.12 * s.k * sst(f, s.at - 1, s.at + 5) + 0.22 * s.k * Math.exp(-Math.max(0, f - s.at) / 6) * (f >= s.at ? 1 : 0);
  k += 0.42 * Math.pow(cl((f - TM.days - 6) / (TM.it - TM.days - 6)), 1.7);
  if (f >= TM.it) k = 1.3 * (1 - sst(f, TM.it + 1, TM.it + 10));
  return k;
};
/** the marquee's bulbs and light box: 1 at the start, brighter from "made a billion", steady after "six" */
export const bulbK = (f) => 1 + 0.5 * sst(f, TM.made - 2, TM.billion + 14);
/** 0…1 how wild the crowd is: rises on "made", stops on "six" */
export const wild = (f) => (0.55 + 0.45 * sst(f, TM.made - 4, TM.billion + 4)) * (1 - sst(f, TM.six - 1, TM.six + 11));
export const surge = (f) => sst(f, TM.made - 2, TM.inn + 4);
/** phase of the jumping (its speed eases with `wild`): an integral, so nothing jumps back */
export const crowdT = (f) => { let s = 0; for (let i = 0; i < f; i++) s += 0.72 + 0.28 * sst(i, TM.made - 4, TM.billion) ; return s; };

// ── the counter ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const counterV = (f) => {   // dollars at frame f (exactly 1,000,000,000 from "six" on; monotone, fastest on "billion")
  if (f >= TM.six) return 1e9;
  const v0 = 386.4e6, n = TM.six - TM.a, t = (f - TM.a) / n, u = (TM.made - TM.a) / n, slow = 0.62;   // slow and fast halves with a smooth joint
  const g = (x) => slow * x + (1 - slow) * Math.pow(Math.max(0, x - u * 0.7) / (1 - u * 0.7), 1.7);
  return Math.min(1e9 - 1, v0 + (1e9 - v0) * g(t));
};

// ── the penny on the rail: spin with a slowly breathing wobble, rolling contact exactly on the wood; it never falls ───────────
/** pose of the coin (metres, relative to the contact home): { c: centre, q: [ψ spin, θ tilt, φ roll] } */
export const coinPose = (f, { f0 = TM.a, rate = 0.2, end = null, endPsi = 0, tilt = [10.5, 3.2], roll = 0.03, R = COIN.R, T = COIN.T } = {}) => {
  // tilt between ≈ 6° and ≈ 15°, two slow sines: no growth, no decay
  const th = ((tilt[0] + tilt[1] * Math.sin(f / 17.3 + 0.6) + tilt[1] * 0.42 * Math.sin(f / 10.9 + 2.1)) * Math.PI) / 180;
  const r = typeof rate === "function" ? rate : () => rate;
  let psi = 0; const n = Math.round(f) - f0; for (let i = 0; i < n; i++) psi += r(f0 + i + 0.5);
  if (end != null) { let pe = 0; for (let i = 0; i < Math.round(end) - f0; i++) pe += r(f0 + i + 0.5); psi += endPsi - pe; }   // the phase that puts the coin edge-on at `end`
  const phi = roll * (psi - endPsi);   // rolling: the rim creeps round its small contact circle (the face stays near upright, upright at `end`)
  return { th, psi, phi, y: R * Math.cos(th) + (T / 2) * Math.sin(th), off: R * Math.sin(th) - (T / 2) * Math.cos(th) };
};

// ── the camera ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
//   A: the race down the wet street, landing under the marquee and creeping on (cameq_glide). B: from the stillness one single swell through the
//   doors to the rail: s = the distance to the penny shrinks by a bell-shaped rate (so its picture grows evenly), the aim always twice as far.
const DR = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
export const CAM_END = { s: 0.158, s2: 0.1485, y: COIN_AT[1] + 0.0272 };
export const JOIN = TM.days + 18;
export const SHOTS = (o = {}) => {
  const K1 = { pos: [0, 1.95, 14.7], target: [0, 3.72, 3], fov: 52 }, K2 = { pos: [0, 1.93, 14.05], target: [0, 3.74, 3], fov: 52 };
  const A = glide([{ pos: [0.5, 1.02, 33], target: [0.0, 4.5, 3], fov: 44 }, { pos: [0.3, 1.35, 23.5], target: [0, 4.1, 3], fov: 48 }, K1, K2], { a: TM.a, e: JOIN, settle: { k: 2, f: TM.dollars + 12 }, v0: 17, ramp: [0.24, 0.76], report: o.report }).filter((q) => q.b <= JOIN);
  const q0 = A[A.length - 1], q1 = A[A.length - 2], d0 = DR(q0.b), d1 = DR(q1.b), z0 = q0.pos[2] + d0[2], y0 = q0.pos[1] + d0[1], x0 = q0.pos[0] + d0[0], vz = q1.pos[2] + d1[2] - z0;
  const s0 = z0 - COIN_AT[2], r0 = vz / s0, a = TM.it - 7, b = Math.max(TM.cent + 5, TM.it + 36), e = TM.e + 9, m = (a + b) / 2, tail = Math.log(CAM_END.s / CAM_END.s2) / (e - b);
  const bell = (x) => sm(x < m ? (x - a) / (m - a) : (b - x) / (b - m)), base = (x) => r0 + (tail - r0) * sst(x, a, b), N = 8;
  let sb = 0, sB = 0; for (let f = JOIN; f < b; f++) for (let i = 0; i < N; i++) { const x = f + (i + 0.5) / N; sb += bell(x) / N; sB += base(x) / N; }
  const P = (Math.log(s0 / CAM_END.s) - sB) / sb, pitch0 = Math.atan2(q0.target[1] - y0, z0 - q0.target[2]), pitch1 = (-3.35 * Math.PI) / 180, D0 = Math.hypot(q0.target[1] - y0, z0 - q0.target[2]) / s0;
  const B = []; let L = 0;
  for (let f = JOIN + 1; f <= e; f++) {
    for (let i = 0; i < N; i++) { const x = f - 1 + (i + 0.5) / N; L += ((x < b ? bell(x) * P : 0) + base(x)) / N; }
    const s = s0 * Math.exp(-L), w = sst(f, a - 6, b + 1), k = (s - CAM_END.s) / (s0 - CAM_END.s), y = CAM_END.y + (y0 - CAM_END.y) * Math.sign(k) * (Math.pow(Math.abs(k) + 0.006, 0.66) - Math.pow(0.006, 0.66)) / (Math.pow(1.006, 0.66) - Math.pow(0.006, 0.66));
    const x = x0 * (1 - w) + 0.0045 * w - 0.0085 * sst(f, b - 14, e + 12) * w, pitch = pitch0 + (pitch1 - pitch0) * w, D = s * (D0 + (2.9 - D0) * sst(f, a - 2, m - 2)), fov = 52 + 5 * sst(f, a, m) - 17 * sst(f, m - 9, b + 1), d = DR(f);
    const p = [x, y, COIN_AT[2] + s];
    B.push({ a: f - 1, b: f, raw: true, pos: [p[0] - d[0], p[1] - d[1], p[2] - d[2]], target: [p[0] - x * 0.0, p[1] + D * Math.sin(pitch), p[2] - D * Math.cos(pitch)], fov });
  }
  return [...A, ...B];
};
