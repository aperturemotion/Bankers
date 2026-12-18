// @ts-nocheck
// ★ V41 station RULE (builder E): "Back in 1986, he said a rich parent should leave their children enough money to feel they could do
//   anything, but not so much that they could do nothing."   (window 1522–1762)
//   THE READING CORNER of the same archive room (e_arch.tsx): a round walnut table with a brass lamp, a blue leather club chair, a window
//   onto the night — and on the table the 1986 magazine lying open: FORTUNE · SEPTEMBER 29, 1986 (plain type, no logo art), the article
//   SHOULD YOU LEAVE IT ALL TO THE CHILDREN?, and the pull quote in Fortune's words, attributed — WARREN BUFFETT.
//   · boundary 7 (one room, designed): no cut — the camera glides on from the binder run past the cabinet's 2006 end and down onto
//     the spread, landing on its head (FORTUNE / SEPTEMBER 29, 1986) as "1986," is said;
//   · then ONE slow push across onto the right page's pull quote; "anything," and "nothing." light their words (a warm band laid
//     over each word, left to right, the ink staying dark);
//   · boundary 8 (paper → paper): the last ~20 f the pull quote's page fills the frame (≥ 90 %); A lands on the calendar pages.
import React from "react";
import { ease } from "./kit";
import { WIN, wAt, wEndAt } from "./windows";
import { ArchiveSet, QUOTE_C, DATE_C } from "./e_arch";
import { O_ARCH, ARCH_LIGHT, RULE_FROM, archState, ROW_VIEW } from "./st_before";

const O = O_ARCH;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const T = () => {
  const w = WIN().rule, s0 = w.start;
  return { s0, end: w.end, y1986: wAt("1986,", s0), anything: wAt("anything,", s0), anyEnd: wEndAt("anything,", s0), nothing: wAt("nothing.", s0), nothEnd: wEndAt("nothing.", s0) };
};
export const ACT = () => { const t = T(); return { lit1: [t.anything - 2, t.anyEnd], lit2: [t.nothing - 2, t.nothEnd] }; };
const Scene = ({ f }) => {
  if (f < RULE_FROM()) return null;
  const a = ACT();
  return <ArchiveSet {...archState(f)} lit1={ease(f, a.lit1[0], a.lit1[1])} lit2={ease(f, a.lit2[0], a.lit2[1])} />;
};
// the head of the spread (left page, upper half): the issue line and the headline
const HEAD_T = [DATE_C[0] - 0.035, DATE_C[1], DATE_C[2] + 0.05];
const shots = () => {
  const t = T();
  const Q = QUOTE_C;
  return [
    // the glide on (overlapping `before`'s last easing — no stop): along the front of the cabinet to a view of the reading corner
    // (the run's 2006 end, the table with the open magazine, the chair, the floor lamp, the window) …
    { a: t.s0 - 28, b: t.s0 + 10, pos: Wp([-0.55, 1.42, 1.55]), target: Wp([-1.25, 0.72, 0.0]), fov: 40 },
    // … and on down onto the spread's head (FORTUNE · SEPTEMBER 29, 1986 and the headline), landing as "1986," is said
    { a: t.s0, b: t.y1986 + 14, pos: Wp([HEAD_T[0] + 0.02, HEAD_T[1] + 0.46, HEAD_T[2] + 0.42]), target: Wp(HEAD_T), fov: 38 },
    // the one final move, in two overlapping legs: across and in onto the right page's pull quote …
    { a: t.y1986 + 12, b: t.anything - 24, pos: Wp([Q[0], Q[1] + 0.44, Q[2] + 0.31]), target: Wp(Q), fov: 38 },
    // … then on in, slowly, until the quote's page fills the frame
    { a: t.anything - 30, b: t.end + 10, pos: Wp([Q[0], Q[1] + 0.33, Q[2] + 0.235]), target: Wp(Q), fov: 38 },
  ];
};
const Overlay = () => null;
// sound: none needed — no object moves here except the light on two words (rule 18: sounds only on visible actions with a sound)
const sfx = () => [];
const w0 = WIN().rule;
// rev 1: mounted from RULE_FROM (not start − 8): `before` hands the room over that frame — one light, one caster (see st_before.tsx)
export const ST = { id: "rule", origin: O, from: RULE_FROM(), to: w0.end + 8, light: ARCH_LIGHT, shots, Scene, Overlay, sfx };
