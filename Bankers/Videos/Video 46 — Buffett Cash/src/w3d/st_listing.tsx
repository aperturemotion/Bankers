// @ts-nocheck
// ★ V45 v5 (builder A) station LISTING (257–419, origin [0,0,-3000]) — THE NASDAQ MARKETSITE STUDIO, JUNE 12, 2026.
//   "On June 12, SpaceX's shares started trading on the Nasdaq, at a hundred and fifty dollars each."
//   · cut in low on the left of the studio (the broadcast camera in the foreground, the podium, the curved LED wall, confetti in the
//     light); a slow dolly on an arc toward the middle of the wall while the items wipe on one by one:
//     JUNE 12, 2026 on "June 12," (263) · the SpaceX wordmark on "SpaceX's" (292) · NASDAQ: SPCX on "Nasdaq," (347) ·
//     FIRST TRADE on "hundred" (376) · $150.00 — the biggest type — on "fifty" (388);
//   · from "dollars" (395) a slow push INTO the $150.00 until it fills the frame at 419 — the match cut lands on the $10,000 strap
//     printed on a banded $100 bundle in the warehouse (st_closing), the same size and place on screen.
import React from "react";
import { WIN, wAt } from "./windows";
import { smoother, clamp01 } from "./kit";
import { Studio, ITEMS, SW } from "./a46_studio";
import { cueAt } from "../bnx/SfxLayer";

export const LISTING_ORIGIN = [0, 0, -3000];
const T = () => {
  const w = WIN().listing, s0 = w.start;
  const june = wAt("June 12,", s0), spacex = wAt("SpaceX's", june), nasdaq = wAt("Nasdaq,", spacex), hundred = wAt("hundred", nasdaq),
    fifty = wAt("fifty", hundred), dollars = wAt("dollars", fifty);
  return { s0, end: w.end, june, spacex, nasdaq, hundred, fifty, dollars };
};
const WIPE = 6;
const revAt = (f) => {
  const t = T(), at = { date: t.june, spacex: t.spacex, ticker: t.nasdaq, first: t.hundred, price: t.fifty };
  return (id) => smoother((f - at[id]) / WIPE);
};
const Scene = ({ f }) => <Studio f={f} rev={revAt(f)} />;
// the price's centre on the wall (θ = 0) and the distance at which its 2.75-m width fills 92 % of the frame (fov 40, 1080 × 1920)
const PRICE_Y = ITEMS.price.y, HF = Math.tan((20 * Math.PI) / 180) * (1080 / 1920);
const dFill = (frac) => ITEMS.price.w / frac / (2 * HF);
const W = (p) => [p[0] + LISTING_ORIGIN[0], p[1] + LISTING_ORIGIN[1], p[2] + LISTING_ORIGIN[2]];
const shots = () => {
  const t = T(), zW = -SW.R + 0.012, dEnd = dFill(0.9);
  return [
    { a: t.s0, b: t.s0, cut: true, pos: W([-3.5, 2.0, 0.6]), target: W([0.4, 4.6, -10]), fov: 44 },
    // the slow arc toward the middle (one long eased move; the camera rises as it swings)
    { a: t.s0 + 1, b: t.spacex + 30, pos: W([-2.2, 2.4, -0.1]), target: W([0.25, 3.9, -10]), fov: 42 },
    { a: t.spacex + 18, b: t.fifty + 4, pos: W([-0.35, 2.95, -0.45]), target: W([0.0, 3.3, -10]), fov: 40 },
    // "dollars": the slow push into the price until it fills the frame at the cut
    { a: t.dollars - 2, b: t.end, pos: W([0, PRICE_Y + 0.02, zW + dEnd]), target: W([0, PRICE_Y, zW]), fov: 40 },
    { a: t.end, b: t.end + 10, pos: W([0, PRICE_Y + 0.02, zW + dEnd - 0.05]), target: W([0, PRICE_Y, zW]), fov: 40 },
  ];
};
const sfx = () => [];
const w0 = WIN().listing;
export const ST = { id: "listing", origin: LISTING_ORIGIN, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.5, -5], shadowBox: 9, keyI: 0.85, fillI: 0.32, rimI: 0.7, key: [-4, 9, 7] }, shots, Scene, sfx };
