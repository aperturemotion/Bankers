// @ts-nocheck
// ★ V48 builder F — SCALE2 (the study's only return, seen from the other side, the fire behind): "So when one big part of the holiday jumps, it drags the whole number up."
//   Cut in on the suitcase's card tag TRAVEL (the envelope's rectangle); one glide draws back. Knitwear and a gift are thrown in on "one", "big", "part",
//   "holiday"; on "jumps," the lid drops on the heap and bulges, it can't shut; on "drags" the beam tips hard and the needle swings over; on "up." the pan
//   grounds on the plinth and the needle trips the plate upright: +9.1%.
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { Study, TT } from "./f48_study";
import { Balance, BL, panAt } from "./f48_balance";
import { Gift, Falling } from "./f48_gifts";
import { Suitcase, Folded, TAG } from "./f48_suitcase";
import { O_STUDY as O, s2, theta2, flag2, lid2 } from "./f48_balst";

const w = (p) => [p[0] + O[0], p[1], p[2] + O[2]];
const shots = () => { const W = WIN().scale2, p = panAt(theta2(W.start), -1), T = [p[0] + TAG[0], TT + p[1] + BL.floor + TAG[1], TAG[2]]; return glide([
  { pos: w([T[0] - 0.03, T[1] + 0.12, T[2] + 0.42]), target: w(T), fov: 40 },
  { pos: w([-0.62, 1.5, 1.05]), target: w([-0.38, 1.26, 0.02]), fov: 41 },
  { pos: w([-0.8, 1.48, 2.36]), target: w([-0.29, 1.2, 0]), fov: 43 },
  { pos: w([-0.74, 1.48, 2.27]), target: w([-0.285, 1.21, 0]), fov: 43 },
], { a: W.start, e: W.end + 8, settle: { k: 2, f: s2().up + 2 }, v0: 0.5, ramp: [0.3, 0.6] }); };
const V = { vx: 0.05, vz: 0.045 };
const Scene = ({ f }) => {
  const T = s2(), th = theta2(f, T), L = lid2(f, T);
  return (<Study f={f} f0={WIN().scale2.start + 80}><Balance theta={th} flag={flag2(f, T)} left={<group position={[0, BL.floor + 0.0006, 0]}>
    <Suitcase open={L.open} bulge={L.bulge}>
      <group position={[-0.09, 0.009, 0]}><Folded k="grey" h={0.036} w={0.168} d={0.215} /></group><group position={[0.09, 0.009, 0]}><Folded k="green" h={0.036} w={0.168} d={0.215} /></group><group position={[-0.09, 0.0455, -0.002]}><Folded k="cream" h={0.034} /></group>
      <Falling f={f} land={T.land[0]} p={[0.09, 0.0455, 0]} opt={V} spin={[1.6, 0.9, -1.2]}><Folded k="blue" h={0.038} /></Falling>
      <Falling f={f} land={T.land[1]} p={[-0.088, 0.08, 0.002]} opt={V} spin={[-1.5, 0.8, 1.2]} ry={0.05}><Folded k="red" h={0.04} /></Falling>
      <Falling f={f} land={T.land[2]} p={[0.086, 0.0838, 0.004]} opt={V} spin={[1.7, -0.7, 0.9]} ry={-0.06}><Folded k="cream" h={0.04} /></Falling>
      <Falling f={f} land={T.land[3]} p={[-0.0, 0.1215, -0.012]} opt={V} spin={[2.2, 1.0, -1.4]} ry={0.1}><Gift s={[0.15, 0.036, 0.105]} paper="stripe" ribbon="#1F4F3A" bow={false} /></Falling>
    </Suitcase></group>} /></Study>);
};
export const ST = { id: "scale2", origin: O, get from() { return WIN().scale2.start - 8; }, get to() { return WIN().scale2.end + 8; },
  light: { target: [-0.1, TT + 0.55, 0], shadowBox: 1.7, keyI: 2.3, keyColor: "#F2E9DC", fillI: 0.42, rimI: 1.0, key: [-1.7, 1.6, 1.9] }, shots, Scene,
  sfx: () => { const T = s2(); return [cueAt("f45_set", T.land[1], 20, 0.12), cueAt("f45_hatch", T.jump, 24, 0.14), cueAt("thud", T.up, 24, 0.22)]; } };
