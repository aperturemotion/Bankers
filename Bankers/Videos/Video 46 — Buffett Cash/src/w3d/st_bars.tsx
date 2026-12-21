// @ts-nocheck
// ★ V46 builder B — BARS (1333–1473): "After tax, it's more than Berkshire earns from its own railroad, BNSF."  THE ONE BAR SCENE,
//   the film's light frame: a daylit pale-stone gallery, two loads of banded $100 bricks on twin blue steel pallets, ON ONE SCALE
//   (26 : 15 courses = 3.0 : 1.73).
//   · the cut opens on the two empty pallets in the gallery, a slow push and drift left;
//   · "After tax," (1344): the blue enamel sign on the wall arrives (6-f fade, 5-cm settle): PER QUARTER / AFTER TAX;
//   · "more than" (1368–1390): the LEFT load rises course by course to 26 courses — Treasury-seal straps, its band CASH ≈ $3.0B;
//   · "railroad," (1417–1437): the RIGHT load rises to 15 courses — ABA $10,000 straps, its band the BNSF mark and $1.7B;
//   · "BNSF." (1445) to 1473: both whole and settled, the camera still drifting.
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { ease } from "./kit";
import { PbrSync } from "./b47_pbr";
import { Gallery, Stanchions, BarLoad, WallSign, LOADS, PX, BANDS, bandTexL, bandTexR } from "./b47_gallery";
import { KeyShadowTune } from "./e45_envfix";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

export const O_B = [3200, 0, 0];
const Wp = (p) => [p[0] + O_B[0], p[1] + O_B[1], p[2] + O_B[2]];
const T = () => {
  const w = WIN().bars, s0 = w.start;
  const tax = wAt("tax,", s0), more = wAt("more", s0), railroad = wAt("railroad,", s0), bnsf = wAt("bnsf.", s0);
  return { s0, end: w.end, tax, more, railroad, bnsf };
};
export const signO = (f) => { const t = T(); return ease(f, t.tax - 4, t.tax + 2); };
export const growL = (f) => { const t = T(); return ease(f, t.more, t.more + 22); };
export const growR = (f) => { const t = T(); return ease(f, t.railroad, t.railroad + 20); };

RectAreaLightUniformsLib.init();
const Sky = () => {
  // the daylight from the high windows: one broad soft panel over the gallery, facing down (white, slightly warm)
  const l = useMemo(() => { const x = new THREE.RectAreaLight("#FFF7EC", 2.2, 7, 4); x.position.set(0, 6.6, 2.0); x.lookAt(0, 0, 1.2); return x; }, []);
  return <primitive object={l} />;
};
const Scene = ({ f }) => {
  const w = WIN().bars, on = f >= w.start - 8 && f <= w.end + 8;
  if (!on) return null;
  return (
    <group>
      <PbrSync />
      <KeyShadowTune normalBias={0.01} bias={-0.0003} />
      <Sky />
      <Gallery />
      <Stanchions />
      <WallSign o={signO(f)} />
      <BarLoad x={-PX} courses={LOADS.cL} kind="tsy" seed={3} band={BANDS.L} tex={bandTexL()} shown={growL(f)} />
      <BarLoad x={PX} courses={LOADS.cR} kind="aba" seed={7} band={BANDS.R} tex={bandTexR()} shown={growR(f)} />
    </group>
  );
};
const shots = () => {
  const t = T();
  return [
    { a: t.s0, b: t.s0, cut: true, pos: Wp([0.55, 2.12, 8.1]), target: Wp([0.08, 1.78, 0]), fov: 40 },
    // one slow push and drift left across the whole window (the loads rise inside a still frame)
    { a: t.s0 + 1, b: t.bnsf, pos: Wp([0.05, 2.1, 7.55]), target: Wp([0.0, 1.76, 0]), fov: 40 },
    { a: t.bnsf - 10, b: t.end + 8, pos: Wp([-0.2, 2.1, 7.3]), target: Wp([-0.02, 1.76, 0]), fov: 40 },
  ];
};
const w0 = WIN().bars;
export const ST = { id: "bars", origin: O_B, from: w0.start - 8, to: w0.end + 8,
  light: { target: [0, 1.4, 0], shadowBox: 5, keyI: 2.9, fillI: 0.95, rimI: 0.7, key: [-6, 9, 7] }, shots, Scene, sfx: () => [] };
