// @ts-nocheck
// ★ V46 BuffettCash, builder V — QUESTION (1754–1990): "So be honest. Would you keep that much in cash, or put it to work? Tell us below."
//   The callback: the vault wide from the hall, the door open, the money lit inside, $352 BILLION on its band; one slow pull-back through
//   the voice and on under the BANKER$ close (from ≈ 1894) to 1990. No new objects.
import React from "react";
import { WIN } from "./windows";
import { VScene } from "./v47_scene";
import { O_VAULT, LIGHT_OPEN } from "./st_hook";
const w0 = WIN().question;
const shots = () => [
  { a: w0.start, b: w0.start, cut: true, pos: [-2.8, 3.8, 19], target: [0.8, 2.7, -3.0], fov: 34 },
  { a: w0.start + 1, b: w0.end + 10, pos: [-4.0, 4.8, 29], target: [0.8, 3.1, -2.5], fov: 35 },
];
const Scene = ({ f }) => <VScene f={f} mode="question" />;
export const ST = { id: "question", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT_OPEN, shots, Scene, sfx: () => [] };
