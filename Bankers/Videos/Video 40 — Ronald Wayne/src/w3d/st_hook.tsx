// @ts-nocheck
// ★ V40 station HOOK (0 → atari's cut, origin [0,0,0]; builder A): "In 1976, he owned 10% of Apple. 10% of Apple is worth over $500 billion.
//   He walked away with $800."  THE MONEY TOWER (a_tower.tsx): a tall glass display tower of real banded $100 bundles in ten storeys on a dark
//   granite plinth engraved APPLE, on a polished floor in the blue fog; ONE $800 check lies at the plinth's foot.
//   · frame 0 is already moving: a slow crane down from above the tower's top toward its top storey;
//   · "10%"           → the TOP storey (one storey of ten) lights from inside in the Bankers blue; the other nine stay steel-blue;
//   · "$500 billion." → the printed band round the top storey unrolls from its paper roll and its letters light: OVER $500 BILLION;
//   · "He walked away with $800." → the camera falls the tower's whole height (one eased glide, 56 f) to the floor at the plinth's foot,
//     where the $800 check lies — small against the tower — its "800.00" lands with the word; then it pushes into the check's paper.
//   EXIT (→ B's atari): the last frames are the check's paper filling the frame (≈ 0.05 m of the check across the frame's width, camera ≈ 0.15 m
//   over it, tilted ~70° down, the check's long side horizontal, its amount box "$ 800.00" just right of centre). B lands on the vellum at the
//   same size and pulls back.
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease, clamp01 } from "./kit";
import { TowerSet, BAND, TOP_STOREY, checkPt, fwd, CHECK_AT } from "./a_tower";

export const T = () => ({ ten: wAt("10%"), b500: wAt("$500 billion."), he: wAt("He", 230), d800: wAt("$800.") });
export const litAt = (f) => { const t = T(); return ease(f, t.ten - 2, t.ten + 16); };
export const bandAt = (f) => { const t = T(); return ease(f, t.b500 - 8, t.b500 + 12); };
export const bandGlowAt = (f) => { const t = T(); return ease(f, t.b500 + 2, t.b500 + 14) * (1 - 0.35 * ease(f, t.b500 + 30, t.b500 + 70)); };
const Scene = ({ f }) => <TowerSet lit={litAt(f)} band={bandAt(f)} bandGlow={bandGlowAt(f)} check />;

// a camera pose `d` m from local point p, looking at it from `elev` degrees above the ground plane, from the direction `yaw` (0 = from +z)
export const poseAt = (p, d, elev, yaw = 0) => { const e = (elev * Math.PI) / 180; return [p[0] + Math.sin(yaw) * Math.cos(e) * d, p[1] + Math.sin(e) * d, p[2] + Math.cos(yaw) * Math.cos(e) * d]; };
// makeCam adds a slow idle drift (±6 cm) to every pose: a close-up authored as-is would end up to 5 cm off (at 0.15 m that turned the check
// close-up past straight-down). undrift(p, f) subtracts the drift the camera will have at REAL frame f, so the pose lands exactly at f.
import { HOOK_SHIFT } from "./shift";
export const undrift = (p, f) => [p[0] - 0.06 * Math.sin(f / 97), p[1] - 0.04 * Math.sin(f / 131 + 1), p[2] - 0.05 * Math.sin(f / 113 + 2)];
export const BAND_FACE = [0, BAND.y - 0.015, BAND.off];   // the band's front face (aim point a little under its centre line)
const shots = () => {
  const t = T(), end = WIN().hook.end;
  const ck = checkPt(0, 0, 0), amt = checkPt(0.046, -0.006, 0);   // the check's centre; its amount box area ($ 800.00)
  return [
    // above and in front of the tower's top, looking down onto its glass lid and the top storey (already moving at frame 0)
    { a: -70, b: -70, pos: [0.75, 7.8, 5.4], target: [0, 4.95, 0.1], fov: 34 },
    // one slow crane down to the top storey's level, easing in a little (the top storey lights on "10%" on the way)
    { a: -70, b: 150, pos: [0.35, 4.8, 6.0], target: [0, 4.88, 0.25], fov: 30 },
    // overlapping: a gentle ease in on the band as it unrolls ("$500 billion.") — the whole band stays in frame
    // (low, looking a little up: the lit storey and its band sit in the upper part of the frame, the storeys below fill the rest)
    { a: 140, b: 214, pos: [0.24, 4.45, 5.3], target: [0, 4.8, BAND.off], fov: 30 },
    // "He walked away with $800." — the fall: the whole height of the tower, down to the check at the plinth's foot (66 f, eased; it starts
    // softly while "billion." is still said, so the band stays readable to ~215, and lands on "$800.")
    // (the landing pose: low, ~2 m out, the check in the frame's lower half, the plinth's foot and its APPLE engraving behind it)
    { a: t.he - 37, b: t.d800 - 3, raw: true, pos: [0.08, 0.85, 3.35], target: [0.07, 0.0, 1.0], fov: 34 },
    // and into the check's paper (filling the frame by the cut; the zoom eased geometrically by makeCam); the pose is exact at the cut
    { a: t.d800 - 10, b: end, pos: undrift(poseAt(amt, 0.15, 66, CHECK_AT.ry), end + HOOK_SHIFT), target: amt, fov: 34 },
  ];
};
const sfx = () => {
  const t = T();
  return [
    // the top storey's light coming on (a soft switch, as it lights)
    cueAt("ee_click_click_01", t.ten - 2, 10, 0.22),
    // the band unrolling round the storey (paper), the length of the unroll
    { ...cueAt("ov_paper_unfold", t.b500 - 8, 22, 0.2), fade: 8 },
  ];
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [0, 2.6, 0.3], shadowBox: 6.5, keyI: 2.3, fillI: 0.5, rimI: 1.7, key: [-9, 14, 8] }, lightGain: (f) => 1 - 0.12 * litAt(f), shots, Scene, sfx };
