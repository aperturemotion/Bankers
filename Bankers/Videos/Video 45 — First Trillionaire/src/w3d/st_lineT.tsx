// @ts-nocheck
// ★ V45 STORY REBUILD (2026-12-19 pm) station LINET (2125–2466, origin [0,0,0]; builder T) — THE NASDAQ IN THE SNOW, THE LAST PICTURE.
//   "So where did the trillion go? Nowhere. It was never money. It was a price, and a price changes every time the market opens."
//   (voice ends 2358; the BANKER$ close covers the world from ≈ 2378)
//   · cut in on the tower in falling snow, the wrap still showing December's copy ($946,000,000,000 under the trillion rule, $54 BILLION
//     SHORT); on "price," (2252) the ticker band SPCX $152.41 / DEC 17 CLOSE rolls in; on "market" (2333) it rolls to MARKET OPEN. One
//     slow pull-back and rise, centred, no reversal; nothing new after 2358. The integrator's outro carries on along the last shot.
import React from "react";
import { WIN } from "./windows";
import { AX, onWrap, camAt } from "./t46_led";
import { TT, DAYT } from "./t46_prog";
import { TScene, drawsSet } from "./t46_scene";

const Scene = ({ f }) => (drawsSet("lineT", f) ? <TScene f={f} /> : null);
const W0 = () => WIN().lineT;
const shots = () => {
  const w = W0(), t = TT();
  return [
    { a: w.start, b: w.start, cut: true, pos: camAt(45, 38, 9.0), target: onWrap(45, 27.6), fov: 34 },
    { a: w.start, b: w.end + 8, pos: camAt(45, 58, 11.0), target: onWrap(45, 25.4), fov: 34 },
  ];
};
const sfx = () => [];
export const ST = { id: "lineT", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.6, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
