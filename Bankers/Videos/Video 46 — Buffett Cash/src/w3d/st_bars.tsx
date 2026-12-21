// @ts-nocheck
// ★ V46 v2 builder B (2026-12-21) — BARS (1333–1473): "After tax, it's more than Berkshire earns from its own railroad, BNSF."
//   THE ONE BAR SCENE, rebuilt in the clean style (Timur: "the background blue being white, completely change it, make it look more like a
//   normal style of video"): a quiet brushed-steel wall and a concrete floor; two loads of banded $100 bricks (the stacks he liked) on plain
//   steel decks, 26 : 15 courses (= $3.0B : $1.73B per quarter, after tax — FACTCHECK); the labels are kit Plates, aligned at one height.
//   · the cut (1333) opens on the wall's dark title plate PER QUARTER, AFTER TAX and the two empty decks — no empty bright board;
//     one slow straight pull back (z only) runs the whole window;
//   · "more than" (1368–1390): the LEFT load rises course by course to 26 courses; its plate CASH PILE / $3.0B lands as it tops out (1390);
//   · "railroad," (1417–1437): the RIGHT load rises to 15 courses; on "BNSF." (1445) its plate (the BNSF mark / $1.7B) lands.
import React from "react";
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { KeyShadowTune } from "./e45_envfix";
import { MetalWall, CleanFloor, Plate, PAL } from "./clean46";
import { NeutralLook, Tame, Load, LogoPlate, PopIn, popAt, loadSize, BASE_H } from "./b49_look";

export const O_B = [3200, 0, 0];
const Wp = (p) => [p[0] + O_B[0], p[1] + O_B[1], p[2] + O_B[2]];
const T = () => {
  const w = WIN().bars, s0 = w.start;
  const tax = wAt("tax,", s0), more = wAt("more", s0), earns = wAt("earns", s0), railroad = wAt("railroad,", s0), bnsf = wAt("bnsf.", s0);
  return { s0, end: w.end, tax, more, earns, railroad, bnsf };
};
const LD = { bi: 3, bj: 3, cL: 26, cR: 15, x: 0.64 };
const S_L = loadSize(LD.bi, LD.bj, LD.cL), S_R = loadSize(LD.bi, LD.bj, LD.cR);
const WALL_Z = -1.25;
const PLATE = { y: 1.28, w: 0.9, h: 0.56, z: S_L.d / 2 + 0.03 };   // both figure plates at ONE height, on the loads' front faces
export const growL = (f) => { const t = T(); return ease(f, t.more, t.more + 22); };
export const growR = (f) => { const t = T(); return ease(f, t.railroad, t.railroad + 20); };

const Scene = ({ f }) => {
  const w = WIN().bars, t = T();
  if (f < w.start - 8 || f > w.end + 8) return null;
  const mine = f > w.start && f <= w.end;   // this station is the picture (a hard cut's new picture is first drawn on start + 1)
  return (
    <group>
      <NeutralLook on={mine} />
      <KeyShadowTune normalBias={0.01} bias={-0.0003} />
      <Tame><MetalWall w={16} h={9} position={[0, 4.5, WALL_Z]} color="#9da2a8" /></Tame>
      <CleanFloor w={16} d={20} />
      {/* the title, on the wall: one dark plate, centred over the pair */}
      <Plate id="b49_bars_title" dark size={[2.5, 0.38]} position={[0, 3.95, WALL_Z + 0.03]}
        lines={[{ t: "PER QUARTER, AFTER TAX", px: 520, weight: 700, track: 20 }]} />
      <Load x={-LD.x} bi={LD.bi} bj={LD.bj} courses={LD.cL} seed={3} shown={growL(f)} />
      <Load x={LD.x} bi={LD.bi} bj={LD.bj} courses={LD.cR} seed={7} shown={growR(f)} />
      <PopIn s={popAt(f, t.more + 22)} position={[-LD.x, BASE_H + PLATE.y, PLATE.z]}>
        <Plate id="b49_bars_cash" size={[PLATE.w, PLATE.h]} lines={[{ t: "CASH PILE", px: 170, weight: 700, track: 14 }, { t: "$3.0B", px: 380, weight: 800 }]} />
      </PopIn>
      <PopIn s={popAt(f, t.bnsf - 2)} position={[LD.x, BASE_H + PLATE.y, PLATE.z]}>
        <LogoPlate figure="$1.7B" size={[PLATE.w, PLATE.h]} />
      </PopIn>
    </group>
  );
};
const shots = () => {
  const t = T();
  // ONE straight pull back along z (same x, same height, same aim): the frame widens as the left load rises
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wp([0, 1.35, 7.5]), target: Wp([0, 1.35, 0]), fov: 40 },
    { a: t.s0 + 1, b: t.bnsf + 6, pos: Wp([0, 1.35, 8.2]), target: Wp([0, 1.35, 0]), fov: 40 },
  ];
};
const w0 = WIN().bars;
export const ST = { id: "bars", origin: O_B, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.4, 0], shadowBox: 5, keyI: 1.5, fillI: 0.2, rimI: 0.25, key: [-3, 9, 10] }, shots, Scene, sfx: () => [] };
