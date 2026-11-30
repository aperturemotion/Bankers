// @ts-nocheck
// ★ V40 station ENDING (builder D): "At 92, Wayne relies on Social Security. He says he doesn't regret leaving."
//   Pahrump, Nevada at dusk (d_desert.tsx, origin [1800, 0, 0]): a small stucco house alone in the creosote desert, one warm lamp in
//   its front window, the mountains in the blue haze.
//   start (cut, boundary 10: E rises/tilts into the night sky) — the frame is the dusk sky (≥ 80 % navy) over the far ridge.
//   start → "Security."  one crane DOWN out of the sky onto the house: the gravel yard, the mailbox by the dirt road, the swamp cooler on
//                     the roof, the one lit window ("At 92" — the figure is the voice's alone: printed on nothing, nothing invented).
//   "He says …" → end + 8   one slow push across the yard into the lit window, until the lamp's warm glow behind the sheer fills the frame
//                     (boundary 11 → E lands on the dealer's warm desk lamp and pulls back).
import React from "react";
import { Sky } from "./kit";
import { WIN, wAt } from "./windows";
import { DesertSet, END_O, END_KEY, HERO_LAMP, DH } from "./d_desert";

const A = (p) => [p[0] + END_O[0], p[1] + END_O[1], p[2] + END_O[2]];
const W0 = () => WIN().ending;
const T = () => { const w = W0(), s = w.start; return { start: s, end: w.end, security: wAt("security.", s), says: wAt("says", s), leaving: wAt("leaving.", s) }; };
const shots = () => {
  const t = T(), L = HERO_LAMP;
  return [
    // the match from E's night sky over Times Square: the dusk sky over the desert, the ridge's silhouette low in the frame
    { a: t.start, b: t.start, cut: true, pos: [4.2, 10, 25], target: [1.2, 28, -12], fov: 48 },
    // one crane down onto the house (lands during "Social Security.")
    { a: t.start, b: t.security - 2, pos: [3.4, 1.95, 16.8], target: [-0.7, 1.45, 0.6], fov: 44 },
    // a slow drift in (the house holds the frame while the line finishes)
    { a: t.security - 10, b: t.says + 8, pos: [2.6, 1.85, 14.6], target: [-1.2, 1.45, 1.2], fov: 42 },
    // one slow push across the yard into the lit window, until the lamp's glow fills the frame (boundary 11)
    { a: t.says - 2, b: t.end + 10, pos: [L[0] + 0.02, L[1] + 0.01, DH.z1 + 0.36], target: [L[0], L[1], DH.z1 - 0.2], fov: 38 },
  ].map((sh) => ({ ...sh, pos: A(sh.pos), target: A(sh.target) }));
};
const Scene = ({ f }) => (
  <group>
    <Sky zenith="#030F26" mid="#0B2D5C" horizon="#5A86C0" glowAt={0.5} />
    <DesertSet f={f} />
  </group>
);
const Overlay = () => null;
// nothing visibly acts (the house is still; the push is the camera's): no sound (rules 14–18)
const sfx = () => [];
export const ST = { id: "ending", origin: END_O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [0, 0, 1], key: END_KEY, keyColor: "#C4D8F6", shadowBox: 14, keyI: 2.0, fillI: 0.34, rimI: 1.1 }, shots, Scene, Overlay, sfx };
