// @ts-nocheck
// ★ V46 BuffettCash, builder V — DEC1 (253–307): "Buffett died on December 1."
//   A hard cut onto the same door, CLOSED (the whole control wheel in frame), its 24 bolts thrown, in quiet low light (one warm spot); a brass plate below the wheel,
//   its engraving DEC 1, 2026 lands on "December 1." (276). A slow push.
import React from "react";
import { WIN } from "./windows";
import { VScene } from "./v47_scene";
import { O_VAULT } from "./st_hook";
const w0 = WIN().dec1;
const shots = () => [
  { a: w0.start, b: w0.start, cut: true, pos: [-1.0, 2.75, 8.4], target: [0, 2.55, 0.8], fov: 34 },
  { a: w0.start + 1, b: w0.end + 10, pos: [-0.85, 2.72, 7.7], target: [0, 2.55, 0.8], fov: 34 },
];
const Scene = ({ f }) => (f > w0.start ? <VScene f={f} mode="dec1" /> : null);
const lightGain = (f) => (f > w0.start ? (f <= WIN().inflow.end + 8 ? 2 : 1) : 0);
export const ST = { id: "dec1", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.5, 0], shadowBox: 8, keyI: 0.28, fillI: 0.14, rimI: 0.25, key: [-6, 12, 10] }, lightGain, shots, Scene, sfx: () => [] };
