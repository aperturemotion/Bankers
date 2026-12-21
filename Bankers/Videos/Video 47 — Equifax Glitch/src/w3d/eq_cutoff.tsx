// @ts-nocheck
// ★ V47 builder C — CUTOFF (1729–1856): "But for a borrower near a lender's cutoff, a few points can decide the rate."
//   (side 2 of the honest part — calm overcast daylight, equal weight to the tower's honest1)
//   · 1729 (cut, moving): a glass-walled mortgage office, over the officer's empty chair to the desk and its monitor: the lender's CREDIT
//     REQUEST screen, CREDIT SCORE, a score bar with the CUTOFF line. A slow push to the screen.
//   · "borrower near" (1747–1762): the applicant's marker glides along the bar and stops JUST UNDER the line (2 points short — by
//     position only, no numbers); "a lender's cutoff," (1766–1790) the camera settles close on the bar and the CUTOFF label.
//   · "a few points" (1804–1823): the marker nudges past the line (eased 12 f); "can decide the rate." (1828–1836) the APPROVED badge
//     fades on, readable to 1856.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease, lerp } from "./kit";
import { CeqPbrSync } from "./ceq_pbr";
import { CutoffOffice, MON, sxy } from "./ceq_cutoff";
import { SC } from "./ceq_print";

export const O_CUT = [3200, 0, 300];
const W = (p) => [p[0] + O_CUT[0], p[1] + O_CUT[1], p[2] + O_CUT[2]];
const SP = (cx, cy, dz = 0) => { const [x, y] = sxy(cx, cy); return [MON.x + x, MON.y + y, MON.z + dz]; };
export const TU = () => {
  const w = WIN().cutoff, s0 = w.start;
  const but = wAt("but", s0 - 6), borrower = wAt("borrower", but), near = wAt("near", borrower), cutoff = wAt("cutoff", near);
  const few = wAt("few", cutoff), points = wAt("points", few), decide = wAt("decide", points), rate = wAt("rate", decide);
  return { s0, end: w.end, but, borrower, near, cutoff, few, points, decide, rate };
};
export const markerAt = (f, t) => {
  const x0 = SC.barX0 + 70, under = SC.cut - 78, over = SC.cut + 92;
  return lerp(lerp(x0, under, ease(f, t.borrower, t.borrower + 15)), over, ease(f, t.points, t.points + 12));
};
const Scene = ({ f }) => {
  const t = TU();
  return (
    <group>
      <CeqPbrSync />
      <CutoffOffice markerX={markerAt(f, t)} badge={ease(f, t.decide, t.decide + 3)} />
    </group>
  );
};
const shots = () => {
  const t = TU();
  const aim = SP(1300, 640);
  return [
    // over the empty chair: the desk, the monitor, the glass office behind
    { a: t.s0, b: t.s0, cut: true, pos: W([0.32, 1.36, 1.75]), target: W([0.02, 1.0, -0.42]), fov: 42 },
    { a: t.s0 + 1, b: t.cutoff - 4, pos: W([aim[0] + 0.03, aim[1] + 0.05, MON.z + 1.25]), target: W([aim[0], aim[1] - 0.07, aim[2]]), fov: 36 },
    { a: t.cutoff - 4, b: t.end + 10, pos: W([aim[0] + 0.0, aim[1] + 0.045, MON.z + 1.08]), target: W([aim[0], aim[1] - 0.065, aim[2]]), fov: 36 },
  ];
};
const w0 = WIN().cutoff;
export const ST = {
  id: "cutoff", origin: O_CUT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 0.9, -0.4], shadowBox: 3.5, keyI: 1.0, fillI: 0.55, rimI: 0.4, key: [-5, 7, 3] },
  shots, Scene, sfx: () => [],
};
