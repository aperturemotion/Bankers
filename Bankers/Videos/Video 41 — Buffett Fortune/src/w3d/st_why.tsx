// @ts-nocheck
// ★ V41 station WHY (builder B) — "He set that date in July 2026, for one reason: My children are unfortunately growing older. They're 73, 71
//   and 68."  THE DESK again (b_desk41, the same set as `news`, its other corner): the BERKSHIRE HATHAWAY INC. NEWS RELEASE of July 14, 2026
//   on the blotter (the real quoted text), the fountain pen, three brass desk name plates SUSIE / HOWARD / PETER behind it, the lamp.
//   · ARRIVAL (boundary 5): D settles on the hourglass; a hard cut onto a settled slow glide over the whole release on the desk;
//   · "He set that date in July 2026," — the camera glides up the sheet to the letterhead and FOR IMMEDIATE RELEASE · July 14, 2026 (on "July 2026,");
//   · "for one reason:" — down to the quotation; "My children are unfortunately growing older." — a slow push until the line
//     "my children are unfortunately growing older." fills the frame; on "growing older" the pen underlines it and the line brightens;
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
const penAt = (f) => {
  const t = T();
  const y0 = PAPER_Y + 0.0006;
  const lineP = (u) => { const p = relPx(KEY.x0 + (KEY.x1 - KEY.x0) * u, KEY.y + 15); return [p[0], y0, p[2]]; };
  const restA = relPx(1300, 1500), restB = relPx(1180, 1260);
  const flat = (p, yaw) => ({ pos: [p[0], y0 + 0.0062, p[2]], dir: [Math.cos(yaw), 0.04, -Math.sin(yaw)] });
  const write = (p) => ({ pos: p, dir: [0.45, 0.72, -0.52] });
  const A = flat(restA, -2.1), W0 = write(lineP(0)), W1 = write(lineP(1)), B = flat(restB, -2.35);
  const mix = (P, Q, k, lift = 0) => ({ pos: [P.pos[0] + (Q.pos[0] - P.pos[0]) * k, P.pos[1] + (Q.pos[1] - P.pos[1]) * k + lift * Math.sin(Math.PI * k), P.pos[2] + (Q.pos[2] - P.pos[2]) * k],
    dir: [P.dir[0] + (Q.dir[0] - P.dir[0]) * k, P.dir[1] + (Q.dir[1] - P.dir[1]) * k, P.dir[2] + (Q.dir[2] - P.dir[2]) * k] });
  if (f < t.penUp) return A;
  if (f < t.lineA) return mix(A, W0, ease(f, t.penUp, t.lineA), 0.03);
  if (f < t.lineB) { const u = smoother(clamp01((f - t.lineA) / (t.lineB - t.lineA))); return write(lineP(u)); }
  if (f < t.penRest) return mix(W1, B, ease(f, t.penDown, t.penRest), 0.02);
  return B;
};
const Scene = ({ f }) => {
  const t = T();
  const ages = t.ages.map((a) => clamp01((f - (a - 3)) / 9));
  const line = clamp01((f - t.lineA) / (t.lineB - t.lineA));
  const glow = ease(f, t.lineA, t.lineB) * (1 - ease(f, t.older + 8, t.older + 40));
  return <DeskSet mode="why" origin={O} ages={ages} pen={penAt(f)} line={smoother(line)} glow={glow} />;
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
    { a: t.july + 14, b: t.my + 4, ...look(O, relPx(760, 1060), 0.5, 66, -2, 36) },
    // "My children are unfortunately growing older." — the slow push until the line fills the frame
    { a: t.my - 10, b: t.grow - 4, ...look(O, keyC, 0.31, 72, -2, 36) },
    // "They're 73, 71 and 68." — back and up to the three plates …
    { a: t.older - 22, b: t.ages[0] + 26, ...look(O, row(-0.12), 1.45, 44, -12, 40) },
    // … a slow lateral glide along them as each age lands, ending settled on all three
    { a: t.ages[0] + 16, b: t.end + 8, at: t.end, ...look(O, row(0.02), 1.6, 46, -6, 40) },
  ]);
};
const sfx = () => {
  const t = T();
  return [
    cueAt("ov_chalk", t.lineA, t.lineB - t.lineA, 0.12),   // the nib along the paper (soft)
  ];
};
export const ST = {
  id: "why", origin: O, from: WIN().why.start - 8, to: WIN().why.end + 8,
  light: { target: [0.0, TOP, -0.05], shadowBox: 0.55, keyI: 1.1, fillI: 0.24, rimI: 0.8, key: [-4, 8, 5] },
  shots, Scene, sfx,
};
