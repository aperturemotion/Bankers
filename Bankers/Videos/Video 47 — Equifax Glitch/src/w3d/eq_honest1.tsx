// @ts-nocheck
// ★ V47 EquifaxGlitch, builder H — HONEST1 (1519–1729) rev 2: "Now, the honest part. Equifax has said fewer than 300,000 consumers saw their
//   score move 25 points or more."  Timur: "connect [51 s and 52 s] into one scene … zoom out of the building and … on the Equifax sign".
//   ONE continuous camera move, no cut inside: it opens close on the curtain wall (offices behind the glass: desks, monitors, people from
//   behind, lit ceilings), pulls back and down across the plaza and lawns as the whole headquarters comes into view (intact roof, crown,
//   red EQUIFAX letters readable on "Equifax has said", 1555), then tilts down onto the monument sign by the sidewalk (≈ 1600): its LED
//   display turns from the newsroom headline to FEWER THAN 300,000 CONSUMERS on "300,000" (1606) and SAW A SCORE SHIFT OF 25+ POINTS on
//   "25 points" (1682); a slow push holds to the end. Overcast morning daylight (as before).
import React from "react";
import { WIN } from "./windows";
import { O_H } from "./eq_hook";
import { keyPath } from "./heq_cam";
import { glide } from "./cameq_glide";
import { HQDay, SIGN2 } from "./h2eq_hq";
const w0 = WIN().honest1;
export const LIGHT_D = { target: [SIGN2[0], 1.5, SIGN2[2] - 2], shadowBox: 9, keyI: 1.9, fillI: 1.15, rimI: 0.8, key: [-9, 15, 13] };
const S = SIGN2;
// the aim is held 2× beyond the sign along the same line (a far aim point keeps the tilt-down from whipping as it settles)
const far = (p, t, k = 2) => t.map((v, j) => p[j] + (v - p[j]) * k);
const K_SET = { pos: [S[0] + 0.55, 1.8, S[2] + 8.9], target: far([S[0] + 0.55, 1.8, S[2] + 8.9], [S[0], 2.35, S[2]]), fov: 38 };
const K_END = { pos: [S[0] + 0.35, 1.82, S[2] + 7.9], target: far([S[0] + 0.35, 1.82, S[2] + 7.9], [S[0], 2.32, S[2]]), fov: 38 };
const vEnd = [...K_END.pos, ...K_END.target, K_END.fov].map((v, j) => (v - [...K_SET.pos, ...K_SET.target, K_SET.fov][j]) / (w0.end + 8 - 1600));
export const KEYS_H1 = [
  { f: w0.start, pos: [5.2, 21.6, 24.2], target: [3.0, 22.4, 15], fov: 40, v: [-0.02, -0.03, 0.25, -0.01, 0.0, 0, 0.02] },
  { f: 1540, pos: [0.8, 15.5, 52], target: [1.2, 27.5, 15], fov: 44 },
  { f: 1558, pos: [-4.6, 9.0, 89], target: [0.0, 29.5, 15], fov: 50 },
  { f: 1578, pos: [-6.6, 2.5, 95.45], target: [-5.6, 11.5, 62], fov: 42 },
  { f: 1600, ...K_SET, v: vEnd },
  { f: w0.end + 8, ...K_END, v: vEnd },
];
// ★ rev 3 (CAM, Timur: "one smooth movement … not too fast"): the same journey as ONE glide (cameq_glide) — the keyed path pulled back at
//   76 px/f, nearly stopped at 1561 and swung down at 40 px/f; now one swell (≤ 30 px/f) through the same places, landing on the sign
//   as its display turns to 300,000, then the slow push.
const KEYS_G = [
  { pos: [2.5, 22, 45], target: [1.5, 25, 15], fov: 44 },           // on the curtain wall: the offices behind the glass
  { pos: [-4.6, 8, 94], target: [-0.5, 27, 15], fov: 50 },               // the whole headquarters, EQUIFAX on its crown ("Equifax has said")
  K_SET, K_END,                                                      // down onto the monument sign (300,000 on 1606)
];
const shots = () => glide(KEYS_G, { a: w0.start, e: w0.end, settle: { k: 2, f: 1628 }, v0: 0.5, ramp: [0.22, 0.4] });
const Scene = ({ f }) => <HQDay f={f} />;
export const ST = { id: "honest1", origin: O_H, from: w0.start - 8, to: w0.end + 8, light: LIGHT_D, shots, Scene, sfx: () => [] };
