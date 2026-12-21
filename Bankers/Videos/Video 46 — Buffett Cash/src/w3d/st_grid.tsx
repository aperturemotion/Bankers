// @ts-nocheck
// ★ V46 v2 (2026-12-21) builder G — GRID (435–534), the film's ONE grid: "About 9 of every 10 dollars are in Treasury bills."
//   Timur: "The visuals look disgusting. There's no correlation to the actual context … People need to visualize this differently …
//   the right side has some little box saying cash … The lights are too in the way. The background looks disgusting of the wall."
//   The same clean room (g49_set.tsx), its right half: TEN equal stacks of cash bricks on the concrete floor (5 × 2) before the steel
//   wall. Cut in (435) square on, settled; ONE straight slow push in along the view axis (g49_set.glide) to the end. On "9 of every
//   10 dollars" (444) the wall line 9 OF 10 DOLLARS fades up and NINE stacks turn, one by one (4 f apart, back row then front row, left
//   to right), into Treasury-bill stacks — a T-bill-blue sleeve wiping down each from the top in 8 f; the tenth (front right) stays cash.
//   "Treasury" (505): TREASURY BILLS fades up under it in the same blue. No lamps, no little boxes, no plates on the floor.
import React from "react";
import { WIN } from "./windows";
import { Room49, GT49, LIGHT49, GRID, perFrameShots, dirAt, glide, O_G } from "./g49_set";
import { FILING_TO } from "./st_filing";

const w0 = WIN().grid;
const Scene = ({ f }) => (f > FILING_TO ? <Room49 f={f} /> : null);
export const GRID_CAM = { elev: 32, fov: 36, d0: 6.6, d1: 6.45, push: [437, 525], target: [GRID.cx, 0.72, -0.25] };
export const gridPose = (f) => {
  const C = GRID_CAM;
  const u = glide((f - C.push[0]) / (C.push[1] - C.push[0]));
  return { target: C.target, dir: dirAt(C.elev), dist: C.d0 * Math.pow(C.d1 / C.d0, u), fov: C.fov };
};
const shots = () => perFrameShots(gridPose, w0.start, w0.end - 1);
export const ST = { id: "grid", origin: O_G, from: w0.start - 8, to: w0.end + 8, light: LIGHT49, lightGain: (f) => (f <= FILING_TO ? 0 : 1), shots, Scene, sfx: () => [] };
