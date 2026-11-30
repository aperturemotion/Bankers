// @ts-nocheck
// ★ V40 station LINE (auction's cut → the end, origin [0,0,0] — the money tower again; builder A): "He doesn't regret the $500 billion.
//   He regrets the $500."  (+ the BANKER$ close from ~2227, the integrator's outro pulling back.)
//   The callback to the hook's set: the tower in the fog, its top storey still lit, its band OVER $500 BILLION — and, by FORCED PERSPECTIVE
//   (coordinator revision, approved), the contract on a small walnut-and-brass lot stand on the floor ~7.45 m in front of the plinth, on the
//   tower's axis: the three pages (modest fan) leaning back 25° from vertical, the dealer's $500 tag standing on the ledge against page 1.
//   · ARRIVAL (← E's auction): a cut onto the pages square-on (camera on the page plane's normal, upright, ~0.97 m, the fan ≈ 80 % of the
//     frame's width) — the same page-relative view as E's last frame — then
//   · ONE continuous eased pull-back-and-lower (no reversal): back and down to a worm's-eye pose 15 cm off the floor, 1.45 m in front of
//     the stand, tilting up — the tag large and readable in the lower-middle (≈ 70 px wide, ≈ y 1145), the lit top storey and its band
//     (≈ y 250) standing behind it in the fog. Band fully framed by ~2150, the tag readable from then on, through "$500." and after;
//   · then a slow outward drift (the same direction the integrator's outro continues).
import React from "react";
import { WIN, wAt } from "./windows";
import { TowerSet, EASEL, EASEL_N, easelPt } from "./a_tower";
import { undrift } from "./st_hook";
import { HOOK_SHIFT } from "./shift";

const Scene = ({ f }) => <TowerSet lit={1} band={1} bandGlow={0.65} easel />;
// the final framing, searched by projection (fov 54): tag ≈ 71 px wide, its glyphs ≈ 23 px tall, its foot ≈ y 1148; page top ≈ y 770;
// tower top ≈ y 185, band ≈ y 247
const LOW = { pos: [0.02, 0.15, EASEL.z + 1.45], look: [0.02, 1.25, 0.6], fov: 54 };
const aimAt = (pos, look, d) => { const v = [look[0] - pos[0], look[1] - pos[1], look[2] - pos[2]], n = Math.hypot(v[0], v[1], v[2]); return [pos[0] + v[0] / n * d, pos[1] + v[1] / n * d, pos[2] + v[2] / n * d]; };
const shots = () => {
  const s = WIN().line.start, b500 = wAt("$500 billion.", 2090), d500 = wAt("$500.", 2150);
  const C = easelPt(0.0255, 0.002, -0.1405), N = EASEL_N, A = 0.97;
  const P2 = [LOW.pos[0], LOW.pos[1], LOW.pos[2] + 0.3];
  return [
    // the match: square-on to the leaning pages (the camera on their normal, upright), page 1 + the tag, the fan ≈ 80 % of the width
    { a: s, b: s, cut: true, pos: undrift([C[0] + N[0] * A, C[1] + N[1] * A, C[2] + N[2] * A], s + HOOK_SHIFT), target: C, fov: 34 },
    // ONE continuous eased pull-back-and-lower, tilting up past the stand to the tower (aim kept ~2.2 m out: one eased zoom, no geometric switch)
    { a: s + 1, b: b500 + 24, raw: true, pos: LOW.pos, target: aimAt(LOW.pos, LOW.look, 2.2), fov: LOW.fov },
    // the slow outward drift (the integrator's outro continues it)
    { a: b500 + 14, b: d500 + 80, pos: P2, target: aimAt(P2, LOW.look, 2.2), fov: LOW.fov },
  ];
};
const sfx = () => [];   // nothing in frame acts (rules 14/16/18: sound only on visible actions)
export const ST = { id: "line", origin: [0, 0, 0], get from() { return WIN().line.start - 8; }, get to() { return WIN().line.end + 8; },
  light: { target: [0, 1.8, 4.3], shadowBox: 7.5, keyI: 2.3 * 0.88, fillI: 0.5 * 0.88, rimI: 1.7, key: [-9, 14, 8] }, shots, Scene, sfx };
