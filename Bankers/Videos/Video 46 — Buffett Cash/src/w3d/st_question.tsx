// @ts-nocheck
// ★ V46 v2 (2026-12-21), builder V — QUESTION (1754–1990): "So be honest. Would you keep that much in cash, or put it to work? Tell us below."
//   The callback: the vault from the plain steel hall, the door open, the rows of cash inside, $352 / BILLION (Plus Jakarta) over the aisle;
//   one slow straight pull-back (z only) through the voice and on under the BANKER$ close.
import React from "react";
import { WIN } from "./windows";
import { VScene } from "./v49_world";
import { straightMove } from "./v49_cam";
import { O_VAULT, LIGHT_OPEN } from "./st_hook";
const w0 = WIN().question;
const T = [0, 2.9, -8];
const shots = () => [
  { a: w0.start, b: w0.start, cut: true, pos: [0, 3.0, 21], target: T, fov: 32 },
  ...straightMove(w0.start + 1, w0.end, [0, 3.0, 21], [0, 3.0, 28], T, 32, { k: 3, step: 10 }),
];
const Scene = ({ f }) => (f > w0.start ? <VScene f={f} mode="question" /> : null);   // not in the overlap with honest2
export const ST = { id: "question", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT_OPEN, shots, Scene, sfx: () => [] };
