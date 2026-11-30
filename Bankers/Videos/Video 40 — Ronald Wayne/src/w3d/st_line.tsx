// @ts-nocheck
// ★ V40 station LINE (auction's cut → the end, origin [0,0,0] — the hook's museum hall again; builder A): "He doesn't regret the $500
//   billion. He regrets the $500."  (+ the BANKER$ close from ~2227, the integrator's outro pulling back.)
//   The callback to the hook: the counter (YEAR 2026 · 10% OF APPLE $521,000,000,000, lit) on its column, the products lit down the aisle in
//   the fog — and, in front (forced perspective), the contract on a small walnut-and-brass lot stand 3.5 m before the counter: the three
//   pages (modest fan) leaning back 25° from vertical, the dealer's $500 tag standing on the ledge against page 1.
//   · ARRIVAL (← E's auction): a cut onto the pages square-on (camera on the page plane's normal, upright, ~0.97 m, the fan ≈ 80 % of the
//     frame's width) — the same page-relative view as E's last frame — then
//   · ONE continuous eased pull-back-and-lower (no reversal) to a worm's-eye pose 10 cm off the floor, 1.4 m in front of the stand, tilting
//     up: the tag large and readable in the lower-middle, the whole counter with $521,000,000,000 above it, the lit podiums between;
//   · then a slow outward drift (the same direction the integrator's outro continues).
import React from "react";
import { WIN, wAt } from "./windows";
import { EASEL, EASEL_N, easelPt, LotStand } from "./a_tower";
import { undrift, CTR_AT } from "./st_hook";
import { HOOK_SHIFT } from "./shift";
import { Counter, CounterStand, CTR } from "./a_counter";
import { Gallery, Hall } from "./a_gallery";

// the lot stand stands 3.5 m in front of the counter's column (its own constants are authored at z 8.2: shifted by DZ)
const EZ = 3.5, DZ = EZ - EASEL.z;
const ezPt = (x, y, z) => { const p = easelPt(x, y, z); return [p[0], p[1], p[2] + DZ]; };
const VAL = [5, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], Z12 = new Array(12).fill(0);
const Scene = ({ f }) => (
  <group>
    <Hall />
    <Gallery lit={() => 1} />
    <CounterStand position={[CTR_AT[0], 0, CTR_AT[2]]} top={CTR_AT[1] - CTR.h / 2 - 0.02} />
    <Counter position={CTR_AT} year={2026} yearSpeed={0} val={VAL} valSpeed={Z12} dim={Z12} />
    <group position={[0, 0, DZ]}><LotStand /></group>
  </group>
);
// the final framing (searched by projection, fov 40): the camera 10 cm off the floor, 1.4 m in front of the stand — the tag ≈ 100 px wide
// (its foot ≈ y 1148), the page tops ≈ y 740, the whole counter above (≈ 845 px wide, top ≈ y 200, value row ≈ y 500), the lit podiums
// down the aisle in between
const LOW = { pos: [0.02, 0.1, EZ + 1.4], look: [0.02, 0.9, CTR_AT[2] + CTR.plateZ], fov: 40 };
const aimAt = (pos, look, d) => { const v = [look[0] - pos[0], look[1] - pos[1], look[2] - pos[2]], n = Math.hypot(v[0], v[1], v[2]); return [pos[0] + v[0] / n * d, pos[1] + v[1] / n * d, pos[2] + v[2] / n * d]; };
const shots = () => {
  const s = WIN().line.start, b500 = wAt("$500 billion.", 2090), d500 = wAt("$500.", 2150);
  const C = ezPt(0.0255, 0.002, -0.1405), N = EASEL_N, A = 0.97;
  const P2 = [LOW.pos[0], LOW.pos[1], LOW.pos[2] + 0.25];
  return [
    // the match: square-on to the leaning pages (the camera on their normal, upright), page 1 + the tag, the fan ≈ 80 % of the width
    { a: s, b: s, cut: true, pos: undrift([C[0] + N[0] * A, C[1] + N[1] * A, C[2] + N[2] * A], s + HOOK_SHIFT), target: C, fov: 34 },
    // ONE continuous eased pull-back-and-lower, tilting up past the stand to the counter (aim kept ~2.2 m out: one eased zoom)
    { a: s + 1, b: b500 + 20, raw: true, pos: LOW.pos, target: aimAt(LOW.pos, LOW.look, 2.2), fov: LOW.fov },
    // the slow outward drift (the integrator's outro continues it)
    { a: b500 + 10, b: d500 + 80, pos: P2, target: aimAt(P2, LOW.look, 2.2), fov: LOW.fov },
  ];
};
const sfx = () => [];   // nothing in frame acts (rules 14/16/18: sound only on visible actions)
export const ST = { id: "line", origin: [0, 0, 0], get from() { return WIN().line.start - 8; }, get to() { return WIN().line.end + 8; },
  light: { target: [0, 1.2, 0.8], shadowBox: 6, keyI: 2.0, fillI: 0.45, rimI: 1.8, key: [-7, 12, 9] }, shots, Scene, sfx };
