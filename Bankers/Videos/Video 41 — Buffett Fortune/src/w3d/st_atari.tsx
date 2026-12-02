// @ts-nocheck
// ★ V40 station ATARI (builder B): "Ronald Wayne was 41, a draftsman at Atari, where he met Steve Jobs." (291–430)
//   Atari's engineering floor at night (b_room / b_floor): Wayne's drafting table among three more, a row of six upright cabinets on
//   test under the ATARI · ENGINEERING sign, a test bench, shelving of labelled cartons, high windows and skylights onto the blue night.
//   · ARRIVAL (cut at start): the hook's last frame is paper; we land on the vellum's title block at paper size — ATARI INC. / DRAWN:
//     R. G. WAYNE filling the frame as the voice says "Ronald Wayne".
//   · ★ rev 1 (Timur: "too zoomed in … should be further away … show more of the building"): ONE long pull-back, up and away — the drawing
//     and the lamp on "a draftsman", then the whole floor on "at Atari": the tables, the row of cabinets, the sign, the windows.
//     "41" is printed on nothing (no invented figure): the place is named by its sign.
//   · EXIT (rev 1: "a slow, gentle rise"): from the wide the camera rises slowly toward a skylight and tilts up through it into the navy
//     night (≥ 80 % sky over the last frames) — C's `start` begins on a sky shot over a Los Altos street.
import React from "react";
import { WIN, wAt } from "./windows";
import { undriftShots } from "./b_cam";
import { CAB_ROW, BACK } from "./b_room";
import { vellumPt, BOARD_N } from "./b_draft";
import { Floor, TABLE_AT } from "./b_floor";
import { TB, VPX } from "./b_tex";

export const ATARI_ORIGIN = [400, 0, 0];
export { TABLE_AT };
const O = ATARI_ORIGIN;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const T = (p) => [p[0] + TABLE_AT[0], p[1] + TABLE_AT[1], p[2] + TABLE_AT[2]];   // table-local → station-local
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const TA = () => { const w = WIN().atari; return { start: w.start, end: w.end, drafts: wAt("draftsman", w.start), atari: wAt("Atari,", w.start), met: wAt("met", w.start) }; };

// the 4th cabinet's CRT (b_room Cabinet: screen segment [310,1490]–[235,1075] mm of the profile, the CRT 2 cm behind the bezel card)
const CRT_C = [CAB_ROW[3], 1.29, BACK + 0.82 - 0.29], CRT_N = [0, 0.178, 0.984];
const Scene = () => <Floor sheet="vellum" />;
const shots = () => {
  const t = TA();
  // the title block (ATARI INC. / DRAWN: R. G. WAYNE), whole in the frame at paper size (vellum fractions)
  const fu = (TB.x + 0.5 * TB.w) / VPX.w, fv = (TB.y + 0.6 * TB.h) / VPX.h;
  const cell = T(vellumPt(fu, fv)), board = T(vellumPt(0.55, 0.55));
  return undriftShots([
    { a: t.start, b: t.start, cut: true, pos: Wp(add(cell, BOARD_N, 0.5)), target: Wp(cell), fov: 40 },
    // the pull-back: the whole drawing and the lamp on "a draftsman" …
    { a: t.start + 1, b: t.drafts + 4, pos: Wp(add(add(board, BOARD_N, 1.1), [0.5, 0.0, 0.42])), target: Wp(add(board, [0.08, 0.08, -0.05])), fov: 44 },
    // … on up and back to the whole floor on "at Atari": the tables, the six cabinets on test, the sign, the windows
    { a: t.drafts - 6, b: t.atari + 14, pos: [O[0] + 0.95, 2.7, O[2] + 6.05], target: [O[0] + 0.15, 1.4, O[2] - 2.4], fov: 52 },
    // EXIT (rev 2, Timur: "don't do that … keep the camera on the Atari interior"): no rise into the sky — on "where he met Steve Jobs"
    // the camera glides across the floor into the glowing CRT of a cabinet on test, until the screen fills the frame (C's start lands
    // on the garage TV's screen at the same size and pulls back: screen → screen)
    { at: t.end, a: t.atari - 10, b: t.end + 8, pos: Wp(add(CRT_C, CRT_N, 0.5)), target: Wp(CRT_C), fov: 40 },
  ]);
};
export const ST = {
  id: "atari", origin: O, from: WIN().atari.start - 8, to: WIN().atari.end + 8,
  light: { target: [0.3, 1.0, 0.0], shadowBox: 7.5, keyI: 0.36, fillI: 0.16, rimI: 0.45, key: [-5, 9, 6] },
  shots, Scene, sfx: () => [],
};
