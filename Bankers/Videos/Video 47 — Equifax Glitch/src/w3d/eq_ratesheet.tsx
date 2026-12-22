// @ts-nocheck
// ★ V47 rev 2 I1 — RATESHEET (1120–1189): "And that number helps set your interest rate."
//   1120 (cut, moving): over a loan officer's desk at evening, the printed RATE SHEET (30-YEAR FIXED, real table) on the leather pad, an
//   amber line guide with ruler ticks across the 7.15 % tier; a slow eased push down the sheet toward the tiers.
//   "helps set": the guide slides UP one tier to 7.40 % (eased over 16 f). "your interest rate.": the camera eases in on the 7.40 % tier.
//   Camera sampled per frame with the engine drift removed (perFrame) — one continuous eased move, no stepped holds.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { CeqPbrSync } from "./ceq_pbr";
import { RateDesk, SHEET, rowZ } from "./ceq_rate";
import { RS } from "./i1eq_print";
import { perFrame } from "./eq_office";
import { glide } from "./cameq_glide";

export const O_RATE = [3200, 0, 150];
const W = (p) => [p[0] + O_RATE[0], p[1] + O_RATE[1], p[2] + O_RATE[2]];
// a point on the sheet (sheet-local x, z) → station-local, through the sheet's small turn
const S = (x, z, y = 0) => { const c = Math.cos(SHEET.ry), s = Math.sin(SHEET.ry); return [SHEET.x + c * x + s * z, SHEET.y + y, SHEET.z - s * x + c * z]; };
export const TR = () => {
  const w = WIN().ratesheet, s0 = w.start;
  const and = wAt("and", s0 - 6), helps = wAt("helps", and), set = wAt("set", helps), your = wAt("your", set), rate = wAt("rate", your);
  return { s0, end: w.end, and, helps, set, your, rate };
};
const rateX = (RS.rateX - 330) / RS.w * SHEET.w - SHEET.w / 2;   // the rate figures' centre (sheet-local x)
const Scene = ({ f }) => {
  const t = TR();
  const z = rowZ(3) + (rowZ(2) - rowZ(3)) * ease(f, t.helps, t.helps + 16);
  return (
    <group>
      <CeqPbrSync />
      <RateDesk guideZ={z} />
    </group>
  );
};
const shots = () => {
  const t = TR();
  const mid = (rowZ(2) + rowZ(3)) / 2;
  // ★ rev 3 (CAM, Timur: "one smooth movement … not too fast"): ONE glide (cameq_glide) down the sheet and in onto the 7.40 % tier (the
  //   overlapping makeCam legs nearly stopped at 1155 and then rushed in at 30 px/f), landing on "rate." and pushing on slowly
  return glide([
    { pos: W(S(0.0, 0.3, 0.47)), target: W(S(0.0, -0.03)), fov: 44 },
    { pos: W(S(0.012, 0.3, 0.44)), target: W(S(0.012, mid - 0.025)), fov: 44 },
    { pos: W(S(rateX * 0.85, rowZ(2) + 0.16, 0.22)), target: W(S(rateX * 0.95, rowZ(2) - 0.006)), fov: 44 },
    { pos: W(S(rateX * 0.86, rowZ(2) + 0.15, 0.205)), target: W(S(rateX * 0.95, rowZ(2) - 0.006)), fov: 44 },
  ], { a: t.s0, e: t.end, settle: { k: 2, f: t.rate + 4 }, v0: 0.5, ramp: [0.35, 0.4] });
};
const w0 = WIN().ratesheet;
export const ST = {
  id: "ratesheet", origin: O_RATE, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.78, 0], shadowBox: 2.2, keyI: 1.0, fillI: 0.34, rimI: 0.45, key: [-2.5, 5, 1.5] },
  shots, Scene, sfx: () => [],
};
