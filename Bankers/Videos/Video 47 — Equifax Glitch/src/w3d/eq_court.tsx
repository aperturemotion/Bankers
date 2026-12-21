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
/** the gavel: rises 629–640, a breath held, the strike accelerates into the block exactly on "settle." and rebounds once */
export const gavelLift = (f) => {
  const t = TC(), hit = t.settle, up0 = t.agreed - 3, up1 = hit - 9, dn0 = hit - 4;
  if (f < up0) return 0;
  if (f < dn0) return easeOut(f, up0, up1) + 0.06 * ease(f, up1, dn0);
  if (f <= hit) { const x = (f - dn0) / (hit - dn0); return 1.06 * (1 - x * x); }
  const r = f - hit; return r <= 4 ? 0.09 * Math.sin((r / 4) * Math.PI / 2) : r <= 10 ? 0.09 * (1 - ease(r, 4, 10)) : 0;
};
const Scene = ({ f }) => (
  <group>
    <CeqPbrSync />
    <Courtroom f={f} lift={gavelLift(f)} />
  </group>
);
// a filing's canvas fraction (0 top … 1 bottom) → courtroom z (the page's top faces −z, read from the gallery side)
const zAt = (v) => FDOC.z - FDOC.h / 2 + v * FDOC.h;
const shots = () => {
  const t = TC();
  const head = [FDOC.x - 0.004, FDOC.y, zAt(0.5)];
  const bench = [(SDOC2.x + GAVEL.x) / 2 + 0.01, SDOC2.y, SDOC2.z + 0.02];
  return [
    // the gallery: down the centre aisle toward the bench, the seal and the flags
    { a: t.s0, b: t.s0, cut: true, ...P([0.2, 1.75, 6.6], [0, 1.95, -8.5], 46, t.s0) },
    // bending down to the defence table: the whole filing, then the push onto the heading and the highlighted line
    { a: t.s0 + 1, b: t.law + 1, ...look([FDOC.x - 0.01, FDOC.y, zAt(0.45)], 0.8, 58, 0, 42, t.law + 1) },
    { a: t.law + 1, b: t.but - 2, ...look(head, 0.47, 63, 0, 42, t.but - 2) },
    // "but agreed to settle.": the bench top, high over its front — the settlement beside the gavel; a slow push to the strike
    { a: t.cut, b: t.cut, cut: true, ...look(bench, 1.3, 43, 5, 48, t.cut) },
    { a: t.cut + 1, b: t.end + 10, ...look(bench, 1.08, 45, 2, 48, t.end + 10) },
  ];
};
const w0 = WIN().court;
export const ST = {
  id: "court", origin: O_CRT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [CR[0], 1.0, CR[2] - 3], shadowBox: 11, keyI: 1.1, fillI: 0.4, rimI: 0.5, key: [-4, 13, 7] },
  shots, Scene, sfx: () => [cueAt("gavel", TC().settle, 30, 0.9)],   // the strike on "settle." (levelled pack gavel)
};
