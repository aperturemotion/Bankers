// @ts-nocheck
// ★ V46 story rebuild (builder V) — VAULT (1080–1254): "But here's what most people get wrong. It was never cash in a vault.
//   Almost all of it is two things:"   A real round bank-vault door (v46_door), seen from its antechamber.
//   · cut in on the door, closed; the camera slowly pushes in on the bolts and the wheel; on "wrong." the capstan wheel turns (the bolts
//     withdraw);
//   · on "never" (1145) the door swings OUT on its hinge pin (a heavy eased swing, ≤ 2°/f, 100° by ≈ 1220) while the camera drifts left to
//     look past its edge; by "vault." (1177) we see inside: EMPTY steel shelves, an empty floor, the key light falling in through the doorway;
//   · "Almost all of it is two things:" the camera glides through the round doorway into the empty vault. Settled for the cut at 1254.
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease, clamp01 } from "./kit";
import { O_VAULT } from "./v46_plan";
import { DoorSet } from "./v46_door";
import { KeyShadowTune, useEnvFix } from "./e45_envfix";
import { ENV_MATS } from "./v46_cash";

export const DSET = [-30, 0, -30];                 // the door set inside the V origin (station-local)
const Wd = (p) => [p[0] + DSET[0] + O_VAULT[0], p[1] + DSET[1] + O_VAULT[1], p[2] + DSET[2] + O_VAULT[2]];
const T = () => {
  const w = WIN().vault, s0 = w.start;
  const wrong = wAt("wrong.", s0), never = wAt("never", wrong), vault = wAt("vault.", never), almost = wAt("almost", vault), things = wAt("things:", almost);
  return { s0, end: w.end, wrong, never, vault, almost, things };
};
// the swing: cubic smoothstep over 75 f → peak 100° × 1.5 / 75 = 2.0°/f
export const SWING = 75;
export const doorDeg = (f) => { const t = T(), x = clamp01((f - t.never) / SWING); return 100 * x * x * (3 - 2 * x); };
// the wheel: 1.2 rad over the 22 f before "never" (≈ 3°/f)
export const wheelAt = (f) => { const t = T(); return 1.2 * ease(f, t.never - 24, t.never - 2); };

const EnvFix = () => { useEnvFix([...ENV_MATS]); return null; };
const Scene = ({ f }) => (
  <group>
    <EnvFix />
    <KeyShadowTune normalBias={0.012} bias={-0.0004} />
    <group position={DSET}><DoorSet f={f} deg={doorDeg(f)} wheel={wheelAt(f)} /></group>
  </group>
);
const shots = () => {
  const t = T();
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wd([-0.42, 1.5, 6.6]), target: Wd([0.02, 1.3, 0.1]), fov: 38 },
    // the slow push on the bolts and the wheel
    { a: t.s0 + 1, b: t.never - 4, pos: Wd([-0.36, 1.46, 4.3]), target: Wd([0.04, 1.32, 0.12]), fov: 36 },
    // as the door swings: drift left to look past its edge into the vault
    { a: t.never - 8, b: t.vault + 10, pos: Wd([-1.5, 1.5, 3.95]), target: Wd([-0.15, 1.2, -1.8]), fov: 36 },
    // through the doorway into the empty vault
    { a: t.almost - 8, b: t.things + 6, pos: Wd([0.04, 1.5, -1.2]), target: Wd([0.45, 0.3, -6.6]), fov: 36 },
    { a: t.things + 6, b: t.end + 14, pos: Wd([0.08, 1.49, -1.42]), target: Wd([0.46, 0.3, -6.6]), fov: 36 },
  ];
};
const sfx = () => {
  const t = T();
  return [cueAt("e45_latch", t.never, 14, 0.3), cueAt("a45_rumble", t.never + 2, 70, 0.15)];   // the bolts let go; the heavy door moving
};
const w0 = WIN().vault;
export const ST = { id: "vault", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [DSET[0] + 0.3, 0.8, DSET[2] - 1.6], shadowBox: 6, keyI: 1.5, fillI: 0.12, rimI: 0.25, key: [-1.5, 3.8, 10] }, shots, Scene, sfx };
