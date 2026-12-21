// @ts-nocheck
// ★ V47 builder D — MACRO (1050–1120): "Change the code, and the number changes." — the film's ONE dial.
//   · 1050 (cut, after the request light reaches the lens): a macro on the scoring code on a developer's monitor at night, the edited
//     line sharp, the lines around it soft (the macro lens' shallow depth of field drawn into the screen);
//   · "Change" (1054): the caret lands on the "+" of `score += adj` (highlight); 1059 the "+" is deleted; "code," (1064) a "−" is typed —
//     red, then white by 1076 (one character changed);
//   · "and" (1073): a same-place CUT to the second monitor (a moving rack between the two screens measured 12 px/f² of camera jerk, or
//     landed the dial late for "changes"); the dial card pulls into focus over 8 f (quantised blur levels), then a slow push;
//   · "changes." (1093 → 1103): the dial's needle swings down (eased, one small overshoot, settled by 1112) and turns red; CREDIT SCORE
//     under the arc; no number anywhere. A slow push holds to 1128.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease, clamp01 } from "./kit";
import { wobble } from "./mx";
import { MacroSet, MacroLights, LMON, RMON, screenPt, screenN } from "./deq_macro";

export const O_M = [800, 0, 450];
const W = (p) => [p[0] + O_M[0], p[1] + O_M[1], p[2] + O_M[2]];
const w0 = WIN().macro;
export const MC_T = () => {
  const s0 = w0.start, change = wAt("change", s0 - 8), code = wAt("code,", change), and = wAt("and", code), number = wAt("number", and), changes = wAt("changes.", number);
  return { s0, end: w0.end, change, code, and, number, changes };
};
const q = (v, s) => Math.round(v / s) * s;
const Scene = ({ f }) => {
  const T = MC_T();
  const step = f < T.change ? 0 : f < T.change + 5 ? 1 : f < T.code ? 2 : f < T.code + 12 ? 3 : 4;
  const codeBlur = 0;
  const dialBlur = Math.round((1 - ease(f, T.and, T.and + 8)) * 3);
  const swing = ease(f, T.changes, T.changes + 10) + wobble(f, T.changes + 10, 0.06, 12, 0.25);
  const a = Math.max(0, Math.min(1, q(0.72 - 0.34 * swing, 0.02)));
  const red = f >= T.changes + 3 ? 1 : 0;
  return (
    <group>
      <MacroLights />
      <MacroSet step={step} codeBlur={codeBlur} dialA={Number(a.toFixed(2))} dialRed={red} dialBlur={dialBlur} />
    </group>
  );
};
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const shots = () => {
  const T = MC_T();
  const ch = screenPt(LMON, -0.07, -0.105), nL = screenN(LMON);
  const dc = screenPt(RMON, 0, 0.02), nR = screenN(RMON);
  return [
    // held close on the edited line (idle drift only): a push here overlapped the rack's start (two eases at once measured 14 px/f²)
    { a: T.s0, b: T.s0, cut: true, pos: W(add(add(ch, nL, 0.39), [-0.11, 0.045, 0])), target: W(add(ch, [0.02, 0, 0])), fov: 34 },
    // CUT on "and" to the dial (it pulls into focus), then a slow push through the needle's swing on "changes."
    { a: T.and, b: T.and, cut: true, pos: W(add(add(dc, nR, 1.22), [0.02, 0.05, 0])), target: W(dc), fov: 40 },
    { a: T.and + 1, b: w0.end + 8, pos: W(add(add(dc, nR, 1.07), [0.0, 0.04, 0])), target: W(dc), fov: 40 },
  ];
};
export const LIGHT_M = { target: [0, 0.9, 0], shadowBox: 3, keyI: 0.35, fillI: 0.18, rimI: 0.4, key: [-3, 6, 4] };
export const ST = { id: "macro", origin: O_M, from: w0.start - 8, to: w0.end + 8, light: LIGHT_M, shots, Scene, sfx: () => [] };
