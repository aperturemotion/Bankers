// @ts-nocheck
// STUB — the builder of "corridor" replaces this file.
import React from "react";
import { WIN } from "./windows";
const O = [2000, 0, 400], W0 = WIN().corridor;
export const ST = { id: "corridor", origin: O, from: W0.start - 8, to: W0.end + 8, light: { target: [0, 0.5, 0], shadowBox: 4, keyI: 1, fillI: 0.5 },
  shots: () => [{ a: W0.start, b: W0.start, cut: true, pos: [O[0], 1.4, O[2] + 4], target: [O[0], 0.6, O[2]], fov: 36 }, { a: W0.start, b: W0.end + 8, pos: [O[0] + 0.5, 1.5, O[2] + 3.6], target: [O[0], 0.6, O[2]], fov: 36 }],
  Scene: () => <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#3a6ea5" /></mesh>, sfx: () => [] };
