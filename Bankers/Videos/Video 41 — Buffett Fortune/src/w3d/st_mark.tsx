// @ts-nocheck
// ★ V40 station MARK (builder B): "He drew Apple's first logo and wrote its first manual." (724–820)
//   The drafting table again (the same floor, built at its own origin so `contract` and `mark` never overlap): on a dark green cutting mat
//   on the board, a pen-and-ink drawing on white illustration board — rev 3 (Timur): the 1976 APPLE COMPUTER CO. logo as Wayne drew it
//   (b_logo.ts): Newton reading under the apple tree, the lettered frame (NEWTON … A MIND FOREVER VOYAGING THROUGH STRANGE SEAS OF
//   THOUGHT … ALONE.) and the APPLE COMPUTER CO. ribbon, all inside the board's margin. A dip pen (steel nib, knurled ferrule,
//   wet ink) finishes the apple on "drew Apple's first logo" and lifts; below the drawing, on the mat, lies the stapled APPLE-1 OPERATION
//   MANUAL (its typeset cover: b_tex manualCoverTex, shared with C's Byte Shop counter).
//   · ARRIVAL (cut at start, paper → paper): `contract` ends inside its typed page; we land on the drawing's paper at the same size, the
//     pen on the apple, and pull back to the whole framed drawing.
//   · EXIT: one glide down the board to the manual on "wrote its first manual", pushing into its cover until the paper fills the frame
//     (C's `order` lands on the same manual cover on the Byte Shop counter).
import React from "react";
import { WIN, wAt } from "./windows";
import { undriftShots } from "./b_cam";
import { cueAt } from "../bnx/SfxLayer";
import { ease } from "./kit";
import { artPt, appleTip, BOARD_N, manualPt } from "./b_draft";
import { APPLE_UV } from "./b_tex";
import { Floor, TABLE_AT, sched, TC } from "./b_floor";

export const MARK_ORIGIN = [500, 0, 0];
const O = MARK_ORIGIN;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const T = (p) => [p[0] + TABLE_AT[0], p[1] + TABLE_AT[1], p[2] + TABLE_AT[2]];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const TM = () => {
  const w = WIN().mark;
  return { start: w.start, end: w.end, drew: wAt("drew", w.start), logo: wAt("logo", w.start), wrote: wAt("wrote", w.start), manual: wAt("manual.", w.start) };
};
// the pen's schedule: it traces the apple from "drew" to just after "logo", then lifts off the paper
export const PEN_T = () => { const t = TM(); return { a: t.drew - 6, b: t.logo + 6, lift: [t.logo + 8, t.logo + 22] }; };
const Scene = ({ f }) => {
  const k = PEN_T();
  const apple = ease(f, k.a, k.b), lift = ease(f, k.lift[0], k.lift[1]);
  const tip = appleTip(Math.min(apple, 0.999));
  return <Floor sheet="art" apple={apple} pen={{ tip, lift: 0.025 * lift }} manual st={sched().at(TC().end + 8)} />;
};
const shots = () => {
  const t = TM();
  const appleC = T(artPt(APPLE_UV.u, APPLE_UV.v)), artC = T(artPt(0.5, 0.47));
  const man = T(manualPt(0.5, 0.36));
  return undriftShots([
    { a: t.start, b: t.start, cut: true, pos: Wp(add(appleC, BOARD_N, 0.24)), target: Wp(appleC), fov: 40 },
    // one pull-back to the whole framed drawing while the pen finishes the apple
    { a: t.start + 1, b: t.logo + 8, pos: Wp(add(add(artC, BOARD_N, 0.7), [0.08, 0.03, 0.08])), target: Wp(add(artC, [0, -0.03, 0.01])), fov: 40 },
    // the glide down the board to the manual and the push into its cover (paper → C's manual on the Byte Shop counter)
    { a: t.logo + 2, b: t.manual + 2, pos: Wp(add(add(man, BOARD_N, 0.58), [0.03, 0.04, 0.05])), target: Wp(man), fov: 40 },
    { at: t.end, a: t.manual - 4, b: t.end + 8, pos: Wp(add(man, BOARD_N, 0.37)), target: Wp(man), fov: 40 },
  ]);
};
const sfx = () => { const k = PEN_T(); return [{ ...cueAt("ov_chalk", k.a + 2, k.b - k.a - 4, 0.14), fade: 4 }]; };
export const ST = {
  id: "mark", origin: O, from: WIN().mark.start - 8, to: WIN().mark.end + 8,
  light: { target: [0.3, 1.0, 0.6], shadowBox: 3.2, keyI: 0.36, fillI: 0.16, rimI: 0.45, key: [-5, 9, 6] },
  shots, Scene, sfx,
};
