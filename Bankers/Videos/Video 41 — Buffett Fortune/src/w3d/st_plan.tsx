// @ts-nocheck
// ★ V41 station PLAN (builder C): "He didn't leave it to them. 99.5% goes to charity, and his children decide where: Susie, Howard and
//   Peter." (499–718) — THE BOARDROOM (c_board.tsx), a foundation boardroom at night.
//   · ARRIVAL (cut at start; the boundary news → plan): B pushes into the top Berkshire Hathaway certificate on the desk until its paper
//     fills the frame; we land on the top certificate of the stack on the boardroom table at the same size (paper → paper), looking down,
//     and PULL BACK in one slow move: the stack beside the table's three empty chairs ("He didn't leave it to them.").
//   · "99.5%" — the stack splits: the tall block (its belly band printed 99.5% · TO CHARITY) slides along the walnut away from a thin
//     sliver whose cross band reads 0.5% (the block glides off the sliver and steps down onto the table); the camera drifts right with it.
//   · "his children decide where: Susie, Howard and Peter." — the camera settles across the table on the three brass name plates before
//     the three chairs; each plate lights warm (its downlight comes on) on its name.
//   · EXIT (the boundary plan → catch, one room): a hard cut from this settled framing to the settled framing of the wall vault (st_catch).
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Board, BOARD_O, TB, STK, STK_TOP } from "./c_board";
import { toW, undrift, orb } from "./c_bcam";

const O = BOARD_O, Wp = toW(O);
const CUT = () => WIN().catch.start;   // the catch's cut (its camera lands on CUT + 1)
// one room, two stations: this one draws up to the cut frame, st_catch from the frame after
const Scene = ({ f }) => (f <= CUT() ? <Board f={f} /> : null);
const shots = () => {
  const t = TB(), s = t.p.start, end = t.p.end;
  const C = [STK.x, STK_TOP, STK.z];
  return [
    // paper → paper: the top certificate square in the frame, looking down from 0.86 m (its 0.30-m width fills ~85 % of the frame's width)
    { a: s, b: s, cut: true, pos: Wp(undrift([C[0] + Math.sin(STK.ry) * 0.2, C[1] + 0.83, C[2] + Math.cos(STK.ry) * 0.2], s + 1)), target: Wp(C), fov: 40 },
    // "He didn't leave it to them." — one slow pull back and up: the stack on the near side, the three empty chairs across the table
    { a: s + 2, b: t.pct + 40, pos: Wp(orb([-0.12, 0.86, -0.52], 50, 27, 1.6)), target: Wp([-0.12, 0.86, -0.52]), fov: 40 },
    // "99.5% goes to charity," — drifting right with the sliding block, still easing back
    { a: t.pct + 30, b: t.charity + 50, pos: Wp(orb([-0.02, 0.87, -0.62], 52, 27, 2.1)), target: Wp([-0.02, 0.87, -0.62]), fov: 40 },
    // "his children decide where: Susie, Howard and Peter." — settling on the three name plates before the three chairs
    { a: t.charity + 40, b: end + 8, pos: Wp(orb([0.03, 0.94, -1.15], 50, 9, 3.5)), target: Wp([0.03, 0.94, -1.15]), fov: 40 },
  ];
};
const sfx = () => {
  const t = TB();
  // the block of certificates sliding along the walnut (the drawer-slide sound, its length the slide's)
  return [{ ...cueAt("ov_drawer", t.slide[0], t.slide[1] - t.slide[0], 0.2), fade: 8 }];
};
export const LIGHT_B = { key: [-6.5, 7, 3.5], keyColor: "#DCE8FA", shadowBox: 2.0, keyI: 2.1, fillI: 0.3, rimI: 1.0 };
export const ST = {
  id: "plan", origin: O, from: WIN().plan.start - 8, to: WIN().plan.end + 8,
  // the same key as st_catch (one room); its target sits 2 cm nearer the table, so this station's key casts while the camera is on the table
  light: { target: [0, 1.25, -1.05], ...LIGHT_B },
  // both stations are mounted from catch.start − 8 to plan.end + 8 with (almost) equal blend weights: the drawing one carries the light
  lightGain: (f) => (f < CUT() - 8 ? 1 : f <= CUT() ? 2 : 0),
  shots, Scene, sfx,
};
