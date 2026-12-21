// @ts-nocheck
// ★ V47 builder C — RATESHEET (1120–1189): "And that number helps set your interest rate."
//   · 1120 (cut, moving): over a loan officer's desk at evening, the printed RATE SHEET (30-YEAR FIXED) on the leather pad, an amber
//     reading guide lying across the 7.15 % tier; the lamp's warm pool; a slow push down the sheet toward the tiers.
//   · "helps set" (1143–1155): the guide slides UP one tier to 7.40 % (eased 12 f, a hand-free slide along the sheet).
//   · "your interest rate." (1160–1197): the camera pushes in on the 7.40 % tier under the guide.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { CeqPbrSync } from "./ceq_pbr";
import { RateDesk, SHEET, rowZ } from "./ceq_rate";
import { RS } from "./ceq_print";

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
  const z = rowZ(3) + (rowZ(2) - rowZ(3)) * ease(f, t.helps + 1, t.helps + 13);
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
  return [
    // the whole sheet from the officer's side, its header up top, the tiers below
    { a: t.s0, b: t.s0, cut: true, pos: W(S(0.0, 0.36, 0.56)), target: W(S(0.0, -0.02)), fov: 46 },
    { a: t.s0 + 1, b: t.helps + 2, pos: W(S(0.005, 0.33, 0.52)), target: W(S(0.005, mid - 0.03)), fov: 46 },
    { a: t.helps + 2, b: t.your, pos: W(S(0.015, 0.3, 0.45)), target: W(S(0.015, mid - 0.02)), fov: 46 },
    // "your interest rate.": in on the 7.40 % tier under the guide
    { a: t.your, b: t.rate + 6, pos: W(S(rateX * 0.85, rowZ(2) + 0.16, 0.22)), target: W(S(rateX * 0.95, rowZ(2) - 0.006)), fov: 44 },
    { a: t.rate + 6, b: t.end + 10, pos: W(S(rateX * 0.86, rowZ(2) + 0.155, 0.212)), target: W(S(rateX * 0.95, rowZ(2) - 0.006)), fov: 44 },
  ];
};
const w0 = WIN().ratesheet;
export const ST = {
  id: "ratesheet", origin: O_RATE, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.78, 0], shadowBox: 2.2, keyI: 1.0, fillI: 0.3, rimI: 0.45, key: [-2.5, 5, 1.5] },
  shots, Scene, sfx: () => [],
};
