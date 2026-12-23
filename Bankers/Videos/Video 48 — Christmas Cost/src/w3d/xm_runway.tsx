// @ts-nocheck
// ★ V48 station RUNWAY (builder E) — "But it expects fewer to fly: 7.94 million, down from 8.1."
//   Cut in looking down the centre line of a quiet runway at dawn (the road's centre line), already moving; one glide along it and across to the
//   airfield sign at its edge: the yellow panel lights 7.94M FLYERS on "7.94 million,", the black one DOWN FROM on "down", 8.1M on "8.1.";
//   the edge lights run away to the left of it and one stands near, right of the middle at (740, 1000) on the last frame (→ the hall lamp), one aeroplane climbs far off.
import React from "react";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { cueAt } from "../bnx/SfxLayer";
import { PlaceFog } from "./e48_kit";
import { RunwaySet, SX, SZ } from "./e48_runway";

const O = [4000, 0, -700];
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const W0 = () => WIN().runway;
const shots = () => {
  const A = W0().start, E = W0().end + 8, hit = wAt("7.94 million", A);
  return glide([
    { pos: w([0.05, 1.75, -14]), target: w([0.12, 1.3, SZ]), fov: 42 },
    { pos: w([4.3, 1.32, -23.4]), target: w([5.6, 0.86, SZ]), fov: 42 },
    { pos: w([7.93, 0.72, -30.2]), target: w([9.36, 0.215, SZ]), fov: 42 },
    { pos: w([8.027, 0.651, -30.666]), target: w([9.434, 0.145, SZ]), fov: 42 },
  ], { a: A, e: E, settle: { k: 2, f: hit + 14 }, v0: 0.6, ramp: [0.25, 0.35] });
};
const Scene = ({ f }) => {
  const Wn = W0(), h1 = wAt("7.94 million", Wn.start), h2 = wAt("down", h1), h3 = wAt("8.1", h2);
  const st = (h) => Math.max(0, Math.min(2, f - h + 1));   // 0 dark, 1 half, 2 full: lit within two frames of the word
  return (
    <group>
      <PlaceFog on={f > Wn.start && f <= Wn.end} color="#9FB7D8" density={0.0016} />
      <RunwaySet f={f} f0={Wn.start} lit={{ a: st(h1), b: st(h2), c: st(h3) }} />
    </group>
  );
};
export const ST = {
  id: "runway", origin: O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [6, 0, -36], shadowBox: 20, keyI: 2.1, fillI: 0.9, rimI: 0.8, key: [-16, 11, 12], keyColor: "#FFE2C2" },
  shots, Scene, // the far aeroplane; the sign's two lamps coming on
  sfx: () => { const s = W0().start, h1 = wAt("7.94 million", s); return [cueAt("a45_rumble", s + 1, 110, 0.05), cueAt("d46_buzz", h1, 12, 0.05), cueAt("d46_buzz", wAt("down", h1), 12, 0.05)]; },
};
