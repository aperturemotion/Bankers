// @ts-nocheck
// ★ V47 rev 2 station PORCH (builder R2, 652–809) — "The estimated payment is $95 to $280 per valid claim."
//   652 cut: the snowy porch at night from the front walk, low over the snow-capped railing: the navy craftsman door with its wreath, the
//   lantern, the lap siding, the black wall mailbox (U.S. MAIL, 1247) screwed to its block; snow falling. One continuous eased glide in
//   to the mailbox. "estimated" (677): the lid lifts (677–689); "payment": the SETTLEMENT CHEQUE rises out of it and its amount box
//   EST. $95–$280 clears the rim on "$95 to $280" (708), framed with the mailbox lettering below. Second movement (758–795): the camera
//   drifts closer and right while the cheque rises a last 2.5 cm and PER VALID CLAIM (printed under the amount box) and the memo clear
//   the rim on "valid claim" (780). A gentle push to the end.
import React from "react";
import { ReqRedraw } from "./req_kit";
import { WIN, wAt } from "./windows";
import { RQ } from "./eq_street";
import { PorchSet, RISE, PF, MBOX, RIM, ENV_Z } from "./req_porch";
import { ease } from "./kit";

const O = RQ.porch;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const T = () => {
  const est = wAt("estimated", 660), fig = wAt("$95 to $280", 700), valid = wAt("valid", 770);
  return { lid0: est, lid1: est + 12, r0: est + 12, r1: fig, s0: valid - 10, s1: valid + 2 };
};
export const porchAnim = (f) => {
  const t = T();
  const lid = ease(f, t.lid0, t.lid1);
  const rise = RISE.rest + (RISE.s1 - RISE.rest) * ease(f, t.r0, t.r1) + (RISE.s2 - RISE.s1) * ease(f, t.s0, t.s1);
  return { lid, rise };
};

// (integrator, rev 2) the cheque close-ups pulled back to 0.74–0.80 m and centred: the whole 216-mm cheque fits the portrait frame with margin
const shots = () => {
  const A = WIN().porch.start, E = WIN().porch.end, est = wAt("estimated", 660), fig = wAt("$95 to $280", 700), valid = wAt("valid", 770);
  const cz = MBOX.z + ENV_Z;     // the cheque plane
  return [
    { a: A, b: A, cut: true, pos: w([-0.75, 2.0, 5.3]), target: w([0.4, 1.6, 0.2]), fov: 36 },
    { a: A + 1, b: est + 12, pos: w([0.3, 1.98, 3.0]), target: w([0.75, 1.82, 0.15]), fov: 35 },
    { a: est - 12, b: fig - 4, pos: w([MBOX.x, RIM - 0.02, cz + 0.8]), target: w([MBOX.x, RIM - 0.035, cz]), fov: 32 },
    { a: fig - 4, b: valid - 22, pos: w([MBOX.x, RIM - 0.022, cz + 0.78]), target: w([MBOX.x, RIM - 0.037, cz]), fov: 32 },
    { a: valid - 24, b: valid + 10, pos: w([MBOX.x, RIM + 0.012, cz + 0.76]), target: w([MBOX.x, RIM - 0.002, cz]), fov: 32 },
    { a: valid + 10, b: E + 10, pos: w([MBOX.x, RIM + 0.011, cz + 0.74]), target: w([MBOX.x, RIM - 0.003, cz]), fov: 32 },
  ];
};

const Scene = ({ f }) => {
  const W = WIN().porch, on = f >= W.start - 8 && f <= W.end + 8;
  const { lid, rise } = porchAnim(f);
  return (
    <group>
      <ReqRedraw />
      <PorchSet f={f} lid={lid} rise={rise} />
      {on && <pointLight position={[-0.82, PF + 1.76, 0.17]} intensity={1.6} distance={4} decay={2} color="#FFC987" />}
      {on && <pointLight position={[0.75, 3.05, 0.75]} intensity={3.2} distance={5} decay={2} color="#FFD9A8" />}
      {on && <pointLight position={[2.2, PF + 1.5, -1.0]} intensity={3.2} distance={3.5} decay={2} color="#FFD7A0" />}
      {on && <pointLight position={[0.1, PF + 1.9, -0.5]} intensity={0.6} distance={1.5} decay={2} color="#FFDDB0" />}
    </group>
  );
};

export const ST = {
  id: "porch", origin: O,
  get from() { return WIN().porch.start - 8; }, get to() { return WIN().porch.end + 8; },
  light: { target: [0.9, 1.8, 0.8], shadowBox: 5, keyI: 0.6, fillI: 0.28, rimI: 0.9, key: [-5, 9, 8] },
  shots, Scene, sfx: () => [],
};
