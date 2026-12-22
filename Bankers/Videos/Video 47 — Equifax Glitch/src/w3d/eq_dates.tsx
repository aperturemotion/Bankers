// @ts-nocheck
// ★ V47 rev 3 (builder DC) — DATES (235–328): "Between March 17 and April 8, 2022,"
//   · 235 (cut from the $100M lobby): the EQUIFAX desk flip calendar on the server-room workbench at the head of cold aisle 1 — its
//     navy cover card turns; "March 17" (242) MARCH 17 2022; the March page turns, APRIL 8 2022 lands on 274;
//   · then (ONE continuous eased move, frame by frame from dc_campath.ts, no shake, image speed ≤ 30 px/f) the camera rises off the
//     calendar, glides through the open containment doors down cold aisle 1 and settles on the crash cart's laptop (cables carries on).
//   Timur's v2 notes done here: the KEEP DOOR CLOSED / Containment in use decal is gone (dc_dc), the FIRE DOOR KEEP CLOSED words sit
//   inside their plate, the CAUTION A-frame stands the right way up.
import React from "react";
import { WIN } from "./windows";
import { ServerRoomSet, ServerRoomLights, PlenumLights } from "./dc_dc";
import { PATH_T } from "./deq_path";
import { DC_PATH } from "./dc_campath";

export const O_D = [800, 0, 0];
const W = (p) => [p[0] + O_D[0], p[1] + O_D[1], p[2] + O_D[2]];
// makeCam adds this idle drift to every shot's pos: the path's frames subtract it, so the camera stands exactly on the designed path
export const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
// one frame of the designed move as a raw shot (cut: the first frame, the cut from the lobby)
export const pathShot = (k, cut = false) => {
  const [f, px, py, pz, ax, ay, az, fov] = k, d = DRIFT(f);
  return cut ? { a: f, b: f, cut: true, pos: W([px - d[0], py - d[1], pz - d[2]]), target: W([ax, ay, az]), fov, raw: true, zoom: false }
    : { a: f - 1, b: f, pos: W([px - d[0], py - d[1], pz - d[2]]), target: W([ax, ay, az]), fov, raw: true, zoom: false };
};
const w0 = WIN().dates;
const Scene = ({ f }) => {
  const t = PATH_T();
  if (f > w0.end + 8) return null;
  return (
    <group>
      <ServerRoomLights />
      <PlenumLights />
      <ServerRoomSet f={f} t={t} />
    </group>
  );
};
const shots = () => DC_PATH.filter((k) => k[0] < WIN().cables.start).map((k, i) => pathShot(k, i === 0));
export const LIGHT_D = { target: [0.0, 1.0, -6], shadowBox: 12, keyI: 0.55, fillI: 0.34, rimI: 0.3, key: [-1.5, 9, 2] };
export const ST = { id: "dates", origin: O_D, from: w0.start - 8, to: w0.end + 8, light: LIGHT_D, shots, Scene, sfx: () => [] };
