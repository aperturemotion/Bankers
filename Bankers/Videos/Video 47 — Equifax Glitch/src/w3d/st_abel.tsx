// @ts-nocheck
// ★ V46 BuffettCash, builder V — ABEL (534–649): "Greg Abel, chief executive since January, decides what happens to it."
//   Close on the closed door's control wheel (its lower half) and the brass nameplate below it: GREG ABEL / CEO engraved on "Greg Abel,"
//   (538), SINCE JAN 1, 2026 on "January," (586); on "decides" (611) the wheel turns by itself (130°, ≤ 5.3°/f) and the 24 bolts withdraw
//   with it. A slow push. The door stays shut.
import React from "react";
import { WIN } from "./windows";
import { VScene, TV } from "./v47_scene";
import { cueAt } from "../bnx/SfxLayer";
import { O_VAULT } from "./st_hook";
const w0 = WIN().abel;
const shots = () => [
  { a: w0.start, b: w0.start, cut: true, pos: [0.15, 2.0, 5.5], target: [0, 1.84, 0.96], fov: 36 },
  { a: w0.start + 1, b: w0.end + 10, pos: [0.08, 1.96, 4.75], target: [0, 1.86, 0.96], fov: 36 },
];
const Scene = ({ f }) => <VScene f={f} mode="abel" />;
export const ST = { id: "abel", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 2.0, 0.5], shadowBox: 8, keyI: 0.7, fillI: 0.22, rimI: 0.4, key: [-6, 12, 10] }, shots, Scene,
  sfx: () => { const t = TV(); return [cueAt("b45_gear", t.decides, 39, 0.35), cueAt("e45_latch", t.decides + 44, 13, 0.3)]; } };   // the wheel's gear train turning; the bolts home
