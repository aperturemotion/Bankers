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
    <Puff f={f} at={ACT().zuck.drop[0] + 3} y={TOP.bezos} />
    <Puff f={f} at={ACT().page.drop[0] + 3} y={TOP.zuck} />
    <KeyShadowTune normalBias={0.012} bias={-0.0004} />
  </group>
);

const shots = () => {
  const t = T();
  return [
    // the cut in (from E's settled row): close on his plinth — MUSK, $946 BILLION, No. 1
    { a: t.s0, b: t.s0, cut: true, pos: wp([-0.84, 0.82, 3.52]), target: wp([-1.1, 0.44, 0.3]), fov: 34 },
    // "He's still the richest person alive, by a long way:" — up his column, the rule beside it, to the whole of it
    { a: t.s0, b: t.way + 10, pos: wp([-0.3, 3.5, 8.7]), target: wp([-0.55, 3.3, 0.1]), fov: 36 },
    // "worth more than Jeff Bezos, …" — one pull-back to the whole hall floor: the first hatch opens as it arrives
    { a: t.way - 12, b: t.jeff + 16, pos: wp([1.84, 2.76, 15.2]), target: wp([1.28, 2.17, 0.3]), fov: 40 },
    // … and it keeps drifting, very slowly (a hair back and across: the lamps near the lens slide over the hall), to the cut
    { a: t.jeff + 8, b: t.end + 8, pos: wp([1.09, 2.86, 15.8]), target: wp([1.28, 2.17, 0.3]), fov: 40 },
  ];
};

// sound: every cue sits on a visible action (first frame … last frame); nothing tonal, no clicks
const sfx = () => {
  const a = ACT(), out = [];
  for (const k of ["bezos", "zuck", "page"]) {
    out.push({ s: "f45_hatch", at: a[k].open[0], dur: 16, fadeIn: 0, fade: 5, vol: 0.2 });                                  // the two leaves drop
    out.push({ s: "f45_lift", at: a[k].rise[0], dur: a[k].rise[1] - a[k].rise[0] + 3, fadeIn: 4, fade: 7, vol: k === "bezos" ? 0.2 : 0.16 });      // the ram runs out
  }
  for (const k of ["zuck", "page"]) {
    out.push({ s: "f45_roll", at: a[k].move[0], dur: a[k].move[1] - a[k].move[0] + 2, fadeIn: 3, fade: 6, vol: 0.22 });     // the trolley crosses
    out.push({ s: "f45_set", at: a[k].drop[0] + 3, dur: 14, fadeIn: 0, fade: 5, vol: k === "page" ? 0.34 : 0.26 });          // the section is set down
  }
  return out;
};

export const ST = { id: "fair", origin: O, from: w0.start - 8, to: w0.end + 8,
  light: { target: [1.2, 3.0, -0.6], shadowBox: 6.4, keyI: 2.8, fillI: 0.5, rimI: 1.3, key: [-7, 11, 9] },
  shots, Scene, sfx };
