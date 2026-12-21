// @ts-nocheck
// ★ V47 station STREET (builder R, 454–565) — "It hit people applying for loans, insurance and other services."
//   454 cut: spring street at blue hour, the white clapboard house, blossoming cherries; the FOR SALE yard sign on the lawn in front
//   of the kitchen window, the camera pushing slowly in on it (readable 456 → 482, on "applying" 472). On "for" (482) a matching cut to
//   just outside the kitchen window's raised lower sash and one glide through it (aim held on the form) onto the kitchen table: the
//   LOAN APPLICATION with a payment card on it on "loans," (490 → settled ~497); on "insurance" (508) an INSURANCE letter slides in
//   beside it (506–518) and the camera drifts over to it, a gentle push to the end.
import React from "react";
import { ReqRedraw } from "./req_kit";
import { WIN, wAt } from "./windows";
import { StreetSet, TABLE, FORM_AT, INS_TO, SIGN_AT } from "./req_street";

export const RQ = { street: [1600, 0, 0], porch: [1600, 0, 150], postoffice: [1600, 0, 300], doormat: [1600, 0, 450] };
const O = RQ.street;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];

const shots = () => {
  const A = WIN().street.start, E = WIN().street.end, ins = wAt("insurance", 500);
  const fr = wAt("for", 476), loans = wAt("loans", 480);
  const T = [1.85, FORM_AT[1], -0.9];   // the LOAN APPLICATION title block
  return [
    // the street: the FOR SALE sign on the lawn in front of the kitchen window, a slow push in (sign readable 456 → the cut)
    { a: A, b: A, cut: true, pos: w([1.2, 1.75, 6.8]), target: w([1.55, 1.25, 0.0]), fov: 36 },
    { a: A + 1, b: fr + 4, pos: w([1.4, 1.8, 5.85]), target: w([1.6, 1.3, 0.0]), fov: 36 },
    // on "for": a matching cut to just outside the open sash, then one glide through it onto the table (target held on the form)
    { a: fr, b: fr, cut: true, pos: w([1.85, 2.0, 0.9]), target: w(T), fov: 38 },
    { a: fr + 1, b: loans + 11, raw: true, pos: w([1.85, 1.72, -0.58]), target: w(T), fov: 38 },
    // on "insurance": over to the letter sliding in beside the form
    { a: ins - 6, b: ins + 36, pos: w([2.162, 1.764, -0.704]), target: w([2.112, FORM_AT[1], -0.99]), fov: 38 },
    { a: ins + 36, b: E + 10, pos: w([2.157, 1.736, -0.721]), target: w([2.112, FORM_AT[1], -0.99]), fov: 38 },
  ];
};

const Scene = ({ f }) => {
  const W = WIN().street;
  const on = f >= W.start - 8 && f <= W.end + 8;
  return (
    <group>
      <ReqRedraw />
      <StreetSet f={f} />
      {/* the pendant lamp's warm light over the kitchen table (rendered only inside this station's window) */}
      {on && <pointLight position={[TABLE.x, 2.28, TABLE.z]} intensity={2.2} distance={5} decay={2} color="#FFD7A0" />}
      {on && <pointLight position={[-1.75, 2.2, 0.35]} intensity={0.8} distance={4} decay={2} color="#FFC98A" />}
    </group>
  );
};

export const ST = {
  id: "street", origin: O,
  get from() { return WIN().street.start - 8; }, get to() { return WIN().street.end + 8; },
  light: { target: [1.2, 1.0, 0.5], shadowBox: 9, keyI: 1.9, fillI: 0.55, rimI: 1.0, key: [-8, 13, 9] },
  shots, Scene, sfx: () => [],
};
