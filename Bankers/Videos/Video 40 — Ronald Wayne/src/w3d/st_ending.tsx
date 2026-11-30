// @ts-nocheck
// ★ V40 station ENDING (builder D) — REV1: FULLY CHANGED (Timur, 2026-11-30). "At 92, Wayne relies on Social Security. He says he doesn't
//   regret leaving." Wayne's kitchen table in Pahrump, Nevada at dusk (d_kitchen.tsx, origin [1800, 0, 0]).
//   start (cut, boundary 10: E's cost ends with the tower's top LED band's soft glow filling the frame) — we land on the warm glow of the
//     lit "9" "2" number candles filling the frame (the "At 92" visual from the first frame), and pull straight back: the iced cake on its
//     plate, the gingham table, the window and the desert dusk behind ("At 92,").
//   "Wayne relies on Social Security." — one glide across the table onto the SOCIAL SECURITY ADMINISTRATION envelope (its notice half out,
//     the reading glasses beside it), the focus on "Social Security."
//   "He says he doesn't regret leaving." — the camera lifts and drifts toward the window: the desert evening, the creosote, the ridge;
//     then it turns onto the table lamp beside the window and pushes into its warm shade (boundary 11 → E lands on the dealer's lamp).
import React from "react";
import { WIN, wAt } from "./windows";
import { KitchenSet, END_O, KITCHEN_KEY, FLAMES, CAKE, ENVL, LAMP } from "./d_kitchen";

const A = (p) => [p[0] + END_O[0], p[1] + END_O[1], p[2] + END_O[2]];
const W0 = () => WIN().ending;
const T = () => { const w = W0(), s = w.start; return { start: s, end: w.end, n92: wAt("92,", s), wayne: wAt("wayne", s), social: wAt("social", s), security: wAt("security.", s), he: wAt("he", s + 60), regret: wAt("regret", s), leaving: wAt("leaving.", s) }; };
// the kit's idle drift, subtracted from a pose meant to be exact at frame f (a 6 cm drift at 11 cm from the flames would swing the frame)
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const undrift = (p, f) => { const d = DRIFT(f); return [p[0] - d[0], p[1] - d[1], p[2] - d[2]]; };
// a point on the envelope (u, v from its top-left), in the table's frame
const onEnv = (u, v) => { const x = (u - 0.5) * ENVL.w, z = (v - 0.5) * ENVL.h, c = Math.cos(ENVL.ry), s = Math.sin(ENVL.ry); return [ENVL.x + x * c + z * s, 0.766, ENVL.z - x * s + z * c]; };
const shots = () => {
  const t = T();
  const fl = [(FLAMES[0][0] + FLAMES[1][0]) / 2, FLAMES[0][1], CAKE.z];
  const env = onEnv(0.3, 0.34);
  return [
    // the match from E's tower glow: the candles' warm glow fills the frame (11 cm from the two flames)
    { a: t.start, b: t.start, cut: true, pos: undrift([fl[0], fl[1] - 0.004, fl[2] + 0.12], t.start + 1), target: [fl[0], fl[1] - 0.008, fl[2]], fov: 34 },
    // one straight pull back: the "9" "2" candles on the iced cake, the gingham table, the window's desert dusk behind ("At 92,")
    { a: t.start + 1, b: t.wayne + 4, pos: [CAKE.x + 0.18, 1.2, CAKE.z + 0.98], target: [CAKE.x + 0.08, 0.86, CAKE.z - 0.1], fov: 36 },
    // one glide across the table onto the SOCIAL SECURITY ADMINISTRATION envelope (the focus on "Social Security.")
    { a: t.wayne - 4, b: t.security - 4, pos: [env[0] + 0.02, env[1] + 0.33, env[2] + 0.47], target: env, fov: 34 },
    // "He says he doesn't regret leaving.": lift and drift toward the window and the desert evening …
    { a: t.security + 10, b: t.regret + 14, pos: [0.2, 1.4, 0.45], target: [0.22, 1.36, -1.05], fov: 38 },
    // … turning onto the table lamp beside the window, pushing into its warm shade (boundary 11)
    { a: t.regret - 2, b: t.end + 10, pos: [LAMP.x - 0.02, LAMP.shadeY + 0.005, LAMP.z + 0.175], target: [LAMP.x, LAMP.shadeY - 0.005, LAMP.z], fov: 34 },
  ].map((sh) => ({ ...sh, pos: A(sh.pos), target: A(sh.target) }));
};
const Scene = ({ f }) => <KitchenSet f={f} arrive={T().start} />;
const Overlay = () => null;
// nothing visibly acts but the camera and the candle flames' flicker: no sound (rules 14–18)
const sfx = () => [];
export const ST = { id: "ending", origin: END_O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [0, 0.8, 0], key: KITCHEN_KEY, keyColor: "#BCD2F2", shadowBox: 3.5, keyI: 1.3, fillI: 0.3, rimI: 0.8 }, shots, Scene, Overlay, sfx };
