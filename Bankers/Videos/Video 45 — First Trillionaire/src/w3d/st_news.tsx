// @ts-nocheck
// ★ V45 v5 (2026-12-19 evening) station NEWS (1001–1080; builder N) — "Three days later, he was below $700 billion."
//   THE NEWSPAPER ON A WET SIDEWALK (n46_news.tsx): night after rain, a folded broadsheet THE DAILY LEDGER, MONDAY, JULY 27, 2026 lying
//   in the warm pool of a bishop's-crook street lamp on wet concrete pavers; the wet street, the kerb, the hydrant, brick buildings with
//   lit windows across the street in the blue fog.
//   · hard cut in (1001) on the wide picture: the paper low in the frame in the lamp's pool, the post, the gleaming street, the buildings;
//   · "Three days later, he was below" — one slow push DOWN onto the paper (fov 42 → 30), the camera arriving over the front page
//     ON "$700 billion." (1048): MUSK BELOW / $700 BILLION (cap ≈ 0.046 m on the paper → ≥ 100 px at 1920), FORBES credit, the date line;
//   · it keeps creeping in through end + 8; the vault (V) is a hard cut between two settled slow framings.
//   Origin [−400, 0, 0]: its own place, far from the tower set at [0, 0, 0] (each of N's three places has its own origin, so every
//   boundary is a real cut in Main's CUT_CHIPS without a hand-listed same-origin cut).
import React from "react";
import { WIN, wAt } from "./windows";
import { NewsSet, paperPt } from "./n46_news";

export const NEWS_ORIGIN = [-400, 0, 0];
const O = NEWS_ORIGIN;
const add = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const Scene = ({ f }) => <NewsSet f={f} />;
const W0 = () => WIN().news;
// the settled framing over the front page, tipped 20° from vertical (the masthead toward the top of the frame)
export const newsSettle = (k = 0) => {
  const t = paperPt(0.5, 0.43), d = 1.5 - 0.1 * k, a = (70 * Math.PI) / 180;
  return { pos: add([t[0] + 0.01, t[1] + d * Math.sin(a), t[2] - d * Math.cos(a)]), target: add(t), fov: 30 };
};
const shots = () => {
  const w = W0(), f700 = wAt("$700 billion.", w.start);
  return [
    { a: w.start, b: w.start, cut: true, pos: add([-0.35, 1.6, -2.0]), target: add([0.0, 0.05, 0.35]), fov: 48 },
    { a: w.start + 1, b: f700 + 12, ...newsSettle(0) },
    { a: f700 + 8, b: w.end + 10, ...newsSettle(1) },
  ];
};
const sfx = () => [];
export const ST = {
  id: "news", origin: O, get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 0, 0], shadowBox: 6, keyI: 0.35, fillI: 0.42, rimI: 0.5, key: [-6, 10, 4] },
  shots, Scene, sfx,
};
