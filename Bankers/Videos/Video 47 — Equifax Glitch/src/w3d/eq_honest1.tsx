// @ts-nocheck
// ★ V47 EquifaxGlitch, builder H — HONEST1 (1519–1729): "Now, the honest part. Equifax has said fewer than 300,000 consumers saw their score
//   move 25 points or more."  The tower's only return, on an overcast morning, low from the plaza (no cash). "Now, the honest part."
//   (1523–1555): a calm slow crane up the glass facade. "Equifax has said" (1555): a glide down to the monument sign by the entrance (the red
//   EQUIFAX wordmark on its white panel). Second movement (≈ 1594–1612): a glide right to the outdoor display by the doors: UNDER 300,000
//   lands on "300,000" (1606); 25+ POINTS on "25 points" (1682); held with a slow push to the end.
import React from "react";
import { WIN } from "./windows";
import { HeqScene } from "./heq_set";
import { O_H } from "./eq_hook";
import { keyPath } from "./heq_cam";
const w0 = WIN().honest1;
export const LIGHT_D = { target: [-4.5, 1, 21], shadowBox: 10, keyI: 2.1, fillI: 1.0, rimI: 0.8, key: [-10, 16, 12] };
// one Hermite glide, always drifting the same way (camera +x, aim yaw turning only one way): the slow crane up the facade from the far
//   left of the plaza, down onto the monument sign (≈ 1572), on to the display (settled 1603, before "300,000" at 1606), then a slow push.
const K_D = { pos: [-2.0, 1.5, 27.0], target: [-2.6, 1.45, 21.4], fov: 38 };
const K_E = { pos: [-2.1, 1.5, 26.3], target: [-2.6, 1.45, 21.4], fov: 38 };
const vSet = [...K_E.pos, ...K_E.target, K_E.fov].map((v, j) => (v - [...K_D.pos, ...K_D.target, K_D.fov][j]) / (w0.end + 8 - 1605));
const K0 = { pos: [-8.0, 1.05, 38.0], target: [-6.6, 25.0, 15], fov: 50 };
// ★ (integration, preview sweep) the tilt from the facade down to the sign ran at 158 px/f past the glass close up (the facade canvas read as
//   blocks, 1559–1570). Now the slow crane holds to 1555 and a hard cut on "Equifax has said" (1556) lands on the sign; the glide to the
//   display is unchanged.
const shots = () => [
  { a: w0.start, b: w0.start, cut: true, ...K0 },
  ...keyPath([
    { f: w0.start, ...K0, v: [0, 0.016, 0, 0, 0.04, 0, 0] },
    { f: 1536, pos: [-7.9, 1.4, 37.9], target: [-6.65, 25.5, 15.1], fov: 49.5, v: [0.006, 0.004, -0.05, 0, 0.02, 0, -0.03] },
    { f: 1555, pos: [-7.8, 1.5, 36.9], target: [-6.65, 25.9, 15.1], fov: 49, v: [0.006, 0.004, -0.05, 0, 0.02, 0, -0.03] },
  ], { raw: true, from: w0.start + 1, to: 1555 }),
  ...keyPath([
    { f: 1556, pos: [-7.05, 1.5, 28.1], target: [-7.2, 1.25, 20.2], fov: 36.5, v: [0.012, 0, -0.01, 0.01, 0.001, 0, -0.01] },
    { f: 1572, pos: [-6.55, 1.5, 27.75], target: [-6.75, 1.27, 20.25], fov: 36.3 },
    { f: 1605, ...K_D, v: vSet },
    { f: w0.end + 8, ...K_E, v: vSet },
  ], { raw: true, from: 1556 }).map((sh, i) => (i === 0 ? { ...sh, cut: true } : sh)),
];
const Scene = ({ f }) => <HeqScene f={f} mode="day" />;
export const ST = { id: "honest1", origin: O_H, from: w0.start - 8, to: w0.end + 8, light: LIGHT_D, shots, Scene, sfx: () => [] };
