// @ts-nocheck
// ★ V45 REBUILD (2026-12-19) station NOW (1202 → 1414, origin [0,0,0]; builder T) — THE NASDAQ, DECEMBER 17, 2026, SNOW.
//   "On December 17, Bloomberg had him at about $946 billion. About $54 billion short."
//   · cut in settled on the front of the wrap in falling snow; DECEMBER 17, 2026 rolls in on "December 17," (1211); BLOOMBERG on 1253;
//     the trillion mark (a fine rule, $1,000,000,000,000) on "him" (1268); $946,000,000,000 on "$946 billion." (1282) under it;
//     $54 BILLION SHORT on "$54 billion" (1363). The camera: one slow glide up, the counter whole and big. Settled for the cut at 1414.
import React from "react";
import { WIN } from "./windows";
import { TowerSet } from "./t46_tower";
import { AX, onWrap, camAt } from "./t46_led";
import { content, nowRows } from "./t46_prog";

const SNOW = { c: [15, 22, 15], s: [32, 44, 32] };
const Scene = ({ f }) => <TowerSet f={f} season="dec" rows={nowRows(false)} content={content} snowBox={SNOW} />;
const shots = () => {
  const w = WIN().now;
  return [
    { a: w.start, b: w.start, cut: true, pos: camAt(43.5, 35, 12.2), target: onWrap(44.5, 30.6), fov: 30 },
    { a: w.start, b: w.end + 30, pos: camAt(45, 33.6, 14.6), target: onWrap(45, 30.9), fov: 30 },
  ];
};
const sfx = () => [];
const W0 = () => WIN().now;
export const ST = { id: "now", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.6, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
