// @ts-nocheck
// ★ V48 `hook` + the world of `depart` — rev 1, Timur's pick of 2026-12-24: THE FALLING GIFT TOWER. A tower of wrapped presents sways in a warm living
//   room, already leaning on frame 0; its big card tag twirls round to CHRISTMAS / +9.1% on "9.1%"; a plane ticket pinched under it slides out with every
//   swing. The last swing does not come back: the ticket slips free, the tower crashes past the lens on "The gifts aren't", and only the ticket is left,
//   sailing down until its blue fills the frame; cut on "main" to the blue departures board: AIRFARE / +29.7%.
//   The room stands at ROOM, far from the hall; this station draws both (its window is held to depart's end + 8), `depart` brings the hall's half of the path.
import React from "react";
import { WIN } from "./windows";
import { path48 } from "./a48_cam";
import { camH } from "./h48_cam";
import { T } from "./h48_lay";
import { drift } from "./cp_cam";
import { ReqRedraw } from "./req_kit";
import { DuskSky } from "./a48_town";
import { Hall } from "./a48_hall";
import { Room } from "./h48_room";
import { Tower } from "./h48_tower";
import { cueAt } from "../bnx/SfxLayer";
const O = [0, 0, 0], W = WIN(), FROM = W.hook.start - 8, TO = W.depart.end + 8;
export const ROOM = [70, 0, 60];
const CUT = T().cut;                                                             // the room's last frame; the board is drawn from CUT + 1
export const LIGHT = { target: [1, 0, -18], shadowBox: 24, keyI: 1.15, fillI: 0.42, rimI: 0.3, keyColor: "#A9C4F2", key: [-15, 26, 6] };
/** all of the camera, frame by frame: the room to CUT, then the hall */
export const shotsAll = () => {
  const one = (f, q, cut) => { const d = drift(f); return { a: f === W.hook.start ? f : f - 1, b: f, ...(cut ? { cut: true } : {}), pos: [0, 1, 2].map((i) => q.pos[i] - d[i]), target: q.target, fov: q.fov, raw: true }; }, o = [];
  for (let f = W.hook.start; f <= CUT; f++) { const q = camH(f); o.push(one(f, { pos: q.pos.map((x, i) => x + ROOM[i]), target: q.target.map((x, i) => x + ROOM[i]), fov: q.fov }, f === W.hook.start)); }
  for (let f = CUT + 1; f <= TO; f++) o.push(one(f, path48().pose(f), f === CUT + 1));
  return o;
};
export const ST = {
  id: "hook", origin: O, from: FROM, to: TO, light: LIGHT, lightGain: (f) => (f > CUT ? 2 : 0.12),
  shots: () => shotsAll().filter((s) => s.a < W.depart.start),
  Scene: ({ f }) => f >= FROM && f <= TO ? (
    <group>
      <ReqRedraw /><DuskSky />
      <group visible={f <= CUT + 1} position={ROOM}><Room f={f} /><Tower f={Math.max(0, f)} /></group>
      <group visible={f >= CUT - 1}><Hall f={f} /></group>
    </group>) : null,
  // the wood under the tower creaking with each swing, the card turning on its ribbon, the crash from the release to the cut, the ticket in the air
  sfx: () => { const { nine, R, cut } = T(); return [{ ...cueAt("h48_creak", 0, R, 1), fade: 6 }, cueAt("ov_paper_flutter", nine - 12, 16, 0.14), { ...cueAt("h48_crash", R + 6, cut - R - 5, 1), fade: 6 }, { ...cueAt("ov_paper_flutter", R + 24, 16, 0.16), fade: 5 }]; },
};
