// @ts-nocheck
// ★ V46 v2 (2026-12-21) builder T — STEPS (810–1020), the film's ONE steps chart: "You pay about $9,894 for a three-month bill. Three
//   months later, the government pays you $10,000."  The same clean desk as LOAN (t49_set.tsx), cut back to the left zone:
//   · "$9,894" over the bill;  "three-month" — the 3-MONTH BILL plate stands under it;
//   · "Three months later," — the bill slides right along the desk, the engraved MONTH 1 / MONTH 2 / MONTH 3 marks on the steel apron
//     darkening as it passes them; the camera slides straight across with it (x only);
//   · "pays you" — the matured bill slides on into the Treasury side, the cash comes forward into its place; "$10,000." — one more note tumbles onto the stack
//     (the interest), the figure counts $9,894 → $10,000 and +$106 INTEREST stands up beside it. Then a slow straight push in.
import React from "react";
import { WIN } from "./windows";
import { Set49, Lights49, K, O_T } from "./t49_set";
import { AIM_L, camAt, D_NEAR, SLIDE, shiftX, LIGHT_T } from "./st_loan";

const W = (p) => [p[0] + O_T[0], p[1] + O_T[1], p[2] + O_T[2]];
const Scene = ({ f }) => {
  const k = K();
  return (
    <group>
      {f >= k.S0 && f < k.S1 && <Lights49 />}
      {f > WIN().loan.end + 8 && <Set49 f={f} />}
    </group>
  );
};
const shots = () => {
  const k = K(), AIM_R = shiftX(AIM_L, SLIDE);
  return [
    // the cut back to the bill (the left zone), a little nearer than LOAN's opening, then a slow straight push while the price lands
    { a: k.S0, b: k.S0, cut: true, pos: W(camAt(AIM_L, D_NEAR + 0.12)), target: W(AIM_L), fov: 36 },
    { a: k.S0 + 1, b: k.tripA - 4, pos: W(camAt(AIM_L, D_NEAR)), target: W(AIM_L), fov: 36 },
    // "Three months later,": straight across with the bill
    { a: k.tripA, b: k.tripB, pos: W(shiftX(camAt(AIM_L, D_NEAR), SLIDE)), target: W(AIM_R), fov: 36 },
    // "$10,000.": a slow straight push in on the stack and its figure
    { a: k.par + 2, b: k.S1 + 8, pos: W(camAt(AIM_R, D_NEAR - 0.06)), target: W(AIM_R), fov: 36 },
  ];
};
const w0 = WIN().steps;
export const ST = { id: "steps", origin: O_T, from: w0.start - 8, to: w0.end + 8, light: LIGHT_T, shots, Scene, sfx: () => [] };
