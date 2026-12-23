// @ts-nocheck
// ★ V48 builder D — PUMP: "and gasoline 22.2%."  One glide at the dispenser: from the nozzle and its hose (E's fuel hose under the wing) up the
//   working panel to the roller display under the lit GAS header; the blank rollers turn and stop on +22.2% on the word; the view keeps easing
//   up to the end with the warm display in the middle (→ F's fireplace).
import React from "react";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { PumpSet } from "./d48_pump";

const O = [3000, 0, 300], W0 = WIN().pump, w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const LAND = wAt("22.2%.", W0.start), GO = wAt("gasoline", W0.start);
export const ST = {
  id: "pump", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 1.2, 0], shadowBox: 5, keyPos: [-3.4, 6.4, 5.2], keyI: 1.25, keyColor: "#DCE9FF", fillI: 0.55, rimI: 0.9 },
  shots: () => glide([
    { pos: w([-0.14, 1.4, 3.35]), target: w([-0.04, 1.2, 0.28]), fov: 40 },
    { pos: w([0.16, 1.74, 3.5]), target: w([0.0, 1.55, 0.28]), fov: 40 },
    { pos: w([0.28, 1.8, 3.4]), target: w([0.0, 1.6, 0.28]), fov: 40 },
  ], { a: W0.start, e: W0.end + 8, settle: { k: 1, f: LAND + 4 }, v0: 0.5 }),
  Scene: ({ f }) => <PumpSet f={f} on={f > W0.start && f <= W0.end} land={{ a: GO + 1, b: LAND + 1 }} />,
  sfx: () => [{ s: "b45_gear", at: GO + 1, dur: LAND - GO, vol: 0.95, fadeIn: 2, fade: 3 }],
};
