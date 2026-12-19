// @ts-nocheck
// ★ V45 REBUILD station DEC4 (builder D, 1022–1202) — "On December 4, both stocks fell, and he lost more than $36 billion in a single day."
//   Hard cut to the calendar (THURSDAY DECEMBER 3 at rest on the cut); one leaf turns over the rings and FRIDAY / DECEMBER / 4 / 2026 is
//   down on "December 4," (+1). Hard cut on "both" to the right monitor: SPACEX $131.54 ABOUT −5% turns red on "both" (1062), TESLA
//   $410.59 ABOUT −3% on "stocks" (1069) (S); a glide to the left monitor: DECEMBER 4, 2026 / MORE THAN $36 BILLION / LOST IN ONE DAY
//   (FORBES) lands on "$36 billion" (1126). Settled for the cut out at 1202.
import { station46 } from "./d46_station";
import { shotsDec4 } from "./d46_cam";
import { T46 } from "./d46_lay";
import { cueAt } from "../bnx/SfxLayer";
const sfx = () => { const t = T46(); return [{ ...cueAt("ov_paper_unfold", t.flipDec[0], t.flipDec[1] - t.flipDec[0] + 4, 0.22), fade: 5 }]; };
export const ST = station46("dec4", shotsDec4, sfx);
