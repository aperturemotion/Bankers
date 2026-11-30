// @ts-nocheck
// ★ V40 station SALE (builder E): "But one sale stung. Later, he sold his copy of the contract for $500."   (window 1824–1978)
//   A collectibles dealer's glass counter at night (e_dealer.tsx): stamps, coins in flips, covers and a signed card under the glass,
//   a brass banker's lamp with a blue glass shade (the warm practical), a loupe, a receipt pad and pen; the shop's board
//   STAMPS · COINS · AUTOGRAPHS / BOUGHT & SOLD names the place (rule 10).
//   · rev 2 ARRIVAL (Timur: no lamp/glow transitions): the integrator's short cross-dissolve from D's ending onto a settled, slowly
//     drifting wide of the shop (board, album shelves, window, the counter and its lamp), then one slow glide in and down to the counter.
//   · "he sold his copy of the contract": the three pages (p_props ContractPages) slide across the glass into the lamp's light;
//     "$500.": the dealer's tag (p_props PriceTag) is laid on page 1 — the figure lives on the tag, landing on the word.
//   · EXIT (boundary 12, paper → paper): one final push down onto the pages with the tag, ending framed from above (pitch −64°,
//     0.47 m) — the auction opens on the same pages, the same size and angle, under the glass of their case.
import React, { useMemo } from "react";
import { ease } from "./kit";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { DealerSet, TOP, CONTRACT_C } from "./e_dealer";

export const O_SALE = [2500, 0, 0];
const O = O_SALE;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const T = () => {
  const w = WIN().sale, s0 = w.start;
  return { s0, end: w.end, stung: wAt("stung.", s0), sold: wAt("sold", s0), contract: wAt("contract", s0), p500: wAt("$500.", s0) };
};
// the actions: the pages slide in from "sold" to "contract"'s end; the tag lands on "$500." (falls 10 f, flat on the word + 2)
export const ACT = () => { const t = T(); return { slide: [t.sold - 2, t.contract + 10], tag: [t.p500 - 8, t.p500 + 2] }; };
const Scene = ({ f }) => {
  const a = useMemo(ACT, []);
  return <DealerSet slide={ease(f, a.slide[0], a.slide[1])} tag={ease(f, a.tag[0], a.tag[1])} />;
};
// the final framing (shared with the auction's first frame): from above the pages, pitch −64°, 0.47 m
export const PAPER_VIEW = { up: 0.42, back: 0.205, fov: 40 };
// rev 2: the opening wide of the shop (customer's side, a little above eye height and left of centre: the glide in then only descends and drifts right, the way the final push goes)
const SHOP_WIDE = { pos: [-0.12, 2.05, 3.6], target: [-0.02, 1.48, -0.7], fov: 48 };   // the whole board in frame
const shots = () => {
  const t = T();
  const C = CONTRACT_C;
  return [
    // rev 2 (Timur: "don't do the transition with the lamps … just make like a normal smooth transition"): the integrator's short
    // cross-dissolve from D's ending lands on a SETTLED wide of the shop — the board, the shelves of albums, the window, the lit counter
    // with its lamp — the camera barely moving at first
    { a: t.s0, b: t.s0, cut: true, pos: Wp(SHOP_WIDE.pos), target: Wp(SHOP_WIDE.target), fov: SHOP_WIDE.fov },
    // one slow glide in and down to the counter (the lamp, its pool on the glass, the stock under it) as the line goes on
    { a: t.s0 + 1, b: t.sold + 4, pos: Wp([0.02, TOP + 0.92, 1.2]), target: Wp([-0.04, TOP - 0.02, -0.16]), fov: 42 },
    // the one final move: down onto the pages as they slide in and the tag is laid on them
    { a: t.sold - 6, b: t.end - 1, pos: Wp([C[0], TOP + PAPER_VIEW.up, C[2] + PAPER_VIEW.back]), target: Wp([C[0], TOP, C[2]]), fov: PAPER_VIEW.fov },
  ];
};
const Overlay = () => null;
// sound (rules 14/16/18): the pages sliding over the glass (spans the slide), the tag's light tap as it lands
const sfx = () => {
  const a = ACT();
  return [
    { ...cueAt("ov_paper_flutter", a.slide[0], a.slide[1] - a.slide[0], 0.28), fade: 8 },
    cueAt("flick", a.tag[1] - 1, 6, 0.5),
  ];
};
const w0 = WIN().sale;
export const ST = { id: "sale", origin: O, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, TOP, 0], shadowBox: 2.2, keyI: 0.55, fillI: 0.3, rimI: 0.7, key: [-2.5, 4.5, 3.2] }, shots, Scene, Overlay, sfx };
