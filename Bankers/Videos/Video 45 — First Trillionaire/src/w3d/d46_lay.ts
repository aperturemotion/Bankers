// @ts-nocheck
// ★ V45 REBUILD builder D — THE DESK AT NIGHT: the layout (desk-local metres; origin on the floor under the desk's centre, the user's
//   side toward +z, the window wall behind the desk toward −z) and the one schedule every part reads (frames ONLY from the take's words).
import { WIN, wAt } from "./windows";

export const O46 = [800, 0, 0];
export const at46 = (p) => [p[0] + O46[0], p[1] + O46[1], p[2] + O46[2]];
export const TOP46 = 0.76;                                   // the desk top's surface
export const DESK46 = { w: 1.9, d: 0.84 };
export const WIN_Z46 = -1.05;                                // the window wall's glass plane
// the two monitors: 16:10 faces (2048 × 1280), 0.62 × 0.3875 m, centre 0.32 m above the desk top, toed in toward the chair
export const MON46 = { w: 0.62, h: 0.3875, y: TOP46 + 0.33, z: -0.2, x: 0.338, yaw: 0.2, bez: 0.007, depth: 0.032 };
export const monL = { x: -MON46.x, yaw: MON46.yaw }, monR = { x: MON46.x, yaw: -MON46.yaw };
/** a point on a monitor face: (u 0…1 left→right, v 0…1 top→bottom), `out` metres off the glass */
export const monPt = (m, u, v, out = 0) => {
  const lx = (u - 0.5) * MON46.w, ly = (0.5 - v) * MON46.h, c = Math.cos(m.yaw), s = Math.sin(m.yaw);
  return [m.x + lx * c + out * s, MON46.y + ly, MON46.z - lx * s + out * c];
};
export const monN = (m) => [Math.sin(m.yaw), 0, Math.cos(m.yaw)];
export const PHONE46 = { x: 0.26, z: 0.27, yaw: -0.1, w: 0.0716, l: 0.1476, t: 0.0079, glassW: 0.0676, glassL: 0.1466 };
export const CAL46 = { x: -0.53, z: 0.17, yaw: 0.32 };       // the tear-off calendar, left front, turned toward the chair
export const LAMP46 = { x: -0.78, z: -0.18 };
export const BLOT46 = { x: 0, z: 0.2, w: 0.766, d: 0.48, t: 0.004 };
export const PAPER_Y46 = TOP46 + BLOT46.t + 0.0012;
export const CERTS46 = { spacex: { x: -0.175, z: 0.2, yaw: 0.06 }, tesla: { x: 0.175, z: 0.215, yaw: -0.07 } };
export const STACK46 = { x: 0.2, z: 0.16, yaw: -0.12, h: 0.06 };

let _t = null;
// ★ V45 STORY REBUILD (REBUILD47, 2026-12-19): the new take's words for TOP / SLIDE / OCT / DEC4. Frames ONLY from wAt().
export const T46 = () => {
  if (_t) return _t;
  const W = WIN();
  const t = {
    W,
    // TOP "and Forbes had him at $1.45 trillion."
    and: wAt("and", 690), forbes: wAt("Forbes", 700), tril145: wAt("$1.45 trillion.", 720),
    // SLIDE "Then the shares started falling. On July twenty-fourth, he posted two words: Former Trillionaire. Three days later, he was below $700 billion."
    then: wAt("Then", 810), shares: wAt("shares", 830), falling: wAt("falling.", 845), on: wAt("On", 860), jul24: wAt("twenty-fourth,", 870),
    posted: wAt("posted", 900), words: wAt("words:", 925), former: wAt("Former", 950), trill: wAt("Trillionaire.", 960),
    three: wAt("Three", 1000), later3: wAt("later,", 1005), below: wAt("below", 1030), b700: wAt("$700 billion.", 1040),
    // OCT "In October, the shares climbed back, and for three days, he was a trillionaire again."
    october: wAt("October,", 1430), climbed: wAt("climbed", 1460), back: wAt("back,", 1470), three3: wAt("three", 1495), days3: wAt("days,", 1505),
    again: wAt("again.", 1545),
    // DEC4 "Then, on December 4, both stocks fell on the same day, and more than $36 billion of his fortune disappeared."
    dec4: wAt("December 4,", 1580), both: wAt("both", 1610), stocks: wAt("stocks", 1620), fell2: wAt("fell", 1630), same: wAt("same", 1650),
    and2: wAt("and", 1675), more: wAt("more", 1680), b36: wAt("$36 billion", 1690), fortune: wAt("fortune", 1740), gone: wAt("disappeared.", 1750),
  };
  t.manA = t.on - 2;                 // the hard cut onto the man from behind (settled chart before it)
  t.manB = t.three - 2;              // the hard cut back to the chart
  t.flipDec = [t.dec4 - 6, t.dec4 + 1];   // DEC 3 → DEC 4: the leaf is down 1 f after "December 4,"
  _t = t;
  return t;
};
// which leaf faces the viewer at frame f: the pad's face, the moving leaves, the leaves down on the back board
export const LEAVES46 = [
  ["FRIDAY", "JUNE", 12], ["SATURDAY", "JUNE", 13], ["SUNDAY", "JUNE", 14], ["MONDAY", "JUNE", 15], ["TUESDAY", "JUNE", 16],
];
export const DEC46 = [["THURSDAY", "DECEMBER", 3], ["FRIDAY", "DECEMBER", 4]];
