// @ts-nocheck
// ★ V45 STORY REBUILD (2026-12-19 pm) station NOW (1781–1958, origin [0,0,0]; builder T) — THE NASDAQ, DECEMBER 17, 2026, SNOW.
//   "By December 17, Bloomberg had him at nine hundred forty-six billion. $54 billion short."
//   · cut in settled on the front of the wrap in falling snow; DECEMBER 17, 2026 on "December 17," (1789); BLOOMBERG on 1834; the trillion
//     rule $1,000,000,000,000 on "him" (1844); $946,000,000,000 ON "nine" (1850), whole long before "billion." (1885);
//     $54 BILLION SHORT on "$54 billion" (1895). One slow glide up. Settled for the cut at 1958.
import React from "react";
import { WIN } from "./windows";
import { AX, onWrap, camAt } from "./t46_led";
import { TT, DAYT } from "./t46_prog";
import { TScene, drawsSet } from "./t46_scene";

const Scene = ({ f }) => (drawsSet("now", f) ? <TScene f={f} /> : null);
const W0 = () => WIN().now;
const shots = () => {
  const w = W0(), t = TT();
  return [
    { a: w.start, b: w.start, cut: true, pos: camAt(43.5, 35, 12.2), target: onWrap(44.5, 30.6), fov: 30 },
    { a: w.start, b: w.end + 30, pos: camAt(45, 33.6, 14.6), target: onWrap(45, 30.9), fov: 30 },
  ];
};
const sfx = () => [];
export const ST = { id: "now", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.6, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
