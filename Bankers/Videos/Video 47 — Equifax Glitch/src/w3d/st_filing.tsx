// @ts-nocheck
// ★ V46 builder G — FILING (307–435): "Berkshire Hathaway's filing for September 30 shows where the pile sits."
//   The vault's inner counting room (g47_room.tsx). Cut in (a settled close) on the filing lying on the green-leather counting table:
//   BERKSHIRE HATHAWAY INC., SEPTEMBER 30, 2026, Q3 2026, SEP 30 FILING, the summary box CASH | TREASURY BILLS over $352,000,000,000.
//   A slow push; "filing" (331) → the camera rises and tilts up to the brass plate on the steel wall above the table end: SEP 30 FILING,
//   its engraved letters lighting on "September 30" (347). "shows where the pile sits." (373–430): the camera PULLS BACK along the table —
//   rows of sorted bricks (Treasury-strap bricks on one lane, cash on the other), the three steel cash carts arriving on the floor rail
//   out of the grille gate one after another (336–440) — and glides right toward the cash dock (grid's opening, no cut).
import React from "react";
import { WIN } from "./windows";
import { CountingRoom } from "./g47_room";
import { GT, cartsAt, wipeAt, glows, LIGHT } from "./g47_time";

export const O_G = [800, 0, 0];
export const Wg = (p) => [p[0] + O_G[0], p[1] + O_G[1], p[2] + O_G[2]];
const w0 = WIN().filing, wG = WIN().grid;
export const FILING_TO = w0.end + 8;
// the shared room: drawn by FILING up to its `to`, by GRID after it (never twice)
export const RoomAt = ({ f }) => { const g = glows(f); return <CountingRoom carts={cartsAt(f)} wipeY={wipeAt(f)} glowSep={g.sep} glowBig={g.big} glowLab={g.lab} />; };
const Scene = ({ f }) => (f <= FILING_TO ? <RoomAt f={f} /> : null);
const shots = () => {
  const t = GT();
  return [
    // the close on the filing (the cut lands on a settled framing; already drifting)
    { a: t.fs, b: t.fs, cut: true, pos: Wg([-2.2, 1.33, -0.8]), target: Wg([-2.2, 0.8, -1.3]), fov: 40 },
    { a: t.fs + 1, b: t.fs + 12, pos: Wg([-2.195, 1.31, -0.82]), target: Wg([-2.2, 0.8, -1.31]), fov: 40 },
    // a long eased rise and tilt up to the plate SEP 30 FILING (52 f: ≤ 6 px/f² of image acceleration), settling by "September 30"
    { a: t.fs + 5, b: t.sept + 17, pos: Wg([-2.2, 1.45, 0.1]), target: Wg([-2.2, 1.66, -2.4]), fov: 40 },
    { a: t.sept + 13, b: t.shows + 6, pos: Wg([-2.18, 1.47, -0.04]), target: Wg([-2.2, 1.67, -2.4]), fov: 40 },
    // "shows where the pile sits.": the pull-back along the table, the carts arriving beside it
    { a: t.shows, b: t.sits + 10, pos: Wg([-1.5, 2.25, 5.4]), target: Wg([-1.7, 0.95, -1.0]), fov: 46 },
  ];
};
export const ST = { id: "filing", origin: O_G, from: w0.start - 8, to: w0.end + 8, light: LIGHT, lightGain: (f) => (f >= wG.start - 8 ? 2 : 1), shots, Scene, sfx: () => [] };
