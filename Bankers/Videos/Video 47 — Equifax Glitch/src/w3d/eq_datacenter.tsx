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
const shots = () => {
  const T = DC_T(), P = cartPanel(), c = P.c, n = P.n;
  const open = add(c, n, DC_OPEN.d);
  return [
    // the matched cut: the code full-frame (the panel fills the frame)
    { a: T.s0, b: T.s0, cut: true, pos: W(sub(open, drift(T.s0 + 1))), target: W(c), fov: DC_OPEN.fov },
    // the slow start of the pull-out (still square on the screen)
    { a: T.s0 + 1, b: T.calc + 18, pos: W(sub(add(c, n, 1.1), drift(T.calc + 18))), target: W(c), fov: 40, zoom: false },
    // the pull-out: back and up, the aim swinging from the screen to down the aisle (the cart stays lower-left)
    { a: T.calc, b: T.every + 2, pos: W([0.18, 1.78, -0.8]), target: W([-0.06, 2.1, -10]), fov: 44, zoom: false },
    // under the display: EVERY REQUEST settled and big
    { a: T.every + 2, b: T.lender + 2, pos: W([0.24, 1.9, -0.4]), target: W([-0.04, 2.42, -10]), fov: 46, zoom: false },
    // the request comes toward us: a slow drift and a slight tilt down along the aisle
    { a: T.lender + 2, b: w0.end + 8, pos: W([0.27, 1.88, -0.25]), target: W([-0.04, 2.27, -12]), fov: 46, zoom: false },
  ];
};
export const LIGHT_DC = { target: [0, 1.0, -6], shadowBox: 10, keyI: 0.7, fillI: 0.3, rimI: 0.45, key: [-3, 9, 5] };
export const ST = { id: "datacenter", origin: O_DC, from: w0.start - 8, to: w0.end + 8, light: LIGHT_DC, shots, Scene, sfx: () => [] };
