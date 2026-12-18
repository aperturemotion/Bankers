// @ts-nocheck
// ★ V45 builder D — `dec4` (1022–1202): "On December 4, both stocks fell, and he lost more than $36 billion in a single day."
//   The SAME room as `swings`, drawn by st_swings.tsx (its Scene runs to dec4.end + 8): this station's Scene is empty — it contributes
//   only its shots (the camera glides straight on, NO cut), its sounds and an identical light at gain 0.
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { CANDLE } from "./d45_parts";
import { toW, O45D, LIGHT45D } from "./st_swings";
import * as TM from "./d45_time";

export const POSE4 = {
  fall: { pos: [-0.07, 1.37, 2.82], target: [-0.07, 1.05, 0.15] },
  candle: { pos: [CANDLE[0] + 0.035, 1.155, 1.6], target: [CANDLE[0], 0.965, 0.05] },
  close: { pos: [CANDLE[0] + 0.024, 1.125, 1.4], target: [CANDLE[0], 0.965, 0.05] },
};
/** the frame the $36 BILLION plate first knocks against the pedestal */
export const IMPACT36 = () => TM.PLATE36() + TM.FALL36();
const shots = () => {
  const t = TM.T();
  return [
    // "On December 4, both stocks" — the push carries on, lower: the calendar's last page, the two dials under it (no cut from `swings`)
    { a: t.dS + 2, b: t.both - 2, pos: toW(POSE4.fall.pos), target: toW(POSE4.fall.target), fov: 34 },
    // "and he lost more than" — one glide right along the desk and in, onto the day candle and its plate
    { a: t.fell + 9, b: t.b36 + 3, pos: toW(POSE4.candle.pos), target: toW(POSE4.candle.target), fov: 34 },
    // "$36 billion in a single day." — settled on the candle and the plate, still easing in to the cut (and 8 f past it)
    { a: t.b36 + 2, b: t.end + 36, pos: toW(POSE4.close.pos), target: toW(POSE4.close.target), fov: 34 },
  ];
};
const sfx = () => {
  const t = TM.T(), F = TM.FLIPS(), [b0, b1] = TM.BURN();
  return [
    // the thumb riffle through the weeks to DEC 4
    cueAt("ov_paper_flutter", F[TM.I_DEC4 - 6], 22, 0.24),
    // both needles land low, the platforms dip
    cueAt("thud", TM.FALL()[1] - 2, 12, 0.24),
    // MORE THAN $36 BILLION knocks home against the pedestal
    cueAt("thud", IMPACT36(), 14, 0.36),
    // the day burning down in one go (a soft hiss under the flame, as long as the burn)
    { s: "d41_sandhiss", at: b0, dur: b1 - b0 + 3, fadeIn: 6, fade: 8, vol: 0.2 },
  ];
};
export const ST = {
  id: "dec4", origin: O45D, from: WIN().dec4.start - 8, to: WIN().dec4.end + 8,
  light: LIGHT45D,
  lightGain: () => 0,          // st_swings carries the room's light for both windows
  shots, Scene: () => null, sfx,
};
