// @ts-nocheck
// ★ V47 builder D — DATACENTER (945–1050): "It's a calculation a computer runs every time a lender asks."
//   · 945 (cut): high over the ends of a hyperscale data hall — five cold aisles of racks running into the blue haze (scale);
//   · "calculation" (957): the status LEDs of our aisle pulse in a WAVE that runs from the aisle mouth to its far end (957 → 990);
//     the camera cuts in INSIDE the aisle past the door header and glides along it (946 → 1003) — 2026-12-21: no high dive (it swept the header across the lens);
//   · "every time" (1001–1015): the ceiling-hung aisle display reads EVERY REQUEST (in over 6 f from 1001), settled to 1030;
//   · "a lender asks" (1024 → 1050): a single request — a tight band of bright LEDs with its glow — travels down both rows TOWARD the
//     camera, which tilts down from the display to the aisle to meet it.
import React from "react";
import { WIN, wAt } from "./windows";
import { HallSet, HallLights, SIGN } from "./deq_hall";

export const O_DC = [800, 0, 300];
const W = (p) => [p[0] + O_DC[0], p[1] + O_DC[1], p[2] + O_DC[2]];
const w0 = WIN().datacenter;
export const DC_T = () => {
  const s0 = w0.start, calc = wAt("calculation", s0 - 8), every = wAt("every", calc), time = wAt("time", every), lender = wAt("lender", time), asks = wAt("asks.", lender);
  return { s0, end: w0.end, calc, every, time, lender, asks, waveA: calc, waveB: calc + 34, reqA: lender, reqB: w0.end + 2 };
};
const Scene = ({ f }) => {
  const T = DC_T();
  return (
    <group>
      <HallLights />
      <HallSet f={f} T={T} />
    </group>
  );
};
const shots = () => {
  const T = DC_T();
  return [
    // 2026-12-21 (GPU preview sweep): the cut lands INSIDE our aisle, past the door header — the old high opening dived past the rack
    // ends and under the header, which swept across the lens (a bright bar at 982) while the LED line swung round (958–983)
    { a: T.s0, b: T.s0, cut: true, pos: W([0.0, 1.74, -1.6]), target: W([0.0, 2.0, -16]), fov: 46 },
    // a steady glide along the aisle
    { a: T.s0 + 1, b: T.calc + 18, pos: W([0.0, 1.72, -5.4]), target: W([0.0, 2.2, -16]), fov: 45, zoom: false },
    // along the aisle toward the display
    { a: T.calc + 18, b: T.every + 4, pos: W([0.0, 1.7, -9.9]), target: W([0.0, SIGN.y - 0.1, SIGN.z]), fov: 44, zoom: false },
    // settle under the display (EVERY REQUEST readable)
    { a: T.every + 4, b: T.lender, pos: W([0.0, 1.68, -10.15]), target: W([0.0, SIGN.y - 0.15, SIGN.z]), fov: 44 },
    // tilt down to the aisle: the request comes toward us; a slow pull back
    { a: T.lender, b: w0.end + 8, pos: W([0.0, 1.62, -8.2]), target: W([0.0, 1.45, -30]), fov: 46 },
  ];
};
export const LIGHT_DC = { target: [0, 1.0, -12], shadowBox: 16, keyI: 0.8, fillI: 0.3, rimI: 0.5, key: [-4, 12, 6] };
export const ST = { id: "datacenter", origin: O_DC, from: w0.start - 8, to: w0.end + 8, light: LIGHT_DC, shots, Scene, sfx: () => [] };
