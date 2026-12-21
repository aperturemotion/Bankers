// @ts-nocheck
// ★ V46 v2 (2026-12-21), builder V — HOOK (0–131): "Warren Buffett built a $352 billion pile of cash."
//   Frame 0 already moving: ONE straight push (exponential ease-out, z only) across the plain steel hall, through Berkshire's round grey-steel
//   door (already swinging open: 63° at frame 0, 110° by 50), into the vault's aisle between the rows of cash; $352 / BILLION (Plus Jakarta,
//   extruded) counts up over the aisle on "$352 billion" (35). No rails, ropes or lamps (Timur, 2026-12-21).
import React from "react";
import { WIN } from "./windows";
import { VScene } from "./v49_world";
import { straightMove } from "./v49_cam";
import { cueAt } from "../bnx/SfxLayer";
export const O_VAULT = [0, 0, 0];
const w0 = WIN().hook;
export const LIGHT_OPEN = { target: [0, 1.5, -4], shadowBox: 18, keyI: 1.35, fillI: 0.12, rimI: 0.15, key: [-7, 13, 9] };
export const AXIS = { y: 2.9, aim: { offset: [0, -1.05, -10] } };   // one view direction for hook + inflow: level in x, 6° down
export const aimAt = (z) => [0, AXIS.y + AXIS.aim.offset[1], z + AXIS.aim.offset[2]];
export const HOOK_END_Z = -1.4;
const shots = () => [
  { a: -10, b: -10, cut: true, pos: [0, AXIS.y, 30], target: aimAt(30), fov: 32 },
  ...straightMove(-9, 118, [0, AXIS.y, 30], [0, AXIS.y, HOOK_END_Z], AXIS.aim, 32, { k: 5 }),
];
const Scene = ({ f }) => (f <= 139 ? <VScene f={f} mode="hook" /> : null);
export const ST = { id: "hook", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT_OPEN, shots, Scene,
  sfx: () => [cueAt("a45_rumble", 0, 50, 0.15)] };   // the heavy door's swing (frames 0–50, hookDeg)
