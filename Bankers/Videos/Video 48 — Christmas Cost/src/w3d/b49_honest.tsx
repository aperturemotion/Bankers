// @ts-nocheck
// ★ V46 v2 builder B (2026-12-21) — THE HONEST PLACE (honest1 + honest2, one place at origin O_H), rebuilt clean (Timur: "remove the vault,
//   put the logo Berkshire Hathaway in the middle. The blue background is disgusting … More simplicity, more of a Fern style … The stacks
//   of cash is perfect … something is off with the textures"; "Same thing with the dry powder. Earnings, bill rates, that needs to be changed").
//   A brushed-steel wall and a concrete floor. Centred on the wall: the BERKSHIRE / HATHAWAY wordmark in extruded Jakarta. Under it, the
//   cash: three equal loads of banded $100 bricks on one steel deck. To its right (x = BIZ.x): three white scale models of businesses on a
//   plain light base. Labels are kit Plates, all the same size and style, all on the wall at ONE height, so both sides weigh the same:
//   DRY POWDER (honest1, over the cash) · EARNING BILL RATES (honest2, over the cash) · OWNING BUSINESSES (honest2, over the models).
//   Local frame: wall face z = WALL_Z, floor y 0, +z toward the camera.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { KeyShadowTune } from "./e45_envfix";
import { MetalWall, CleanFloor, Plate, Text3D, PAL } from "./clean46";
import { NeutralLook, Tame, Load, SteelBase, PopIn, popAt, loadSize } from "./b49_look";
import { Store, Factory, Tower } from "./b49_biz";

export const O_H = [3240, 0, 0];
export const Wh = (p) => [p[0] + O_H[0], p[1] + O_H[1], p[2] + O_H[2]];
export const WALL_Z = -1.3;
export const LABEL_Y = 2.4;                         // every wall label's centre height
export const LABEL = [1.86, 0.36];                   // every wall label's size
export const BIZ = { x: 3.3, w: 2.36, d: 0.8, h: 0.75, z: -0.7, k: 1.2 };
const CASH = { bi: 2, bj: 2, courses: 16, xs: [-0.78, 0, 0.78], z: -0.7 };
export const CASH_TOP = 0.1 + loadSize(CASH.bi, CASH.bj, CASH.courses).h;
export const T1 = () => {
  const w = WIN().honest1, s0 = w.start;
  const now = wAt("now,", s0), part = wAt("part.", now), sup = wAt("supporters", part), cash = wAt("cash", sup), dry = wAt("dry", cash), ready = wAt("ready", dry), deal = wAt("deal.", ready);
  return { s0, end: w.end, now, part, sup, cash, dry, ready, deal };
};
export const T2 = () => {
  const w = WIN().honest2, s0 = w.start;
  const critics = wAt("critics", s0), money = wAt("money", critics), earning = wAt("earning", money), bill = wAt("bill", money), instead = wAt("instead", bill), owning = wAt("owning", instead), biz = wAt("businesses.", owning);
  return { s0, end: w.end, critics, money, earning, bill, instead, owning, biz };
};
// the three models rise one after another from "owning", 7 f apart, 16 f each
export const growAt = (f, i) => { const t = T2(); const a = t.owning + 2 + 7 * i; return ease(f, a, a + 16); };
export const LIGHT = { target: [1.5, 1.2, 0], shadowBox: 7, keyI: 1.45, fillI: 0.2, rimI: 0.25, key: [-3, 9, 10] };

const WallLabel = ({ id, text, x, s }) => (
  <PopIn s={s} position={[x, LABEL_Y, WALL_Z + 0.03]}>
    <Plate id={id} dark size={LABEL} lines={[{ t: text, px: 380, weight: 700, track: 16 }]} />
  </PopIn>
);

/** the place at frame f; `who` = which station draws it (honest1 until its window ends, honest2 after) */
export const HonestPlace = ({ f, who }) => {
  const w1 = WIN().honest1, w2 = WIN().honest2;
  const draw = who === 1 ? f >= w1.start - 8 && f <= w1.end : f > w1.end && f <= w2.end + 8;
  if (!draw) return null;
  const t1 = T1(), t2 = T2();
  const mine = f > w1.start && f <= w2.end;
  return (
    <group>
      <NeutralLook on={mine} fillPos={[3, 5, 9]} />
      <KeyShadowTune normalBias={0.01} bias={-0.0003} />
      <Tame><MetalWall w={20} h={9} position={[1.5, 4.5, WALL_Z]} color="#9da2a8" /></Tame>
      <CleanFloor w={22} d={20} />
      {/* the wordmark, centred over the cash */}
      <Text3D text="BERKSHIRE" size={0.34} depth={0.05} bevel={0.004} weight={800} color={PAL.INK} position={[0, 3.66, WALL_Z + 0.04]} />
      <Text3D text="HATHAWAY" size={0.34} depth={0.05} bevel={0.004} weight={800} color={PAL.INK} position={[0, 3.16, WALL_Z + 0.04]} />
      {/* the cash: three equal loads on one deck */}
      <SteelBase w={2.42} d={0.86} h={0.1} position={[0, 0, CASH.z]} />
      {CASH.xs.map((x, i) => <Load key={i} x={x} z={CASH.z} bi={CASH.bi} bj={CASH.bj} courses={CASH.courses} seed={11 + i * 4} base={false} lift={0.1} />)}
      {/* the businesses: one light base, three models */}
      <group position={[BIZ.x, 0, BIZ.z]}>
        <mesh position={[0, BIZ.h / 2, 0]} castShadow receiveShadow><boxGeometry args={[BIZ.w, BIZ.h, BIZ.d]} /><meshStandardMaterial color="#cfd0cf" roughness={0.8} /></mesh>
        <group position={[0, BIZ.h + 0.001, 0]}>
          <group position={[-0.78, 0, 0.02]} scale={BIZ.k}><Store g={growAt(f, 0)} /></group>
          <group position={[0.05, 0, 0]} scale={BIZ.k}><Factory g={growAt(f, 1)} /></group>
          <group position={[0.86, 0, -0.02]} scale={BIZ.k}><Tower g={growAt(f, 2)} /></group>
        </group>
      </group>
      {/* the labels: the same plate, the same height, one per side of the argument */}
      {f < t2.earning && <WallLabel id="b49_h_dry" text="DRY POWDER" x={0} s={popAt(f, t1.dry - 2) * (1 - popAt(f, t2.critics, 7))} />}
      <WallLabel id="b49_h_bill" text="EARNING BILL RATES" x={0} s={popAt(f, t2.earning)} />
      {f > w1.end && <WallLabel id="b49_h_biz" text="OWNING BUSINESSES" x={BIZ.x} s={popAt(f, t2.owning - 2)} />}
    </group>
  );
};
