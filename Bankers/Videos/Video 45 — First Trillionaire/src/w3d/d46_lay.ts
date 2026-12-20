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
export const LAMP46 = { x: -0.84, z: -0.17 };   // v7 (Timur 12/20: the lamp went into the computer): 6 cm left, shade turned further toward the front (d46_desk yaw)
export const BLOT46 = { x: 0, z: 0.2, w: 0.766, d: 0.48, t: 0.004 };
export const PAPER_Y46 = TOP46 + BLOT46.t + 0.0012;
export const CERTS46 = { spacex: { x: -0.175, z: 0.2, yaw: 0.06 }, tesla: { x: 0.175, z: 0.215, yaw: -0.07 } };
export const STACK46 = { x: 0.2, z: 0.16, yaw: -0.12, h: 0.06 };

let _t = null;
// ★ V45 v5 (REBUILD48): the take's words for PEAK / POST / OPEN. Frames ONLY from wAt().
export const T46 = () => {
  if (_t) return _t;
  const W = WIN();
  const t = {
    W,
    // PEAK "Four days later, the stock hit its all-time high, and Forbes had him at $1.45 trillion. That was the top. Then the shares started falling."
    four: wAt("Four", 600), later: wAt("later,", 610), stock: wAt("stock", 640), hit: wAt("hit", 650), high: wAt("high,", 670),
    and: wAt("and", 690), forbes: wAt("Forbes", 700), tril145: wAt("$1.45 trillion.", 720),
    that: wAt("That", 770), top: wAt("top.", 795), then: wAt("Then", 810), shares: wAt("shares", 830), started: wAt("started", 838), falling: wAt("falling.", 845),
    // POST "On July twenty-fourth, he posted two words: Former Trillionaire."
    on: wAt("On", 860), jul24: wAt("twenty-fourth,", 870), posted: wAt("posted", 900), words: wAt("words:", 925), former: wAt("Former", 950), trill: wAt("Trillionaire.", 960),
    // OPEN "So every morning the market opens, his fortune gets a new price."
    so: wAt("So", 1318), morning: wAt("morning", 1330), market: wAt("market", 1345), opens: wAt("opens,", 1352), fortune: wAt("fortune", 1380),
    gets: wAt("gets", 1395), anew: wAt("new", 1400), price: wAt("price.", 1408),
  };
  // the tear-off calendar: four leaves over (JUNE 12 → 13 → 14 → 15 → 16) from "Four" through "later," — each leaf 22 f, 7 f apart
  // (≤ 30°/f at the eased peak of its 331° turn)
  t.flipsJun = [0, 1, 2, 3].map((k) => [t.four + 2 + k * 7, t.four + 24 + k * 7]);
  _t = t;
  return t;
};
// which leaf faces the viewer at frame f: the pad's face, the moving leaves, the leaves down on the back board
export const LEAVES46 = [
  ["FRIDAY", "JUNE", 12], ["SATURDAY", "JUNE", 13], ["SUNDAY", "JUNE", 14], ["MONDAY", "JUNE", 15], ["TUESDAY", "JUNE", 16],
];
export const DEC46 = [["THURSDAY", "DECEMBER", 3], ["FRIDAY", "DECEMBER", 4]];
