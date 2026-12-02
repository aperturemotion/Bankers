// @ts-nocheck
// ★ V41 station CATCH (builder C): "All three have to agree on every gift. And every share has to be given away by December 31, 2034."
//   (718–943) — the same boardroom's WALL VAULT (c_board.tsx): a polished steel door in the walnut panelling behind the three chairs.
//   · ARRIVAL (hard cut from plan's settled framing on the name plates): the whole vault, square on, over the chairs' backs — three brass
//     key locks in a row, engraved SUSIE / HOWARD / PETER, a key in each; the camera already easing slowly in.
//   · "agree" — the three keys turn together; then the spoked handle spins and the six chrome bolts withdraw from the frame ("every gift.").
//   · "And every share has to be given away by December 31, 2034." — one glide up to the brass TIME LOCK at the top of the door (three
//     72-hour movements behind glass, the legend ALL SHARES GIVEN BY over a row of date wheels showing JUL 14 2026, the day the date was set):
//     the wheels roll to DEC on "December", 31 on "thirty-first" and 2034 on "twenty thirty-four" (the year's units roll 6 … 9, 0 … 4 and
//     carry the tens 2 → 3). Settle on the time lock for D's hard cut.
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Board, BOARD_O, TB, DZ, TL, TL_Z, WHEEL_Y } from "./c_board";
import { toW } from "./c_bcam";
import { LIGHT_B } from "./st_plan";

const O = BOARD_O, Wp = toW(O);
const Scene = ({ f }) => (f > WIN().catch.start ? <Board f={f} /> : null);
const shots = () => {
  const t = TB(), s = t.c.start, end = t.c.end;
  return [
    // the whole vault over the chairs' backs, square on
    { a: s, b: s, cut: true, pos: Wp([0.5, 1.86, 1.35]), target: Wp([0, 1.86, DZ]), fov: 40 },
    // "All three have to agree on every gift." — a slow push while the keys turn, the handle spins, the bolts withdraw
    { a: s + 1, b: t.gift + 20, pos: Wp([0.4, 1.87, 0.95]), target: Wp([0, 1.87, DZ]), fov: 40 },
    // "And every share has to be given away by …" — one glide up and in to the time lock
    { a: t.gift + 6, b: t.date + 34, pos: Wp([0.08, TL.y - 0.03, TL_Z + 1.25]), target: Wp([0, TL.y - 0.04, TL_Z]), fov: 40 },
    // "… December 31, 2034." — settling on the whole wheel row DEC 31 2034 (centred, with margin) and the movements above (D's hard cut)
    { a: t.date + 22, b: end + 8, pos: Wp([0.0, WHEEL_Y + 0.08, TL_Z + 1.2]), target: Wp([-0.03, WHEEL_Y + 0.09, TL_Z]), fov: 40, zoom: false },
  ];
};
const sfx = () => {
  const t = TB();
  return [
    cueAt("ee_click_click_01", t.keys[1] - 2, 8, 0.32),                                   // the three keys reach their quarter turn
    { ...cueAt("chainshort", t.spin[0], t.spin[1] - t.spin[0], 0.14), fade: 6 },         // the handle's boltwork running
    cueAt("thud", t.bolts[1] - 1, 6, 0.26),                                               // the bolts reach their stops
    cueAt("ee_click_click_01", t.month[1] - 1, 6, 0.14),                                  // DEC
    cueAt("ee_click_click_01", t.day[1], 6, 0.14),                                        // 31
    cueAt("ee_click_click_01", t.year[1] - 1, 6, 0.16),                                   // 2034
  ];
};
export const ST = {
  id: "catch", origin: O, from: WIN().catch.start - 8, to: WIN().catch.end + 8,
  light: { target: [0, 1.25, -1.07], ...LIGHT_B },
  lightGain: (f) => (f <= WIN().catch.start ? 0 : f <= WIN().catch.start + 8 ? 2 : 1),
  shots, Scene, sfx,
};
