// @ts-nocheck
// ★ V46 v2 (2026-12-21), builder V — ABEL (534–649): "Greg Abel, chief executive since January, decides what happens to it."
//   The role shown by an object (no likeness): a steel key slides into the closed door's wheel just before "Greg" (538), a paper tag hanging
//   from its bow: GREG ABEL / CEO SINCE JAN 2026 (clean46 Plate). On "decides" (611) the key turns and the wheel turns with it (130°), the
//   tag swaying and settling. One slow straight pull-back (along the view line only) from the tag to the wheel.
import React from "react";
import { WIN } from "./windows";
import { VScene, TV, V, WHEEL_Z } from "./v49_world";
import { straightMove } from "./v49_cam";
import { cueAt } from "../bnx/SfxLayer";
import { O_VAULT, LIGHT_OPEN } from "./st_hook";
const w0 = WIN().abel;
// the tag's centre (hung from the key's bow end: WHEEL_Z + 0.17 + shank 0.34 + 0.03 + 2 × bow 0.12)
const T = [0, V.CY - 0.36, WHEEL_Z + 0.78];
const dir = [0.22, 0.05, 1], n = Math.hypot(...dir), U = dir.map((x) => x / n);
const at = (d) => [T[0] + U[0] * d, T[1] + U[1] * d, T[2] + U[2] * d];
const shots = () => [
  { a: w0.start, b: w0.start, cut: true, pos: at(3.0), target: T, fov: 34 },
  ...straightMove(w0.start + 1, w0.end - 2, at(3.0), at(4.4), T, 34, { k: 3, step: 8, bLast: w0.end + 10 }),
];
// drawn only while it is the picture, so its fill light never touches the neighbouring stations in their overlap frames
const Scene = ({ f }) => (f > w0.start && f <= w0.end ? <VScene f={f} mode="abel" /> : null);
export const ST = { id: "abel", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8,
  light: { ...LIGHT_OPEN, target: [0, 2.5, 0.5], shadowBox: 8 }, shots, Scene,
  sfx: () => { const t = TV(); return [cueAt("b45_gear", t.decides, 39, 0.35), cueAt("e45_latch", t.decides + 40, 13, 0.3)]; } };   // the wheel's gear train turning; the bolts home
