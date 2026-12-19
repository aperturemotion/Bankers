// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) station LINET (1932 → 2098, origin [0,0,0]; builder T) — THE NASDAQ IN THE SNOW, THE LAST PICTURE.
//   "He lost the price that made him one."  (voice ends 1990; the BANKER$ close covers the world from ≈ 2010)
//   · cut in on the tower in falling snow, the wrap still showing December's copy ($946,000,000,000 under the trillion mark, $54 BILLION
//     SHORT); the ticker band SPCX $152.41 / DEC 17 CLOSE — the price — rolls in on "price" (1952). One slow pull-back and rise, centred,
//     the whole tower coming into the frame; nothing new after 1990. The integrator's outro continues along the last shot.
import React from "react";
import { WIN } from "./windows";
import { TowerSet } from "./t46_tower";
import { AX, onWrap, camAt } from "./t46_led";
import { content, nowRows } from "./t46_prog";

const SNOW = { c: [24, 15, 24], s: [50, 32, 50] };
const Scene = ({ f }) => <TowerSet f={f} season="dec" rows={nowRows(true)} content={content} snowBox={SNOW} />;
const shots = () => {
  const w = WIN().lineT;
  return [
    { a: w.start, b: w.start, cut: true, pos: camAt(45, 38, 9.0), target: onWrap(45, 27.0), fov: 34 },
    { a: w.start, b: w.end + 8, pos: camAt(45, 60, 18.0), target: onWrap(45, 27.6), fov: 34 },
  ];
};
const sfx = () => [];
const W0 = () => WIN().lineT;
export const ST = { id: "lineT", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.6, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
