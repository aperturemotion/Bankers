// @ts-nocheck
// ★ V45 STORY REBUILD station SLIDE (builder D) — "Then the shares started falling. On July twenty-fourth, he posted two words: Former
//   Trillionaire. Three days later, he was below $700 billion."
//   Hard cut to the chart: the line falls from the JUNE 16 peak to JUN 25, under the $1 TRILLION gridline by "falling." Hard cut on "On"
//   to THE MAN FROM BEHIND (the Bankers cast's `banker`, seated, both hands resting on the blotter, his phone lying face up beside his
//   right hand; the camera high behind his right shoulder — the back of his head, never his face). The phone wakes on "twenty-fourth,"
//   with JUL 24, 2026 (a short buzz against the blotter); the post card comes up on "posted"; the camera pushes over his shoulder down
//   onto the phone: "(Former) Trillionaire" fills the frame by "Former". Hard cut on "Three" back to the chart: the line reaches JUL 27
//   and BELOW $700 BILLION / FORBES, JULY 27 rolls in on "$700 billion." Settled for the cut out.
import { station46 } from "./d46_station";
import { shotsSlide } from "./d46_cam";
import { T46 } from "./d46_lay";
const sfx = () => { const t = T46(); return [{ s: "d46_buzz", at: t.jul24, dur: 20, vol: 0.25 }]; };   // the phone buzzing against the blotter as it wakes
export const ST = station46("slide", shotsSlide, sfx);
