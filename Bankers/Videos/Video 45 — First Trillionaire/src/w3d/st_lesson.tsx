// @ts-nocheck
// ★ V45 station LESSON (builder E) — THE MULTIPLYING MACHINE   (window 1414–1658)
//   "A fortune like this isn't a pile of cash. It's a number of shares times today's price. Change the price, and the fortune changes with it."
//   The Exchange's counting room (e45_room): a closed, panelled steel-blue room; a pile of banded $100 slabs on a navy-marble plinth under a
//   can light; behind it, on the counting bench, the multiplying machine (e45_machine).
//   · PART 1 (1414 → "cash." 1477): the film CUTS in, settled, on the pile from above. ON "isn't" the slabs FLIP in a travelling diagonal
//     wave (each rocks back on its long edge, tips over it, lands on the other edge and rocks to rest): their other faces are share
//     certificates (SpaceX, a few Tesla). By "cash." the whole pile is certificates; four loose top sheets lift on the landings and settle.
//   · PART 2 (→ 1658): ONE glide up and over the pile to the machine. "shares" = the SHARES magazine's locking pin drops home, the flag
//     UNCHANGED springs up, the legend lights. "times" = the cast × turns a quarter and its ring lights. "today's price." = the dial's legend
//     lights, the needle quivers on JUN 12. "Change the price," = the crank winds back, then turns one whole turn: the train under the glass
//     runs (every pair in mesh), the needle swings JUN 12 → DEC 17. "and the fortune changes with it." = the register's wheels roll in a carry
//     ripple, counting DOWN like an odometer; as the count passes under a trillion (on "fortune") the hundreds wheel rolls 0 → 9, the leading 1
//     and its comma turn away and the $ slides up: $1,100,000,000,000 → $946,000,000,000.
//     SHARES never moves. The camera settles on the whole machine, the FORTUNE row whole across the frame, and keeps a slow push to the cut.
import React from "react";
import { ease, clamp01, smoother } from "./kit";
import { spring, wobble, bounce, breathe } from "./mx";
import { WIN, wAt, wEndAt } from "./windows";
import { Pile, LAST_LAND } from "./e45_pile";
import { Machine, REG } from "./e45_machine";
import { Room, ROOM } from "./e45_room";
import { DIAL } from "./e45_tex";
import { KeyShadowTune } from "./e45_envfix";

export const O_LESSON = [1600, 0, 0];
const O = O_LESSON;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const T = () => {
  const w = WIN().lesson, s0 = w.start;
  const isnt = wAt("isn't", s0), cash = wAt("cash.", isnt), cashE = wEndAt("cash.", isnt);
  const its = wAt("it's", cash), shares = wAt("shares", its), times = wAt("times", shares), todays = wAt("today's", times), price1 = wAt("price.", todays);
  const change = wAt("change", price1), price2 = wAt("price,", change), and = wAt("and", price2), fortune = wAt("fortune", and);
  const changes = wAt("changes", fortune), it = wAt("it.", changes);
  return { s0, end: w.end, isnt, cash, cashE, its, shares, times, todays, price1, change, price2, and, fortune, changes, it };
};
// ── the schedule (every time from the take) ─────────────────────────────────────────────────────────────────────────────
export const CRANK = { back: 0.42, turn: 2 * Math.PI, over: 0.06 };          // rad: the wind-back, one whole turn, the overshoot
export const ACT = () => {
  const t = T();
  return {
    wave: t.isnt - 8,                                  // the first slab winds up just before the word and is tipping ON "isn't" (18° at 1445, 38° a frame later)
    pin: t.shares - 3,                                 // the pin lets go; it is home 5 f later, on "shares"
    c0: t.change - 4, c1: t.change + 3, c2: t.and + 24,   // the crank: wind-back, the turn (1586 → 1636), then its settle
    // the register counts DOWN like a real odometer, driven by the train: the tens-of-billions wheel runs 16 steps (0 → 9 … 0 → 9 … 4:
    // $1,100 → $1,09x → … → $1,00x → $99x → … → $94x billion), the billions wheel under it 14 (1.4 turns, ending on 6). The hundreds wheel
    // is carried 1 → 0 by the tens wheel's first step, and 0 → 9 — with the leading "1," turning away — as the count passes under a
    // trillion (the tens wheel's second 0 → 9, at `roll`): every frozen frame reads a value between $1,100 and $946 billion.
    w1: [t.change + 8, t.it - 4],                      // the tens wheel
    w2: [t.change + 6, t.it - 7],                      // the billions wheel
    ds1: t.it,                                         // the $ is home against the 9 on "it."
    // upgrade round — the carry ripple: the three wheels under the billions each make one whole turn (0 → 9 … → 0), starting one after
    // the other from the right and coming to rest one after the other, each with its own small overshoot, before the billions wheel does
    w3: [t.change + 5, t.it - 10], w4: [t.change + 3.5, t.it - 13], w5: [t.change + 2, t.it - 16],
  };
};
// the frame the count passes under a trillion (the tens wheel half-way through its eleventh step)
export const ROLLOVER = () => { const a = ACT(); let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (16.1 * smoother(m) < 10.5) lo = m; else hi = m; } return a.w1[0] + lo * (a.w1[1] - a.w1[0]); };
const hold = (t, period = 12, d = 0.22) => { const w = (2 * Math.PI) / period; return Math.exp(-d * t) * (Math.cos(w * t) + (d / w) * Math.sin(w * t)); };
/** the crank's angle (rad, + = anticlockwise from the front): wind back, one whole turn, a small overshoot that settles */
export const crankAt = (f) => {
  const a = ACT(), C = CRANK;
  if (f <= a.c0) return 0;
  if (f < a.c1) return -C.back * smoother((f - a.c0) / (a.c1 - a.c0));
  if (f < a.c2) return -C.back + (C.turn + C.back + C.over) * smoother((f - a.c1) / (a.c2 - a.c1));
  return C.turn + C.over * hold(f - a.c2);
};
// a wheel's roll: `steps` digits down between frames a and b, a small overshoot, a settle (C1 everywhere)
const roll = (f, [a, b], steps, over = 0.1) => {
  if (f <= a) return 0;
  if (f < b) return -(steps + over) * smoother((f - a) / (b - a));
  return -(steps + over * hold(f - b, 10, 0.25));
};
export const stateAt = (f) => {
  const t = T(), a = ACT(), crank = crankAt(f), k = crank / CRANK.turn;
  const d = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const R = ROLLOVER();
  d[1] = roll(f, a.w1, 16); d[2] = roll(f, a.w2, 14);
  d[3] = roll(f, a.w3, 10, 0.08); d[4] = roll(f, a.w4, 10, 0.08); d[5] = roll(f, a.w5, 10, 0.08);
  d[0] = 1 - smoother(clamp01(-d[1])) + roll(f, [R - 5, R + 7], 1, 0.06);
  // the backlash settle: when the crank stops, each wheel down the train rocks once or twice inside its play (≤ 0.06 of a tooth pitch)
  const wob = [0, 1, 2, 3, 4, 5, 6].map((i) => (i ? wobble(f, a.c2 + 1 + 2 * Math.min(i, 5), [0, 0.009, -0.006, 0.005, -0.006, 0.005, -0.008][i], 9, 0.2) : 0));
  return {
    f, crank, wob,
    needle: DIAL.jun + (DIAL.dec - DIAL.jun) * k + wobble(f, t.price1, 1.1, 9, 0.14) + 0.12 * breathe(f, 3),
    pin: bounce(f, a.pin, 0.036, 0.00288, 0.3),
    flagAng: spring(f, t.shares + 4, 14, 0.2), flag: ease(f, t.shares + 7, t.shares + 15),
    spin: spring(f, t.times - 2, 16, 0.2),
    glow: {
      shares: ease(f, t.shares - 1, t.shares + 7), times: ease(f, t.times, t.times + 8), price: ease(f, t.todays, t.todays + 8),
      fortune: 0.4 * ease(f, t.price1 + 8, t.price1 + 18) + 0.6 * ease(f, t.fortune - 2, t.fortune + 6),
    },
    wheels: { lead: 1 + roll(f, [R - 3, R + 10], 1, 0.06), d },
    dollar: ease(f, R + 9, a.ds1),
    // the blank shutter: it drops behind the front plate as the leading 1 turns away (home, after one small rebound, before the $ has
    // left its window) — height above its seat
    shutter: bounce(f, Math.round(R) + 4, REG.shUp, (2 * REG.shUp) / 64, 0.26),
    // the UNCHANGED flag catches the light once as it snaps upright (a short bell curve on top of its own glow)
    glint: Math.exp(-Math.pow((f - (t.shares + 10)) / 3.2, 2)),
  };
};
const Scene = ({ f }) => {
  const a = ACT();
  return (
    <group>
      <KeyShadowTune normalBias={0.004} bias={-0.0003} />
      <Room f={f} />
      <group position={[0, 0, ROOM.pileZ]}><Pile t={f - a.wave} /></group>
      <group position={[0, ROOM.benchY, ROOM.benchZ]}><Machine A={stateAt(f)} /></group>
    </group>
  );
};
// the machine's face in station coordinates, and the framings
const FACE_Z = ROOM.benchZ + 0.2, MY = ROOM.benchY;
const shots = () => {
  const t = T();
  // upgrade round: ONE direction for the whole room — the camera trucks slowly from right of centre to left of centre (0.26 → −0.11 m)
  // while it pushes in, so the pile's steps, the oil can, the loupe and the machine's bezels slide against each other (depth), and the
  // glide to the machine is longer (62 f) and lower-angled than v1's (peak ≤ 40 px/f).
  return [
    // the cut in: settled on the pile from above — it fills the frame, the tray whole, the bench (safe door, foot rail) dark at the top
    { a: t.s0, b: t.s0, cut: true, pos: Wp([0.26, 3.14, 4.14]), target: Wp([-0.04, 0.5, 1.2]), fov: 34 },
    // a slow push while the wave runs
    { a: t.s0 + 1, b: t.cash + 6, pos: Wp([0.22, 2.7, 3.98]), target: Wp([-0.04, 0.5, 1.2]), fov: 34 },
    // ONE glide: up off the pile and in to the machine (the pile drops out of the foot of the frame)
    { a: t.cash - 1, b: t.shares + 12, pos: Wp([0.02, 1.6, 2.8]), target: Wp([0, MY + 0.59, FACE_Z]), fov: 34 },
    // a slow push through the equation and the crank
    { a: t.shares, b: t.and + 6, pos: Wp([-0.06, 1.52, 2.48]), target: Wp([0, MY + 0.571, FACE_Z]), fov: 34 },
    // the settle: the whole machine, the FORTUNE row whole across the frame; it keeps creeping in to the cut
    { a: t.and - 3, b: t.end + 10, pos: Wp([-0.11, 1.49, 2.36]), target: Wp([0, MY + 0.567, FACE_Z]), fov: 34 },
  ];
};
// sound: four quiet cues, each on a thing the viewer sees move
const sfx = () => {
  const t = T(), a = ACT();
  return [
    { s: "ov_paper_flutter", at: a.wave + 3, dur: Math.round(LAST_LAND) - 2, fadeIn: 3, fade: 8, vol: 0.3 },                   // the slabs turning over (the wave)
    { s: "e45_latch", at: a.pin + 5, dur: 14, fade: 4, vol: 0.34 },                                      // the locking pin home in its lug
    { s: "e45_whirr", at: a.c1, dur: a.c2 + 6 - a.c1, fadeIn: 8, fade: 10, vol: 0.3 },                    // the train running under the crank
    { s: "e45_wheels", at: Math.round(ROLLOVER()) - 8, dur: a.ds1 + 3 - (Math.round(ROLLOVER()) - 8), fadeIn: 5, fade: 6, vol: 0.3 },   // the count rolling under a trillion: the big wheels, the $ sliding home
  ];
};
const w0 = WIN().lesson;
export const ST = { id: "lesson", origin: O, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.95, 0.15], shadowBox: 2.4, keyI: 2.7, fillI: 0.5, rimI: 0.9, key: [-3.2, 3.6, 5.2] }, shots, Scene, sfx };
