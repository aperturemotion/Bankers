// @ts-nocheck
// ★ V47 rev 2 builder D2 — DATACENTER (945–1050): "It's a calculation a computer runs every time a lender asks."
//   · 945 (cut, matched): the office ends pushed into the laptop's code full-frame; we OPEN ON THE SAME CODE (shared_code47 drawCode),
//     full-frame on the portrait-pivoted monitor of an IT crash cart standing in a cold aisle (the screen IS the frame at 946);
//   · "calculation" (957): the pull-out starts — the monitor, the cart's keyboard and mouse, the KVM cable to the server, then the aisle:
//     racks with server faces and their status LEDs, the raised-floor grates, the ladder racks, fibre raceways, fixtures, sprinklers and
//     ceiling. The status LEDs of the aisle pulse in a WAVE from the mouth to the far end (957 → 991);
//   · "every time" (1001): the NOC display that hangs over the aisle (on its drop pipe from a ceiling Unistrut) brings up EVERY REQUEST,
//     settled and readable to 1050 (the camera's pull-out ends under it, rising and tilting up);
//   · "a lender asks" (1024): the display's header reads "Request from lender LND-7716" and a request — a tight band of bright LEDs with
//     its glow — travels down both rows TOWARD the camera; the camera drifts gently and tilts a touch down to meet it.
import React from "react";
import { WIN, wAt } from "./windows";
import { HallSet, HallLights, cartPanel, DISP } from "./deq_hall";
import { warm, D2Redraw } from "./d2eq_pbr";
import { glidePath } from "./dq_cam";
// every PBR set of the hall starts loading at import (a frame never renders before its maps have arrived)
warm(["Metal009", "DiamondPlate008A", "OfficeCeiling001", "concrete_block_wall"]);

export const O_DC = [800, 0, 300];
const W = (p) => [p[0] + O_DC[0], p[1] + O_DC[1], p[2] + O_DC[2]];
const w0 = WIN().datacenter;
export const DC_T = () => {
  const s0 = w0.start, calc = wAt("calculation", s0 - 8), every = wAt("every", calc), time = wAt("time", every), lender = wAt("lender", time), asks = wAt("asks.", lender);
  return { s0, end: w0.end, calc, every, time, lender, asks, waveA: calc, waveB: calc + 34, reqA: lender, reqB: w0.end + 4 };
};
const Scene = ({ f }) => {
  const T = DC_T();
  return (
    <group>
      <D2Redraw />
      <HallLights />
      <HallSet f={f} T={T} />
    </group>
  );
};
// makeCam's idle drift at frame f (added to pos only; subtracted from the matched opening's pos so the code frame is exact)
const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
// the opening distance: the 0.597 m tall 9:16 portrait panel fills the 40° frame at 0.820 m; at 0.816 m the frame is a hair inside it
// ★ F1: 0.780 m (the panel overfills the frame by ≈ 5 %): at 0.816 (and still at 0.800) rack LEDs far down the right row showed past the
//   panel's right edge at 946 (x ≈ 1040–1080, y ≈ 880–1090) — tiny marks on the code frame
export const DC_OPEN = { d: 0.78, fov: 40 };
// ★ rev 3 (Timur, 32 s: "make the camera movement a lot more smoother and consistent, right now it's really shaky, and moves by point,
//   it should be one smooth movement"): ONE glide (dq_cam.glidePath) from the code full-frame to under the NOC display — an ease-in on
//   "calculation", one continuous pull back and up with the aim swinging down the aisle and rising to the display, and a long ease-out
//   that is still drifting back (never stopping, never reversing) while EVERY REQUEST reads and the lender's request runs toward us.
//   It starts inside the aisle (no door header ever crosses the lens) and passes its key poses on their words.
const shots = () => {
  const T = DC_T(), P = cartPanel(), c = P.c, n = P.n;
  const open = add(c, n, DC_OPEN.d);
  const K = (pos, target, fov) => ({ pos: W(pos), target: W(target), fov });
  // the image speed: rest on the code frame (946), up to the glide by ≈ 962, a long glide-and-decay (EVERY REQUEST settles in frame on
  // "every", 1001), still drifting gently back when the lender's request runs toward us and into the cut (1050)
  const s0 = T.s0 + 1;
  return glidePath([
    K(open, c, DC_OPEN.fov),
    K([-0.05, 1.56, -1.8], [-0.2, 1.95, -7.2], 42),
    K([0.15, 1.87, -0.7], [-0.06, 2.38, -10.0], 45.5),
    K([0.21, 1.9, -0.45], [-0.05, 2.38, -10.5], 46),
  ], [[s0, 0], [s0 + 14, 0.85], [s0 + 22, 1], [s0 + 34, 0.8], [T.every - 2, 0.2], [T.every + 14, 0.07], [w0.end, 0.03]], { from: s0, to: w0.end + 8, cutAt: T.s0 });
};
export const LIGHT_DC = { target: [0, 1.0, -6], shadowBox: 10, keyI: 0.7, fillI: 0.3, rimI: 0.45, key: [-3, 9, 5] };
export const ST = { id: "datacenter", origin: O_DC, from: w0.start - 8, to: w0.end + 8, light: LIGHT_DC, shots, Scene, sfx: () => [] };
