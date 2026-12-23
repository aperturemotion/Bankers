// @ts-nocheck
// ★ V48 builder D — HIGHWAY: "Travel rose 21%."  One glide on an overpass at night: from the nearest tail lamps (the hand-over from C's candle
//   flames) up to the green roadside sign; its electronic insert lights +21% on the word; a slow push holds the sign to the end.
import React from "react";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { HighwaySet, SIGN } from "./d48_highway";

const O = [3000, 0, 0], W0 = WIN().highway, w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const LAND = wAt("21%.", W0.start);
export const ST = {
  id: "highway", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [2, 0, -22], shadowBox: 30, keyPos: [-16, 32, 14], keyI: 0.75, keyColor: "#A9C6F2", fillI: 0.62, rimI: 0.5 },
  shots: () => glide([
    { pos: w([3.2, 7.1, 1.0]), target: w([3.3, 2.85, -17]), fov: 45 },
    { pos: w([3.55, 7.35, 0.2]), target: w([3.75, 4.35, -18]), fov: 45 },
    { pos: w([3.75, 7.3, -1.2]), target: w([4.0, 4.4, -18]), fov: 45 },
  ], { a: W0.start, e: W0.end + 8, settle: { k: 1, f: LAND + 3 }, v0: 0.5 }),
  Scene: ({ f }) => <HighwaySet f={f - W0.start} on={f > W0.start && f <= W0.end} k={f < LAND ? 0 : f === LAND ? 0.6 : 1} />,
  sfx: () => [],
};
