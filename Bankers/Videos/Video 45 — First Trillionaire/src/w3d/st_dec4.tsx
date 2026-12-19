// @ts-nocheck
// ★ V45 STORY REBUILD station DEC4 (builder D) — "Then, on December 4, both stocks fell on the same day, and more than $36 billion of his
//   fortune disappeared."
//   Hard cut to the tear-off calendar (THURSDAY DECEMBER 3 at rest); one leaf turns over the rings and FRIDAY / DECEMBER / 4 / 2026 is down
//   1 f after "December 4,". Hard cut on "both" to the right monitor: SPACEX $131.54 ABOUT −5% turns red on "both", TESLA $410.59 ABOUT −3%
//   on "stocks"; a glide to the left monitor, where the line draws on to DEC 4 and the one-day window slides up on "and": DECEMBER 4, 2026 /
//   MORE THAN / $36 BILLION (ON "$36 billion") / LOST IN ONE DAY / FORBES. "of his fortune disappeared." — a slow push; settled for the cut.
import { station46 } from "./d46_station";
import { shotsDec4 } from "./d46_cam";
import { T46 } from "./d46_lay";
import { cueAt } from "../bnx/SfxLayer";
const sfx = () => { const t = T46(); return [{ ...cueAt("ov_paper_unfold", t.flipDec[0], t.flipDec[1] - t.flipDec[0] + 4, 0.22), fade: 5 }]; };
export const ST = station46("dec4", shotsDec4, sfx);
