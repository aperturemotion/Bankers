// @ts-nocheck
// ★ V45 v5 (2026-12-19 evening, Timur picked hook 1) station HOOK (0–257, origin [4000,0,0]; builder H) — THE ARMORED TRUCK.
//   "In June, one man became the first trillionaire in history. Six months later, he isn't one. Nobody took the money. So where did it go?"
//   · frame 0 already moving: low behind an armored cash truck at a bank's loading dock on a rain-wet June night, its rear doors
//     centred, the camera pushing in toward the sealed handle (the viewer wants the doors to open); the security seal tag on the
//     keeper reads $1,000,000,000,000, framed close and readable on "trillionaire" (64); held through "in history." (95);
//     an eased pull-back to the whole rear, at rest by 112;
//   · hard cut on "Six" (118) to the SAME framing in DECEMBER: snow on the roof, the dock and the ground, falling; no seal now.
//     A slow push; the lock rods turn (136–152, the lever swings out of its keeper as if worked from inside) and on "he isn't one."
//     (157–164) the heavy doors swing open (≤ 2°/f, caught by their hold-backs at 240): the interior lights come on — the steel box is
//     EMPTY: bare shelves, straps hanging. "Nobody took the money." (181–212): the slow push into the empty box; "So where did it go?"
//     (216–251): held, drifting; settled through the cut at 257.
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { TruckScene, H46, T_R, T_L, catchAt } from "./h46_scene";

export const H_ORIGIN = [4000, 0, 0];
const P = (x, y, z) => [H_ORIGIN[0] + x, H_ORIGIN[1] + y, H_ORIGIN[2] + z];
const Scene = ({ f }) => <TruckScene f={f} mode="hook" />;
const W0 = () => WIN().hook;
// the tag's printed figure sits at truck (0.57, 1.31, 0.092)
const TAGC = [0.57, 1.31, 0.092];
const shots = () => {
  const w = W0(), h = H46();
  return [
    { a: -10, b: -10, pos: P(1.55, 1.02, 11.2), target: P(0.2, 1.62, 0), fov: 36 },
    // the push: from low behind the truck to the seal tag, landing on "trillionaire"
    { a: -10, b: h.tri + 2, pos: P(TAGC[0] + 0.04, TAGC[1] + 0.03, TAGC[2] + 1.02), target: P(TAGC[0], TAGC[1], TAGC[2]), fov: 32 },
    { a: h.tri + 2, b: 92, pos: P(TAGC[0] + 0.05, TAGC[1] + 0.035, TAGC[2] + 0.98), target: P(TAGC[0], TAGC[1] + 0.003, TAGC[2]), fov: 32 },
    // after "history.": the eased pull-back to the whole rear, at rest by 112
    { a: 92, b: 113, pos: P(1.0, 1.72, 7.4), target: P(0.08, 1.92, 0), fov: 34 },
    // the cut on "Six" (same pose: June → December)
    { a: h.six - 1, b: h.six - 1, cut: true, pos: P(1.0, 1.72, 7.4), target: P(0.08, 1.92, 0), fov: 34 },
    // the slow push while the rods turn and the doors open
    { a: h.six + 2, b: 180, pos: P(0.62, 1.82, 5.2), target: P(0.04, 1.92, -0.6), fov: 35 },
    // "Nobody took the money.": into the empty box
    { a: 176, b: 246, pos: P(0.14, 1.95, 2.25), target: P(0.0, 1.84, -3.4), fov: 38 },
    { a: 246, b: w.end + 8, pos: P(0.12, 1.96, 2.0), target: P(0.0, 1.84, -3.4), fov: 38 },
  ];
};
// sound, each on its action: the rods' bolts letting go, the heavy doors moving, the light switch, the hold-backs catching
const sfx = () => {
  const h = H46();
  return [
    cueAt("e45_latch", h.handleR[1] - 3, 13, 0.3),
    { ...cueAt("a45_rumble", h.doorR + 1, 70, 0.15), fade: 18 },
    cueAt("flick", h.lightOn[0], 2, 0.18),
    cueAt("thud", catchAt(h.doorR, T_R), 6, 0.24),
  ];
};
export const ST = { id: "hook", origin: H_ORIGIN, get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [0, 1.5, -2], shadowBox: 11, keyI: 1.35, fillI: 0.55, rimI: 1.3, key: [3, 22, 8] }, shots, Scene, sfx };
