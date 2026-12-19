// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) station DAYT (212 → 423, origin [0,0,0]; builder T) — THE NASDAQ, JUNE 12, 2026.
//   "SpaceX started trading on the Nasdaq. That day, Bloomberg and Forbes put Musk at about $1.1 trillion."
//   · cut in settled on the front-right of the wrap (wet June night); SPACEX rolls in on "SpaceX" (216); NASDAQ: SPCX on "Nasdaq." (256),
//     then the smaller line FIRST TRADE $150 / CLOSE $160.95;
//   · "That day," the camera carries on round the cylinder to the left and up its face: FRIDAY, JUNE 12, 2026 rolls in on "day," (285);
//     BLOOMBERG on 307, FORBES on 322, and both their figures $1.1 TRILLION on "$1.1 trillion." (362). Settled on the two rows for 423.
import React from "react";
import { WIN } from "./windows";
import { TowerSet } from "./t46_tower";
import { AX, onWrap, camAt } from "./t46_led";
import { TT, content, dayTRows, DAYT } from "./t46_prog";

const Scene = ({ f }) => <TowerSet f={f} season="jun" rows={dayTRows()} content={content} fog={0.0075} armless={[0, 1, 2, 3]} reach={0.93} />;
const shots = () => {
  const w = WIN().dayT, t = TT(), A = DAYT.thA, B = DAYT.thB;
  return [
    // the cut lands WIDE on the street (wet June night): the whole wrap, the street storey, storefronts, street lights, the wet asphalt
    // throwing the screen's light toward the lens; SPACEX rolls in at this width
    { a: w.start, b: w.start, cut: true, pos: camAt(A + 8, 60, 1.7), target: onWrap(A + 2, 15.2), fov: 48 },
    { a: w.start, b: w.start + 26, pos: camAt(A + 7.2, 59, 1.9), target: onWrap(A + 2, 15.4), fov: 48 },
    // the glide in to the copy (NASDAQ: SPCX lands on "Nasdaq." during its last third)
    { a: w.start + 22, b: t.nasdaq + 14, pos: camAt(A - 1, 40, 4.6), target: onWrap(A - 0.5, 13.3), fov: 30 },
    // "That day," lands over SPACEX, then the move round the wrap to the left and up its face, to the two index rows
    { a: t.day + 2, b: t.forbes + 8, pos: camAt(B, 33, 14.0), target: onWrap(B, 27.6), fov: 30 },
    { a: t.forbes - 4, b: w.end + 30, pos: camAt(B - 1.0, 32.5, 14.4), target: onWrap(B - 0.5, 27.7), fov: 30 },
  ];
};
const sfx = () => [];
const W0 = () => WIN().dayT;
export const ST = { id: "dayT", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.7, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
