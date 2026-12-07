// @ts-nocheck
// ★ REV 13 (2026-12-05, feedback note 9: "text scenes cut away too early … must finish animating and stay readable before the cut …
//   at least 1.5–2 seconds once the text has fully landed"). A short pause is inserted into the voiceover BEFORE word k (in the gap
//   between word k−1 and word k) so the text layout that ends on word k holds ≥ 45 f (1.5 s) after its last element lands.
//   HOLD[k] = frames of silence; public/vo_r13.wav is vo_trimmed.wav with those pauses (scratchpad/vo_holds.py).
import { WORDS } from "./take";
export const HOLD = { 9: 15, 11: 24, 15: 18, 18: 19, 23: 21, 31: 20, 36: 13, 45: 3, 50: 20, 58: 25, 61: 30, 65: 27, 73: 26, 78: 23, 86: 22, 92: 6, 105: 19, 109: 29, 118: 26, 126: 24, 131: 26, 134: 27, 139: 32, 146: 23, 156: 10 };
const CUM = WORDS.map((_, i) => Object.entries(HOLD).reduce((a, [k, v]) => a + (Number(k) <= i ? v : 0), 0));
/** the word's onset frame on the new (held) timeline */
export const wh = (i) => WORDS[i][1] + CUM[i];
export const TOTAL_HOLD = Object.values(HOLD).reduce((a, b) => a + b, 0);
