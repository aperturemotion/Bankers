// @ts-nocheck
// ★ V48 builder F — SCALE2 (the study's only return, seen from the other side, the fire behind): "So when one big part of the holiday jumps, it drags the whole number up."
//   Cut in on the suitcase's card tag TRAVEL (the envelope's rectangle); one glide draws back. Knitwear and a gift are thrown in on "one", "big", "part",
//   "holiday" while the lid starts over; just after "jumps," it meets the heap, presses it down and shuts with one small rebound, the pan dips under it, the two
//   latches flip over, a scarf's end hangs out (f48r_lid.ts); on "drags" the beam tips hard and the needle swings over; on "up." the pan grounds on the plinth
//   and the needle trips the plate upright: +9.1%.
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { Study, TT } from "./f48_study";
import { Balance, BL, panAt } from "./f48_balance";
import { Parcel } from "./f48r_geo";
import { Suitcase, Folded, TAG, heapAt } from "./f48_suitcase";
import { O_STUDY as O, s2, theta2, flag2 } from "./f48_balst";
import { closing, lidAt, latchAt, scarfSwing, theta2r } from "./f48r_lid";

const w = (p) => [p[0] + O[0], p[1], p[2] + O[2]];
const shots = () => { const W = WIN().scale2, p = panAt(theta2(W.start), -1), T = [p[0] + TAG[0], TT + p[1] + BL.floor + TAG[1], TAG[2]]; return glide([
  { pos: w([T[0] - 0.03, T[1] + 0.12, T[2] + 0.42]), target: w(T), fov: 40 },
  { pos: w([-0.62, 1.5, 1.05]), target: w([-0.38, 1.26, 0.02]), fov: 41 },
  { pos: w([-0.8, 1.48, 2.36]), target: w([-0.29, 1.2, 0]), fov: 43 },
  { pos: w([-0.74, 1.48, 2.27]), target: w([-0.285, 1.21, 0]), fov: 43 },
], { a: W.start, e: W.end + 8, settle: { k: 2, f: s2().up + 2 }, v0: 0.5, ramp: [0.3, 0.6] }); };
// rev 1 (Timur's suitcase note, seen in motion): the lob at true speed crossed this close frame in two frames and read as popping in. Now each piece drops from rest
// above the frame, `n` frames long, from the lens side in under the stirrup, flattens out as it comes down and lands; the wool gives and comes back, the gift sinks a little.
const give = (t) => (t <= 0 ? 0 : (t / 2.6) * Math.exp(1 - t / 2.6));
const Packed = ({ f, land, n, h, p, from = [0.012, 0.36], rim = 0.12, spin, ry = 0, soft = true, children }) => {
  const u = land - f; if (u > n) return null;
  const q = Math.max(0, u) / n, r = Math.pow(q, 1.35), g = give(-u), z = Math.pow(Math.max(0, q - rim) / (1 - rim), rim ? 1.25 : 1);   // rim: the last part of the fall is straight down, inside the case's walls
  return (<group position={[p[0] + from[0] * q, p[1] + h * q * (2 - q) - (soft ? 0 : 0.0035 * g), p[2] + from[1] * z]} rotation={[spin[0] * r, ry + spin[1] * r, spin[2] * r]}
    scale={soft ? [1 + 0.035 * g, 1 - 0.15 * g, 1 + 0.035 * g] : 1}>{children}</group>);
};
const Scene = ({ f }) => {
  const T = s2(), th = theta2r(f, T), a = lidAt(f, T), H = heapAt(a), wide = 1 + 0.06 * (1 - H.k);
  return (<Study f={f} f0={WIN().scale2.start + 80}><Balance theta={th} flag={flag2(f, T)} left={<group position={[0, BL.floor + 0.0006, 0]}>
    <Suitcase lid={a} latch={[latchAt(f, T, 0), latchAt(f, T, 1)]} scarf={scarfSwing(f, T)}>
      {/* the knitwear gives way under the lid as one soft heap; the gift rides down on it, leaning with the lid */}
      <group position={[0, 0.009, 0]} scale={[wide, H.k, wide]}>
        <group position={[-0.09, 0, 0]}><Folded k="grey" h={0.036} w={0.168} d={0.215} /></group><group position={[0.09, 0, 0]}><Folded k="green" h={0.036} w={0.168} d={0.215} /></group><group position={[-0.09, 0.0365, -0.002]}><Folded k="cream" h={0.034} /></group>
        <Packed f={f} land={T.land[0]} n={12} h={0.22} rim={0.24} p={[0.09, 0.0365, 0]} spin={[0.5, 0.25, -0.35]}><Folded k="blue" h={0.038} /></Packed>
        <Packed f={f} land={T.land[1]} n={14} h={0.26} p={[-0.088, 0.071, 0.002]} spin={[0.45, -0.3, 0.4]} ry={0.05}><Folded k="red" h={0.04} /></Packed>
        <Packed f={f} land={T.land[2]} n={15} h={0.32} p={[0.086, 0.0748, 0.004]} spin={[0.5, 0.3, -0.38]} ry={-0.06}><Folded k="cream" h={0.04} /></Packed>
      </group>
      <group position={[0, H.top, -0.012]} rotation-x={-H.tilt}><Packed f={f} land={T.land[3]} n={17} h={0.42} rim={0} p={[0, -0.036, 0]} spin={[0.6, 0.5, -0.45]} ry={0.1} soft={false}><Parcel s={[0.15, 0.036, 0.105]} paper="stripe" ribbon="#1F4F3A" /></Packed></group>
    </Suitcase></group>} /></Study>);
};
export const ST = { id: "scale2", origin: O, get from() { return WIN().scale2.start - 8; }, get to() { return WIN().scale2.end + 8; },
  light: { target: [-0.1, TT + 0.55, 0], shadowBox: 1.7, keyI: 2.3, keyColor: "#F2E9DC", fillI: 0.42, rimI: 1.0, key: [-1.7, 1.6, 1.9] }, shots, Scene,
  sfx: () => { const T = s2(), C = closing(T); return [cueAt("f45_set", T.land[1], 20, 0.3), cueAt("f45_hatch", C.seat, 24, 0.27), cueAt("thud", T.up, 24, 0.95)]; } };
