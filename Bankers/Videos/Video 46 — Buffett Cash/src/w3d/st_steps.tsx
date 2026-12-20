// @ts-nocheck
// ★ V46 builder T — STEPS (810–1020), the film's ONE steps chart: "You pay about $9,894 for a three-month bill. Three months later, the
//   government pays you $10,000."  The same place as LOAN (t47_set.tsx), one glide on from it: the Treasury's three stone steps, each
//   riser with a carved, gilded tablet — MONTH 1, MONTH 2, MONTH 3.
//   · "$9,894" (833): the brick's tag turns to the camera: $9,894;  "three-month" (911): 3-MONTH BILL is stamped on it;
//   · "Three months later," (940–961): the brick climbs the steps, one step per beat (MONTH 1, MONTH 2, MONTH 3);
//   · "pays you" (987–996): a layer of new $100 bundles slides onto the brick from the Treasury side (it has grown); "$10,000." (995):
//     the tag turns again: $10,000; then +$106 INTEREST stands up beside it (999–1006), readable to 1020.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease, easeOut, clamp01 } from "./kit";
import { PbrSync } from "./v46_pbr";
import { LoanSet, LoanLights, brickOnSteps, CART_STOP } from "./t47_set";
import { TL, tagTheta, tagFaces, SetGate, O_T, LIGHT_T } from "./st_loan";

const W = (p) => [p[0] + O_T[0], p[1] + O_T[1], p[2] + O_T[2]];
export const TS = () => {
  const w = WIN().steps, s0 = w.start;
  const buy = wAt("$9,894", s0), month = wAt("three-month", buy), three = wAt("three", month + 5), later = wAt("later,", three);
  const pays = wAt("pays", later), par = wAt("$10,000.", pays);
  return { s0, end: w.end, buy, month, three, later, pays, par, hops: [three - 4, three + 6, three + 16] };
};
// the back-over: a gentle overshoot as the second tag stands up (easeOutBack over 7 f)
const backOut = (f, a, b) => { const x = clamp01((f - a) / (b - a)); const c = 1.4; return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const Scene = ({ f }) => {
  const l = TL(), t = TS();
  if (f <= WIN().loan.end + 8) return null;     // the loan station draws the shared place until its own `to`
  const k = { loan: l.loan, buy: t.buy, par: t.par, month: t.month };
  const tf = tagFaces(f, k);
  const hopped = f >= t.hops[0];
  return (
    <group>
      <PbrSync />
      <SetGate />
      <LoanLights />
      <LoanSet cart={CART_STOP} brick={hopped ? brickOnSteps(f, t.hops) : null} theta={tagTheta(f, k)} tagA={tf.a} tagB={tf.b}
        grow={clamp01((f - (t.par - 8)) / 9)} interest={backOut(f, t.par + 4, t.par + 11)} />
    </group>
  );
};
const shots = () => {
  const t = TS();
  return [
    // the glide on from LOAN: down to the brick at the foot of the steps
    { a: t.s0 + 2, b: t.buy - 14, pos: W([-0.55, 1.35, 4.9]), target: W([0, 0.75, 8.0]), fov: 40 },
    // "$9,894" … "three-month bill.": the tag close, riser MONTH 1 behind the cart
    { a: t.buy - 6, b: t.month + 16, pos: W([-0.3, 1.0, 5.75]), target: W([0, 0.66, 7.8]), fov: 36 },
    // "Three months later,": back and up to keep all three steps and the climbing brick whole
    { a: t.three - 6, b: t.later + 8, pos: W([-0.45, 1.75, 4.55]), target: W([0, 1.0, 9.0]), fov: 40 },
    // "the government pays you $10,000.": in on the top step, the tag and the second tag
    { a: t.pays - 4, b: t.end + 8, pos: W([-0.5, 2.0, 7.6]), target: W([-0.4, 1.55, 10.0]), fov: 38 },
  ];
};
const w0 = WIN().steps;
export const ST = { id: "steps", origin: O_T, from: w0.start - 8, to: w0.end + 8, light: LIGHT_T, shots, Scene, sfx: () => [] };
