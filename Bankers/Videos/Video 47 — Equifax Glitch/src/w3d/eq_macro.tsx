// @ts-nocheck
// ★ V47 rev 2 builder D2 — MACRO (1050–1120): "Change the code, and the number changes."
//   · 1050 (cut): a macro on the SAME shared code (shared_code47 drawCode) on the left monitor of the scoring team's desk, close and
//     angled along line 45 `if report.inquiries > LIMIT:` — the code is sharp, big and real;
//   · "Change" (1054): the line is marked and the caret blinks after ">"; on "code," (1064) a "=" is typed — red — so the line reads
//     `if report.inquiries >= LIMIT:` (one character changed); the camera glides along the line to it;
//   · "and" (1073): a same-place CUT to the right monitor, wide enough to see the desk, keyboard, mug, the shelf, clock and whiteboard
//     behind (a real room, no window): the credit-monitoring app — Overview, "Your credit score" 742 on a 300–850 gauge, the history
//     chart, key factors; a slow push in;
//   · "changes." (1093 → 1109): the score counts down 742 → 717 (sample values, a 25-point drop), the gauge marker slides down the arc,
//     the chart's last point falls and turns red, "▼ 25 pts" replaces "No change"; at 1103 the alert banner "Your score dropped 25
//     points" slides in and the Alerts badge appears. Held and readable to 1120.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { MacroSet, MacroLights, LMON, RMON, screenPt, screenN, panelOf } from "./deq_macro";
import { warm, D2Redraw } from "./d2eq_pbr";
// every PBR set of the desk starts loading at import (a frame never renders before its maps have arrived)
warm(["american_walnut_veneer", "Carpet016", "red_brick_03", "white_oak_veneer", "Metal009", "Fabric030", "brown_leather"]);

export const O_M = [800, 0, 450];
const W = (p) => [p[0] + O_M[0], p[1] + O_M[1], p[2] + O_M[2]];
const w0 = WIN().macro;
export const MC_T = () => {
  const s0 = w0.start, change = wAt("change", s0 - 8), code = wAt("code,", change), and = wAt("and", code), number = wAt("number", and), changes = wAt("changes.", number);
  return { s0, end: w0.end, change, code, and, number, changes };
};
const Scene = ({ f }) => {
  const T = MC_T();
  const codeStep = f < T.change ? 0 : f < T.code ? 1 : 2;
  const caretOn = codeStep === 1 ? Math.floor((f - T.change) / 6) % 2 === 0 : true;
  const e = ease(f, T.changes, T.changes + 16);
  const score = Math.round(742 - 25 * e);
  const k = Math.round(e * 20) / 20;
  const alert = Math.round(ease(f, T.changes + 10, T.changes + 18) * 5) / 5;
  return (
    <group>
      <D2Redraw />
      <MacroLights />
      <MacroSet codeStep={codeStep} caretOn={caretOn} score={score} k={k} alert={alert} />
    </group>
  );
};
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const shots = () => {
  const T = MC_T();
  const nL = screenN(LMON), rL = panelOf(LMON).r;
  // line 45 on the 2560 × 1440 code canvas: baseline 835 px, the ">" at ≈ 1190 px → u, v on the panel
  const p0 = screenPt(LMON, 1010 / 2560 - 0.5, 0.5 - 812 / 1440), p1 = screenPt(LMON, 1250 / 2560 - 0.5, 0.5 - 812 / 1440);
  const R = panelOf(RMON), nR = R.n, cR = R.c;
  return [
    { a: T.s0, b: T.s0, cut: true, pos: W(add(add(add(p0, nL, 0.3), rL, -0.085), [0, 0.022, 0])), target: W(p0), fov: 34 },
    { a: T.s0 + 1, b: T.and + 4, pos: W(add(add(add(p1, nL, 0.29), rL, -0.08), [0, 0.02, 0])), target: W(p1), fov: 34, zoom: false },
    // CUT on "and" to the app on the right monitor (the desk and the wall around it), then a slow push through the drop
    { a: T.and, b: T.and, cut: true, pos: W(add(add(cR, nR, 1.85), [0, 0.07, 0])), target: W(add(cR, [0, 0.0, 0])), fov: 40 },
    { a: T.and + 1, b: w0.end + 8, pos: W(add(add(cR, nR, 1.42), [0, 0.04, 0])), target: W(add(cR, [0, -0.005, 0])), fov: 40, zoom: false },
  ];
};
export const LIGHT_M = { target: [0, 0.9, -0.2], shadowBox: 3, keyI: 0.35, fillI: 0.2, rimI: 0.35, key: [-3, 6, 4] };
export const ST = { id: "macro", origin: O_M, from: w0.start - 8, to: w0.end + 8, light: LIGHT_M, shots, Scene, sfx: () => [] };
