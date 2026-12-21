// @ts-nocheck
// ★ V46 builder G — GRID (435–534), the film's ONE grid: "About 9 of every 10 dollars are in Treasury bills."
//   The counting room's cash dock: TEN stacks of banded $100 bricks (16 bricks, 1.78 m, each on a steel pallet), evenly spaced in a
//   row, the camera square on (the glide from the filing's pull-back arrives on "About"). On "9 of every 10 dollars" (444) NINE of them
//   turn into Treasury-bill stacks, left to right, 5 f apart: each stack's straps change in a 6-f eased wipe, top to bottom, from the
//   ABA mustard $10,000 straps and kraft brick bands to Treasury-green straps and cream bands printed with the Treasury seal; the tenth
//   stays cash. "Treasury" (505): the long brass plate under the nine lights 9 IN 10 / T-BILLS; "bills." (514): the label rail at the
//   pallets' foot lights TREASURY BILLS under the nine and CASH under the one. A slow push in to the end (+8).
import React from "react";
import { WIN } from "./windows";
import { RoomAt, FILING_TO, O_G, Wg } from "./st_filing";
import { GT, LIGHT } from "./g47_time";

const w0 = WIN().grid;
const Scene = ({ f }) => (f > FILING_TO ? <RoomAt f={f} /> : null);
const shots = () => {
  const t = GT();
  return [
    // the glide right onto the dock, square on, arriving as the first stack turns
    { a: t.sits + 2, b: t.nine + 8, pos: Wg([2.55, 1.42, 7.35]), target: Wg([2.55, 1.42, -1.6]), fov: 46 },
    // the slow push to the plate's settled framing, held moving gently to end + 8
    { a: t.nine + 6, b: t.ge + 8, pos: Wg([2.55, 1.42, 6.75]), target: Wg([2.55, 1.42, -1.6]), fov: 46 },
  ];
};
export const ST = { id: "grid", origin: O_G, from: w0.start - 8, to: w0.end + 8, light: LIGHT, lightGain: (f) => (f <= FILING_TO ? 0 : 1), shots, Scene, sfx: () => [] };
