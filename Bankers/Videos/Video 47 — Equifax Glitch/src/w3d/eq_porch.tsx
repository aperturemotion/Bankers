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
import { camGlide } from "./cp_cam";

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

// ★ rev 3 (CP) — ONE SMOOTH MOVE (Timur: "camera movements should be smooth without any shakiness and too fast movements … one smooth
//   movement"; rev 2 flew in at up to 89 px/f): the cut lands on the porch already gliding — the whole door with its wreath and the
//   mailbox beside it — and one continuous eased push carries in to the mailbox as its lid lifts ("estimated"), arrives on the cheque as
//   its amount clears the rim ("$95 to $280", 708) and keeps creeping in, ever slower, while PER VALID CLAIM rises into view (780).
export const porchGlide = () => {
  const A = WIN().porch.start, E = WIN().porch.end;
  const cz = MBOX.z + ENV_Z;     // the cheque plane
  const K = (t, d, pd, yd, fov) => { const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180; return { pos: w([t[0] + d * Math.cos(p) * Math.sin(y), t[1] + d * Math.sin(p), t[2] + d * Math.cos(p) * Math.cos(y)]), target: w(t), fov }; };
  return camGlide({
    a: A, b: E + 8,
    keys: [
      K([0.44, 1.98, 0.05], 4.3, 2, -4, 42),                     // the door, the wreath, the lantern and the mailbox
      K([MBOX.x, RIM - 0.02, 0.1], 1.7, 1.5, -2, 36),               // in toward the mailbox
      K([MBOX.x, RIM - 0.035, cz], 0.86, 1, 0, 32),               // the cheque's amount over the rim
      K([MBOX.x, RIM - 0.004, cz], 0.8, 1, 0, 32),             // PER VALID CLAIM and the memo over the rim
    ],
    prof: [[A, 0.8], [A + 12, 1], [A + 55, 0.75], [A + 95, 0.22], [A + 125, 0.08], [E + 8, 0]],
  });
};
const shots = () => { const g = porchGlide(); return [{ a: WIN().porch.start, b: WIN().porch.start, cut: true, ...g.first }, ...g.shots]; };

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
