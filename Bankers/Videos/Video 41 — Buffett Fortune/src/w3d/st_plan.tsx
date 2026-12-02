// @ts-nocheck
// ★ V41 station PLAN (builder C): "He didn't leave it to them. 99.5% goes to charity, and his children decide where: Susie, Howard and
//   Peter." (499–718) — THE BOARDROOM (c_board.tsx), a foundation boardroom at night.
//   · ARRIVAL (cut at start; the boundary news → plan, unchanged): B pushes into the top Berkshire Hathaway certificate on the desk until
//     its paper fills the frame; we land on the top certificate of the block on the boardroom table at the same size (paper → paper),
//     looking down, and PULL BACK in one slow move: the certificates nest in a navy-leather presentation case beside the three empty
//     chairs ("He didn't leave it to them.").
//   · "99.5%" — the case (its engraved brass plaque 99.5% · TO CHARITY) glides off the slim leather folio it stood on (its own engraved
//     plaque 0.5%) along the walnut and steps down onto the table (rev 1: c_case41.tsx); the camera drifts right with it.
//   · "his children decide where: Susie, Howard and Peter." — the camera settles across the table on the three executive name plates
//     (c_plate41.tsx) before the three leather chairs; each plate's cut letters LIGHT (warm white-gold, with bloom) on its name.
//   · EXIT (rev 1, Timur: "make sure it moves a bit slowly towards the wall"): from just before "Peter." ONE slow eased glide rises off the
//     plates and over the chairs to the wall vault (st_catch carries on from it: no cut).
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Board, BOARD_O, TB, STK, STK_TOP, DZ } from "./c_board";
import { toW, undrift, orb } from "./c_bcam";

const O = BOARD_O, Wp = toW(O);
// ONE ROOM, ONE LIGHT, NO SEAM (rev 1): plan draws the room through its whole mount (to plan.end + 8); st_catch draws it only after plan
// has unmounted. While both are mounted (catch.start − 8 … plan.end + 8) plan carries the whole light (gain 2 × its ½ share) and casts;
// the two stations' lights are IDENTICAL (one target), so the hand-over frame changes nothing in the picture.
export const HANDOVER = () => WIN().plan.end + 8;   // the last frame plan draws
const Scene = ({ f }) => (f <= HANDOVER() ? <Board f={f} /> : null);
export const GLIDE = () => { const t = TB(); return [t.names[2] + 2, t.agree + 10]; };   // the plates → vault glide (story frames)
export const VAULT_POSE = { pos: [1.0, 2.22, 1.45], target: [0, 1.9, DZ] };
const shots = () => {
  const t = TB(), s = t.p.start;
  const C = [STK.x, STK_TOP, STK.z];
  const [g0, g1] = GLIDE();
  return [
    // paper → paper: the top certificate square in the frame, looking down from 0.86 m (its 0.30-m width fills ~85 % of the frame's width)
    { a: s, b: s, cut: true, pos: Wp(undrift([C[0] + Math.sin(STK.ry) * 0.2, C[1] + 0.83, C[2] + Math.cos(STK.ry) * 0.2], s + 1)), target: Wp(C), fov: 40 },
    // "He didn't leave it to them." — one slow pull back and up: the case on the near side, the three empty chairs across the table
    { a: s + 2, b: t.pct + 40, pos: Wp(orb([-0.12, 0.86, -0.52], 50, 27, 1.6)), target: Wp([-0.12, 0.86, -0.52]), fov: 40 },
    // "99.5% goes to charity," — drifting right with the gliding case, still easing back
    { a: t.pct + 30, b: t.charity + 50, pos: Wp(orb([-0.02, 0.87, -0.62], 52, 27, 2.1)), target: Wp([-0.02, 0.87, -0.62]), fov: 40 },
    // "his children decide where: Susie, Howard and" — settling on the three name plates before the three chairs
    { a: t.charity + 40, b: g0 + 6, pos: Wp(orb([0.03, 0.94, -1.15], 50, 9, 3.5)), target: Wp([0.03, 0.94, -1.15]), fov: 40 },
    // "… Peter." → "All three have to agree" — ONE slow glide up off the plates, over the chairs, onto the whole vault door (settled by "agree")
    { a: g0, b: g1, pos: Wp(VAULT_POSE.pos), target: Wp(VAULT_POSE.target), fov: 40 },
  ];
};
const sfx = () => {
  const t = TB();
  // the case sliding along the walnut (the drawer-slide sound, its length the slide's)
  return [{ ...cueAt("ov_drawer", t.slide[0], t.slide[1] - t.slide[0], 0.2), fade: 8 }];
};
// the key: upper left, crisp; its shadow box (2 m) centred between the table and the vault so the plates, the case, the chairs AND the
// whole vault door with its time lock all sit inside it (measured: every point of the vault ≤ 1.6 m from the box's axis)
export const LIGHT_B = { target: [0, 1.6, -1.5], key: [-6.5, 7, 3.5], keyColor: "#DCE8FA", shadowBox: 2.0, keyI: 2.1, fillI: 0.3, rimI: 1.0 };
export const ST = {
  id: "plan", origin: O, from: WIN().plan.start - 8, to: WIN().plan.end + 8,
  light: LIGHT_B,
  // mounted alone until catch.from: its own light; while both are mounted it carries the whole of it (catch's gain is 0 until it draws)
  lightGain: (f) => (f < WIN().catch.start - 8 ? 1 : 2),
  shots, Scene, sfx,
};
