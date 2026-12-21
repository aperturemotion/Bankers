// @ts-nocheck
// ★ V45 v5 (builder V) — VAULT (1080–1254): "But here's what most people get wrong. It was never cash in a vault.
//   Almost all of it is two things:"   (REBUILD48.md §V — Timur: "the vault is good … keep it, but make it a lot more detailed …
//   Inside the vault … stack up … multiple rockets in there, the SpaceX rockets … zoom in into that rocket … transition into the next scene")
//   · cut in on the round vault door, closed, big in frame; a slow push on its face, the capstan wheel turns before "never" (the bolts
//     withdraw: the latch sound);
//   · "never" (1145): the door swings OUT on its hinge pin (eased, ≤ 2°/f, 100° by ≈ 1220) while the camera drifts left to look past its
//     edge; by "vault." (1177) we see inside: NO cash — steel shelving full of SpaceX scale models, warm shelf lights, and on a plinth in
//     the middle a big STARSHIP model on its SUPER HEAVY booster;
//   · "Almost all of it is two things:" the camera glides through the round doorway and PUSHES INTO the Starship model's nose cone until
//     it fills the frame by 1252 — the matched framing builder L opens on (the real Starship's nose), the push-through transition.
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease, clamp01 } from "./kit";
import { VaultSet, ENV_V, VD } from "./v46_vdoor";
import { ModelShelves, Plinth } from "./v46_models";
import { PbrSync } from "./v46_pbr";
import { KeyShadowTune, useEnvFix } from "./e45_envfix";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

export const O_V = [1600, 0, 0];
const W = (p) => [p[0] + O_V[0], p[1] + O_V[1], p[2] + O_V[2]];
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

// the hero: a 1:100 Starship on Super Heavy on its plinth, in the middle of the vault on the door's axis
export const HERO = { x: 0, z: -3.6, plinth: 0.3, yaw: -0.64 };
// its nose TIP: plinth + stand (0.044) + engines (0.012) + booster (0.69) + ring (0.02) + ship (0.335 body + 0.185 ogive); d = 0.09
export const TIP_Y = HERO.plinth + 0.044 + 0.012 + 0.69 + 0.02 + 0.335 + 0.185, NOSE_D = 0.09;
const UNITS = [
  ...[-1.2, -2.3, -3.4, -4.5].map((z) => [-VD.vx + 0.235, z, Math.PI / 2]),
  ...[-1.2, -2.3, -3.4, -4.5].map((z) => [VD.vx - 0.235, z, -Math.PI / 2]),
  [-1.1, VD.vz + 0.235, 0], [0, VD.vz + 0.235, 0], [1.1, VD.vz + 0.235, 0],
];

RectAreaLightUniformsLib.init();
const RectLights = () => {
  const ls = useMemo(() => [[-1.25, 1.3, -2.85, Math.PI / 2 - Math.PI, 4.4], [1.25, 1.3, -2.85, -Math.PI / 2 + Math.PI, 4.4], [0, 1.3, -4.2, Math.PI, 3.0]].map(([x, y, z, ry, w]) => {
    const l = new THREE.RectAreaLight("#FFD6A8", 1.5, w, 2.2); l.position.set(x, y, z);
    // face the bank: a RectAreaLight shines along its −z; turn it toward the wall it lights
    const tx = x < -0.1 ? -VD.vx : x > 0.1 ? VD.vx : 0, tz = x === 0 ? VD.vz : z;
    l.lookAt(tx, y, tz);
    return l;
  }), []);
  return <group>{ls.map((l, i) => <primitive key={i} object={l} />)}</group>;
};
const EnvFix = () => { useEnvFix([...ENV_V]); return null; };
const Inside = () => {
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(HERO.x, 1.1, HERO.z); return o; }, []);
  return (
    <group>
      <Plinth x={HERO.x} z={HERO.z} h={HERO.plinth} />
      <ModelShelves units={UNITS} hero={{ x: HERO.x, y: HERO.plinth, z: HERO.z, yaw: HERO.yaw }} />
      {/* the hero's display spot from the ceiling, warm; the shelf strips' warm spill along each wall */}
      <primitive object={tgt} />
      <spotLight position={[0.5, 2.92, -2.4]} target={tgt} color="#FFE6C6" intensity={22} angle={0.42} penumbra={0.75} decay={2} distance={0} />
      {/* the shelf banks' warm light: one soft panel in front of each bank (the LED strips' combined spill), facing the shelves */}
      <RectLights />
    </group>
  );
};
const Scene = ({ f }) => (
  <group>
    <PbrSync />
    <EnvFix />
    <KeyShadowTune normalBias={0.012} bias={-0.0004} />
    <VaultSet f={f} deg={doorDeg(f)} wheel={wheelAt(f)}><Inside /></VaultSet>
  </group>
);
// makeCam's idle drift (Main: drift 1) is added to every pose; the landing pre-subtracts it at its frame so the nose lands centred
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const undrift = (p, f) => { const d = drift(f); return [p[0] - d[0], p[1] - d[1], p[2] - d[2]]; };
// the landing = builder L's opening framing of the real Starship (/home/user/mirrors45/MATCH_rocket.md): the camera 3.33 d from the
// axis, 1.5 d below the tip, aimed 1.17 d below the tip, fov 38 → the ogive base 77 % of the frame width, the tip just under the top edge
export const LAND = { dist: 3.333 * NOSE_D, below: 1.5 * NOSE_D, aim: 1.17 * NOSE_D, fov: 38 };
const shots = () => {
  const t = T(), cy = VD.cy;
  const land = t.end;
  const pose = (k, f) => ({ pos: W(undrift([HERO.x, TIP_Y - LAND.below, HERO.z + LAND.dist * k], f)), target: W([HERO.x, TIP_Y - LAND.aim, HERO.z]), fov: LAND.fov });
  return [
    { a: t.s0, b: t.s0, cut: true, pos: W([-0.32, cy + 0.16, 6.3]), target: W([0.02, cy - 0.02, 0.2]), fov: 38 },
    // the slow push on the face and the wheel
    { a: t.s0 + 1, b: t.never - 2, pos: W([-0.26, cy + 0.1, 4.5]), target: W([0.03, cy, 0.25]), fov: 36 },
    // as the door swings: drift left to look past its edge into the vault
    { a: t.never - 10, b: t.vault + 6, pos: W([-1.3, cy + 0.12, 3.9]), target: W([-0.05, cy - 0.1, -2.6]), fov: 36 },
    // through the round doorway, onto the Starship model's nose: lands on L's framing at the cut (1254)
    { a: t.vault + 3, b: land, ...pose(1, land) },
    // (after the cut, not drawn: the same slow push L continues with)
    { a: land, b: t.end + 10, ...pose(0.93, t.end + 10) },
  ];
};
const sfx = () => {
  const t = T();
  return [
    cueAt("b45_gear", t.never - 24, 22, 0.55),    // the capstan wheel turning (wheelAt: never-24 .. never-2)
    cueAt("e45_latch", t.never - 1, 14, 0.3),     // the bolts click as the door starts to open
    cueAt("a45_rumble", t.never + 6, 70, 0.15),   // the heavy door swinging, after the click
  ];
};
const w0 = WIN().vault;
export const ST = { id: "vault", origin: O_V, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0.3, 1.0, -1.2], shadowBox: 6, keyI: 1.4, fillI: 0.12, rimI: 0.25, key: [-1.5, 3.8, 10] }, shots, Scene, sfx };
