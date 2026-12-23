// @ts-nocheck
// ★ V48 `depart` (builder A) — the second half of the move that starts in xm_hook (which renders the whole world until this window's end + 8): out over
//   the street, into the hall, to the board. This station carries the path from its window's start (no cut), the sounds, and no light of its own.
import { WIN, wAt } from "./windows";
import { path48 } from "./a48_cam";
import { LIGHT } from "./xm_hook";
import { flipSpan } from "./a48_hall";
import { cueAt } from "../bnx/SfxLayer";
const W = WIN();
export const ST = {
  id: "depart", origin: [0, 0, 0], from: W.depart.start - 8, to: W.depart.end + 8, light: { ...LIGHT }, lightGain: () => 0,
  shots: () => path48().shots.filter((s) => s.a >= W.depart.start),
  Scene: () => null,
  sfx: () => { const s = flipSpan(), a = Math.round(s.a), b = Math.round(s.b); return [{ ...cueAt("b45_flaps", a, b - a + 2, 0.6), fade: 4 }]; },   // the cards falling, until "+29.7%" lies
};
