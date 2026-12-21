// @ts-nocheck
// ★ V47 builder D — DATES (235–328): "Between March 17 and April 8, 2022,"
//   Inside the Equifax building: the reception counter's desk flip calendar, the EQUIFAX wordmark on the navy wall behind it.
//   · 235 (cut, the camera already gliding): the calendar close, its navy EQUIFAX cover card turning over the top;
//   · "March 17" (242): the cover has turned — MARCH / 17 / 2022;
//   · "and April 8, 2022," (265–289): the March page turns over the wire binding (330° in 24 f, peak 25.8°/f) — APRIL / 8 / 2022 is
//     uncovered at 272–274 and stays readable to ≈ 300;
//   · 296 → 336: the camera turns left past the counter and pushes into the office corridor toward the open server-room door at its end
//     (the cables station cuts inside that door at 328).
import React from "react";
import { WIN, wAt } from "./windows";
import { DataPathSet, DataPathLights } from "./deq_corridor";
import { PATH_T } from "./deq_path";

export const O_D = [800, 0, 0];
const W = (p) => [p[0] + O_D[0], p[1] + O_D[1], p[2] + O_D[2]];
const w0 = WIN().dates;
const Scene = ({ f }) => {
  const t = PATH_T();
  if (f > w0.end + 8) return null;
  return (
    <group>
      <DataPathLights zone="lobby" />
      <DataPathLights zone="server" />
      <DataPathSet f={f} t={t} kvmQ={t.kvmQ(f)} trayRed={t.trayRed} />
    </group>
  );
};
const shots = () => {
  const t = PATH_T();
  return [
    // the calendar close, a little from its left, the wordmark wall behind
    { a: t.d0, b: t.d0, cut: true, pos: W([1.62, 1.49, 2.02]), target: W([1.8, 1.23, 0.66]), fov: 38 },
    // a slow drift while the pages turn
    { a: t.d0 + 1, b: t.turn + 14, pos: W([1.74, 1.51, 2.14]), target: W([1.79, 1.24, 0.66]), fov: 38 },
    // the reveal: the aim swings from the calendar to the corridor behind it (the calendar holds the right third, APRIL / 8 / 2022 still
    // readable), the office corridor recedes in the centre to the open server-room door
    { a: t.turn, b: w0.end + 12, pos: W([1.89, 1.55, 2.3]), target: W([0.0, 1.3, -8.0]), fov: 44, zoom: false },
  ];
};
export const LIGHT_D = { target: [0.5, 1.0, -4], shadowBox: 10, keyI: 0.9, fillI: 0.32, rimI: 0.4, key: [-3, 9, 5] };
export const ST = { id: "dates", origin: O_D, from: w0.start - 8, to: w0.end + 8, light: LIGHT_D, shots, Scene, sfx: () => [] };
