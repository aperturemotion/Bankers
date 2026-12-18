// @ts-nocheck
// ★ V45 builder F — THE MEASURE: the layout, the schedule and every moving part's pose as a pure function of the frame
//   (the scene draws these numbers; scratchpad/f45_check.ts proves the contacts and clearances from the same functions).
//   Local frame: x right, y up, z toward the camera. 1 m = $200 BILLION; the rule's zero is the plinths' top (Y0).
import { ease, lerp, clamp01, smoother } from "./kit";
import { spring, wobble } from "./mx";
import { WIN, wAt, wEndAt } from "./windows";

export const Y0 = 0.62;                       // every plinth's top = $0 on the rule
export const PER = 1 / 200;                   // metres per $ BILLION
export const yOf = (bn) => Y0 + bn * PER;
export const X = { musk: -1.1, rule: 0, stack: 1.1, zuck: 2.3, page: 3.5 };
export const BLK = { w: 0.8, d: 0.56 };
export const COL = {
  musk: { bn: 946, n: 22 }, bezos: { bn: 368, n: 8 }, zuck: { bn: 248, n: 6 }, page: { bn: 241, n: 6 },
};
for (const k of Object.keys(COL)) { COL[k].h = COL[k].bn * PER; COL[k].pitch = COL[k].h / COL[k].n; }
export const TOP = { musk: yOf(946), bezos: yOf(368), zuck: yOf(368 + 248), page: yOf(857) };   // 5.35, 2.46, 3.70, 4.905
export const PLINTH = { w: 1.0, h: Y0 - 0.012, d: 0.74, base: 0.012 };    // the plinth stands on a 12-mm brass plate (the lift's deck)
export const HATCH = { w: 1.06, d: 0.82, rim: 0.05 };
export const TRACK = { y: 6.62, zA: -0.52, zB: -1.02, x0: -5.6, x1: 7.6 };   // two overhead monorails behind the columns
export const ARM_Z = 0.45;                    // the index arms run in front of the columns' faces
// the clamps hold their sections 16 mm clear of what is below while they travel
export const CARRY = 0.016;

// a machine's run: a soft start, a steady cruise, a soft stop (velocity ramps over the fraction r at each end; peak = 1/(1−r) × the mean)
export const cruise = (f, a, b, r = 0.28) => {
  const t = clamp01((f - a) / Math.max(1e-6, b - a)), S = (u) => u * u * u - 0.5 * u * u * u * u;
  const p = t < r ? r * S(t / r) : t > 1 - r ? 1 - r - r * S((1 - t) / r) : r * 0.5 + (t - r);
  return p / (1 - r);
};
export const T = () => {
  const w = WIN().fair, s0 = w.start, end = w.end;
  const richest = wAt("richest", s0), alive = wEndAt("alive,", s0), by = wAt("by", s0), way = wAt("way:", s0), worth = wAt("worth", s0);
  const jeff = wAt("jeff", s0), bezos = wAt("bezos,", s0), mark = wAt("mark", s0), zuck = wAt("zuckerberg", s0), and = wAt("and", zuck);
  const larry = wAt("larry", s0), page = wAt("page", s0), put = wAt("put", s0), tog = wAt("together.", s0);
  return { s0, end, richest, alive, by, way, worth, jeff, bezos, mark, zuck, and, larry, page, put, tog };
};
// the schedule (every action keyed to a word)
let _A = null;
export const ACT = () => {
  if (_A) return _A;
  const t = T();
  return _A = {
    // lifts: [hatch opens a, b], [rise a, b]
    bezos: { open: [t.worth + 1, t.jeff - 8], rise: [t.jeff - 8, t.bezos + 8] },
    zuck: { open: [t.bezos - 2, t.bezos + 6], rise: [t.bezos + 6, t.zuck + 9], grip: [t.zuck + 6, t.zuck + 12], move: [t.zuck + 13, t.and + 9], drop: [t.and + 9, t.and + 15] },
    page: { open: [t.mark - 4, t.mark + 4], rise: [t.mark + 4, t.page - 3], grip: [t.page - 7, t.page - 1], move: [t.page - 1, t.tog - 5], drop: [t.tog - 5, t.tog + 1] },
    // the travelling index: 0 → 368 → 616 → 857, each run [a, b] following its section home
    idx: [[t.jeff + 2, t.bezos + 14, 368], [t.and + 10, t.and + 24, 616], [t.tog - 5, t.tog + 7, 857]],
    // the two signboards are lowered from the front hoist: [a, b]; their letters light: [a, b]
    sign: { together: [t.page - 5, t.tog + 1], more: [t.tog - 13, t.tog + 4] },
    glow: { together: [t.tog + 4, t.tog + 10], more: [t.tog + 6, t.tog + 12] },
  };
};

// ── the lifts ────────────────────────────────────────────────────────────────────────────────
// deck height (the top of the lift's brass deck; the plinth stands on it). Down = the column's top 0.25 m under the floor.
const deckUp = { bezos: 0, zuck: TOP.bezos - Y0, page: TOP.zuck - Y0 };       // staircase: each column arrives at the height it will stack at
const deckDown = (k) => -(Y0 + COL[k].h + 0.25);
export const deckY = (k, f) => {
  const a = ACT()[k], up = deckUp[k], dn = deckDown(k);
  let e = cruise(f, a.rise[0], a.rise[1]);
  // a hydraulic stop: a small damped settle as the deck arrives
  let y = lerp(dn, up, e) + (f > a.rise[1] - 2 ? 0.008 * wobble(f, a.rise[1] - 2, 1, 9, 0.3) : 0);
  return y + PLINTH.base;
};
// hatch leaves: 0 shut … 1 open (they drop into the pit on their hinges, with a spring settle), they stay down: the ram stands through the opening
export const hatchOpen = (k, f) => {
  const a = ACT()[k];
  return spring(f, a.open[0], 12, 0.3);
};
// ── the sections (the blocks of one person, moving as one unit once clamped) ────────────────────────────────────────────────
// the base (bottom) position of a section: [x, y]
export const sectionPos = (k, f) => {
  if (k === "musk") return [X.musk, Y0];
  if (k === "bezos") return [X.stack, deckY("bezos", f) + PLINTH.h];
  const a = ACT()[k], x0 = X[k], yStack = k === "zuck" ? TOP.bezos : TOP.zuck;
  if (f <= a.grip[1]) return [x0, deckY(k, f) + PLINTH.h];
  const y = clampY(k, f);
  // the carried section swings with the pendant (about PEND_TOP): a sideways shift of its middle
  return [lerp(x0, X.stack, cruise(f, a.move[0], a.move[1], 0.32)) + swayLoad(k, f) * (PEND_TOP - (y + COL[k].h / 2)), y];
};
// the clamp's datum (the height of the base of the section it holds): it waits at the stacking height, takes the section up by CARRY,
// carries it across and sets it down with a small settle
export const clampY = (k, f) => {
  const a = ACT()[k], yStack = k === "zuck" ? TOP.bezos : TOP.zuck;
  const lift = CARRY * ease(f, a.grip[1], a.move[0] + 3) * (1 - ease(f, a.drop[0] - 1, a.drop[0] + 3));
  const settle = f > a.drop[0] + 3 ? 0.004 * wobble(f, a.drop[0] + 3, 1, 7, 0.3) : 0;
  return yStack + lift + Math.abs(settle);
};
// clamp jaws: 0 open … 1 closed on the section (anticipation: they open a hair wider first), open again once it is set down
export const clampGrip = (k, f) => {
  const a = ACT()[k];
  const n = a.grip[1] - a.grip[0], t = f - a.grip[0];
  let g = t <= 0 ? 0 : t < n * 0.3 ? -0.25 * Math.sin(Math.PI * (t / (n * 0.3)) * 0.5) : t < n ? -0.25 + 1.25 * smoother((t - n * 0.3) / (n * 0.7)) : 1;
  return g * (1 - ease(f, a.drop[1], a.drop[1] + 6));
};
// the trolley's x (it waits over its lift, carries the section to the stack and stays there)
export const trolleyX = (k, f) => { const a = ACT()[k]; return lerp(X[k], X.stack, cruise(f, a.move[0], a.move[1], 0.32)); };
// the pendant (and what it holds) swings a little behind the trolley as it sets off — the set-down kills it; the empty clamp swings
// free once it has let go. Radians about z at the pendant's top (PEND_TOP).
export const PEND_TOP = TRACK.y - 0.11 - 0.3;
export const swayLoad = (k, f) => { const a = ACT()[k]; return 0.008 * wobble(f, a.move[0] + 1, 1, 14, 0.11) * (1 - ease(f, a.drop[0] - 3, a.drop[0] + 2)); };
export const swayFree = (k, f) => { const a = ACT()[k]; return 0.006 * wobble(f, a.drop[1] + 4, 1, 15, 0.09); };
export const trolleySway = (k, f) => swayLoad(k, f) + swayFree(k, f);

// ── the travelling index (the long straightedge) ─────────────────────────────────────────────────────────────────────────────
export const idxBn = (f) => {
  let v = 0, prev = 0;
  // an eased run, then a hair of settle (2 mm) as the slider's brake takes up
  for (const [a, b, to] of ACT().idx) { v += (to - prev) * ease(f, a, b) + (f > b - 2 ? 0.5 * wobble(f, b - 2, 1, 9, 0.3) : 0); prev = to; }
  return v;
};
export const idxY = (f) => yOf(idxBn(f));
// the two signboards (each on two rods from the front hoist, above the frame), lowered to their own levels:
//   · together: hangs with its top edge just under the travelling straightedge (857)
//   · more:     comes to rest with its bottom edge just over his arm (946) — the two levels and the bracket show between the boards
export const SIGNW = 2.42, SIGNH = 0.8, SIGN_GAP = 0.03, ARM_H = 0.05, SIGN_UP = { together: 3.8, more: 2.55 };   // stowed: wholly above the frame
export const SIGN_XC = (X.zuck + X.page) / 2 - 0.01;
export const SIGN_X = { together: SIGN_XC, more: SIGN_XC };
export const SIGN_Z = { together: ARM_Z + 0.075, more: ARM_Z + 0.135 };
export const signRest = { together: TOP.page - SIGN_GAP, more: TOP.musk + ARM_H + SIGN_GAP + SIGNH };       // the board's TOP edge at rest
export const signTopY = (k, f) => {
  const [a, b] = ACT().sign[k];
  // lowered at a steady run, then a small damped settle on the rods
  const e = cruise(f, a, b, 0.3);
  return signRest[k] + SIGN_UP[k] * (1 - e) + 0.01 * Math.abs(wobble(f, b - 1, 1, 10, 0.24)) * (f > b - 1 ? 1 : 0);
};
export const signSway = (k, f) => { const [a, b] = ACT().sign[k]; return 0.012 * Math.sin((f - a) / 7.3 + (k === "more" ? 1.3 : 0)) * (0.35 + 0.65 * (1 - ease(f, b - 4, b + 22))); };
export const glowK = (k, f) => { const [a, b] = ACT().glow[k]; return ease(f, a, b); };
