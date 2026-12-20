// @ts-nocheck
// ★ V41 station WHY (builder B) — "He set that date in July 2026, for one reason: My children are unfortunately growing older. They're 73, 71
//   and 68."  THE DESK again (b_desk41, the same set as `news`, its other corner): the BERKSHIRE HATHAWAY INC. NEWS RELEASE of July 14, 2026
//   on the blotter (the real quoted text), the fountain pen, three brass desk name plates SUSIE / HOWARD / PETER behind it, the lamp.
//   · ARRIVAL (boundary 5): D settles on the hourglass; a hard cut onto a settled slow glide over the whole release on the desk;
//   · "He set that date in July 2026," — the camera glides up the sheet to the letterhead and FOR IMMEDIATE RELEASE · July 14, 2026 (on "July 2026,");
//   · "for one reason:" — down to the quotation; "My children are unfortunately growing older." — a slow push until the line
//     "my children are unfortunately growing older." fills the frame; on "growing older" an ink underline strokes in under it (left → right)
//     and the line brightens — no hand-less pen: the pen lies still on the blotter beside the sheet;
//   · "They're 73, 71 and 68." — the camera draws back and up to the three plates; each plate's age (SUSIE · 73, HOWARD · 71, PETER · 68)
//     is filled in and catches the light on its number word; it ends settled on the three plates (boundary 6: E cuts to the binder shelf).
import React from "react";
import * as THREE from "three";
import { WIN, wAt, wEndAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { clamp01, smoother, ease } from "./kit";
import { DeskSet, relPx, relPt, platePt, TOP, PAPER_Y } from "./b_desk41";
import { REL_AT } from "./b_tex41";
import { look, undriftShots } from "./b_cam41";
import { DESK_ORIGIN } from "./st_news";

const O = DESK_ORIGIN;   // the same set as `news` (the two are never mounted at once)
// the schedule, all from the words
const T = () => {
  const s0 = WIN().why.start;
  const grow = wAt("growing", s0), older = wEndAt("older", s0);
  return {
    s0, end: WIN().why.end, july: wAt("july2026", s0), reason: wAt("reason", s0), my: wAt("my", s0), grow, older,
    penUp: grow - 16, lineA: grow, lineB: grow + 22, penDown: grow + 22, penRest: grow + 38,
    ages: [wAt("73", s0), wAt("71", s0), wAt("68", s0)],
  };
};
// the pen: resting on the sheet beside the quote → raised to the line's start in a writing pose → along the line → laid down below it
const KEY = REL_AT.key;
// rev (integrator): no hand-less pen writing — the pen lies still on the blotter beside the sheet; the underline is an ink stroke that
// wipes left → right under the line on "growing older"
const penAt = () => {
  const p = relPx(1720, 1500);
  return { pos: [p[0], PAPER_Y - 0.0006 + 0.0062, p[2]], dir: [Math.cos(-2.2), 0.03, -Math.sin(-2.2)] };
};
const Scene = ({ f }) => {
  const t = T();
  const ages = t.ages.map((a) => clamp01((f - (a - 3)) / 9));
  const line = clamp01((f - t.lineA) / (t.lineB - t.lineA));
  const glow = ease(f, t.lineA, t.lineB) * (1 - ease(f, t.older + 8, t.older + 40));
  return <DeskSet mode="why" origin={O} ages={ages} pen={penAt()} line={smoother(line)} glow={glow} />;
};
const shots = () => {
  const t = T();
  const keyC = relPx((KEY.x0 + KEY.x1) / 2, KEY.y - 12);
  const row = (x) => [x, TOP + 0.03, platePt(1)[2]];
  return undriftShots([
    // the hard cut: the release's upper half on the desk, the plates and the lamp beyond, already gliding
    { a: t.s0, b: t.s0, cut: true, ...look(O, relPx(791, 760), 0.64, 58, -6, 36) },
    // "He set that date in July 2026," — up the sheet to the letterhead and the date line
    { a: t.s0 + 1, b: t.july + 8, ...look(O, relPx(1000, 430), 0.47, 63, -3, 36) },
    // "for one reason:" — down to the quotation
    { a: t.july + 14, b: t.my + 4, ...look(O, relPx(760, 1240), 0.5, 66, -2, 36) },
    // "My children are unfortunately growing older." — the slow push until the line fills the frame
    { a: t.my - 10, b: t.grow - 4, raw: true, ...look(O, keyC, 0.36, 72, -2, 36) },   // raw: smoothCam would average the close-up with the pull-back and never reach it
    // "They're 73, 71 and 68." — back and up to the three plates …
    { a: t.older - 26, b: t.ages[1] + 12, raw: true, ...look(O, row(-0.06), 1.2, 24, 28, 40) },
    // … a slow lateral glide along them as each age lands, ending settled on all three
    { a: t.ages[1] + 4, b: t.ages[2] + 6, ...look(O, row(0.045), 1.46, 21, 30, 40) },
    // settled on all three, complete with margin, a whisper of drift to the end
    { a: t.ages[2] + 2, b: t.end + 8, at: t.end, ...look(O, row(0.047), 1.44, 21, 31, 40) },
  ]);
};
const sfx = () => {
  const t = T();
  return [
    // none: the ink stroke has no visible tool (no pen sound for a stroke that draws itself)
  ];
};
export const ST = {
  id: "why", origin: O, from: WIN().why.start - 8, to: WIN().why.end + 8,
  light: { target: [0.0, TOP, -0.05], shadowBox: 0.55, keyI: 1.1, fillI: 0.24, rimI: 0.8, key: [-4, 8, 5] },
  shots, Scene, sfx,
};
