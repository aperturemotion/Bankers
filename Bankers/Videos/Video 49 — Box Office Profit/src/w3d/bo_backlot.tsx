// @ts-nocheck
// ★ V49 builder C — "That leaves Disney with roughly $540 million." THE STUDIO GATE at noon: a grip cart carrying half a giant film reel rolls in from the left,
//   turns under the STUDIO GATE arch so that the reel's face swings round to us ($540M on the word), and rolls on into the dark of the office door.
import React from "react";
import * as THREE from "three";
import { WIN, wAt } from "./windows";
import { C49Redraw, Air, sm } from "./c49_kit";
import { GripCart } from "./c49_reel";
import { Lot, DOOR } from "./c49_lot";

const O = [2000, 0, 0], W0 = WIN().backlot, A = W0.start, E = W0.end;
const LAND = wAt("$540 million.", A);
// ── the cart's way: a short run to the right (+x), a quarter turn of radius 1 m, then straight in (−z). Local: heading 0 = −z ───────────────────
const Z0 = 1.72, X0 = -1.16, RUN = 0.44, TR = 0.72, ARC = (TR * Math.PI) / 2, S1 = RUN + ARC, ZT = Z0 - TR, S2 = ZT - (DOOR.z - 0.68);
const T1 = LAND + 1 - A, T2 = E - 1 - (LAND + 1), V1 = (S1 / T1) * 1.6, V00 = (2 * S1) / T1 - V1, PK = 0.75, V2 = V1 + (S2 / T2 - V1) / (1 - PK / 2);   // speeds (m/f): continuous everywhere
const sAt = (f) => { const t = f - A; if (t <= T1) return V00 * t + ((V1 - V00) * t * t) / (2 * T1); const u = (t - T1) / T2; return S1 + T2 * (V1 * u + (V2 - V1) * (u < PK ? (u * u) / (2 * PK) : u - PK / 2)); };
export const cartAt = (f) => {
  const s = sAt(f);
  if (s < RUN) return { x: X0 + s, z: Z0, h: -Math.PI / 2, s }; const a = (s - RUN) / TR;
  if (s < S1) return { x: X0 + RUN + TR * Math.sin(a), z: Z0 - TR * (1 - Math.cos(a)), h: -Math.PI / 2 + a, s };
  return { x: X0 + RUN + TR, z: ZT - (s - S1), h: 0, s };
};
const w = (p) => [O[0] + p[0], O[1] + p[1], O[2] + p[2]];
// one glide, tied to the cart's own even motion: beside it as it comes in, round behind it as it turns, through the gate after it, up to the door's dark
const mix = (a, b, t) => a + (b - a) * t, DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const soft = (f) => { let x = 0, z = 0, n = 0; for (let k = -4; k <= 4; k++) { const g = 5 - Math.abs(k), c = cartAt(f + k); x += g * c.x; z += g * c.z; n += g; } return { x: x / n, z: z / n }; };
const camAt = (f) => {
  const c = soft(f), t = sm((f - A) / (LAND + 6 - A)), u = sm((f - LAND + 8) / (E - LAND + 6));
  return { pos: w([0.70 * c.x + mix(0, 0.05, t) * (1 - u), mix(mix(1.95, 1.84, t), 1.60, u), c.z + mix(mix(3.04, 2.95, t), 2.72, u)]), target: w([0.72 * c.x, mix(mix(1.50, 1.44, t), 1.40, u), c.z]), fov: 64 };
};
const shots = () => { const out = []; for (let f = A; f <= E + 9; f++) { const k = camAt(f), d = DRIFT(f); out.push({ a: f === A ? f : f - 1, b: f, ...(f === A ? { cut: true } : {}), pos: [k.pos[0] - d[0], k.pos[1] - d[1], k.pos[2] - d[2]], target: k.target, fov: k.fov, raw: true }); } return out; };
const Cart = ({ f }) => { const c = cartAt(f), c2 = cartAt(f + 1), d = c2.h - c.h; return <group position={[c.x, 0, c.z]} rotation={[0, c.h, 0]}><GripCart roll={c.s} steer={d * 9} /></group>; };
const Scene = ({ f }) => (
  <group>
    <C49Redraw /><Air on={f > A && f <= E} density={0.0042} color="#A9CBEA" env={0.62} />
    <Lot /><Cart f={f} />
  </group>
);
export const ST = {
  id: "backlot", origin: O, from: A - 8, to: E + 8,
  light: { target: [0, 0, -3.4], shadowBox: 12, keyPos: [-11, 22, 13], keyI: 4.3, keyColor: "#FFF0D8", fillI: 1.25, rim: [8, 7, -12], rimI: 0.9 },
  shots,
  Scene,
  sfx: () => [
    { s: "n49_rollers", at: A + 1, dur: E - A - 4, vol: 0.5 },   // the cart's rubber wheels on asphalt, for as long as it rolls in the picture
    { s: "e45_wheels", at: LAND + 14, dur: E - LAND - 18, vol: 0.498 },            // over the concrete threshold, faster
  ],
};
