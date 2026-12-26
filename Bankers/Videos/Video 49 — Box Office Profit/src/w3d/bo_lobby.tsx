// @ts-nocheck
// ★ V49 build 2, builder G — LOBBY: "Now, the honest part. Other estimates put break-even far lower, between $1 billion and $1.5 billion. And the Forbes
//   figure leaves out merchandise."  We see the line the ticket sales must reach, because the voice says where it lies: a grand movie palace whose storeys
//   are the scale (4 m = $1 billion). In its middle a glass column of popcorn stands for nothing but itself: the tickets sold, $1.08B, 4.32 m high.
//   1. from the first word: BREAK-EVEN $2.5B, FORBES EST. on the upper gallery, far above the popcorn; the camera rides down in the lift.
//   2. "$1 billion and $1.5 billion": the curtain on the lower gallery's front parts and it lights up, BREAK-EVEN $1B–$1.5B, OTHER EST.; the popcorn's crown stands inside it.
//   3. "And the Forbes figure leaves out merchandise.": the lift lands, its gate slides open, the film's merch stand; MERCH / NOT COUNTED on "leaves out".
//   Out: a black cape lifted off its hanger sweeps across the lens → the penny in the dark.
//   Files: g50_lay (scale, clock, ride), g50_kit (ornament, materials, air), g50_hall, g50_corn, g50_drape (the curtains), g50_lift, g50_merch; maps by scratchpad/g50_relief.py.
import React from "react";
import { C48Redraw } from "./c48_kit";
import { Redraw, Air } from "./g50_kit";
import { O, T, rawShots } from "./g50_lay";
import { Hall } from "./g50_hall";
import { Corn } from "./g50_corn";
import { Lift } from "./g50_lift";
import { Merch } from "./g50_merch";
import { WIN } from "./windows";
const W0 = WIN().lobby;
export const ST = {
  id: "lobby", origin: O, from: W0.start - 8, to: W0.end + 8,
  light: { target: [0, 4, -1], shadowBox: 9.5, keyPos: [-7.5, 19, 9.5], keyI: 4.6, keyColor: "#FFF3DF", fillI: 0.60, rim: [7, 6, -8], rimI: 0.25 },
  shots: rawShots,
  Scene: ({ f }) => <group><C48Redraw /><Redraw /><Air on={f > W0.start && f <= W0.end} /><Hall f={f} /><Corn f={f} /><Lift f={f} /><Merch f={f} /></group>,
  sfx: () => { const t = T(), g0 = t.and + 3, g1 = t.leaves - 3; return [
    { s: "f45_lift", at: t.far - 14, dur: 44, rate: 0.75, fadeIn: 14, fade: 14, vol: 0.32 },                      // the lift sinks to the storey the voice names
    { s: "n49_pull", at: t.fig - 12, dur: 18, fade: 6, vol: 0.40 },                                              // the velvet parts on the board, then on the plate
    { s: "d46_buzz", at: t.fig - 5, dur: 16, fadeIn: 3, fade: 9, vol: 0.10 },                                     // its lamps come on (low hum, no ping)
    { s: "f45_lift", at: t.figE - 12, dur: 40, rate: 0.75, fadeIn: 10, fade: 12, vol: 0.30 },                     // down to the lobby
    { s: "f45_roll", at: g0, dur: g1 - g0, rate: 1.3, fadeIn: 3, fade: 5, vol: 0.40 },                            // the bronze gate slides apart
    { s: "chainshort", at: t.leaves - 6, dur: 26, fadeIn: 3, fade: 12, vol: 0.40 },                               // the board NOT COUNTED swings down
    { s: "n49_canvas", at: t.e - 17, dur: 17, fade: 3, vol: 0.45 },                                               // the cape is lifted off its hanger
    { s: "ee_whoosh_low_fast_whoosh", at: t.e - 13, dur: 13, rate: 1.6, fade: 4, vol: 0.38 }]; },                 // and goes across the lens
};
