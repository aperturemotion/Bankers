// @ts-nocheck
// ★ V46 builder B — the shared plumbing of honest1 + honest2 (one place, origin O_H): the timings, the door, the growth, the lights.
import React, { useMemo } from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { ease, clamp01 } from "./kit";
import { PbrSync } from "./b47_pbr";
import { KeyShadowTune } from "./e45_envfix";
import { Plaza, BIGAT, ROW, PLAQUE } from "./b47_plaza";
import { DOOR } from "./b47_vault";
import { PbrSync as PbrSync47, } from "./v47_pbr";
import { DOOR47_MATS } from "./v47_door";
import { useEnvFix } from "./e45_envfix";

export const O_H = [3240, 0, 0];
export const Wh = (p) => [p[0] + O_H[0], p[1] + O_H[1], p[2] + O_H[2]];
export const T1 = () => {
  const w = WIN().honest1, s0 = w.start;
  const now = wAt("now,", s0), part = wAt("part.", now), sup = wAt("supporters", part), cash = wAt("cash", sup), dry = wAt("dry", cash), ready = wAt("ready", dry), deal = wAt("deal.", ready);
  return { s0, end: w.end, now, part, sup, cash, dry, ready, deal };
};
export const T2 = () => {
  const w = WIN().honest2, s0 = w.start;
  const critics = wAt("critics", s0), money = wAt("money", critics), bill = wAt("bill", money), rates = wAt("rates", bill), instead = wAt("instead", rates), owning = wAt("owning", instead), biz = wAt("businesses.", owning);
  return { s0, end: w.end, critics, money, bill, rates, instead, owning, biz };
};
// the wheel spins 1.2 rad (≈ 3.8°/f) right after "Now,", then the door swings out: cubic smoothstep over 75 f → 100°, peak 2.0°/f
export const SWING = 75;
export const wheelAt = (f) => { const t = T1(); return 1.0 * ease(f, t.now - 4, t.now + 14); };
// the bolts withdraw with the wheel (1 → 0 over its turn); the door moves only once they are clear
export const boltAt = (f) => { const t = T1(); return 1 - ease(f, t.now - 2, t.now + 12); };
export const doorDeg = (f) => { const t = T1(), x = clamp01((f - (t.now + 10)) / SWING); return 100 * x * x * (3 - 2 * x); };
export const powderO = (f) => { const t = T1(); return ease(f, t.dry - 4, t.dry + 2); };
// the row: one model after another, 9 f apart, each 16 f, from "instead"
export const growAt = (f, i) => { const t = T2(); const a = t.instead + 2 + 9 * i; return ease(f, a, a + 16); };
export const LIGHT = { target: [1.5, 1.5, 6], shadowBox: 13, keyI: 1.55, fillI: 0.38, rimI: 0.7, key: [-8, 12, 10] };

const EnvFix = () => { useEnvFix([...DOOR47_MATS]); return null; };
const Lights = () => {
  const o = useMemo(() => {
    const mk = (x, y, z) => { const t = new THREE.Object3D(); t.position.set(x, y, z); return t; };
    return { door: mk(0, DOOR.cy, 0), big: mk(BIGAT.x, 1.0, BIGAT.z), row: mk(-8.1, 1.4, ROW.z), plq: mk(PLAQUE.x, PLAQUE.y, 0), vault: mk(0, 1.0, -3) };
  }, []);
  return (
    <group>
      {Object.values(o).map((t, i) => <primitive key={i} object={t} />)}
      {/* the warm display spots on the big model (from high front-left) and on the row; a warm wash on the plaque */}
      <spotLight position={[BIGAT.x - 3, 8.5, BIGAT.z + 5]} target={o.big} color="#FFD9A8" intensity={140} angle={0.36} penumbra={0.7} decay={2} distance={0} />
      <spotLight position={[-8.1, 8.5, ROW.z + 7]} target={o.row} color="#FFD9A8" intensity={150} angle={0.42} penumbra={0.75} decay={2} distance={0} />
      <spotLight position={[PLAQUE.x, 8.0, 4.0]} target={o.plq} color="#FFE2B8" intensity={60} angle={0.32} penumbra={0.6} decay={2} distance={0} />
      {/* the hall's warm lamp on the vault door's face (from high front-right) */}
      <spotLight position={[-3.5, 9.5, 11]} target={o.door} color="#FFE0B5" intensity={170} angle={0.38} penumbra={0.8} decay={2} distance={0} />
      {/* the vault's own warm lamps, down the aisle */}
      {[-3, -7.5, -12, -16.5].map((z) => <pointLight key={z} position={[0, 7.1, z]} color="#FFD7A0" intensity={z === -3 ? 22 : 16} distance={0} decay={2} />)}
    </group>
  );
};
/** the place; `who` = which station draws it at f (the earlier one until its `to`, the later after) */
export const HonestScene = ({ f, who }) => {
  const w1 = WIN().honest1, w2 = WIN().honest2;
  const to1 = w1.end + 8;
  const mine = who === 1 ? f >= w1.start - 8 && f <= to1 : f > to1 && f <= w2.end + 8;
  if (!mine) return null;
  return (
    <group>
      <PbrSync />
      <PbrSync47 />
      <EnvFix />
      <KeyShadowTune normalBias={0.012} bias={-0.0004} />
      <Lights />
      <Plaza deg={doorDeg(f)} wheel={wheelAt(f)} bolt={boltAt(f)} powderO={powderO(f)} grow={(i) => growAt(f, i)} />
    </group>
  );
};
