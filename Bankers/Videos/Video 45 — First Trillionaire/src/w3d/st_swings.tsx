// @ts-nocheck
// ★ V45 builder D — `swings` (802–1022): THE TWO STOCKS. "Almost all of it is SpaceX and Tesla stock, so it moves every day. In October,
//   he was a trillionaire again, for 3 days." One room for `swings` AND `dec4` (st_dec4.tsx): THIS station draws the whole room for
//   both windows (mounted swings.start − 8 … dec4.end + 8); `dec4` only adds its shots and sounds. The camera never cuts between them.
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Room45 } from "./d45_room";
import { SX, SX_TOP } from "./d45_parts";
import * as TM from "./d45_time";

export const O45D = [1200, 0, 0];
export const toW = (p) => [p[0] + O45D[0], p[1] + O45D[1], p[2] + O45D[2]];
// kit.makeCam's idle drift, taken out of a pose that has to be exact on one frame (the paper match cut)
export const undrift = (p, f) => [p[0] - 0.06 * Math.sin(f / 97), p[1] - 0.04 * Math.sin(f / 131 + 1), p[2] - 0.05 * Math.sin(f / 113 + 2)];
// ONE LIGHT for both stations (identical objects): the house key from the upper left front, its shadow box round the desk top
export const LIGHT45D = { target: [0.25, 1.15, 0], key: [-2.7, 3.7, 2.5], keyColor: "#DCE8FA", shadowBox: 1.25, keyI: 2.3, fillI: 0.42, rimI: 1.0 };
// the poses the two stations share (desk coordinates)
export const POSE = {
  // ★ upgrade: ONE direction. The pull-back off the paper ends LOW and level on the whole instrument group (name plates above the caption
  // zone, the $1 TRILLION plaque inside the top edge); from there the camera only creeps on outward and trucks slowly right — it never pushes back in.
  // (re-aimed for the `$1 TRILLION` plaque standing on the gauge; the foot of the frame is the deep desk's lit leather and its dressing)
  wide: { pos: [-0.06, 1.24, 3.0], target: [-0.02, 1.082, 0] },
  october: { pos: [0.03, 1.22, 3.08], target: [0.01, 1.077, 0] },
};
const shots = () => {
  const t = TM.T(), s = t.s0;
  const C = [SX - 0.075, SX_TOP, 0.005];
  return [
    // PAPER → PAPER: the top SpaceX certificate fills the whole frame (0.09 m of its 0.30 m across the frame), seen from 0.26 m
    { a: s, b: s, cut: true, pos: toW(undrift([C[0], C[1] + 0.25, C[2] + 0.07], s + 1)), target: toW(C), fov: 34 },
    // "Almost all of it is SpaceX and Tesla stock," — ONE pull-back off the paper and down: the rocket on its stack, the scale under it, both scales
    { a: s + 2, b: s + 59, pos: toW(POSE.wide.pos), target: toW(POSE.wide.target), fov: 34 },
    // "so it moves every day. In October, he was a trillionaire again, for 3 days." — the same framing, creeping out and to the right
    { a: t.tesla - 2, b: t.d3 + 14, pos: toW(POSE.october.pos), target: toW(POSE.october.target), fov: 34 },
  ];
};
const sfx = () => {
  const t = TM.T(), F = TM.FLIPS();
  return [
    // the calendar riffling through eight days (two overlapping paper flutters, as long as the pages fly)
    cueAt("ov_paper_flutter", F[1], 18, 0.26),
    cueAt("ov_paper_flutter", F[5], 18, 0.22),
    // TRILLIONAIRE AGAIN knocks upright against its stops
    cueAt("thud", TM.AGAIN() + 7, 10, 0.2),
    // … and drops back onto its arms on OCT 8
    cueAt("thud", TM.AGAIN_DOWN() + 7, 10, 0.16),
  ];
};
const Scene = ({ f }) => <Room45 f={f} />;
export const ST = {
  id: "swings", origin: O45D, from: WIN().swings.start - 8, to: WIN().dec4.end + 8,
  light: LIGHT45D,
  // alone until dec4 mounts; while both are mounted it carries the whole light (dec4's identical light is at gain 0), and casts
  lightGain: (f) => (f < WIN().dec4.start - 8 ? 1 : 2),
  shots, Scene, sfx,
};
