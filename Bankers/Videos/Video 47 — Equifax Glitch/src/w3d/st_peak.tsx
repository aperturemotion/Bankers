// @ts-nocheck
// ★ V45 v5 station PEAK (builder D, 613–868) — "Four days later, the stock hit its all-time high, and Forbes had him at $1.45 trillion.
//   That was the top. Then the shares started falling."  The corner office at night, the man from behind at the walnut desk: the tear-off
//   calendar's leaves fall FRIDAY JUNE 12 → TUESDAY JUNE 16 on "Four days later,"; the left monitor's NET WORTH line climbs JUN 12 → JUN 16
//   on "hit its all-time high,"; PEAK $1.45 TRILLION / FORBES, JUNE 16 rolls in on "$1.45 trillion."; a slow push to the peak point on "That
//   was the top."; the line turns down by "falling."; the camera ends down on the phone by his right hand (the transition into POST).
import { station46 } from "./d46_station";
import { shotsPeak } from "./d46_cam";
import { T46 } from "./d46_lay";
const sfx = () => { const t = T46(); return [{ s: "ov_paper_flutter", at: t.flipsJun[0][0] + 4, dur: 28, vol: 0.2 }]; };   // the leaves turning over the rings
export const ST = station46("peak", shotsPeak, sfx);
