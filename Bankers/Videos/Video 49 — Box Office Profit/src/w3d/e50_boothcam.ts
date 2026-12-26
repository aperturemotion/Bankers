// @ts-nocheck
// ★ V49 builder E (build 2) — the booth's camera, ONE glide: out of the giant screen's picture, straight on → up to the window → down over the brass tray while the bill slides in → along with
//   the rips → down to the studio's dark slot. It leaves the cut at the speed at which the stadium's dive arrives (e49_stadcam).
import { glide } from "./cameq_glide";
import * as A from "./e50_act";
import { SX, SLZ, FLOOR } from "./e50_tray";
import { CUT_D, CUT_Y } from "./e50_cut";
export const O = [5000, 0, 0], CY = 1.02;
const w = (x, y, z) => [O[0] + x, CY + y, O[2] + z];
export const KEYS = [
  { pos: w(0, CUT_Y, CUT_D), target: w(0, CUT_Y, 0), fov: 34 },
  { pos: w(0, CUT_Y - 0.025, CUT_D * 0.80), target: w(0, CUT_Y - 0.060, 0), fov: 34 },
  { pos: w(-0.05, 0.52, 2.05), target: w(0.0, 0.22, 0.02), fov: 34 },
  { pos: w(-0.075, 0.590, 0.93), target: w(0.004, 0.018, 0.045), fov: 34 },
  { pos: w(0.035, 0.485, 0.585), target: w(0.016, -0.012, 0.050), fov: 34 },
  { pos: w(0.054, 0.345, 0.392), target: w(0.028, -0.012, 0.060), fov: 34 },
  { pos: w(0.116, 0.160, 0.186), target: w(SX - 0.010, FLOOR, SLZ + 0.022), fov: 34 },
];
export const OPT = { v0: 23, ramp: [0.12, 0.5] };
export const boothShots = (o = OPT) => glide(KEYS, { a: A.START, e: A.END + 8, settle: { k: 3, f: Math.round(A.BOX - 1) }, ...o, report: true });
