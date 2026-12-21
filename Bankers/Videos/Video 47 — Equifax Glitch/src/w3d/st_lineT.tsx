// @ts-nocheck
// ★ V45 v5 (2026-12-19 evening) station LINET (2125–2466, origin [4000,0,0]; builder H) — THE SAME TRUCK AT A SNOWY BLUE DAWN.
//   "So where did the trillion go? Nowhere. It was never money. It was a price, and a price changes every time the market opens."
//   (voice ends 2358; the BANKER$ close covers the world from ≈ 2378)
//   · cut in behind the armored truck in the snow, its doors open, the box empty, the interior lights still on; a slow push to the
//     open doors through "So where did the trillion go?"; "Nowhere." (2187) the empty steel interior; "It was never money." held;
//   · on "It was a price," the camera rises and tilts up over the truck to the LED quote board on the building across the street:
//     SPCX $152.41 DEC 17 CLOSE (settled by ≈ 2296); on "market" (2333) its rows roll to MARKET OPEN as the dawn light comes up.
//     One slow move to the end; nothing new after 2358.
import React from "react";
import { WIN, wAt } from "./windows";
import { TruckScene } from "./h46_scene";
import { SET } from "./h46_set";
import { ease } from "./kit";

const O = [4000, 0, 0];
const P = (x, y, z) => [O[0] + x, O[1] + y, O[2] + z];
const Scene = ({ f }) => <TruckScene f={f} mode="lineT" />;
const W0 = () => WIN().lineT;
const BRD = () => P(SET.board.x, SET.board.y - 0.1, SET.farZ + 0.33);
const shots = () => {
  const w = W0(), price = wAt("price,", 2240);
  return [
    { a: w.start, b: w.start, cut: true, pos: P(-0.85, 1.58, 8.6), target: P(-0.05, 1.86, -1.6), fov: 34 },
    // "So where did the trillion go? Nowhere.": the slow push to the open doors, the empty box
    { a: w.start, b: 2214, pos: P(0.08, 1.9, 3.5), target: P(0.0, 1.84, -3.2), fov: 35 },
    { a: 2214, b: price - 14, pos: P(0.06, 1.93, 3.2), target: P(0.0, 1.84, -3.2), fov: 35 },
    // "It was a price,": rise and tilt up over the truck to the quote board across the street
    { a: price - 16, b: price + 44, pos: P(0.62, 3.9, 4.6), target: BRD(), fov: 30 },
    // one slow move to the end
    { a: price + 44, b: w.end + 8, pos: P(0.6, 3.75, 2.6), target: BRD(), fov: 29 },
  ];
};
const sfx = () => [];
export const ST = { id: "lineT", origin: O, get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 1.5, -2], shadowBox: 11, keyI: 1.45, fillI: 0.7, rimI: 1.2, key: [3, 22, 8] },
  // v6: every light at its final level from the first frame (the brief's hard rule; was a 1 → 1.3 ramp from "price" to "opens.")
  lightGain: () => 1.3, shots, Scene, sfx };
