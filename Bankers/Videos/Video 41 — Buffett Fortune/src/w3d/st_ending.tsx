// @ts-nocheck
// ★ V40 station ENDING (builder D) — REV2: FULLY CHANGED AGAIN (Timur, 2026-11-30 evening: the kitchen table with candles is rejected —
//   "make sure that it actually connects to the voiceover"). "At 92, Wayne relies on Social Security. He says he doesn't regret leaving."
//   PAHRUMP, NEVADA at dusk (d_desert.tsx, origin [1800, 0, 0]): his modest stucco house on a quiet desert street, the porch under its
//   aluminium patio cover, a round patio table in front of the lit window.
//   start (HARD CUT or the integrator's short cross-dissolve from E's cost — no sky, no glow): a settled framing of the porch at dusk —
//     the table, the birthday card standing on it with its big "92" (the "At 92," visual, legible from the first frame), the opened
//     envelope beside it, the lit window and the stucco wall behind; the camera drifts slowly in through "At 92,".
//   "Wayne relies on Social Security." — one slow glide across onto the SOCIAL SECURITY ADMINISTRATION envelope (propped on the mug) (RONALD G WAYNE / PAHRUMP NV
//     in its window; no amounts), the focus on "Social Security."
//   "He says he doesn't regret leaving." — one slow pull back and up off the table to the calm desert evening: the little house with its
//     lit window, the gravel yard and the creosote, the neighbours' lit windows, the Spring Mountains' crests in the last light;
//     then a settled slow drift to the end (the integrator wires a short cross-dissolve into E's sale — no lamp, no glow push).
import React from "react";
import { Sky } from "./kit";
import { WIN, wAt } from "./windows";
import { DesertSet, END_O, END_KEY, PTABLE, CARD, SSA } from "./d_desert";

const A = (p) => [p[0] + END_O[0], p[1] + END_O[1], p[2] + END_O[2]];
const W0 = () => WIN().ending;
const T = () => { const w = W0(), s = w.start; return { start: s, end: w.end, n92: wAt("92,", s), wayne: wAt("wayne", s), social: wAt("social", s), security: wAt("security.", s), he: wAt("he", s + 60), regret: wAt("regret", s), leaving: wAt("leaving.", s) }; };
const shots = () => {
  const t = T(), TY = PTABLE.top;
  const card = [CARD.x, TY + CARD.h * 0.5, CARD.z - 0.02];
  const env = [SSA.x, TY + (SSA.h / 2) * Math.cos(SSA.lean), SSA.z - (SSA.h / 2) * Math.sin(SSA.lean)];   // the propped envelope's face centre
  return [
    // the first frame: the porch at dusk, the "92" card on the table in front of the lit window (settled, already drifting)
    { a: t.start, b: t.start, cut: true, pos: [-1.2, 1.44, 6.45], target: [card[0] + 0.06, card[1] - 0.04, card[2]], fov: 40 },
    // one slow drift in toward the card through "At 92,"
    { a: t.start, b: t.wayne + 6, pos: [-1.58, 1.24, 5.42], target: [card[0] + 0.07, card[1] - 0.05, card[2]], fov: 38 },
    // "Wayne relies on Social Security.": one slow glide across onto the SSA envelope propped against the mug (the focus on "Social Security.")
    { a: t.wayne - 12, b: t.security + 2, pos: [env[0] + 0.03, env[1] + 0.13, env[2] + 0.8], target: [env[0], env[1] - 0.004, env[2]], fov: 34 },
    // "He says he doesn't regret leaving.": one slow pull back and up off the table to the calm desert evening — the house, its lit
    // window and porch, the yard, the street's lit windows, the mountains' crests in the last light
    { a: t.security + 8, b: t.end + 2, pos: [1.0, 2.45, 16.4], target: [-1.1, 1.75, 2.4], fov: 42 },
    // a settled slow drift through end + 8 (the integrator's cross-dissolve into the sale)
    { a: t.end - 8, b: t.end + 34, pos: [1.25, 2.5, 16.0], target: [-1.02, 1.77, 2.4], fov: 42 },
  ].map((sh) => ({ ...sh, pos: A(sh.pos), target: A(sh.target) }));
};
const Scene = ({ f }) => (
  <group>
    <Sky zenith="#041430" mid="#123A6E" horizon="#6A8EC2" glowAt={0.5} />
    <DesertSet f={f} />
  </group>
);
const Overlay = () => null;
// nothing visibly acts (the card stands, the envelope lies; the moves are the camera's): no sound (rules 14–18)
const sfx = () => [];
export const ST = { id: "ending", origin: END_O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [-1, 0, 2.5], key: END_KEY, keyColor: "#C4D8F6", shadowBox: 13, keyI: 2.0, fillI: 0.34, rimI: 1.1 }, shots, Scene, Overlay, sfx };
