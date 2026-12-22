// @ts-nocheck
// ★ V47 rev 2 builder R1 — COURT (565–652): "Equifax denies breaking the law, but agreed to settle."
//   Timur 2026-12-21: "make this scene inside the court … really detailed … the hammer, the table, and the long chairs … make all of this part
//   with the voiceover inside the court, and … visuals connecting, like the hammer hitting". So the whole sentence is INSIDE one courtroom
//   (the exterior is gone):
//   · 565 (cut, moving): from the back of the gallery, down the centre aisle between the long wooden pews toward the bar, the counsel tables
//     and the judge's bench under the court seal, the US and Georgia flags either side; the glide bends down to the defence table.
//   · "breaking the law," (592–624): the defence filing on that table — UNITED STATES DISTRICT COURT / NORTHERN DISTRICT OF GEORGIA, In re
//     Equifax Fair Credit Reporting Act Litigation, Civil Action No. 1:22-cv-3072, the heading "I. EQUIFAX DENIES WRONGDOING" and the
//     highlighted line "Equifax denies that it violated the law." (the notice's words); a slow push onto the heading.
//   · "but agreed to settle." (625, a cut between settled framings in the same room — on "but"): high over the bench front onto the judge's
//     writing surface: the SETTLEMENT AGREEMENT AND RELEASE beside the gavel on its block; the gavel rises (629–640, held from out of frame)
//     and STRIKES the block on "settle." (649), with a small rebound.
import React from "react";
import { WIN, wAt } from "./windows";
import { CeqPbrSync } from "./ceq_pbr";
import { ease, easeOut } from "./kit";
import { Courtroom, CR, FDOC, SDOC2, GAVEL } from "./ceq_court";
import { handFor, HEAD_HALF } from "./cp_gavel";
import { camGlide } from "./cp_cam";
import { cueAt } from "../bnx/SfxLayer";

export const O_CRT = [3200, 0, 0];
const W = (p) => [p[0] + O_CRT[0], p[1] + O_CRT[1], p[2] + O_CRT[2]];
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
// courtroom-local pose, the idle drift at its settle frame `at` taken out
const P = (pos, target, fov, at) => { const k = drift(at); return { pos: W([pos[0] + CR[0] - k[0], pos[1] + CR[1] - k[1], pos[2] + CR[2] - k[2]]), target: W([target[0] + CR[0], target[1] + CR[1], target[2] + CR[2]]), fov }; };
const look = (t, d, pd, yd, fov, at) => { const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180; return P([t[0] + d * Math.cos(p) * Math.sin(y), t[1] + d * Math.sin(p), t[2] + d * Math.cos(p) * Math.cos(y)], t, fov, at); };
export const TC = () => {
  const w = WIN().court, s0 = w.start;
  const eq = wAt("equifax", s0 - 6), denies = wAt("denies", eq), breaking = wAt("breaking", denies), law = wAt("law", breaking);
  const but = wAt("but", law), agreed = wAt("agreed", but), settle = wAt("settle", agreed);
  return { s0, end: w.end, eq, denies, breaking, law, but, agreed, settle, cut: but - 1 };
};
// ★ rev 3 (CP) — THE GAVEL'S POSE, frame by frame (cp_gavel): at rest it lies across its block on its side, the handle sloping to the
//   bench; on "agreed" an off-frame hand lifts it by the handle end, rolling the head upright (629–640); a breath held; then the wrist
//   swings it down (645–649, accelerating) and the FLAT FACE lands square on the block on "settle." (pitch 0 and roll 0 at the hit: the head's
//   axis is vertical, its face flush with the block top); a small rebound and it settles back onto the block, face down.
const YAW = 0.22, BT = 0.038;   // the handle's direction (to the right and back, toward the judge's seat); the block top (local)
const REST = (() => { const head = [0, BT + 0.0309, 0], hy = 0.0112, p = -Math.asin((head[1] - hy) / 0.2765); return { hand: handFor(head, YAW, p), pitch: p, roll: Math.PI / 2 }; })();
const HIT = { hand: handFor([0, BT + HEAD_HALF, 0], YAW, 0), pitch: 0, roll: 0 };
const UP = { hand: [HIT.hand[0], HIT.hand[1] + 0.05, HIT.hand[2]], pitch: -0.6, roll: 0 };   // the head ≈ 27 cm over the block, in frame
const mix = (A, B, t) => ({ hand: A.hand.map((v, i) => v + (B.hand[i] - v) * t), pitch: A.pitch + (B.pitch - A.pitch) * t, roll: A.roll + (B.roll - A.roll) * t, yaw: YAW });
export const gavelPose = (f) => {
  const t = TC(), hit = t.settle, up0 = t.agreed + 2, up1 = hit - 9, dn0 = hit - 4;
  if (f < up0) return mix(REST, REST, 0);
  if (f < up1) {
    // the lift: the hand rises first (clears the block), the roll and the raise follow
    const e = easeOut(f, up0, up1), er = ease(f, up0 + 1, up1);
    const p = mix(REST, UP, e); p.roll = REST.roll * (1 - er); p.hand[1] += 0.03 * Math.sin(Math.PI * e); return p;
  }
  if (f < dn0) { const p = mix(UP, UP, 0); p.pitch -= 0.06 * ease(f, up1, dn0); return p; }
  const UP2 = { ...UP, pitch: UP.pitch - 0.06 };
  if (f <= hit) { const x = (f - dn0) / (hit - dn0); return mix(UP2, HIT, x * x); }
  const r = f - hit, k = r <= 3 ? Math.sin((r / 3) * Math.PI / 2) : r <= 9 ? 1 - ease(r, 3, 9) : 0;
  const p = mix(HIT, HIT, 0); p.pitch = -0.12 * k; return p;
};
const Scene = ({ f }) => (
  <group>
    <CeqPbrSync />
    <Courtroom f={f} gpose={gavelPose(f)} />
  </group>
);
// ★ rev 3 (CP) — ONE CAMERA MOVE for the whole sentence (Timur: "combine the scene ending on sec 20 and the one starting on sec 21 into
//   one whole using camera movement … smooth without any shakiness and too fast movements"). From the well of the court (the bench, the
//   seal, the panelled wall) the camera glides forward and rises over the bench front, settles into a slow pass over the defence's answer
//   on the bench ("breaking the law,": I. EQUIFAX DENIES WRONGDOING), and carries on, without a stop, to the right and a little back onto the
//   SETTLEMENT AGREEMENT and the gavel on its carved block ("but agreed to settle."), easing out as the gavel strikes. Image speed ≤ 30 px/f
//   by construction (cp_cam.camGlide).
const C = (p) => [p[0] + CR[0], p[1] + CR[1], p[2] + CR[2]];
const sph = (t, d, pd, yd) => { const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180; return [t[0] + d * Math.cos(p) * Math.sin(y), t[1] + d * Math.sin(p), t[2] + d * Math.cos(p) * Math.cos(y)]; };
const K = (t, d, pd, yd, fov) => ({ pos: W(C(sph(t, d, pd, yd))), target: W(C(t)), fov });
export const courtGlide = () => {
  const t = TC();
  // rev 3b (coordinator): OPEN ON THE COURTROOM (the seal on the panelled wall, the US and Georgia flags flanking it, the bench) and crane
  // down / push in, in one move, onto the bench top — first over the answer ("breaking the law,"), then settling, still creeping in, on
  // the whole story at once: the answer (left), the settlement (centre) and the gavel on its block (right), whose lift and strike stay
  // inside the frame while the handle runs out past its right edge (the hand that holds it is never in shot, so nothing floats).
  const mid = [-0.08, FDOC.y, -6.47], fin = [0.04, 1.3, -6.47];
  return camGlide({
    a: t.s0, b: t.end,
    keys: [
      K([-0.05, 1.75, -6.9], 6.4, 12, 0, 54),               // the courtroom: seal, flags, bench, the well
      K(mid, 1.55, 48, -2, 50),                          // over the bench pad, the answer left of centre
      K(fin, 1.5, 62, -2, 50),                          // the answer, the settlement and the gavel
    ],
    prof: [[t.s0, 0], [t.s0 + 8, 0.14], [t.s0 + 18, 0.5], [t.s0 + 30, 1], [t.law, 0.8], [t.agreed, 0.3], [t.end, 0.12]],
  });
};
const shots = () => { const g = courtGlide(); return [{ a: TC().s0, b: TC().s0, cut: true, ...g.first }, ...g.shots]; };
const w0 = WIN().court;
export const ST = {
  id: "court", origin: O_CRT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [CR[0], 1.0, CR[2] - 3], shadowBox: 11, keyI: 1.1, fillI: 0.4, rimI: 0.5, key: [-4, 13, 7] },
  shots, Scene, sfx: () => [cueAt("gavel", TC().settle, 30, 0.9)],   // the strike on "settle." (levelled pack gavel)
};
