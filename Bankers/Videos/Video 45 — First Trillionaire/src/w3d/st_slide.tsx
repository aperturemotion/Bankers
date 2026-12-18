// @ts-nocheck
// ★ V45 station SLIDE (builder C): "Then SpaceX shares fell. He called himself a former trillionaire. By July 27, he was below $700
//   billion." (573–802) — the SAME room and recorder as st_top, which draws them through both windows: this station has an EMPTY Scene
//   and contributes only its shots (the first is NOT a cut: the camera glides on from top's last pose), the same light (gain 0: st_top
//   carries the whole of it) and its sounds.
//   · "Then SpaceX shares fell." — the strip feeds JUN 16 → JUN 25, the line falls back under $1 TRILLION; the camera goes down with the pen.
//   · "He called himself a former trillionaire." — across to the brass stamp press: its die arm winds up, falls ON "former" (665),
//     squashes, springs back and settles; the red "(FORMER)" is left above TRILLIONAIRE on the card (POSTED JULY 24, 2026).
//   · "By July 27, he was below $700 billion." — back to the pen: the strip creeps JUL 24 → JUL 27, the pen crosses under the $700 BILLION
//     line ON 763 and trips the limit flag: BELOW $700 BILLION / JULY 27.
//   · exit: the last 20 frames push into the chart paper until the cream paper fills the frame (paper → paper at 802).
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { O, LIGHT, shotsSlide } from "./c45_cam";
import { T } from "./c45_time";

const Scene = () => null;
const sfx = () => {
  const t = T();
  return [
    { ...cueAt("ov_paper_unfold", t.then - 1, 62, 0.2), fade: 10 },                               // the strip running on as the line falls
    cueAt("thud", t.hit, 26, 0.27),                                                               // the die meets the card
    { ...cueAt("ov_chalk", t.by, t.b700 + 6 - t.by, 0.14), fade: 8 },                             // the pen creeping down to the $700 BILLION line
    cueAt("flick", t.flag2 - 1, 14, 0.4),                                                        // the limit flag meets its stop
  ];
};
export const ST = {
  id: "slide", origin: O, from: WIN().slide.start - 8, to: WIN().slide.end + 8,
  light: LIGHT, lightGain: () => 0,
  shots: shotsSlide, Scene, sfx,
};
