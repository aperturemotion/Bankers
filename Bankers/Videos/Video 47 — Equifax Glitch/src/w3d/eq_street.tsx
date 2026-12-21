// @ts-nocheck
// ★ V47 rev 2 builder R1 — STREET station (454–565): "It hit people applying for loans, insurance and other services."
//   Timur 2026-12-21: the FOR SALE house is deleted; the station opens straight on the LOAN APPLICATION on a kitchen table.
//   454 (cut, moving): close over the form's header (lender mark, LOAN APPLICATION, section 1), a slow push down the form with the pen on it;
//   "loans," (490): a credit card slides onto the form; "insurance" (508): the INSURANCE application slides in at its right and the camera
//   eases right and back to hold both; "other services." (530–556): three smaller forms are set down from the top of the frame one by one
//   (VEHICLE LEASE + key fob, RENTAL APPLICATION + house keys, WIRELESS SERVICE + phone) while the camera rises to show the whole table.
import React from "react";
import { R1Redraw } from "./r1eq_kit";
import { WIN, wAt } from "./windows";
import { TableSet, TABLE, TS } from "./req_street";

export const RQ = { street: [1600, 0, 0], porch: [1600, 0, 150], postoffice: [1600, 0, 300], doormat: [1600, 0, 450] };
const O = RQ.street;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const TY = TABLE.top;
// a camera `d` metres from the aim point, pitched `pd` degrees down, yawed `yd` degrees (positive = from the right)
// kit.makeCam adds an idle drift (±6 cm) to every pose — at a 0.5 m close-up that swings the view ~15°. Each pose here is authored with
// the drift at its settle frame `at` subtracted, so the camera lands exactly where it is drawn.
export const drift = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const look = (tx, tz, d, pd, yd = 0, at = 0, ty = TY) => {
  const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180, k = drift(at);
  return { pos: w([tx + d * Math.cos(p) * Math.sin(y) - k[0], ty + d * Math.sin(p) - k[1], tz + d * Math.cos(p) * Math.cos(y) - k[2]]), target: w([tx, ty, tz]) };
};

const shots = () => {
  const A = WIN().street.start, E = WIN().street.end, t = TS();
  return [
    { a: A, b: A, cut: true, ...look(1.696, -0.95, 0.5, 64, 0, A), fov: 40 },
    { a: A + 1, b: t.loans + 4, ...look(1.698, -0.875, 0.52, 63, 1, t.loans), fov: 40 },
    { a: t.loans + 4, b: t.ins + 16, ...look(1.815, -0.835, 0.76, 61, 2, t.ins + 16), fov: 40 },
    // ★ F2: the wide is a steep, portrait look at the whole stack (top forms → loan + insurance → wireless), filling the 9:16 frame
    { a: t.other - 6, b: t.serv + 20, ...look(1.825, -0.775, 1.22, 66, 3, t.serv + 20), fov: 42 },
    { a: t.serv + 20, b: E + 10, ...look(1.825, -0.78, 1.26, 67, 4, E + 10), fov: 42 },
  ];
};

const Scene = ({ f }) => {
  const W = WIN().street;
  const on = f >= W.start - 8 && f <= W.end + 8;
  return (
    <group>
      <R1Redraw />
      <TableSet f={f} />
      {/* the pendant's warm pool on the table and a soft kitchen fill (rendered only inside this station's window) */}
      {on && <pointLight position={[TABLE.x, 1.7, TABLE.z]} intensity={1.6} distance={4} decay={2} color="#FFD7A0" />}
      {on && <pointLight position={[3.6, 2.2, -2.6]} intensity={0.9} distance={6} decay={2} color="#FFE2BC" />}
    </group>
  );
};

export const ST = {
  id: "street", origin: O,
  get from() { return WIN().street.start - 8; }, get to() { return WIN().street.end + 8; },
  light: { target: [TABLE.x, TY, TABLE.z], shadowBox: 3.2, keyI: 1.7, fillI: 0.6, rimI: 0.8, key: [-3.5, 9, 5] },
  shots, Scene, sfx: () => [],
};
