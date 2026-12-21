// @ts-nocheck
// ★ V46 v2 (2026-12-21) builder T — LOAN (649–810): "Here's what almost nobody understands. A Treasury bill is a short loan to the US
//   government."  The clean loan desk (t49_set.tsx): plain oak desk, brushed-steel wall, Jakarta print, one Plate style, no gold.
//   · cut in, then ONE straight push in on the cash bundle (left zone) through "Here's what almost nobody understands.";
//   · "Treasury bill" — the T-bill (PAL.TBILL, printed TREASURY BILL) tumbles down into the front lane and settles on "bill";
//   · "short loan" — the cash slides right along the back lane to the Treasury side; the camera slides straight across with it (x only);
//   · "US government." — the U.S. TREASURY plate on the wall over the cash.
import React from "react";
import { WIN } from "./windows";
import { Set49, Lights49, K, O_T, T, XL, XR } from "./t49_set";

export { O_T };
const W = (p) => [p[0] + O_T[0], p[1] + O_T[1], p[2] + O_T[2]];
// the framing: the left zone seen from the front, 28° down. The push only changes the distance along the view line (single axis);
// the slide only changes x (single axis). The STEPS station uses the same framings.
export const AIM_L = [XL, T + 0.03, 0.12];
const DIR = (() => { const v = [0, 0.47, 0.88], n = Math.hypot(...v); return v.map((c) => c / n); })();
export const camAt = (aim, d) => aim.map((c, i) => c + DIR[i] * d);
export const D_NEAR = 1.6, D_FAR = 2.15, SLIDE = XR - XL;   // the right framing centres on the Treasury column
export const shiftX = (p, dx) => [p[0] + dx, p[1], p[2]];

const Scene = ({ f }) => {
  const k = K();
  if (f > WIN().loan.end + 8) return null;
  return (
    <group>
      {f >= k.L0 && f < k.L1 && <Lights49 />}
      <Set49 f={f} />
    </group>
  );
};
export const LOAN_CUT = 784;   // integrator: hard cut to the Treasury side (word 'to' 770, 'US' 781)
const shots = () => {
  const k = K();
  return [
    { a: k.L0, b: k.L0, cut: true, pos: W(camAt(AIM_L, D_FAR)), target: W(AIM_L), fov: 36 },
    // "Here's what almost nobody understands.": the straight push in
    { a: k.L0 + 1, b: k.cashA - 22, pos: W(camAt(AIM_L, D_NEAR)), target: W(AIM_L), fov: 36 },
    // "short loan to the US government": straight across with the cash to the Treasury side
    // (integrator 2026-12-21) a 1.35 m slide in ~36 f measured 112 px/f — a whip. Instead: the cash slides out of the left framing and a
    //   HARD CUT at LOAN_CUT (between "to the" and "US", the cash between the two framings) lands on the Treasury side as it slides in;
    //   then one slow straight push in along the view axis. LOAN_CUT is listed in Main's SAME_ORIGIN_CUTS.
    { a: LOAN_CUT, b: LOAN_CUT, cut: true, pos: W(shiftX(camAt(AIM_L, D_NEAR + 0.12), SLIDE)), target: W(shiftX(AIM_L, SLIDE)), fov: 36 },
    { a: LOAN_CUT + 1, b: k.L1 + 8, pos: W(shiftX(camAt(AIM_L, D_NEAR), SLIDE)), target: W(shiftX(AIM_L, SLIDE)), fov: 36 },
  ];
};
const w0 = WIN().loan;
// Main's house light is kept near zero here: the scene's own soft neutral light (Lights49) is mounted by exactly one station at a time,
// so nothing doubles or changes at the loan/steps cut (two HouseLights split the gain and only one casts, which halved the shadows).
export const LIGHT_T = { target: [0, T, 0], shadowBox: 2, keyI: 0.0001, fillI: 0, rimI: 0, key: [-2, 4, 3] };
export const ST = { id: "loan", origin: O_T, from: w0.start - 8, to: w0.end + 8, light: LIGHT_T, shots, Scene, sfx: () => [] };
