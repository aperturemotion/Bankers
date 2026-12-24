// @ts-nocheck
// ★ V48 station CHECKIN (builder E) — "AAA's booking data puts the average domestic round-trip holiday flight at about $1,000, up 14%."
//   Cut in on the tagged suitcase on the bag scale (the study's suitcase), already moving. One glide: the belt draws the case away on "booking",
//   past the boarding pass sliding out onto its tray (there by "round-trip"), up to the counter screen: $1,000 ROUND TRIP on "$1,000,",
//   +14% on "14%.", AAA BOOKINGS over both; the pass stays in the frame below (→ the gantry sign).
import React from "react";
import { WIN, wAt } from "./windows";
import { glide } from "./cameq_glide";
import { cueAt } from "../bnx/SfxLayer";
import { smoother, clamp01 } from "./kit";
import { PlaceFog } from "./e48_kit";
import { CheckinSet, SCR, LANE } from "./e48_checkin";

const O = [4000, 0, 400];
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const W0 = () => WIN().checkin;
const shots = () => {
  const A = W0().start, E = W0().end + 8, hit = wAt("$1,000", A);
  return glide([
    { pos: w([1.42, 1.12, 1.62]), target: w([LANE - 0.0, 0.62, -0.4]), fov: 40 },
    { pos: w([0.72, 1.5, 1.32]), target: w([0.3, 1.13, -0.2]), fov: 40 },
    { pos: w([-0.05, 1.47, 2.09]), target: w([-0.092, 1.405, SCR.c[2]]), fov: 40 },
    { pos: w([-0.07, 1.45, 2.02]), target: w([-0.098, 1.395, SCR.c[2]]), fov: 40 },
  ], { a: A, e: E, settle: { k: 2, f: hit + 6 }, v0: 0.6, ramp: [0.3, 0.45] });
};
const Scene = ({ f }) => {
  const Wn = W0(), on = f >= Wn.start - 8 && f <= Wn.end + 8, p1 = wAt("$1,000", Wn.start), p2 = wAt("14%", Wn.start);
  // each price comes up on its word in three frames; the model plane leaves on "domestic", passes both pins and rests at the top of its rail two frames before the price
  const q1 = clamp01((f - p1 + 1) / 3), q2 = clamp01((f - p2 + 1) / 3), a0 = wAt("domestic", Wn.start), u = clamp01((f - a0) / (p1 - 2 - a0)), r = 0.12;
  const fly = u < r ? (u * u) / (2 * r * (1 - r)) : u > 1 - r ? 1 - ((1 - u) * (1 - u)) / (2 * r * (1 - r)) : (u - r / 2) / (1 - r);
  const d0 = wAt("data", Wn.start), d1 = wAt("round-trip", Wn.start), out = smoother(clamp01((f - d0) / (d1 - d0)));
  const b0 = wAt("booking", Wn.start), bagZ = -0.4 - 1.05 * smoother(clamp01((f - b0) / 110));
  return (
    <group>
      <PlaceFog on={f > Wn.start && f <= Wn.end} color="#1D2F4C" density={0.03} />
      <CheckinSet f={f} f0={Wn.start} fly={fly} q1={q1} q2={q2} out={out} bagZ={bagZ} />
      {on && <pointLight position={[-0.8, 3.0, 0.9]} intensity={8} distance={7} decay={2} color="#FFD3A0" />}
      {on && <pointLight position={[1.5, 2.9, 0.6]} intensity={7} distance={7} decay={2} color="#FFD3A0" />}
      {on && <pointLight position={[0, 2.9, -1.5]} intensity={6} distance={6} decay={2} color="#FFC98C" />}
    </group>
  );
};
export const ST = {
  id: "checkin", origin: O, from: W0().start - 8, to: W0().end + 8,
  light: { target: [0.1, 0.9, -0.6], shadowBox: 4, keyI: 1.5, fillI: 0.4, rimI: 0.7, key: [-2.6, 4.6, 4.2], keyColor: "#FFEBD2" },
  shots, Scene, // the bag belt starting; the pass sliding out of the printer; the two prices settling on the screen
  sfx: () => { const s = W0().start, d = wAt("data", s); return [cueAt("e45_wheels", wAt("booking", s) + 4, 45, 0.32), cueAt("a45_whirr", d + 6, 40, 0.25), cueAt("f45_set", wAt("$1,000", s) + 1, 14, 0.33), cueAt("f45_set", wAt("14%", s) + 1, 14, 0.33)]; },
};
