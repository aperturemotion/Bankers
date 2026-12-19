// @ts-nocheck
// ★ V45 v5 (builder A) station CLOSING (419–613, origin [100,0,-3000]) — WHAT $1.1 TRILLION IN CASH LOOKS LIKE.
//   "By the closing bell, Bloomberg and Forbes agreed: Elon Musk was worth about $1.1 trillion."
//   · the match cut out of the listing wall's $150.00: we open 17 cm over the $10,000 strap of a $100 bundle (the same size and place on
//     screen), under the lone work light; the camera pulls back and up out of the macro, and the warehouse is revealed: the aisle of
//     racking full of shrink-wrapped pallets of banded $100 bricks; the LED high-bays switch on row by row down the aisle from "closing"
//     (440 … 460); above the hung board, the industrial wall clock reads 4:00 — its second hand passes 12 and the minute hand steps on
//     "bell," (439);
//   · "Bloomberg" (465): the lamp over the left stack comes on — its placard BLOOMBERG; "Forbes" (480): the right stack's lamp — FORBES;
//   · "Elon Musk" (514): ELON MUSK wipes on across the amber LED board; "$1.1 trillion." (550): $1.1 TRILLION, the biggest type;
//     the camera keeps a slow pull-back to the settled framing (clock, board, both placards) through 613 + 8.
import React from "react";
import { WIN, wAt } from "./windows";
import { smoother, clamp01 } from "./kit";
import { Warehouse, HERO_PAL, PAL, heroLocal } from "./a46_ware";
import { BUN } from "./a_tower";
import { cueAt } from "../bnx/SfxLayer";

export const CLOSING_ORIGIN = [100, 0, -3000];
const T = () => {
  const w = WIN().closing, s0 = w.start;
  const closing = wAt("closing", s0), bell = wAt("bell,", closing), bloom = wAt("Bloomberg", bell), forbes = wAt("Forbes", bloom),
    elon = wAt("Elon", forbes), trill = wAt("$1.1 trillion.", elon);
  return { s0, end: w.end, closing, bell, bloom, forbes, elon, trill };
};
const stAt = (f) => {
  const t = T();
  return {
    secs: 60 + (f - t.bell) / 30,
    row: (i) => smoother((f - (t.closing + 9 + 4 * i)) / 4),
    a: smoother((f - t.bloom) / 4), b: smoother((f - t.forbes) / 4),
    w1: (f - t.elon) / 6, w2: (f - t.trill) / 6,
  };
};
const Scene = ({ f }) => <Warehouse f={f} st={stAt(f)} />;
const W = (p) => [p[0] + CLOSING_ORIGIN[0], p[1] + CLOSING_ORIGIN[1], p[2] + CLOSING_ORIGIN[2]];
export const heroTop = () => { const h = heroLocal(); return [HERO_PAL[0] + h[0], PAL.h + 0.001 + h[1] + BUN.t * 0.475, HERO_PAL[2] + h[2]]; };
const shots = () => {
  const t = T(), H = heroTop();
  return [
    // ★ the macro sits 0.85 m off at fov 20 (not 0.17 m at fov 40): kit's idle drift (±6 cm) swung a 0.17 m macro ~30° about the strap
    { a: t.s0, b: t.s0, cut: true, pos: W([H[0], H[1] + 0.85 * 0.707, H[2] + 0.85 * 0.707]), target: W(H), fov: 20 },
    // out of the macro: back and up until the clock, the board, both stacks and the lone pallet are in (one long geometric pull)
    { a: t.s0 + 1, b: t.elon - 4, pos: W([0.15, 2.2, 4.7]), target: W([0.05, 2.6, -1.0]), fov: 43 },
    // the slow continuing pull-back to the settled framing
    { a: t.forbes + 6, b: t.trill + 4, pos: W([0, 2.38, 5.9]), target: W([0, 2.5, -1.0]), fov: 42 },
    { a: t.trill + 4, b: t.end + 12, pos: W([0, 2.4, 6.05]), target: W([0, 2.5, -1.0]), fov: 42 },
  ];
};
const sfx = () => { const t = T(); return [
  cueAt("flick", t.closing + 9, 3, 0.15),        // the first high-bay row's contactor closing as it strikes
  cueAt("flick", t.bloom, 3, 0.18),              // the lamp over the BLOOMBERG stack (right) switching on
  cueAt("flick", t.forbes, 3, 0.18),             // the lamp over the FORBES stack (left) switching on
]; };
const w0 = WIN().closing;
export const ST = { id: "closing", origin: CLOSING_ORIGIN, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.2, -1], shadowBox: 10, keyI: 0.07, fillI: 0.1, rimI: 0.4, key: [-5, 10, 6] }, shots, Scene, sfx,
  lightGain: () => 0.5 };   // a dim warehouse: the house light at half, the room lit by its own lamps
