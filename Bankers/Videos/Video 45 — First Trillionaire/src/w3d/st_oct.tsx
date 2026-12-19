// @ts-nocheck
// ★ V45 v5, builder W — OCT (1428–1563): "In October, the shares climbed back, and for three days, he was a trillionaire again."
//   A small sunlit office on an autumn morning (w46_oct): the low sun rakes in through the sash window on the left, the autumn wood
//   outside, dust turning in the beam; on the plaster wall the paper wall calendar, OCTOBER 2026, hangs on its nail over a light-oak
//   sideboard with a TV on it (SPACEX / NASDAQ: SPCX on screen).
//   · cut in (start + 1) on the corner: the window and the calendar, a slow drift;
//   · "climbed" (1466): the camera glides in to the calendar until it fills the frame;
//   · "three" (1503): a blue marker loop is drawn round 5; "days," (1513): round 6, then 7 — the three days, Mon–Wed, Oct 5–7;
//   · "trillionaire" (1539): the TV's lower card rolls up (6 f): ABOVE / $1 TRILLION / OCTOBER 5–7, 2026 / BLOOMBERG — the camera has eased
//     down to hold the circled week and the screen together; a slow push to the end.
import React from "react";
import { WIN as WINS, wAt } from "./windows";
import { clamp01 } from "./kit";
import { OctRoom, SUN_DIR, CALP } from "./w46_oct";
import { TV } from "./w46_octtex";

export const O_OCT = [3200, 0, 0];
const Wo = (p) => [p[0] + O_OCT[0], p[1] + O_OCT[1], p[2] + O_OCT[2]];
export const T = () => {
  const w = WINS().oct, s0 = w.start;
  const climbed = wAt("climbed", s0), three = wAt("three", climbed), days = wAt("days,", three), trill = wAt("trillionaire", days), again = wAt("again.", trill);
  return { s0, end: w.end, climbed, three, days, trill, again };
};
// the marker loops: 5 drawn over 9 f from "three"; 6 and 7 over 7 f each from "days,"
export const circlesAt = (f) => { const t = T(); return [[5, clamp01((f - t.three) / 9)], [6, clamp01((f - t.days) / 7)], [7, clamp01((f - t.days - 6) / 7)]]; };
// the TV card: step 1 on the word's own frame, whole 5 f later
export const tvKAt = (f) => { const t = T(); return Math.max(0, Math.min(TV.steps, Math.floor(f - t.trill) + 1)); };

const Scene = ({ f }) => <OctRoom f={f} circles={circlesAt(f)} tvK={tvKAt(f)} />;
const cx = CALP.x;
const shots = () => {
  const t = T();
  return [
    // the cut in: the corner — the window's autumn light and the calendar on the wall
    { a: t.s0, b: t.s0, cut: true, pos: Wo([0.75, 1.45, 3.7]), target: Wo([-1.75, 1.62, 1.05]), fov: 46 },
    { a: t.s0 + 1, b: t.climbed - 6, pos: Wo([0.62, 1.46, 3.45]), target: Wo([-1.62, 1.62, 0.9]), fov: 46 },
    // "climbed": glide in to the calendar
    { a: t.climbed - 10, b: t.three - 4, pos: Wo([cx + 0.16, 1.68, 1.5]), target: Wo([cx, 1.66, 0]), fov: 36 },
    // the circles are drawn; ease down to the circled week and the TV for "trillionaire"
    { a: t.days + 2, b: t.trill - 2, pos: Wo([cx + 0.24, 1.42, 2.4]), target: Wo([cx, 1.27, 0]), fov: 38 },
    { a: t.trill - 2, b: t.end + 14, pos: Wo([cx + 0.2, 1.42, 2.24]), target: Wo([cx, 1.27, 0]), fov: 38 },
  ];
};
const sfx = () => [];
const w0 = WINS().oct;
const KEY = SUN_DIR.clone().multiplyScalar(-8).toArray();
export const ST = { id: "oct", origin: O_OCT, from: w0.start - 8, to: w0.end + 8,
  light: { target: [cx, 1.0, 0.6], shadowBox: 3.6, keyI: 3.4, keyColor: "#FFE2B4", fillI: 0.75, rimI: 0.2, key: KEY }, shots, Scene, sfx };
