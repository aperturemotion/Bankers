// @ts-nocheck
// ★ V45 REBUILD station SLIDE (builder D, 573–802) — "Then SpaceX shares fell. He called himself a former trillionaire. By July 27, he was
//   below $700 billion." Cut to a closer angle on the chart: the line falls to JUN 25 under the $1 TRILLION line (S, by "fell." 617).
//   "He called himself" — the camera glides down to the phone lying face up: it wakes with a buzz against the desk and shows the post
//   "(Former) Trillionaire" with JUL 24, 2026 (S; lands on "former" 665). Hard cut on "By" back to the chart: the line reaches JUL 27 and
//   BELOW $700 BILLION / FORBES, JULY 27 lands on "$700 billion." (763). Settled for the cut out at 802.
import { station46 } from "./d46_station";
import { shotsSlide } from "./d46_cam";
import { T46 } from "./d46_lay";
const sfx = () => { const t = T46(); return [{ s: "d46_buzz", at: t.former - 3, dur: 20, vol: 0.3 }]; };   // the phone buzzing against the walnut as it wakes
export const ST = station46("slide", shotsSlide, sfx);
