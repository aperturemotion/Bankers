// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) station HOOK (0 → 180, origin [0,0,0]; builder T) — THE NASDAQ MARKETSITE, TIMES SQUARE, AT NIGHT.
//   "In June, Elon Musk became the first trillionaire in history. Six months later, he isn't one."
//   · frame 0, already moving: low on the corner plaza looking up the LED wrap of 4 Times Square on a wet June night; the camera rises
//     slowly toward the screen, where a big counter is already racing up through the hundreds of billions;
//   · "Elon Musk" (28): ELON MUSK rolls in over it; "became" (48): NET WORTH; the counter slows as it nears the trillion (the wait) and
//     lands EXACTLY on $1,000,000,000,000 on "trillionaire" (73); "history." (104): FIRST TRILLIONAIRE / JUNE 2026 rolls in under it;
//   · hard cut ON "Six" (127) to the SAME framing in DECEMBER: snow falling, snow on the ledges, the date band reads DECEMBER 2026;
//     "he" (158): a fine rule marked $1,000,000,000,000 rolls in above the counter and the counter rolls DOWN, landing on
//     $946,000,000,000 on "one." (168), under the line. Settled from ≈ 172 (hard cut out at 180).
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { TowerSet } from "./t46_tower";
import { AX, onWrap, camAt } from "./t46_led";
import { TT, content, hookRows } from "./t46_prog";

const SNOW = { c: [15, 22, 15], s: [32, 44, 32] };
const Scene = ({ f }) => {
  const t = TT(), season = f >= t.six ? "dec" : "jun";
  return <TowerSet key={season} f={f} season={season} rows={hookRows()} content={content} snowBox={SNOW} />;
};
const shots = () => {
  const e = WIN().hook.end;
  return [
    // frame 0 is already moving: low on the plaza corner, looking up the wrap, rising toward the screen
    { a: -10, b: -10, pos: camAt(40, 40, 1.6), target: onWrap(44, 18.5), fov: 40 },
    { a: -10, b: 80, pos: camAt(44.5, 34.2, 13.4), target: onWrap(45, 31.0), fov: 30 },
    // the creep through the landing, the cut on "Six" (same framing) and the roll down; settled by ≈ 172
    { a: 74, b: e + 30, pos: camAt(45, 33.6, 14.4), target: onWrap(45, 31.1), fov: 30 },
  ];
};
const sfx = () => {
  const t = TT();
  return [cueAt("sub", t.tril, 22, 0.2)];   // the counter landing on the trillion
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.7, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
