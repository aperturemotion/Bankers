// @ts-nocheck
// ★ V40 station ATARI (builder B): "Ronald Wayne was 41, a draftsman at Atari, where he met Steve Jobs." (291–430)
//   Atari's engineering floor at night (b_room): Wayne's drafting table with the vellum cabinet drawing and its title block, the spring-arm
//   lamp's warm pool, two arcade cabinets on the back wall showing an alignment cross-hatch, ATARI in plain capitals on the wall sign, the
//   window band onto the blue night.
//   · ARRIVAL (cut at start): A pushes into the $800 check's paper until it fills the frame; we land on the vellum at the same size —
//     the title block's DRAWN: R. G. WAYNE cell filling the frame as the voice says "Ronald Wayne".
//   · the pull-back: the title block → the whole board and the lamp ("a draftsman"), two arcade cabinets glowing behind it; then ONE
//     crane up the back wall: the cabinets' screens and marquees → the ATARI sign above them ("at Atari") → the clerestory windows.
//     "41" is printed on nothing (no invented figure): the place is named by its sign.
//   · EXIT: the crane carries on up to the clerestory over the sign and tilts up through its glass into the navy night sky (≥ 80 % sky
//     for the last frames) — C's `start` begins in the navy sky above the garage.
import React from "react";
import { WIN, wAt } from "./windows";
import { undriftShots } from "./b_cam";
import { Room, BACK, paneCentre, SIGN } from "./b_room";
import { DraftTable, vellumPt, BOARD_N } from "./b_draft";
import { TB, VPX } from "./b_tex";

export const ATARI_ORIGIN = [400, 0, 0];
export const TABLE_AT = [0.3, 0, -1.0];
const O = ATARI_ORIGIN;
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const T = (p) => [p[0] + TABLE_AT[0], p[1] + TABLE_AT[1], p[2] + TABLE_AT[2]];   // table-local → station-local
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const TA = () => { const w = WIN().atari; return { start: w.start, end: w.end, drafts: wAt("draftsman", w.start), atari: wAt("Atari,", w.start), met: wAt("met", w.start) }; };

const Scene = () => (
  <group>
    <Room />
    <DraftTable position={TABLE_AT} sheet="vellum" />
  </group>
);
const shots = () => {
  const t = TA();
  // the title block (ATARI INC. / DRAWN: R. G. WAYNE), whole in the frame at the check's size (vellum fractions)
  const fu = (TB.x + 0.5 * TB.w) / VPX.w, fv = (TB.y + 0.6 * TB.h) / VPX.h;
  const cell = T(vellumPt(fu, fv)), board = T(vellumPt(0.55, 0.55));
  const px = paneCentre(0, 2), glassZ = BACK - 0.08;
  const sky = [px, 2.48, glassZ + 0.24], up = 30 * Math.PI / 180;
  return undriftShots([
    { a: t.start, b: t.start, cut: true, pos: Wp(add(cell, BOARD_N, 0.5)), target: Wp(cell), fov: 40 },
    // the pull-back to the board and the lamp: on "a draftsman" the whole board is in frame, the arcade cabinets glowing behind it
    { a: t.start + 1, b: t.drafts + 2, pos: Wp(add(add(board, BOARD_N, 0.95), [0.12, 0.1, 0.28])), target: Wp(add(board, [0, 0.1, -0.05])), fov: 42 },
    // … then one crane UP the back wall: the cabinets' screens and marquees, and on "at Atari" the ATARI sign above them
    { a: t.drafts - 8, b: t.atari + 12, pos: Wp([SIGN.x + 0.02, 1.98, -0.05]), target: Wp([SIGN.x, 1.8, BACK]), fov: 46 },
    // EXIT: on up to the clerestory over the sign and through its glass into the navy night (C's start begins in the sky)
    { at: t.end, a: t.atari + 8, b: t.end + 8, pos: Wp(sky), target: Wp([px, sky[1] + Math.sin(up), sky[2] - Math.cos(up)]), fov: 40 },
  ]);
};
export const ST = {
  id: "atari", origin: O, from: WIN().atari.start - 8, to: WIN().atari.end + 8,
  light: { target: [0.3, 1.0, -1.35], shadowBox: 3.2, keyI: 0.32, fillI: 0.14, rimI: 0.45, key: [-5, 9, 6] },
  shots, Scene, sfx: () => [],
};
