// @ts-nocheck
// ★ V47 station PORCH (builder R, 652–809) — "The estimated payment is $95 to $280 per valid claim."
//   652 cut: the snowy porch at night from the yard (snow falling, the wreath, the warm lantern, the mailbox by the door); one push
//   in over the snow-capped railing to the mailbox. "estimated" (677): the lid lifts (677–689, 85°); "payment": the settlement notice
//   rises out of it (689–712) and SETTLEMENT / EST. / $95–$280 clear the rim on "$95 to $280" (708). Held, a slow push. Second movement
//   (758–792): the camera glides down and a little across to the notice's lower lines while it rises a last 3 cm (774–786) and PER VALID
//   CLAIM clears the rim on "valid claim" (780). A gentle push to the end.
import React from "react";
import { ReqRedraw } from "./req_kit";
import { WIN, wAt } from "./windows";
import { RQ } from "./eq_street";
import { PorchSet, RISE, PF, MBOX } from "./req_porch";
import { ease } from "./kit";

const O = RQ.porch;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const T = () => {
  const est = wAt("estimated", 660), fig = wAt("$95 to $280", 700), valid = wAt("valid", 770);
  return { lid0: est, lid1: est + 12, r0: est + 12, r1: fig + 4, s0: valid - 6, s1: valid + 6 };
};
export const porchAnim = (f) => {
  const t = T();
  const lid = ease(f, t.lid0, t.lid1);
  const rise = RISE.rest + (RISE.s1 - RISE.rest) * ease(f, t.r0, t.r1) + (RISE.s2 - RISE.s1) * ease(f, t.s0, t.s1);
  return { lid, rise };
};

const shots = () => {
  const A = WIN().porch.start, E = WIN().porch.end, fig = wAt("$95 to $280", 700), valid = wAt("valid", 770);
  return [
    { a: A, b: A, cut: true, pos: w([-1.0, 1.7, 4.6]), target: w([0.45, 1.75, 0.3]), fov: 34 },
    { a: A + 1, b: fig - 6, pos: w([MBOX.x, 2.04, 1.25]), target: w([MBOX.x, 2.02, 0.07]), fov: 32 },
    { a: fig - 8, b: valid - 20, pos: w([MBOX.x, 2.05, 1.17]), target: w([MBOX.x, 2.03, 0.07]), fov: 32 },
    { a: valid - 22, b: valid + 12, pos: w([0.8, 2.12, 1.1]), target: w([MBOX.x - 0.02, 2.1, 0.07]), fov: 32 },
    { a: valid + 12, b: E + 10, pos: w([0.79, 2.12, 1.05]), target: w([MBOX.x - 0.02, 2.1, 0.07]), fov: 32 },
  ];
};

const Scene = ({ f }) => {
  const W = WIN().porch, on = f >= W.start - 8 && f <= W.end + 8;
  const { lid, rise } = porchAnim(f);
  return (
    <group>
      <ReqRedraw />
      <PorchSet f={f} lid={lid} rise={rise} />
      {on && <pointLight position={[-0.78, PF + 1.87, 0.33]} intensity={1.8} distance={5} decay={2} color="#FFC987" />}
      {on && <pointLight position={[2.2, PF + 1.5, 0.6]} intensity={0.5} distance={3} decay={2} color="#FFD7A0" />}
      {on && <pointLight position={[0.75, 3.05, 0.75]} intensity={8} distance={5} decay={2} color="#FFD9A8" />}
    </group>
  );
};

export const ST = {
  id: "porch", origin: O,
  get from() { return WIN().porch.start - 8; }, get to() { return WIN().porch.end + 8; },
  light: { target: [0.9, 1.8, 0.8], shadowBox: 5, keyI: 1.15, fillI: 0.42, rimI: 0.9, key: [-5, 9, 8] },
  shots, Scene, sfx: () => [],
};
