// @ts-nocheck
// ★ V46 builder T — LOAN (649–810): "Here's what almost nobody understands. A Treasury bill is a short loan to the US government."
//   One place with STEPS (t47_set.tsx, origin [1600, 0, 0]): the vault's loading door (open) at one end of a polished-marble gallery, the
//   US TREASURY front at the other.
//   · 649 (cut, already moving): the open round vault door seen from the gallery, the warm vault inside; "Here's what almost nobody
//     understands." the camera eases back away from the door (the slow push out of the vault door);
//   · "Treasury bill" (723–733): ONE banded brick with the Treasury-seal strap rides OUT of the vault on a brass-and-walnut rail cart, toward
//     the camera, which swings to its side as it passes;
//   · "loan" (762): the manila tag on the brick turns to the camera: LOAN;
//   · "US government." (781–804): the camera rises behind the cart as it reaches the Treasury's steps — the money has gone out to the
//     Treasury. The steps station continues in one glide.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease, clamp01 } from "./kit";
import { PbrSync } from "./v46_pbr";
import { useT47Invalidate } from "./t47_pbr";
import { LoanSet, LoanLights, cartZ } from "./t47_set";
import { tagTex } from "./t47_tex";

export const O_T = [1600, 0, 0];
const W = (p) => [p[0] + O_T[0], p[1] + O_T[1], p[2] + O_T[2]];
export const TL = () => {
  const w = WIN().loan, s0 = w.start;
  const here = wAt("here's", s0 - 8), treasury = wAt("treasury", here), bill = wAt("bill", treasury), loan = wAt("loan", bill), gov = wAt("government", loan);
  return { s0, end: w.end, here, treasury, bill, loan, gov, go: treasury - 47, stop: gov + 6 };
};
// the tag's turn and faces over BOTH stations (the steps station hands in its own word frames through the same function)
//   side A (+z at theta 0, hidden from the camera behind the cart) reads LOAN, then $10,000; side B (−z, toward the camera) is blank, then
//   $9,894 (+ the 3-MONTH BILL stamp). Each face changes only while it faces away. Three half-turns of 12 f (peak 28°/f) land on the words.
export const tagTheta = (f, k) => Math.PI * (ease(f, k.loan - 12, k.loan) + ease(f, k.buy - 12, k.buy) + ease(f, k.par - 12, k.par));
export const tagFaces = (f, k) => ({
  a: f < (k.buy + k.par) / 2 ? tagTex("loan") : tagTex("par", 1),
  b: f < k.loan + 28 ? tagTex("blank") : tagTex("buy", Math.round(6 * clamp01((f - k.month) / 6)) / 6),
});
export const SetGate = () => { useT47Invalidate(); return null; };
const Scene = ({ f }) => {
  const t = TL();
  const k = { loan: t.loan, buy: 99999, par: 99999, month: 99999 };
  const tf = tagFaces(f, k);
  return (
    <group>
      <PbrSync />
      <SetGate />
      <LoanLights />
      <LoanSet cart={cartZ(f, t.go, t.stop)} brick={null} theta={tagTheta(f, k)} tagA={tf.a} tagB={tf.b} />
    </group>
  );
};
const shots = () => {
  const t = TL();
  return [
    // in the vault's round doorway, looking out down the gallery to the Treasury: the open door's bolted edge on the left
    { a: t.s0, b: t.s0, cut: true, pos: W([-1.15, 1.45, -1.5]), target: W([-0.7, 1.65, 10]), fov: 48 },
    // "Here's what almost nobody understands.": the slow push out of the door
    { a: t.s0 + 1, b: t.treasury - 6, pos: W([-0.75, 1.5, 0.15]), target: W([0.1, 1.35, 10]), fov: 48 },   // V46 integrator: nearer the rail so the cart enters frame by "bill"
    // "A Treasury bill": the cart comes out from behind us on the rails, the brick on it; we follow, slower
    { a: t.bill + 2, b: t.bill + 16, pos: W([-0.6, 1.45, 1.4]), target: W([0.15, 0.8, 6.0]), fov: 46 },
    // "loan": the tag turns to us
    { a: t.loan - 2, b: t.loan + 10, pos: W([-0.8, 1.25, 2.3]), target: W([0, 0.75, 6.2]), fov: 46 },
    // "US government.": the cart reaches the Treasury's steps — wide enough for the brick and the front above it
    { a: t.gov - 4, b: t.end + 8, pos: W([-0.7, 1.55, 3.1]), target: W([0, 1.29, 10.5]), fov: 56 },
  ];
};
const w0 = WIN().loan;
export const LIGHT_T = { target: [0, 1.2, 6.0], shadowBox: 9, keyI: 1.15, fillI: 0.22, rimI: 0.55, key: [-6, 11, -4] };
export const ST = { id: "loan", origin: O_T, from: w0.start - 8, to: w0.end + 8, light: LIGHT_T, shots, Scene, sfx: () => [] };
