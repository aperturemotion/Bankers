// @ts-nocheck
// ★ V47 rev 2 (builder D1) — DATES (235–328): "Between March 17 and April 8, 2022,"
//   Timur (2026-12-21): "keep the calendar … add a bit more detail … place this calendar into the data center … make the action on the
//   calendar, and then you can move through … the data center … to the computer".
//   · 235 (cut from the $100M lobby, the camera already drifting): the EQUIFAX desk flip calendar on the server-room workbench at the head
//     of cold aisle 1 (clipboard check sheet, mug, fibre coil, label printer on the bench; behind it the containment doors, ROW A / ROW B
//     signs, racks, ladder racks) — its navy cover card turns over the binding;
//   · "March 17" (242): MARCH / THURSDAY / 17 / 2022 with the month grid (17 ringed);
//   · "and April 8, 2022," (265–289): the March page turns — APRIL / FRIDAY / 8 / 2022 lands on 274, readable to ≈ 300;
//   · 296 → 328 …: the camera lifts off the calendar and glides into the aisle between the racks toward the crash cart and its laptop
//     (the cables station carries the same glide on — one place, no cut).
import React from "react";
import { WIN } from "./windows";
import { ServerRoomSet, ServerRoomLights } from "./d1eq_dc";
import { PATH_T } from "./deq_path";
import { glidePath } from "./d1eq_cam";

export const O_D = [800, 0, 0];
const W = (p) => [p[0] + O_D[0], p[1] + O_D[1], p[2] + O_D[2]];
const w0 = WIN().dates;
const Scene = ({ f }) => {
  const t = PATH_T();
  if (f > w0.end + 8) return null;
  return (
    <group>
      <ServerRoomLights />
      <ServerRoomSet f={f} t={t} />
    </group>
  );
};
const shots = () => {
  const t = PATH_T();
  return [
    // the calendar close, a little from its left: the aisle entrance and the racks behind it
    { a: t.d0, b: t.d0, cut: true, pos: W([0.28, 1.34, 1.28]), target: W([0.7, 1.06, -0.5]), fov: 36 },
    // a slow drift right while the pages turn
    { a: t.d0 + 1, b: t.turn, pos: W([0.4, 1.32, 1.12]), target: W([0.74, 1.06, -0.52]), fov: 36 },
    // (one designed move, frame by frame, at an acceleration-limited image speed — d1eq_cam.glidePath) off the calendar, down cold
    // aisle 1, onto the crash cart's laptop: it lands on the notification framing at issue + 9 (carried on by the cables station)
    ...glidePath(t).filter((k) => k.f < t.c0).map((k) => ({ a: k.f - 1, b: k.f, pos: W(k.p), target: W(k.a), fov: k.fov, zoom: false })),
  ];
};
export const LIGHT_D = { target: [0.0, 1.0, -6], shadowBox: 12, keyI: 0.55, fillI: 0.34, rimI: 0.3, key: [-1.5, 9, 2] };
export const ST = { id: "dates", origin: O_D, from: w0.start - 8, to: w0.end + 8, light: LIGHT_D, shots, Scene, sfx: () => [] };
