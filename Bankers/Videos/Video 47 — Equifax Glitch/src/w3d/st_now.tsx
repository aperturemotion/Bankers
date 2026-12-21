// @ts-nocheck
// ★ V45 v5 (2026-12-19 evening) station NOW (1781–1958, origin [0,0,0]; builder N) — THE NASDAQ TOWER IN SNOWY TIMES SQUARE, WIDE —
//   the film's ONE tower scene. "By December 17, Bloomberg had him at nine hundred forty-six billion. $54 billion short."
//   Timur on v4: "make it more zoomed out … too zoomed in and too still … the house in the background is not actually seen … throughout the
//   whole scene of the tower, the snow is present and there's no glitches." The set is T's MarketSite at 4 Times Square (copied to
//   n46_tower / n46_led / n46_prog) with N's upgrades: real PBR street (asphalt_snow), paver pavements, granite kerbs, snow banks (snow_02),
//   yellow cabs in the slush, and the snow re-built without one-frame pops (n46_snow).
//   · hard cut in (1781) on the WHOLE tower from the far corner of the plaza, low: the wrap, its crown, 4 Times Square rising into the
//     snow, the neighbouring blocks, the avenue and the cross street with cabs, kerbs, the subway entrance, the steam stack;
//   · one slow crane IN and UP (no reversal) that settles on the wrap's copy by "nine" and keeps creeping through end + 8:
//     DECEMBER 17, / 2026 on "December 17," (1789) · BLOOMBERG on 1834 · the $1,000,000,000,000 mark on "him" (1844) ·
//     $946,000,000,000 ON "nine" (1850) · $54 BILLION / SHORT on "$54 billion" (1895). Caps 2.3 m on the wrap ≈ 98–104 px in the
//     settled framing (≈ 16.5 m wide at the wrap; the opening shows the whole tower and its street).
import React from "react";
import { WIN, wAt } from "./windows";
import { AX, onWrap, camAt } from "./n46_led";
import { content, nowRowsN } from "./n46_prog";
import { TowerSet, T46_FOG } from "./n46_tower";

const W0 = () => WIN().now;
// the shop window (dec4, origin [−800,0,0]) is mounted until now.start + 8: the tower draws only once the camera has cut here
const Scene = ({ f }) => (f >= W0().start + 1 ? <TowerSet f={f} season="dec" rows={nowRowsN()} content={content} fog={T46_FOG * 0.85} /> : null);
const shots = () => {
  const w = W0(), nine = wAt("nine", w.start);
  return [
    { a: w.start, b: w.start, cut: true, pos: camAt(39, 82, 4), target: onWrap(45, 22), fov: 44 },
    { a: w.start + 1, b: nine, pos: camAt(43.5, 42, 15), target: onWrap(45, 28.3), fov: 40 },
    { a: nine, b: w.end + 12, pos: camAt(46, 39.5, 17), target: onWrap(45, 28.1), fov: 40 },
  ];
};
const sfx = () => [];
export const ST = { id: "now", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [AX[0], 16, AX[1]], shadowBox: 34, keyI: 0.6, fillI: 0.42, rimI: 0.9, key: [-8, 34, 30] }, shots, Scene, sfx };
