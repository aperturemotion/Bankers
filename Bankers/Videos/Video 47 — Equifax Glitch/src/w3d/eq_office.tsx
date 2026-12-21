// @ts-nocheck
// ★ V47 builder I — OFFICE (809–945): "Here's what almost nobody understands. / Your credit score isn't / a fact about you."
//   Cut in (809) on the home office at evening, wide over the desk to the dusk window; one slow push to the laptop through "understands";
//   on "Your" (875) the score card lands — YOUR SCORE, its digits rolling and never settling — settled and readable to 897; on "isn't" the
//   card dissolves into scrolling code that streams off the screen while the camera pushes into the screen (the hand-off to D at 945).
import React from "react";
import { WIN, wAt } from "./windows";
import { OfficeSet, CARD_C, DIGITS_C, LID_N } from "./ieq_office";

export const O_OFFICE = [2400, 0, 0];
const w0 = WIN().office;
const W = (p) => [p[0] + O_OFFICE[0], p[1] + O_OFFICE[1], p[2] + O_OFFICE[2]];
const along = (p, d, dy = 0) => [p[0] + LID_N[0] * d, p[1] + LID_N[1] * d + dy, p[2] + LID_N[2] * d];
const shots = () => {
  const fYour = wAt("your", 860), fIsnt = wAt("isn't", 890);
  return [
    { a: w0.start, b: w0.start, cut: true, pos: W([0.62, 1.5, 1.95]), target: W([0.04, 1.02, -1.15]), fov: 36 },
    { a: w0.start + 1, b: fYour - 4, pos: W([0.3, 1.2, 0.55]), target: W([0.0, 0.96, -1.05]), fov: 35 },
    { a: fYour - 14, b: fIsnt - 2, pos: W(along(CARD_C, 0.64, -0.0)), target: W([CARD_C[0], CARD_C[1] - 0.05, CARD_C[2]]), fov: 32 },
    { a: fIsnt + 2, b: w0.end - 4, pos: W(along(DIGITS_C, 0.3)), target: W(DIGITS_C), fov: 34 },
    { a: w0.end - 4, b: w0.end + 12, pos: W(along(DIGITS_C, 0.25)), target: W(DIGITS_C), fov: 34 },
  ];
};
const Scene = ({ f }) => <OfficeSet f={f} />;
export const ST = {
  id: "office", origin: O_OFFICE, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.0, -1.0], shadowBox: 3, keyI: 0.9, fillI: 0.32, rimI: 0.55, key: [-2.2, 3.0, 2.6] },
  shots, Scene, sfx: () => [],
};
