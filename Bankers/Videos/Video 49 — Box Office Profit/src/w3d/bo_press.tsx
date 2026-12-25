// @ts-nocheck
import React from "react";
import { WIN, wAt } from "./windows";
const O = [5000, 0, 400], W0 = WIN().press;
const Scene = ({ f }) => null;
export const ST = {
  id: "press", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 1, 0], shadowBox: 8, keyPos: [-6, 10, 8], keyI: 1, fillI: 0.4, rimI: 0.3 },
  shots: () => [{ a: W0.start, b: W0.end + 9, cut: true, pos: [O[0], 2, O[2] + 8], target: [O[0], 1, O[2]], fov: 40 }],
  Scene, sfx: () => [],
};
