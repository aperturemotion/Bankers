// @ts-nocheck
// ★ V46 BuffettCash, builder V — HOOK (0–131): "Warren Buffett built a $352 billion pile of cash."
//   Frame 0 already moving: a fast push across the navy vault hall toward Berkshire's round vault door, the door already swinging open (44° at
//   frame 0, 110° by 50, ≤ 1.7°/f); inside, the front block of banded $100 stacks wears a paper band whose print $352 BILLION lands on
//   "$352 billion" (35); "pile of cash." (97–130): the camera flies in through the door, low over the stacks running off into the dark.
import React from "react";
import { WIN } from "./windows";
import { VScene } from "./v47_scene";
import { cueAt } from "../bnx/SfxLayer";
export const O_VAULT = [0, 0, 0];
const w0 = WIN().hook;
export const LIGHT_OPEN = { target: [0, 1.5, -2], shadowBox: 16, keyI: 1.5, fillI: 0.38, rimI: 0.55, key: [-9, 14, 10] };
const shots = () => [
  { a: -10, b: -10, cut: true, pos: [0.6, 4.2, 44], target: [-0.2, 2.4, -4], fov: 30 },
  { a: -9, b: 33, pos: [0.2, 3.3, 10.5], target: [0.55, 2.0, -4.6], fov: 30 },
  { a: 33, b: 96, pos: [0.0, 3.5, 7.0], target: [0.55, 2.0, -4.6], fov: 32 },
  { a: 92, b: 118, pos: [0.2, 4.7, -1.0], target: [-0.8, 2.0, -24], fov: 38 },
  { a: 112, b: 150, pos: [-1.0, 4.1, -3.0], target: [-1.0, 1.9, -24], fov: 37 },
];
const Scene = ({ f }) => (f <= 139 ? <VScene f={f} mode="hook" /> : null);
export const ST = { id: "hook", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT_OPEN, shots, Scene,
  sfx: () => [cueAt("a45_rumble", 0, 50, 0.15)] };   // the heavy door's swing (frames 0–50, hookDeg)
