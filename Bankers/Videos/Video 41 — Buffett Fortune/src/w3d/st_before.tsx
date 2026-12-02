// @ts-nocheck
// ★ V41 station BEFORE (builder E): "He'd already given away more than $60 billion while he was alive."   (window 1410–1522)
//   THE ARCHIVE (e_arch.tsx): a walnut archive cabinet with a run of 21 dark-blue cloth binders, spines GIFTS 2006 … GIFTS 2026, and on
//   its rail the brass plate MORE THAN $60 BILLION GIVEN.
//   · ARRIVAL (boundary 6, a hard cut from B's settled name plates): settled on the typed gift letter lying on the cabinet top, the
//     nearest spines (GIFTS 2021 …) over it — then one slow pull back along the run, out to a diagonal view down all 21 binders.
//   · "$60 billion": the plate's engraving lights warm (it is in frame, centred under the run, from ~1450).
//   · The room is ONE set shared with `rule` (same origin): this station draws it until RULE_FROM, `rule` from then on (never both,
//     so no doubled geometry while both stations are mounted); both carry the same light, so the hand-over is invisible.
import React from "react";
import { ease } from "./kit";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ArchiveSet, TOPY } from "./e_arch";

export const O_ARCH = [1600, 0, 0];
const O = O_ARCH;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
// one light for the whole room (both stations): key from the upper left/front, a box fitted round cabinet + hutch + reading corner
// rev 1 (Timur: "when the camera moves … a shadow glitches. It … makes it a bit lighter and then darker"): the box was 1.45 — the hutch's
//   upper wall fell outside it (a diagonal lit band on the wall where its shadow stopped); it now holds the whole set (2048 map: 1.9 mm/texel).
export const ARCH_LIGHT = { target: [-0.4, 1.05, -0.2], shadowBox: 1.95, keyI: 1.05, fillI: 0.34, rimI: 0.85, key: [-2.4, 4.3, 3.1] };
export const RULE_FROM = () => WIN().rule.start;
export const T = () => {
  const w = WIN().before, s0 = w.start;
  return { s0, end: w.end, b60: wAt("$60 billion", s0), alive: wAt("alive.", s0) };
};
export const ACT = () => { const t = T(); return { plate: [t.b60 - 4, t.b60 + 12] }; };
// the archive's animated state at frame f (the plate stays lit once lit) — shared with `rule`
export const archState = (f) => { const a = ACT(); return { plate: ease(f, a.plate[0], a.plate[1]) }; };
const Scene = ({ f }) => (f < RULE_FROM() ? <ArchiveSet {...archState(f)} /> : null);
// the wide that the pull-back settles into (also `rule`'s starting pose)
export const ROW_VIEW = { pos: [1.22, 1.44, 1.42], target: [-0.22, 0.99, -0.2], fov: 40 };
const shots = () => {
  const t = T();
  return [
    // the cut: settled over the gift letter, the nearest spines above it
    { a: t.s0, b: t.s0, cut: true, pos: Wp([0.5, 1.47, 0.36]), target: Wp([0.42, 1.03, -0.27]), fov: 42 },
    // one slow pull back along the run, out to the diagonal view down all 21 binders with the plate under them (lands as "$60 billion" lights)
    { a: t.s0 + 3, b: t.b60 + 16, pos: Wp([1.32, 1.42, 1.32]), target: Wp([-0.12, 0.99, -0.22]), fov: 40 },
    // still easing back a little while the line ends (no stop)
    { a: t.b60 + 10, b: t.end + 10, pos: Wp(ROW_VIEW.pos), target: Wp(ROW_VIEW.target), fov: ROW_VIEW.fov },
  ];
};
const Overlay = () => null;
// sound: the plate's light coming on (a soft switch click as the engraving starts to glow)
const sfx = () => { const a = ACT(); return [cueAt("ee_click_click_01", a.plate[0], 8, 0.16)]; };
const w0 = WIN().before;
// rev 1 — THE LIGHT JUMP (Timur: "when the camera moves the background, a shadow glitches … a bit lighter and then darker"). The cause:
//   `before` and `rule` were both mounted over the overlap (rule.start − 8 … before.end + 8 = 1514 … 1530, inside the glide to the
//   reading corner). Main.tsx cross-fades the lights of overlapping stations by aim (here 50/50: same target) and lets only ONE key cast,
//   so for those 17 frames half the key light was unshadowed — every shadow in the room went pale at 1514 and dark again at 1531.
//   The fix: the two stations are one room with one light, so they hand over WITHOUT overlap — `before` is mounted to RULE_FROM − 1,
//   `rule` from RULE_FROM (no double light, never two casters); the camera (assembled from all shots) is unchanged.
export const ST = { id: "before", origin: O, from: w0.start - 8, to: RULE_FROM() - 1, light: ARCH_LIGHT, shots, Scene, Overlay, sfx };
