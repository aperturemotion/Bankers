// @ts-nocheck
// ★ V45 v5 (2026-12-19 evening) station DEC4 (1563–1781; builder N) — "Then, on December 4, both stocks fell on the same day, and more
//   than $36 billion of his fortune disappeared."
//   THE ELECTRONICS-SHOP WINDOW ON A SNOWY NIGHT (n46_shop.tsx): a brick shop front with the lit fascia CITY ELECTRONICS, six TVs of
//   different sizes in the window, snow falling in front of the glass, snow on the sill, the slushy street.
//   · hard cut in (1563) from the street: the whole shop front (ELECTRONICS fascia, the window of five TVs, snow on the sill), all screens on the markets ident; a push in to the left pair;
//   · "on December 4," (1586) — every screen rolls to FRIDAY / DECEMBER 4 / 2026 (cap 0.2 m on the 65″ pair ≥ 96 px in this framing);
//   · "both" (1619) — the SpaceX half (65″ top, 32″) rolls to SPACEX / $131.54 / ▼ ABOUT −5% in red;
//     "stocks" (1624) — the Tesla half (65″ lower, 55″, 85″) to TESLA / $410.59 / ▼ ABOUT −3%;
//   · "fell on the same day, and more than" — one slow sideways glide (truck right) to the big 85″;
//   · "$36 billion" (1695) — the 85″ rolls to DECEMBER 4, 2026 / MORE THAN / $36 BILLION / LOST IN ONE DAY / FORBES; slow push to end + 8.
//   Origin [−800, 0, 0]: its own place (N's tower is at [0,0,0]).
import React from "react";
import { WIN, wAt } from "./windows";
import { ShopSet, TVS } from "./n46_shop";

export const DEC4_ORIGIN = [-800, 0, 0];
const O = DEC4_ORIGIN;
const add = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const W0 = () => WIN().dec4;
// the tower set (now, origin 0) is mounted from now.start − 8: this set stops drawing once the camera has cut away (now.start + 1 on)
const Scene = ({ f }) => (f <= WIN().now.start ? <ShopSet f={f} /> : null);
const look = (t, d, dx = 0, dy = 0, fov = 34) => ({ pos: add([t[0] + dx, t[1] + dy, t[2] + d]), target: add(t), fov });
const shots = () => {
  const w = W0(), dec4 = wAt("december 4,", w.start), d36 = wAt("$36 billion", w.start), fell = wAt("fell", w.start);
  const A = TVS[0].c, C = TVS[2].c;
  const pair = [A[0], 2.08, -1.35], big = [C[0], C[1] - 0.02, C[2]];
  return [
    { a: w.start, b: w.start, cut: true, ...look([-0.12, 2.45, -1.2], 12.0, 0.4, 0.35) },
    { a: w.start + 1, b: dec4 + 4, ...look(pair, 6.45, 0.2, 0.12) },
    { a: dec4 + 4, b: fell + 4, ...look(pair, 6.25, 0.16, 0.1) },
    { a: fell, b: d36 - 2, ...look(big, 6.2, -0.1, 0.1) },
    { a: d36 - 2, b: w.end + 10, ...look(big, 5.95, -0.08, 0.08) },
  ];
};
const sfx = () => [];
export const ST = {
  id: "dec4", origin: O, get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 1.5, 0], shadowBox: 8, keyI: 0.3, fillI: 0.32, rimI: 0.45, key: [-6, 9, 8] },
  shots, Scene, sfx,
};
