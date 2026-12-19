// @ts-nocheck
// ★ V45 STORY REBUILD (2026-12-19 pm) station OPEN (1320–1428, origin [0,0,0]; builder T) — THE NASDAQ AT DAWN.
//   "So every morning the market opens, his fortune gets a new price."
//   · cut in on the tower at blue first light (the June set: no snow, the street still wet from the night, the street lights still on,
//     a few lit windows, a pale blue sky behind the towers); MARKET OPEN rolls in on "market" (1351);
//   · the ticker band SPCX $160.95 / JUNE 12 CLOSE on "fortune" (1385), rolling to SPCX $152.41 / DEC 17 CLOSE on "new" (1409), whole on
//     "price." (1413) — each a real close. One slow push and rise.
import React from "react";
import { WIN } from "./windows";
import { AX, onWrap, camAt } from "./t46_led";
import { TT, DAYT } from "./t46_prog";
import { TScene, drawsSet } from "./t46_scene";

const Scene = ({ f }) => (drawsSet("open", f) ? <TScene f={f} /> : null);
const W0 = () => WIN().open;
const shots = () => {
  const w = W0(), t = TT();
  return [
    { a: w.start, b: w.start, cut: true, pos: camAt(49, 40, 5.0), target: onWrap(45, 31.4), fov: 32 },
    { a: w.start, b: w.end + 30, pos: camAt(46.5, 34.5, 8.4), target: onWrap(45, 31.4), fov: 32 },
  ];
};
const sfx = () => [];
export const ST = { id: "open", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 1.15, fillI: 0.95, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
