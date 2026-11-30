// @ts-nocheck
// ★ V40 station DEBT (builder C): "In a partnership, every partner owes every debt. The Steves had little to lose." (996–1144)
//   Back in the garage (the `start` set, c_garage mode "debt"): the bench crowded with parts cartons (INTEGRATED CIRCUITS, PC BOARDS ·
//   QTY 50 …), an open EMPTY cash box at its front edge; on the corkboard over the bench the $15,000 parts invoice — the very slip the Byte
//   Shop counter showed — pinned beside the partnership agreement's signature page (p_props contractTex(2): the three typed names, the
//   neutral pen strokes): the debt and the three partners who owe it, side by side. No people.
//   · ARRIVAL (cut at start, the boundary order → debt): order ends top-down on the $15,000 slip filling the frame; we land square-on on
//     the SAME slip pinned on the cork, at the same size and in-frame tilt, and pull straight back.
//   · "every partner owes every debt." — the pull-back settles on the slip and the signature page together (≈ 0.9 m).
//   · "The Steves had little to lose." — the pull-back keeps going: over the bench (the cartons, the empty cash box), back through the
//     garage and out of the open door — the whole bare garage framed by the door — then CRANES UP into the navy sky (the boundary debt →
//     house: ≥ 80 % sky from ~1138; D starts in the sky and cranes down onto Wayne's house).
import React from "react";
import { WIN } from "./windows";
import { GarageSet, SLIP_AT, SLIP_RZ, CORK, KEY } from "./c_garage";
import { SLIP } from "./c_print";
import { GARAGE_O } from "./st_start";
import { toW, undrift } from "./c_cam";

const O = GARAGE_O, Wp = toW(O);
export const T = () => { const w = WIN().debt; return { start: w.start, end: w.end }; };
const Scene = ({ f }) => <GarageSet mode="debt" origin={O} />;
export const SLIP_D = 0.3;
export const SLIP_V = 0.7;    // … aimed at this height down the slip (v from its top): AMOUNT DUE $15,000.00 sits mid-frame, clear of the captions   // the camera's distance to the slip at the match cut (the same as order's last frame)
const shots = () => {
  const t = T(), face = SLIP_AT[2] + 0.0004, dv = (SLIP_V - 0.5) * SLIP.h, s = [SLIP_AT[0] - dv * Math.sin(-SLIP_RZ), SLIP_AT[1] - dv * Math.cos(SLIP_RZ), SLIP_AT[2]];
  return [
    // the match: square-on to the pinned slip at order's distance (the idle drift it receives on the landing frame subtracted)
    { a: t.start, b: t.start, cut: true, pos: Wp(undrift([s[0], s[1], face + SLIP_D], t.start + 1)), target: Wp([s[0], s[1], face]), fov: 40 },
    // "every partner owes every debt." — the slip and the contract's signature page side by side
    { a: t.start + 1, b: t.start + 50, pos: Wp([0.84, 1.5, CORK.z + 1.0]), target: Wp([0.84, 1.5, CORK.z]), fov: 40 },
    // rev 1 ZOOM OUT: the whole workbench — the Apple-1 and its TV, the parts cartons crowding it, the empty cash box, the pegboard
    { a: t.start + 40, b: t.start + 82, pos: Wp([0.15, 1.62, -0.6]), target: Wp([-0.2, 1.1, -3.3]), fov: 44 },
    // "The Steves had little to lose." — back out through the door: the bare garage framed by it
    { a: t.start + 68, b: t.start + 110, pos: Wp([0.15, 1.6, 6.0]), target: Wp([-0.2, 1.2, -3.2]), fov: 44, raw: true },
    // rev 1: the SLOW, even rise over the roofs and trees of the street (≤ 0.4 m/f), pitching up to ~20°: the street lamps and the ridge stay
    // in view; it is still moving at the cut — D's house arrival continues the same direction and speed
    { a: t.start + 76, b: t.end + 80, pos: Wp([0.1, 20.0, 30.0]), target: Wp([0.0, 34.0, -20.0]), fov: 46, raw: true, zoom: false },
  ];
};
const sfx = () => [];
export const ST = { id: "debt", origin: O, from: WIN().debt.start - 8, to: WIN().debt.end + 8,
  light: { target: [0, 0, -1], key: KEY, keyColor: "#C8DAF6", shadowBox: 6.5, keyI: 1.7, fillI: 0.35, rimI: 0.9 }, shots, Scene, sfx };
