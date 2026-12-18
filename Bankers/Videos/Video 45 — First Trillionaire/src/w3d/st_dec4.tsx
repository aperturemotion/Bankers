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
  // ★ upgrade: the creep carries on (out and right, never in) while both needles fall; then ONE glide right onto the day candle, there
  // and settled before "$36 billion"; then only a slow creep in on the candle to the cut.
  fall: { pos: [0.08, 1.2, 3.14], target: [0.03, 1.072, 0] },
  candle: { pos: [CANDLE[0] + 0.035, 1.165, 1.57], target: [CANDLE[0], 0.962, 0.05] },
  close: { pos: [CANDLE[0] + 0.024, 1.135, 1.41], target: [CANDLE[0], 0.962, 0.05] },
};
/** the frame the $36 BILLION plate first knocks against the pedestal */
export const IMPACT36 = () => TM.PLATE36() + TM.FALL36();
const shots = () => {
  const t = TM.T();
  return [
    // "On December 4, both stocks fell," — the calendar's last page, the two dials falling, the day-change tiles (no cut from `swings`)
    { a: t.dS - 6, b: t.fell - 6, pos: toW(POSE4.fall.pos), target: toW(POSE4.fall.target), fov: 34 },
    // "and he lost more than" — one glide right along the desk onto the day candle and its plate: ARRIVED before "$36 billion"
    { a: t.fell + 6, b: t.b36 - 5, raw: true, pos: toW(POSE4.candle.pos), target: toW(POSE4.candle.target), fov: 34 },   // raw: kept exactly as eased (the film's Gaussian would start it under "fell," and land it late)
    // "$36 billion in a single day." — settled on the candle and the plate, creeping in to the cut (and 8 f past it)
    { a: t.b36 - 10, b: t.end + 36, pos: toW(POSE4.close.pos), target: toW(POSE4.close.target), fov: 34 },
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
    { s: "d41_sandhiss", at: b0, dur: b1 - b0 + 3, fadeIn: 6, fade: 8, vol: 0.3 },
  ];
};
export const ST = {
  id: "dec4", origin: O45D, from: WIN().dec4.start - 8, to: WIN().dec4.end + 8,
  light: LIGHT45D,
  lightGain: () => 0,          // st_swings carries the room's light for both windows
  shots, Scene: () => null, sfx,
};
