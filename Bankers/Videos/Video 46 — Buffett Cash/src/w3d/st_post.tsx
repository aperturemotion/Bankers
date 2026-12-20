// @ts-nocheck
// ★ V45 v5 station POST (builder D, 868–1001) — "On July twenty-fourth, he posted two words: Former Trillionaire."  The same office's
//   window corner: him standing at the glass, seen from behind over his right shoulder, the phone in his right hand big in frame, the night
//   city below. The screen wakes on "twenty-fourth," (JUL 24 / 2026); the post slides up on "posted"; one slow push until "(Former) /
//   Trillionaire" fills the frame by "Former".
import { station46, LIGHT46P } from "./d46_station";
import { shotsPost } from "./d46_cam";
import { T46 } from "./d46_lay";
const sfx = () => { const t = T46(); return [{ s: "d46_buzz", at: t.jul24, dur: 14, vol: 0.2 }]; };   // the phone buzzing in his hand as it wakes
export const ST = station46("post", shotsPost, sfx, LIGHT46P);
