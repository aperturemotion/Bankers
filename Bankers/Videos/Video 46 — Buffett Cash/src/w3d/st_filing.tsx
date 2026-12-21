// @ts-nocheck
// ★ V46 v2 (2026-12-21) builder G — FILING (307–435): "Berkshire Hathaway's filing for September 30 shows where the pile sits."
//   Timur: "smoothly … exponential … a singular axis animation of moving up, but no dips, no curvatures, just on Berkshire, and then it
//   moves up, showing the September 30th filing … I would just use a metal wall … Just make it a normal table … notes lying down near
//   the table". The clean room (g49_set.tsx): the FORM 10-Q cover lying square on a plain light-oak desk, cash bundles lying flat either
//   side, a brushed-steel wall. Shot 1 (cut, 307): close on BERKSHIRE HATHAWAY INC.; from just after "Berkshire" ONE straight move up the
//   page (the camera slides parallel to the sheet, so the page simply travels down the frame — no zoom, no tilt), a gentle start then a long exponential-like settle (g49_set.glide),
//   landing SEPTEMBER 30, 2026 in the centre by "September 30" (347); holds. Shot 2, "shows where the pile sits.": ONE straight pull-back (smootherstep in log distance)
//   along the view axis (aim and angle fixed) revealing the whole cover and the cash beside it; settled by 428, before grid's cut.
import React from "react";
import { WIN } from "./windows";
import { Room49, GT49, LIGHT49, PAGE, V_NAME, V_DATE, pageZ, perFrameShots, dirAt, glide, O_G, Wg } from "./g49_set";
import { ease } from "./kit";

export { O_G, Wg };
const w0 = WIN().filing, wG = WIN().grid;
export const FILING_TO = w0.end + 8;
const Scene = ({ f }) => (f <= FILING_TO ? <Room49 f={f} /> : null);
export const FILING_CAM = { elev: 58, fov: 36, d0: 0.42, d1: 1.6, slide: [314, 360], pull: [374, 428] };
export const filingPose = (f) => {
  const C = FILING_CAM;
  const v = V_NAME + (V_DATE - V_NAME) * glide((f - C.slide[0]) / (C.slide[1] - C.slide[0]));
  const u = ease(f, C.pull[0], C.pull[1]);
  return { target: [PAGE.x, PAGE.y, pageZ(v)], dir: dirAt(C.elev), dist: C.d0 * Math.pow(C.d1 / C.d0, u), fov: C.fov };
};
const shots = () => perFrameShots(filingPose, w0.start, w0.end - 1);
export const ST = { id: "filing", origin: O_G, from: w0.start - 8, to: w0.end + 8, light: LIGHT49, lightGain: (f) => (f >= wG.start - 8 ? 2 : 1), shots, Scene, sfx: () => [] };
