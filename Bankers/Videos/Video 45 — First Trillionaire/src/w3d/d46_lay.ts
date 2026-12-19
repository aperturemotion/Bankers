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
export const PHONE46 = { x: 0.53, z: 0.2, yaw: -0.22, w: 0.0716, l: 0.1476, t: 0.0079, glassW: 0.0676, glassL: 0.1466 };
export const CAL46 = { x: -0.53, z: 0.17, yaw: 0.32 };       // the tear-off calendar, left front, turned toward the chair
export const LAMP46 = { x: -0.78, z: -0.18 };
export const BLOT46 = { x: 0, z: 0.2, w: 0.766, d: 0.48, t: 0.004 };
export const PAPER_Y46 = TOP46 + BLOT46.t + 0.0012;
export const CERTS46 = { spacex: { x: -0.175, z: 0.2, yaw: 0.06 }, tesla: { x: 0.175, z: 0.215, yaw: -0.07 } };
export const STACK46 = { x: 0.2, z: 0.16, yaw: -0.12, h: 0.06 };

let _t = null;
export const T46 = () => {
  if (_t) return _t;
  const W = WIN();
  const t = {
    W,
    june: wAt("June 12,", 170),
    four: wAt("Four", 400), later: wAt("later,", 400), highest: wAt("highest,", 400), tril145: wAt("$1.45 trillion.", 400),
    then: wAt("Then", 560), fell: wAt("fell.", 560), called: wAt("called", 600), former: wAt("former", 600), trill: wAt("trillionaire.", 660),
    by: wAt("By", 690), july27: wAt("July 27,", 690), b700: wAt("$700 billion.", 690),
    almost: wAt("Almost", 790), spacex: wAt("SpaceX", 830), tesla: wAt("Tesla", 830), so: wAt("so", 870), moves: wAt("moves", 870),
    october: wAt("October,", 930), days3: wAt("3 days.", 990),
    dec4: wAt("December 4,", 1020), both: wAt("both", 1050), stocks: wAt("stocks", 1050), fell2: wAt("fell,", 1070), lost: wAt("lost", 1090), b36: wAt("$36 billion", 1090),
    its: wAt("it's", 1490), shares: wAt("shares", 1500), times: wAt("times", 1500), todays: wAt("today's", 1500), price: wAt("price.", 1500),
    change: wAt("Change", 1570), price2: wAt("price,", 1580), changes: wAt("changes", 1600),
  };
  // the calendar's leaves: TOP turns 12 → 13 → 14 → 15 → 16 (four leaves, 7 f each, staggered 5 f, from "Four"); DEC4 turns DEC 3 → DEC 4
  // landing on "December 4," + 1. Each entry: [first frame of the turn, last frame].
  t.flipsTop = [0, 1, 2, 3].map((k) => [t.four + 1 + k * 5, t.four + 8 + k * 5]);
  t.flipDec = [t.dec4 - 6, t.dec4 + 1];
  _t = t;
  return t;
};
// which leaf faces the viewer at frame f: the pad's face, the moving leaves, the leaves down on the back board
export const LEAVES46 = [
  ["FRIDAY", "JUNE", 12], ["SATURDAY", "JUNE", 13], ["SUNDAY", "JUNE", 14], ["MONDAY", "JUNE", 15], ["TUESDAY", "JUNE", 16],
];
export const DEC46 = [["THURSDAY", "DECEMBER", 3], ["FRIDAY", "DECEMBER", 4]];
