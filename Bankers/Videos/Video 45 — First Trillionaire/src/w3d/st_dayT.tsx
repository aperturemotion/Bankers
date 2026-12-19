// @ts-nocheck
// ★ V45 STORY REBUILD (2026-12-19 pm) station DAYT (257–613, origin [0,0,0]; builder T) — THE NASDAQ, JUNE 12, 2026, a wet June night.
//   "On June 12, SpaceX's shares started trading on the Nasdaq, at a hundred and fifty dollars each. By the closing bell, Bloomberg and
//    Forbes agreed: Elon Musk was worth about $1.1 trillion."
//   · cut in settled, low on the cross street, on the front-right of the wrap (θ 64): JUNE 12, 2026 on "June 12," (263); SPACEX on
//     "SpaceX's" (292); NASDAQ: SPCX on "Nasdaq," (347) while the camera glides in; FIRST TRADE / $150.00 — the biggest type — on "fifty" (388);
//   · "By the closing bell," (431–464) the camera moves round the wrap to the left and up its face (θ 18): BLOOMBERG (465), FORBES (480),
//     ELON MUSK (514) and both $1.1 TRILLION figures ON "$1.1 trillion." (550). A slow push, settled for the cut at 613.
import React from "react";
import { WIN } from "./windows";
import { AX, onWrap, camAt } from "./t46_led";
import { TT, DAYT } from "./t46_prog";
import { TScene, drawsSet } from "./t46_scene";

const Scene = ({ f }) => (drawsSet("dayT", f) ? <TScene f={f} /> : null);
const W0 = () => WIN().dayT;
const shots = () => {
  const w = W0(), t = TT();
  const A = DAYT.thA, B = DAYT.thB;
  return [
    { a: w.start, b: w.start, cut: true, pos: camAt(A + 3, 34, 2.0), target: onWrap(A, 15.4), fov: 34 },
    { a: w.start, b: t.nasdaq - 40, pos: camAt(A + 2.5, 32.6, 2.4), target: onWrap(A, 15.6), fov: 34 },
    // the glide in to the price (lands on "fifty")
    { a: t.nasdaq - 40, b: t.fifty + 4, pos: camAt(A - 1, 23, 5.5), target: onWrap(A, 15.6), fov: 32 },
    { a: t.fifty + 4, b: t.closing - 4, pos: camAt(A - 1.5, 22.4, 5.8), target: onWrap(A, 15.6), fov: 32 },
    // "By the closing bell,": round the wrap to the left and up to the index rows
    { a: t.closing - 4, b: t.bloom + 4, pos: camAt(B + 2, 38, 14.0), target: onWrap(B, 28.0), fov: 30 },
    { a: t.bloom + 4, b: w.end + 30, pos: camAt(B, 36.4, 14.4), target: onWrap(B, 28.1), fov: 30 },
  ];
};
const sfx = () => [];
export const ST = { id: "dayT", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.7, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
