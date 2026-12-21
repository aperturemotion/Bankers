// @ts-nocheck
// ★ V47 EquifaxGlitch, builder H — FUND (147–235): "Equifax agreed to pay $100 million."  A glide from the hook (no cut, same place).
//   "Equifax agreed" (151): the monitor wall powers down (eased 8 f, 151–159 — the station's one light change: the tiles, the display and
//   their light on the room). The camera pulls back out through the same open pane into the night and swings down to the plaza beside the
//   tower's base: $100,000,000 in $100 notes as it really is — one stretch-wrapped pallet of one hundred $1,000,000 bricks (≈ 1 tonne,
//   1.5 m tall) under a plaza lamp, its printed band $100M readable from "$100 million." (179) to the end (cover frame).
import React from "react";
import { WIN } from "./windows";
import { HeqScene } from "./heq_set";
import { LIGHT_H, HOOK_TO, O_H } from "./eq_hook";
import { keyPath } from "./heq_cam";
const w0 = WIN().fund;
// one Hermite glide (heq_cam.keyPath): back out of the room through the open pane (crossed ≈ 162), the aim sliding down the facade,
//   the camera arcing down onto the plaza and arriving on the pallet by 178 with the drift of the final slow push already in it.
const P_END = { pos: [7.25, 2.25, 28.2], target: [6.48, 0.92, 24.5], fov: 36 };
const P_LAND = { pos: [7.5, 2.4, 28.6], target: [6.46, 0.92, 24.5], fov: 36 };
const vEnd = [...P_END.pos, ...P_END.target, P_END.fov].map((v, j) => (v - [...P_LAND.pos, ...P_LAND.target, P_LAND.fov][j]) / (w0.end + 8 - 180));
const lerpK = (A, B, t) => A.map((v, j) => v + (B[j] - v) * t);
const CA = [-0.75, 13.55, 15.6], CB = P_LAND.pos, TA = [-0.4, 13.25, 3.2], TB = P_LAND.target;
const along = (t) => ({ pos: lerpK(CA, CB, t), target: lerpK(TA, TB, t) });
const vAlong = (r) => [...CB.map((v, j) => (v - CA[j]) * r), ...TB.map((v, j) => (v - TA[j]) * r), -0.25];
// ★ (integration, sweep of the preview) the glide used to cross the curtain wall point-blank (≈ 160–165: the spandrel, then one lit pane
//   filling the frame — a +43-level flash). Now the room part ends inside at 158 and a hard cut at 159 lands on the plaza (the tower behind), and a
//   slow glide settles on the pallet by 180 (the old arc down the facade peaked at 264 px/f).
const PA = keyPath([
  { f: 146, pos: [0, 13.86, 10.1], target: [0, 13.87, 3.2], fov: 38 },
  { f: 152, pos: [-0.3, 13.82, 11.6], target: [-0.15, 13.7, 3.2], fov: 40.5 },
  { f: 158, pos: [-0.6, 13.7, 13.6], target: [-0.35, 13.5, 3.2], fov: 43, v: [-0.04, -0.02, 0.3, -0.03, -0.03, 0, 0.3] },
], { raw: true, from: 147 });
const PB = keyPath([
  { f: 158, ...along(0.87), fov: 37.6, v: vAlong(0.008) },
  { f: 170, ...along(0.96), fov: 36.4, v: vAlong(0.004) },
  { f: 180, ...P_LAND, v: vEnd },
  { f: w0.end + 8, ...P_END, v: vEnd },
], { raw: true, from: 159 });
const shots = () => [...PA, ...PB.map((s, i) => (i === 0 ? { ...s, cut: true } : s))];
const Scene = ({ f }) => (f > HOOK_TO ? <HeqScene f={f} mode="night" cash dark /> : null);
const lightGain = (f) => (f <= HOOK_TO ? 0 : 1);
export const ST = { id: "fund", origin: O_H, from: w0.start - 8, to: w0.end + 8, light: LIGHT_H, lightGain, shots, Scene, sfx: () => [] };
