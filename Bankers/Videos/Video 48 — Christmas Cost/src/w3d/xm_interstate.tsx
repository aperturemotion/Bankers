// @ts-nocheck
// ★ V48 builder D — INTERSTATE: "Now, the honest part. AAA still expects about 121 million Americans to travel, almost exactly the record."
//   ONE glide by day: from high over the median, both packed carriageways and the gantry's board in the middle of the frame (E's boarding
//   pass → the board), in to the board, which turns to 121 MILLION / TRAVELERS on "121 million"; from there the view sinks steadily to the traffic
//   running away under the gantry, the board still whole at the top, the lane line up the middle (→ E's runway centre line).
import React from "react";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { InterstateSet, GAN } from "./d48_interstate";

const O = [3000, 0, 600], W0 = WIN().interstate, w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const LAND = wAt("121 million", W0.start), LOW = wAt("almost", LAND);
export const ST = {
  id: "interstate", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 0, -46], shadowBox: 34, keyPos: [-24, 26, 26], keyI: 2.7, keyColor: "#FFEBD2", fillI: 1.35, rimI: 0.5 },
  shots: () => glide([
    { pos: w([-6.5, 11.2, 7]), target: w([-0.6, 6.4, -GAN.d]), fov: 40 },
    { pos: w([-0.4, 8.5, -16.7]), target: w([0, 5.9, -GAN.d]), fov: 40 },
    { pos: w([0, 7.6, -17.1]), target: w([0, 2.5, -GAN.d]), fov: 40 },
  ], { a: W0.start, e: W0.end + 8, settle: { k: 1, f: LAND + Math.round(0.18 * (LOW - LAND)) }, v0: 0.5 }),
  Scene: ({ f }) => { const k = f < LAND ? 0 : f === LAND ? 0.7 : 1; return <InterstateSet f={f - W0.start} on={f > W0.start && f <= W0.end} a={f < LAND - 4 ? 1 : f < LAND - 1 ? 0.25 : 0} b={k} />; },
  sfx: () => [],
};
