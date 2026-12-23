// @ts-nocheck
// ★ V48 builder F — SCALE1: "Here's what almost nobody understands. A price index isn't a simple average of prices."
//   Cut in on the burning firebox (the glowing rectangle the pump display left); one glide draws back past the table and round to the antique balance before
//   the fire, then drifts slowly with the whole scale in frame. Nine small wrapped gifts land on their words and the beam hardly moves; the plinth's plate reads PRICE INDEX.
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { Study, TT, FX } from "./f48_study";
import { Balance, BL } from "./f48_balance";
import { Gift, Falling } from "./f48_gifts";
import { O_STUDY as O, s1, theta1 } from "./f48_balst";

const w = (p) => [p[0] + O[0], p[1], p[2] + O[2]];
const F = BL.floor + 0.0008;
// [x, z, layer height, size, paper, ribbon, bow, tag, ry]
const GIFTS = [
  [-0.085, -0.075, 0, [0.12, 0.075, 0.1], "holly", "#C9A24E", false, null, 0.12], [0.075, -0.095, 0, [0.11, 0.075, 0.09], "stripe", "#1F4F3A", false, null, -0.2], [-0.12, 0.065, 0, [0.1, 0.06, 0.095], "flake", "#E9EEF6", true, "TOYS", 0.3],
  [0.005, 0.085, 0, [0.095, 0.05, 0.075], "kraft", "#A81E2B", true, null, -0.08], [0.145, 0.035, 0, [0.09, 0.066, 0.09], "gold", "#A81E2B", true, null, -0.42], [-0.005, -0.085, 0.0762, [0.125, 0.06, 0.085], "plaid", "#D9B45C", false, "CANDY", 0.06],
  [0.075, 0.155, 0, [0.055, 0.045, 0.055], "flake", "#A81E2B", true, null, 0.35], [-0.03, -0.085, 0.1374, [0.07, 0.05, 0.065], "stripe", "#C9A24E", true, null, -0.3], [-0.045, 0.165, 0, [0.06, 0.036, 0.05], "holly", "#F0E6D0", true, null, -0.25],
];
const shots = () => glide([
  { pos: w([1.12, 0.92, 0.75]), target: w([FX + 0.02, 0.56, -2.2]), fov: 44 },
  { pos: w([1.12, 1.28, 1.95]), target: w([0.4, 1.16, -0.9]), fov: 47 },
  { pos: w([0.5, 1.62, 3.0]), target: w([0.0, 1.37, 0]), fov: 52 },
  { pos: w([0.2, 1.62, 2.95]), target: w([-0.0, 1.375, 0]), fov: 51 },
], { a: WIN().scale1.start, e: WIN().scale1.end + 8, settle: { k: 2, f: wAt("price", WIN().scale1.start) + 16 }, v0: 0.5, ramp: [0.42, 0.58] });
const Scene = ({ f }) => { const L = s1(), th = theta1(f, L); return (<Study f={f} f0={WIN().scale1.start + 80}><Balance theta={th} left={GIFTS.map(([x, z, y, s, p, r, bow, tag, ry], i) => (
  <Falling key={i} f={f} land={L[i]} p={[x, F + y, z]} ry={ry} foot={[s[0], s[2]]} spin={[i % 2 ? 2.2 : -2.6, 1.2, i % 3 ? -1.3 : 1.6]} opt={{ vx: (i % 3 - 1) * 0.012 }}><Gift s={s} paper={p} ribbon={r} bow={bow} tag={tag} bs={s[0] < 0.07 ? 0.62 : 0.85} /></Falling>))} /></Study>); };
export const ST = { id: "scale1", origin: O, get from() { return WIN().scale1.start - 8; }, get to() { return WIN().scale1.end + 8; },
  light: { target: [0, TT + 0.45, 0], shadowBox: 1.7, keyI: 2.3, keyColor: "#F2E9DC", fillI: 0.42, rimI: 1.0, key: [-1.5, 1.75, 2.1] }, shots, Scene,
  sfx: () => s1().filter((_, i) => i % 2 === 1).map((at) => cueAt("f45_set", at, 18, 0.25)) };
