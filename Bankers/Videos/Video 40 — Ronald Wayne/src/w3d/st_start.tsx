// @ts-nocheck
// ★ V40 station START (builder C): "On April 1, 1976, Jobs and Wozniak started Apple." (430–567)
//   A suburban garage at night (c_garage.tsx), its sectional door rolled up and the cool light of the fluorescent tube spilling down the
//   drive; the workbench at the back: an oscilloscope with a steady trace, a soldering iron in its coil, a parts-drawer cabinet, a clamp
//   lamp (the warm practical) over a BARE printed-circuit board; above it the wall calendar APRIL 1976 (the 1st — a Thursday — ringed).
//   · ARRIVAL (cut at start, the boundary atari → start): B tilts up out of Atari's window into the navy night sky; we start in the navy
//     sky over the garage (≥ 80 % sky) and CRANE DOWN onto it — the lit door, the drive, the house beside it — and glide straight on
//     through the open door to the bench: the calendar APRIL 1976 is square and legible over the bench on "April 1, 1976," (by ~500).
//   · "Jobs and Wozniak started Apple." — the camera sinks from the calendar onto the bench (the bare board, the scope's trace, the iron)
//     and PUSHES INTO THE BENCH'S WOOD (clear butcher block in front of the board) until the grain fills the frame at 567: the boundary
//     start → contract (B lands on the wood desk top beside the typewriter and pulls back). It keeps easing in through 575.
import React from "react";
import { WIN, wAt } from "./windows";
import { GarageSet, KEY } from "./c_garage";
import { A1, A1_TOP, SCHEM_C, TV, TOPY } from "./c_apple1";
import { toW, orb } from "./c_cam";

export const GARAGE_O = [800, 0, 0];
const O = GARAGE_O, Wp = toW(O);
export const T = () => { const w = WIN().start; return { start: w.start, end: w.end, april: wAt("April 1, 1976,", w.start - 10), jobs: wAt("jobs", w.start) }; };
const Scene = ({ f }) => <GarageSet mode="start" origin={O} />;
const A1C = [A1.x + 0.1, A1_TOP + 0.04, A1.z + 0.06];   // the Apple-1 with its keyboard and the TV's prompt beside it   // the Apple-1's centre (a hair above its chips)
// the TV's screen (c_apple1 Television: screen at local [-0.05, 0, d/2 + 0.01], cabinet turned TV.ry)
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const TVN = [Math.sin(TV.ry), 0, Math.cos(TV.ry)];
const TVC = [TV.x - 0.05 * Math.cos(TV.ry) + (TV.d / 2 + 0.01) * Math.sin(TV.ry), TOPY + TV.h / 2 + 0.012, TV.z + 0.05 * Math.sin(TV.ry) + (TV.d / 2 + 0.01) * Math.cos(TV.ry)];
const shots = () => {
  const t = T();
  return [
    // rev 2 ARRIVAL (B's Atari exit fills the frame with an arcade CRT): we land on the Apple-1's TV screen at the same size — its
    // monitor prompt — and pull back in ONE slow move to the whole bench wall: the Apple-1, the TV, the pegboard, the cork board and
    // the calendar APRIL 1976 legible on "April 1, 1976," …
    { a: t.start, b: t.start, cut: true, pos: Wp(add(TVC, TVN, 0.35)), target: Wp(TVC), fov: 40 },
    { a: t.start + 1, b: t.april + 74, pos: Wp([0.12, 1.55, -0.75]), target: Wp([0.02, 1.22, -3.4]), fov: 42 },
    // "Jobs and Wozniak started Apple." — the glide ENDS on the Apple-1 (lit by the work lamp, centred: board, keyboard, the TV's prompt)
    { a: t.jobs - 4, b: t.end - 26, pos: Wp(orb(A1C, 6, 40, 0.88)), target: Wp(A1C), fov: 40 },
    // … then a short final push into the hand-drawn schematic beside it (paper → B's typewriter page)
    { a: t.end - 32, b: t.end + 1, pos: Wp(orb(SCHEM_C, 4, 64, 0.3)), target: Wp(SCHEM_C), fov: 40 },
    { a: t.end + 1, b: t.end + 24, pos: Wp(orb(SCHEM_C, 4, 66, 0.25)), target: Wp(SCHEM_C), fov: 40 },
  ];
};
const sfx = () => [];
export const ST = { id: "start", origin: O, from: WIN().start.start - 8, to: WIN().start.end + 8,
  light: { target: [0, 0, -1], key: KEY, keyColor: "#C8DAF6", shadowBox: 6.5, keyI: 1.7, fillI: 0.35, rimI: 0.9 }, shots, Scene, sfx };
