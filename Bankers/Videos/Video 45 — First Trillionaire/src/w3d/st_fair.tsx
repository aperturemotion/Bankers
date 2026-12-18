// @ts-nocheck
// ★ V45 builder F — station `fair`: THE MEASURE.
//   "He's still the richest person alive, by a long way: worth more than Jeff Bezos, Mark Zuckerberg and Larry Page put together."
//   A measuring hall. A tall engraved brass rule ($0–$1,000 BILLION, 1 m = $200 BILLION) on a marble pier; his column of gold-banded
//   blocks (MUSK $946 BILLION, 4.73 m) beside it. On their spoken names three shorter columns come up through brass floor hatches on
//   hydraulic rams — each to the height it will stack at — and an overhead gantry's clamps slide Zuckerberg's and Page's onto Bezos's:
//   ONE column, still short of his. The straightedge climbs with the stack (368 → 616 → 857); two signboards are lowered to hang from
//   the two levels: $857 BILLION TOGETHER, $89 BILLION MORE.
//   Layout, schedule, poses: f45_plan.ts · hardware: f45_mech.tsx · room: f45_room.tsx · print: f45_tex.ts
import React from "react";
import { WIN } from "./windows";
import { bevelBox } from "./mx";
import { brass } from "./p45_props";
import { KeyShadowTune } from "./d_envfix";
import { X, PLINTH, T, ACT, TOP } from "./f45_plan";
import { Pier, Column, Plinth, Lift, Gantry, Puff } from "./f45_mech";
import { Room } from "./f45_room";

const O = [2000, 0, 0];
const w0 = WIN().fair;
const wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];

const Scene = ({ f }) => (
  <group>
    <Room f={f} />
    <Pier f={f} />
    {/* his plinth: fixed, on a brass sole plate */}
    <mesh geometry={bevelBox(PLINTH.w + 0.07, PLINTH.base, PLINTH.d + 0.07, 0.004, 2)} material={brass(0.34)} position={[X.musk, PLINTH.base / 2, 0]} castShadow receiveShadow />
    <group position={[X.musk, PLINTH.base, 0]}><Plinth who="musk" /></group>
    <Column who="musk" f={f} />
    <Lift who="bezos" f={f} /><Lift who="zuck" f={f} /><Lift who="page" f={f} />
    <Column who="bezos" f={f} /><Column who="zuck" f={f} /><Column who="page" f={f} />
    <Gantry f={f} />
    {/* upgrade round: a breath of dust round the first plinth as its deck seats in the floor */}
    <Puff f={f} at={ACT().bezos.rise[1] - 3} y={0.03} half={PLINTH.w / 2 + 0.05} zf={PLINTH.d / 2 + 0.04} k0={0.8} />
    <Puff f={f} at={ACT().zuck.drop[0] + 3} y={TOP.bezos} />
    <Puff f={f} at={ACT().page.drop[0] + 3} y={TOP.zuck} />
    <KeyShadowTune normalBias={0.012} bias={-0.0004} />
  </group>
);

// a level framing from what it must show: the frame's centre line at x = cx, the FLOOR LINE of the row (world y 0 at the plates' plane) at
// screen y = floorPx, `ppm` screen pixels per metre at that plane (1080 × 1920), a small yaw so the hall recedes (the camera stands `side`
// metres to the right of its aim). Print stays above the caption zone because the floor line never drops under ≈ 1345 px.
const PLANE_Z = 0.35;
const frame = (cx, ppm, fov, side = 0.8, floorPx = 1345) => {
  const cy = (floorPx - 960) / ppm, d = 960 / (ppm * Math.tan((fov * Math.PI) / 360));
  const dz = Math.sqrt(Math.max(0.01, d * d - side * side));
  return { pos: wp([cx + side, cy, PLANE_Z + dz]), target: wp([cx, cy, PLANE_Z]), fov };
};
const shots = () => {
  const t = T();
  return [
    // the cut in (from E's settled row): close on his plinth — MUSK, $946 BILLION, No. 1
    { a: t.s0, b: t.s0, cut: true, pos: wp([-0.84, 0.82, 3.52]), target: wp([-1.1, 0.44, 0.3]), fov: 34 },
    // "He's still the richest person alive, by a long way:" — one pull-back from the plinth: the plinth stays at the foot of the picture
    // (its print above the caption) while his column and the rule climb out of the top of the frame — it keeps going
    { a: t.s0, b: t.worth - 1, ...frame(-0.1, 272, 38, 0.9) },
    // "worth more than Jeff Bezos, Mark Zuckerberg and Larry Page" — the camera travels along the row at one steady pace; each lift comes
    // up through the floor as the lens reaches it, its name plate large in the frame on its word
    { a: t.jeff - 2, b: t.page - 3, ...frame(2.22, 272, 38, 0.8) },
    // "put together." — one pull-back, anchored on the right-hand lifts: the frame opens to the left and upward until both columns stand
    // whole, his top above the stack, the two boards coming down to hang between the levels
    { a: t.larry - 5, b: t.put + 1, ...frame(1.28, 176, 40, 0.5) },
    // … and it keeps opening, very slowly, to the cut (a hair back and across: the pendant lamps near the lens slide over the hall)
    { a: t.put - 8, b: t.end + 8, ...frame(1.27, 166, 40, 0.1) },
  ];
};

// sound: every cue sits on a visible action (first frame … last frame); nothing tonal, no clicks
const sfx = () => {
  // upgrade round: five cues carry the action (ten were too many inside 100 frames) — each of the three lifts running out on its name,
  // the last trolley's crossing, and the last section set down on "together."
  const a = ACT(), out = [];
  for (const k of ["bezos", "zuck", "page"]) out.push({ s: "f45_lift", at: a[k].rise[0], dur: a[k].rise[1] - a[k].rise[0] + 3, fadeIn: 4, fade: 7, vol: k === "bezos" ? 0.2 : 0.16 });   // the ram runs out … stops
  out.push({ s: "f45_roll", at: a.page.move[0], dur: a.page.move[1] - a.page.move[0] + 2, fadeIn: 3, fade: 6, vol: 0.22 });   // the trolley crosses
  out.push({ s: "f45_set", at: a.page.drop[0] + 3, dur: 14, fadeIn: 0, fade: 5, vol: 0.34 });                                 // the section is set down
  return out;
};

export const ST = { id: "fair", origin: O, from: w0.start - 8, to: w0.end + 8,
  light: { target: [1.2, 3.0, -0.6], shadowBox: 6.4, keyI: 2.8, fillI: 0.5, rimI: 1.3, key: [-7, 11, 9] },
  shots, Scene, sfx };
