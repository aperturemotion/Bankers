// @ts-nocheck
// ★ V47 EquifaxGlitch, builder H — HOOK (0–147): "A computer glitch sent wrong credit scores and data on about 4 million Americans."
//   Frame 0 already moving fast over the night skyline toward the Equifax tower's lit crown wordmark (readable ≈ 0–14); the camera dives down
//   the curtain wall (≈ 10–32) to one lit floor-2 window and through its open pane (≈ 30–44) into the operations room. "wrong" (34): one code
//   line on the front-row monitor flickers red (2–3 f on/off) and stays red; "credit scores" (44–62): the score tiles on the monitor wall flip
//   red one by one from the left; the central display counts the flipped scores up to 4,000,000 SCORES, landing on "4 million" (94), held
//   settled to the end (a slow push).
import React from "react";
import { WIN } from "./windows";
import { ease, lerp3 } from "./kit";
import { keyPath } from "./heq_cam";
import { HeqScene } from "./heq_set";
export const O_H = [0, 0, 0];
const w0 = WIN().hook;
// ONE light for hook and fund (they share the place): the key from the front-left, through the glass into the room and onto the plaza
export const LIGHT_H = { target: [0, 6, 18], shadowBox: 16, keyI: 1.5, fillI: 0.42, rimI: 0.7, key: [-9, 14, 8] };
export const HOOK_TO = w0.end + 8;
// the approach shot's own pose at f (it is overridden from 11 on): its start S0 eased to S1 over −9…12, exactly as makeCam does
const S0 = { pos: [16, 84, 200], target: [0, 63.5, 15], fov: 38 }, S1 = { pos: [3, 67, 84], target: [0, 63.5, 15], fov: 38 };
const A10 = (f) => { const e = ease(f, -9, 12); return { pos: lerp3(S0.pos, S1.pos, e), target: lerp3(S0.target, S1.target, e), fov: 38 }; };
const A10v = (() => { const a = A10(9.5), b = A10(10.5); return [...b.pos.map((v, j) => v - a.pos[j]), 0, 0, 0, 0]; })();
export const shotsHook = () => [
  { a: -10, b: -10, cut: true, pos: [16, 84, 200], target: [0, 63.5, 15], fov: 38 },
  { a: -9, b: 13, pos: [3, 67, 84], target: [0, 63.5, 15], fov: 38 },
  // ★ (integration, preview sweep) the crane down the facade ran at up to 378 px/f and strobed the window grid (frames 12–21). Now the
  //   crown push holds to 13 and a hard cut at 14 lands level with the lit ops floor outside the glass; one push carries on into the room.
  ...keyPath([
    { f: 14, pos: [-0.55, 14.5, 33], target: [-0.9, 13.6, 12], fov: 42, v: [-0.01, -0.02, -0.75, -0.005, -0.004, -0.1, 0.06] },
    { f: 28, pos: [-0.7, 14.05, 24.2], target: [-0.98, 13.45, 10.5], fov: 43.5, v: [-0.01, -0.02, -0.62, -0.01, -0.01, -0.22, 0.1] },
    { f: 36, pos: [-0.85, 13.85, 18.4], target: [-1.1, 13.3, 8], fov: 45, v: [-0.01, -0.02, -0.6, -0.02, 0, -0.3, 0.1] },
    { f: 47, pos: [-0.95, 13.78, 13.65], target: [-1.25, 13.25, 6], fov: 46, v: [0.01, 0.005, -0.12, 0.02, 0.01, -0.2, 0] },
  ], { raw: true, from: 14, to: 46 }).map((sh, i) => (i === 0 ? { ...sh, cut: true } : sh)),
  { a: 46, b: 68, pos: [-0.5, 13.9, 12.4], target: [-0.2, 13.7, 3.2], fov: 44 },
  { a: 62, b: 96, pos: [0, 13.86, 10.7], target: [0, 13.86, 3.2], fov: 40 },
  { a: 94, b: 150, pos: [0, 13.86, 10.1], target: [0, 13.87, 3.2], fov: 38 },
];
// the hook draws the set until its `to`; fund draws it after (never both)
const Scene = ({ f }) => (f <= HOOK_TO ? <HeqScene f={f} mode="night" dark /> : null);
// while fund is also mounted (its from … hook's to) the two identical lights each get half the blend weight: the hook's doubles, fund's is 0
const lightGain = (f) => (f >= WIN().fund.start - 8 ? 2 : 1);
export const ST = { id: "hook", origin: O_H, from: w0.start - 8, to: HOOK_TO, light: LIGHT_H, lightGain, shots: shotsHook, Scene, sfx: () => [] };
