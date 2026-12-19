// @ts-nocheck
// ★ V45 STORY REBUILD (2026-12-19 pm) station HOOK (0–257, origin [0,0,0]; builder T) — THE NASDAQ MARKETSITE, TIMES SQUARE.
//   "In June, one man became the first trillionaire in history. Six months later, he isn't one. Nobody took the money. So where did it go?"
//   · frame 0 already moving: low on the street looking up the wrap on a wet June night, rising toward the screen where the counter races
//     up through the hundreds of billions; NET WORTH on "became" (40); the counter lands EXACTLY on $1,000,000,000,000 on "trillionaire"
//     (64); FIRST TRILLIONAIRE / JUNE 2026 rolls in under it on "history." (95);
//   · hard cut on "Six" (118, the camera crawling, the same framing) to DECEMBER: snow, DECEMBER 2026 already on the band;
//     "he" (154): the $1,000,000,000,000 rule rolls in above and the counter rolls DOWN, landing on $946,000,000,000 on "one." (164);
//   · "Nobody took the money." (181–212): the camera pulls back and rises, the counter whole; "where" (221): the band rolls to WHERE DID
//     IT GO?; settled (a slow drift) through the cut at 257.
import React from "react";
import { WIN } from "./windows";
import { AX, onWrap, camAt } from "./t46_led";
import { TT, DAYT } from "./t46_prog";
import { TScene, drawsSet } from "./t46_scene";

const Scene = ({ f }) => (drawsSet("hook", f) ? <TScene f={f} /> : null);
const W0 = () => WIN().hook;
const shots = () => {
  const w = W0(), t = TT();
  return [
    { a: -10, b: -10, pos: camAt(40, 40, 1.6), target: onWrap(44, 18.5), fov: 38 },
    { a: -10, b: 62, pos: camAt(44.5, 35, 12.6), target: onWrap(45, 30.8), fov: 30 },
    // the crawl through the landing and across the June → December cut on "Six" (118)
    { a: 62, b: 172, pos: camAt(45, 34.2, 13.6), target: onWrap(45, 30.9), fov: 30 },
    // "Nobody took the money.": the pull-back and rise
    { a: 176, b: 244, pos: camAt(45, 44, 17.0), target: onWrap(45, 30.2), fov: 32 },
    { a: 244, b: w.end + 30, pos: camAt(45, 45.4, 17.5), target: onWrap(45, 30.2), fov: 32 },
  ];
};
const sfx = () => [];
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.7, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
