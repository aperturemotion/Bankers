// @ts-nocheck
// ★ V40 station AUCTION (builder E): "In January 2026, it sold for $2.5 million."   (window 1978–2094)
//   Christie's saleroom in New York (e_saleroom.tsx): the lot — the same three pages — in a glass vitrine on a pedestal, the rostrum with
//   CHRISTIE'S on its front and the gavel on its block, the bid board on the wall, rows of empty chairs.
//   · ARRIVAL (boundary 12, paper → paper): a CUT onto the pages in their case at the same size and angle as the sale's last frame (from
//     above, pitch −64°, 0.47 m), then one eased pull-back: first over the case to its lot card (LOT 242 · NEW YORK · 23 JANUARY 2026)
//     on "January 2026," — then on back and up over the chairs until the case, the rostrum and the board stand stacked in the frame.
//   · "it sold for $2.5 million.": the board's U.S. DOLLAR cells light and roll to 2,500,000, landing on "$2.5 million."; the gavel lifts
//     and strikes ONCE as the figure lands.
//   · EXIT (boundary 13, into A's line): one final push from the wide frame down into the pages in their case (≈ 10× in 44 f, the zoom
//     eased in log-distance), ending on the pages from above (pitch −64°, 0.47 m: the stack fills ~80 % of the frame's width) —
//     A lands on the contract lying at the money tower's foot at the same size and pulls back.
import React, { useMemo } from "react";
import { ease, clamp01 } from "./kit";
import { WIN, wAt, wEndAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { SaleroomSet, PAGES_C, CASE, GAVEL_A0, ROSTRUM, BOARD } from "./e_saleroom";

export const O_AUCTION = [2800, 0, 0];
const O = O_AUCTION;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const T = () => {
  const w = WIN().auction, s0 = w.start;
  return { s0, end: w.end, jan: wAt("January 2026,", s0), janEnd: wEndAt("January 2026,", s0), sold: wAt("sold", s0), mil: wAt("$2.5 million.", s0) };
};
// the board lights as "it sold for" begins and its cells land on "$2.5 million." (+2); the gavel lifts as the figure lands and strikes once
export const ACT = () => {
  const t = T();
  return { lit: [t.sold - 4, t.sold + 2], roll: [t.sold - 2, t.mil + 2], lift: [t.mil, t.mil + 6], strike: [t.mil + 6, t.mil + 9] };
};
const Scene = ({ f }) => {
  const a = useMemo(ACT, []);
  const lift = ease(f, a.lift[0], a.lift[1]);
  const down = clamp01((f - a.strike[0]) / (a.strike[1] - a.strike[0]));
  const hit = down * down;   // it falls (accelerating) onto the block
  const bounce = f > a.strike[1] && f < a.strike[1] + 6 ? 0.05 * Math.sin((Math.PI * (f - a.strike[1])) / 6) : 0;
  const swing = GAVEL_A0 - 0.55 * lift * (1 - hit) - bounce;
  // the cells roll with an ease-out (an odometer settling), the board's dollar row fading up as they start
  const r = clamp01((f - a.roll[0]) / (a.roll[1] - a.roll[0])), roll = 1 - Math.pow(1 - r, 3);
  return <SaleroomSet roll={roll} lit={ease(f, a.lit[0], a.lit[1])} swing={swing} />;
};
const PV = { up: 0.42, back: 0.205, fov: 40 };   // = st_sale PAPER_VIEW (the paper → paper match)
const CARD_MID = [CASE.x - 0.02, CASE.top + 0.024, CASE.z + 0.06];   // between the pages and the lot card in front of them
const WIDE = [0.45, 2.05, 3.3];                                       // the aisle's end, behind the last row of chairs
const shots = () => {
  const t = T(), C = PAGES_C;
  const a = ACT();
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wp([C[0], C[1] + PV.up, C[2] + PV.back]), target: Wp(C), fov: PV.fov },
    // ONE eased pull-back: up off the pages (the lot card in front of them comes into the frame on "January 2026,"), on back and up over
    // the chairs to the aisle's end — the case at the centre, the rostrum and the board above it (the zoom eased in log-distance)
    { a: t.s0 + 1, b: t.mil - 10, pos: Wp(WIDE), target: Wp([C[0], C[1] + 0.25, C[2]]), fov: 48 },
    // the final push: one move down into the pages in their case (it bows up a little so it comes over the case, not at its side)
    { a: t.mil - 16, b: t.end + 4, pos: Wp([C[0], C[1] + PV.up, C[2] + PV.back]), target: Wp(C), fov: PV.fov, arc: 0.6, raw: true },
  ];
};
const Overlay = () => null;
// sound (rules 14/16/18): the board's cells rolling (a soft click at their start and as they land), the gavel's one strike
const sfx = () => {
  const a = ACT();
  return [
    cueAt("ee_click_click_01", a.roll[0], 8, 0.16),
    cueAt("ee_click_click_01", a.roll[1] - 1, 8, 0.2),
    cueAt("gavel", a.strike[1], 24, 0.45),
  ];
};
const w0 = WIN().auction;
export const ST = { id: "auction", origin: O, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.0, -2.6], shadowBox: 6, keyI: 0.8, fillI: 0.34, rimI: 0.9, key: [-5, 9, 6] }, shots, Scene, Overlay, sfx };
