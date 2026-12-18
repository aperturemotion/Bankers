// @ts-nocheck
// ★ V41 station CATCH (builder C): "All three have to agree on every gift. And every share has to be given away by December 31, 2034."
//   (718–943) — the same boardroom's WALL VAULT (c_vault41.tsx): a polished steel door set 1 cm proud of its heavy frame in the walnut
//   panelling behind the three chairs.
//   · ARRIVAL (rev 1: no cut): plan's slow glide from the name plates arrives on the whole vault door, a little from the right (its thick
//     edge and the frame read), settling as "All three have to agree" is spoken; a slow push carries on from it.
//   · "agree" — the three keys (in brass lock plates engraved SUSIE / HOWARD / PETER) turn together; the handle's single heavy 120° turn;
//     the six bolts withdraw into the door's edge ("every gift.").
//   · "And every share has to be given away by December 31, 2034." — one glide up and in to the TIME LOCK: three clock movements behind
//     a bevelled brass-and-glass case over the engraved DATE plate (ALL SHARES GIVEN BY), whose big ivory drums roll from JUL 14 2026:
//     DEC on "December", 31 on "thirty-first", 2034 on "twenty thirty-four". Settled on the whole time lock for D's hard cut, the date's
//     figures 6.3 cm tall (≥ 5 % of the frame's height).
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Board, BOARD_O, TB, DZ, DP, TL_MID } from "./c_board";
import { toW } from "./c_bcam";
import { LIGHT_B, HANDOVER, GLIDE } from "./st_plan";

const O = BOARD_O, Wp = toW(O);
const Scene = ({ f }) => (f > HANDOVER() ? <Board f={f} /> : null);
const shots = () => {
  const t = TB(), end = t.c.end;
  const [, g1] = GLIDE();
  return [
    // "All three have to agree on every gift." — from plan's glide (no cut), a slow push while the keys turn, the handle turns, the bolts go
    { a: g1 - 8, b: t.gift + 20, pos: Wp([0.45, 2.16, 0.95]), target: Wp([0, 1.86, DZ]), fov: 40 },
    // "And every share has to be given away by …" — one glide up and in to the time lock
    { a: t.gift + 6, b: t.date + 10, pos: Wp([0.1, TL_MID - 0.03, DP.z + 1.95]), target: Wp([0, TL_MID - 0.01, DP.z]), fov: 40 },
    // "… December 31, 2034." — settling on the whole time lock (movements + the date plate, centred, with margin) for D's hard cut
    { a: t.date - 4, b: end + 8, pos: Wp([0.02, TL_MID + 0.0, DP.z + 1.6]), target: Wp([0, TL_MID, DP.z]), fov: 40, zoom: false },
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
  light: LIGHT_B,
  // dark (gain 0) while plan still draws the room and carries the light; its own, identical light from the frame it draws
  lightGain: (f) => (f <= HANDOVER() ? 0 : 1),
  shots, Scene, sfx,
};
