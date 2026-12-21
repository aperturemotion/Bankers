// @ts-nocheck
// ★ V47 builder C — COURT (565–652): "Equifax denies breaking the law, but agreed to settle."
//   · 565 (cut, moving): the federal courthouse at blue hour from the plaza — the portico, UNITED STATES / DISTRICT COURT cut in the
//     inscription band, the US flag in the wind; a slow push up the steps (≈ 0.85 s).
//   · 590 → 591 (hard cut between settled framings): looking down at the filing on the bench (judge's side): UNITED STATES DISTRICT COURT /
//     NORTHERN DISTRICT OF GEORGIA / CASE 1:22-CV-3072; "breaking the law," (592–615) the camera pushes in to a close crop of
//     CASE 1:22-CV-3072 + EQUIFAX DENIES / WRONGDOING (settled ≈ 615, held to 624).
//   · "but agreed to settle." (624 → 625, a hard cut between settled framings in the same room — integrator: SAME_ORIGIN_CUTS 625):
//     the right counsel table, the SETTLEMENT agreement on its blue backer in front, the empty courtroom (bar rail, gallery, windows)
//     behind it; a slow push onto SETTLEMENT through "settle." (649).
import React from "react";
import { WIN, wAt } from "./windows";
import { CeqPbrSync } from "./ceq_pbr";
import { Exterior, Courtroom, CR, DOC, SDOC } from "./ceq_court";

export const O_CRT = [3200, 0, 0];
const XS = 0.72;   // the exterior is built in metres and shown at 0.72 (a smaller courthouse, so the blue fog does not eat its name)
const W = (p) => [p[0] + O_CRT[0], p[1] + O_CRT[1], p[2] + O_CRT[2]];
const R = (p) => W([p[0] + CR[0], p[1] + CR[1], p[2] + CR[2]]);
const E = (p) => W([p[0] * XS, p[1] * XS, p[2] * XS]);
export const TC = () => {
  const w = WIN().court, s0 = w.start;
  const eq = wAt("equifax", s0 - 6), denies = wAt("denies", eq), breaking = wAt("breaking", denies), law = wAt("law", breaking);
  const but = wAt("but", law), agreed = wAt("agreed", but), settle = wAt("settle", agreed);
  return { s0, end: w.end, eq, denies, breaking, law, but, agreed, settle, cut: breaking - 2 };
};
const Scene = ({ f }) => {
  const t = TC();
  return (
    <group>
      <CeqPbrSync />
      {f <= t.cut + 1 && <group scale={[XS, XS, XS]}><Exterior f={f} /></group>}
      {f >= t.cut - 1 && <Courtroom />}
    </group>
  );
};
const zAt = (d, v) => d.z + d.h / 2 - v * d.h;   // a page's canvas fraction (0 top … 1 bottom) → world z (the page's top faces +z)
const shots = () => {
  const t = TC();
  const zTitle = zAt(DOC, 0.315);   // the centre of the CASE + title block (ceq_courtdoc6)
  return [
    // the plaza at blue hour: low, the portico and its inscription above, the flag at the left
    { a: t.s0, b: t.s0, cut: true, pos: E([2.6, 2.3, 30.5]), target: E([0.2, 11.0, 2]), fov: 50 },
    { a: t.s0 + 1, b: t.cut + 8, pos: E([2.2, 2.6, 27.5]), target: E([0.2, 11.2, 2]), fov: 50 },
    // the bench: looking down at the filing — the court's name, the case number, the title
    { a: t.cut, b: t.cut, cut: true, pos: R([DOC.x + 0.015, DOC.y + 0.56, zAt(DOC, 0.4) - 0.27]), target: R([DOC.x, DOC.y, zAt(DOC, 0.4)]), fov: 38 },
    // "breaking the law,": a slow push onto EQUIFAX DENIES / WRONGDOING
    { a: t.cut + 1, b: t.law + 4, pos: R([DOC.x + 0.005, DOC.y + 0.395, zTitle - 0.177]), target: R([DOC.x, DOC.y, zTitle]), fov: 38 },
    { a: t.law + 4, b: t.but - 1, pos: R([DOC.x, DOC.y + 0.378, zTitle - 0.17]), target: R([DOC.x, DOC.y, zTitle]), fov: 38 },
    // "but agreed to settle.": a hard cut between two settled framings (same room) — the reverse angle from the gallery side of the
    // counsel table toward the bench: the settlement agreement on its blue backer, a pen and a legal pad; a slow push onto SETTLEMENT
    { a: t.but - 1, b: t.but - 1, cut: true, pos: R([SDOC.x + 0.12, SDOC.y + 0.56, SDOC.z + 0.74]), target: R([SDOC.x + 0.01, SDOC.y, SDOC.z - 0.02]), fov: 42 },
    { a: t.but + 1, b: t.settle - 1, pos: R([SDOC.x + 0.03, SDOC.y + 0.3, SDOC.z + 0.27]), target: R([SDOC.x + 0.002, SDOC.y, SDOC.z - 0.07]), fov: 48 },
    { a: t.settle - 1, b: t.end + 10, pos: R([SDOC.x + 0.025, SDOC.y + 0.29, SDOC.z + 0.255]), target: R([SDOC.x + 0.002, SDOC.y, SDOC.z - 0.07]), fov: 48 },
  ];
};
const w0 = WIN().court;
export const ST = {
  id: "court", origin: O_CRT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [CR[0], 1.0, CR[2] - 3], shadowBox: 11, keyI: 1.1, fillI: 0.35, rimI: 0.5, key: [-4, 13, 7] },
  // the exterior is lit by its own blue-hour rig (ceq_court Exterior); the courtroom key comes up at the cut (a change of place, not a
  // light change inside one picture)
  lightGain: (f) => (f <= TC().cut ? 0.3 : 1),
  shots, Scene, sfx: () => [],
};
