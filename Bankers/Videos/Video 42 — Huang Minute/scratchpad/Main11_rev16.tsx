// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15), REV 11 (Timur, 2026-12-05; CLAUDE.md editorial I.12):
// "copy the style exactly … mostly only really text and real assets on the screen … the transitions … Any flashes, any camera flashes,
// any white noise … copy that to a T … the fonts … the inverted effects"; colour = the Bankers blue + lighter/darker blues + red; the
// watermark and the BANKER$ close kept; then "artistic vision … find different images that are related to the image … Different blurs,
// different motion effects … fast-paced". Built on r11.tsx (one picture track of real clips/photos/art or a flat card, a type track that
// holds while the pictures cut under it, an FX track of word-synced reference effects). Every frame keyed to a word onset (take.ts).
// Figures only from FACTCHECK.md; every file in SOURCES.md (CC BY authors in the post caption).
import React from "react";
import { Film11, Cap, Line, Big, Slam, Num, Typed, ClipWord, Inset, CutOut, Float, K, flick, settle, Rise } from "./r11";
import { SLAM } from "../bnx/fonts";
import { WORDS } from "./take";
// rev 16 (2026-12-05, Timur: "let's go back to the old style" after rev 15): the rev 14 film again, on the voice AS RECORDED —
// rule I.17 "never cut pauses into the voiceover" stands, so the onsets are the take's own (no HOLD), and the voice is vo_trimmed.wav.
const w = (i) => WORDS[i][1];
import { M } from "./media";

// ── THE PICTURE TRACK ─────────────────────────────────────────────────────────────────────────────
const SH = [];
const CARDS = ["blue", "navy", "deep", "light", "white", "red", "black"];
const at = (from, k, p = {}) => {
  if (!M[k] && !CARDS.includes(k) && !k.startsWith("art_")) throw new Error("Main11: unknown media key " + k); // a typo must not turn into a held card
  SH.push(!M[k] && !CARDS.includes(k) ? null : { from, ...(M[k] ? { k } : { card: k }), enter: "cut", ...p });
};
/** An artistic montage (R4 29.5–36.5 s): rhyming real images, 2–5 f each, each with its own treatment; a missing file is skipped (its
 *  frames go to the previous link). items: [key, frames, look, extra?]. Returns the frame after the last link. */
// ★ REV 14 (Timur, 2026-12-05: "There's too much flashing and different scenes in the video … it shouldn't be that fast … a little bit
// slower"): the rapid image chains are OFF — the shot before a chain simply keeps playing. mont() is kept as a no-op so the chains stay
// readable as history.
const MONT_ON = false;
const mont = (from, items) => {
  if (!MONT_ON) return from;
  let t = from;
  for (const [k, d, look, extra] of items) {
    if (M[k]) SH.push({ from: t, k, look, enter: "cut", push: [1.06, 1.16], ...(extra ?? {}) });
    t += d;
  }
  return t;
};

// ★ REV 12 (Timur, 2026-12-05: "go ahead with all of them" — the 8-point overview against the references; CLAUDE.md editorial I.14):
// (1) the hook's claim on screen from frame 0 (R1 "$600 / [bill] / BILLION"); (2) no picture held > ~1 s under a figure — 2–3 cuts under
// the held type; (3) every type card carries a real picture; (4) no money footage as wallpaper; (5) everything in the blues, no €5 note;
// (6) ONE caption style over footage (caps) + lowercase builds on cards; (7) the name giant over B/W cuts of him; (8) R2/R5 floating prints.

// ★ REV 13 (2026-12-05, the 9-point feedback; CLAUDE.md editorial I.15): no black frames, no sliding wipes (whip/drop → an 8-f cross-fade
// "fade"), no negative looks except the two deliberate strobes (FELL, LOSE) — thrneg → thr, neg → bw, cyan → blue; the cards are navy, never
// black; the grow is slow and smooth; every text layout holds ≥ 1.5 s after it lands (holds.ts).
// HOOK — "In November, one man lost about a million dollars. Every minute. For thirty days straight."
at(0, "rf_dark", { start: 64, look: "glow", push: [1.22, 1.04], focus: [52, 50] }); // the RTX card in its sweeping light (rev 13: lit from frame 0, not black)
at(w(2), "art_eye_macro", { look: "bw", enter: "fade", push: [1.12, 1.32] }); // "one man" — an eye, no face yet
at(w(4), "rf_install", { start: 0, look: "red", enter: "cut", push: [1.08, 1.16] }); // "lost"
at(w(5), "q_sled", { start: 40, look: "cool", enter: "fade", push: [1.06, 1.14] }); // "about a million"
at(w(8), "rf_peg", { start: 10, look: "cool", enter: "cut", push: [1.12, 1.2] }); // "dollars."
// "Every minute." — the TIME chain
mont(w(9), [
  ["art_time_clockblack", 4, "thr"],
  ["art_time_movement", 3, "blue"],
  ["art_time_sandglass", 3, "clean"],
  ["art_time_clockmacro", 3, "bluedeep"], // rev 13: a white dial read as a flash between dark links
  ["art_time_dial", 4, "glow"],
  ["art_time_melencolia", 3, "blue"],
]);
at(w(9) + 20, "rtx_line", { start: 20, look: "cool", enter: "punch", // rev 13: after the 20-f time chain (the pause moved w10 inside it)
  push: [1.05, 1.12] });
// "For thirty days straight."
at(w(11), "rtx_front", { start: 10, look: "cool", enter: "fade", push: [1.08, 1.16] });
at(w(13), "q_super", { start: 30, look: "blue", enter: "cut", push: [1.05, 1.12] });
at(w(14), "white"); // STRAIGHT. — R3's slab word with real footage inside, on white

// "That's Jensen Huang, the man who runs Nvidia, the company behind the chips that power AI."
at(w(15), "p_chairA", { look: "bw", enter: "grow", push: [1.04, 1.1], focus: [50, 35] }); // rev 13: the slow 30-f grow from a print on white
at(w(17) + 10, "p_portrait", { look: "bw", enter: "fade", push: [1.06, 1.12], focus: [50, 28] }); // one B/W cut under the held name, after the grow has finished
at(w(18), "hq_endeavor", { look: "cool", enter: "cut", push: [1.06, 1.14] });
at(w(22), "nv_wall", { look: "blue", enter: "punch", push: [1.04, 1.1] });
at(w(23), "rtx_die", { start: 0, look: "cool", enter: "cut", push: [1.05, 1.15] });
at(w(25), "v_chip", { start: 20, look: "clean", enter: "fade", push: [1.05, 1.12] });
at(w(27), "q_board", { start: 10, look: "cool", enter: "cut", push: [1.06, 1.14] });
// "that power" — the POWER/AI chain
mont(w(28), [
  ["art_power_lightning", 3, "blue"],
  ["art_power_adam", 4, "thr"],
  ["art_power_neurons", 3, "bw"],
  ["art_power_gpudie", 3, "blue"],
  ["art_power_galvani", 3, "blue"],
]);
at(w(30), "blue"); // "AI." on the Bankers-blue card

// "On the thirtieth of October, his fortune was about one hundred seventy-seven billion dollars."
at(w(31), "white"); // typed on white, a framed clip under it (the same card as Dec 1 / Forbes)
at(w(36), "p_lecture", { look: "clean", enter: "blur", push: [1.04, 1.1], focus: [50, 35] });
at(w(40), "rtx_hero", { start: 0, look: "blue", enter: "cut", push: [1.06, 1.14] });
at(w(43), "rf_slant", { start: 20, look: "cool", enter: "cut", push: [1.05, 1.12] });

// "By the first of December, Forbes had him at one hundred thirty-three billion." — ONE white card family (rev 13, note 8): the Dec 1
// card and the Forbes card share the ground (white), the clip frame (880 × 496 at y 960) and the type positions.
at(w(45), "white");
// "That's forty-four billion gone in one month."
at(w(58), "q_sled", { start: 10, look: "cool", enter: "fade", push: [1.08, 1.16] });
at(w(60), "rf_install", { start: 40, look: "bw", enter: "cut", push: [1.06, 1.14] });
at(w(61), "navy"); // GONE — footage inside the letters, on navy (rev 13: no black card, no negative/black triplet)

// "About one and a half billion a day. About sixty-one million an hour."
at(w(65), "dc_aisle", { look: "cool", enter: "fade", push: [1.04, 1.12] });
at(w(70), "rf_peg", { start: 60, look: "bw", enter: "cut", push: [1.06, 1.12] });
at(w(73), "q_super", { start: 60, look: "blue", enter: "fade", push: [1.06, 1.16] });
at(w(76), "art_time_hourglass", { look: "bluedeep", enter: "cut", push: [1.0, 1.12] });

// "Nvidia's shares fell about twenty-five percent in November, their worst month since twenty twenty-two."
at(w(78), "nyse_floor", { look: "cool", enter: "blur", push: [1.04, 1.12], focus: [50, 40] });
mont(w(80), [
  ["art_fall_icarus2", 4, "clean"],
  ["art_fall_phaeton", 3, "thr"],
  ["art_fall_crash1929", 4, "bw"],
  ["art_fall_ixion", 3, "bw"],
  ["art_fall_giants", 3, "thrblue"],
]);
at(w(82), "nyse_bw", { look: "thrblue", enter: "cut", push: [1.04, 1.14] });
at(w(84), "q_riser", { start: 10, look: "cool", enter: "fade", push: [1.05, 1.12] });
at(w(86), "white"); // WORST — the 1870s stock ticker on the white card

// "The whole company lost around one point two six trillion dollars in value."
at(w(92), "hq_aerial", { look: "cool", enter: "fade", push: [1.04, 1.12] });
at(w(95), "qct_rack", { start: 10, look: "red", enter: "cut", push: [1.06, 1.14] });
at(w(97), "hq_sign", { look: "blue", enter: "punch", push: [1.22, 1.32], focus: [48, 30] }); // rev 11d: eye logo centred under the number
at(w(101), "p_ces", { look: "clean", enter: "cut", push: [1.06, 1.14], focus: [50, 50] });
at(w(103), "rf_cable", { start: 10, look: "cool", enter: "cut", push: [1.32, 1.4], focus: [50, 88] }); // rev 13: the GEFORCE lettering pushed out of the top, clear of the caption

// "And here's the thing. That money was never sitting in a bank account."
at(w(105), "navy"); // the sentence + a framed lens aperture (rev 13: navy, not black)
at(w(109), "b_stack", { start: 20, look: "bw", enter: "cut", push: [1.05, 1.12] });
// rev 14: NEVER lands over the bills (no blue card between), then the vault holds — the money chain is off
mont(w(113), [
  ["art_money_goldpour", 5, "clean"],
  ["art_money_banknote", 4, "thr"],
  ["art_money_goldbars", 4, "glow"],
  ["art_money_deposit", 4, "blue"],
  ["art_money_coin", 3, "bw"],
  ["art_money_vault", 40, "bw", { push: [1.02, 1.14] }],
]);
at(w(113), "art_money_vault", { look: "bw", enter: "fade", push: [1.02, 1.14] }); // rev 14: "sitting in a bank account" — the vault, held

// "He still holds almost all of his shares. The shares didn't go anywhere. Their price did."
at(w(118), "p_talkA", { look: "clean", enter: "blur", push: [1.04, 1.1], focus: [50, 35] });
at(w(121), "p_gesture", { look: "clean", enter: "cut", push: [1.05, 1.12], focus: [50, 32] });
at(w(123), "p_chairB", { look: "clean", enter: "fade", push: [1.05, 1.12], focus: [50, 35] });
at(w(126), "q_mgx", { start: 10, look: "cool", dim: 0.4, enter: "cut", push: [1.05, 1.12] }); // + four floating prints (R2/R5)
at(w(131), "rf_hands", { start: 10, look: "cool", enter: "cut", push: [1.05, 1.12] });
at(w(133), "navy"); // DID.

// "He fell out of Forbes' top ten richest people in the world."
at(w(134), "white"); // rev 13: the same white clip card as Oct 30 / Dec 1 / Forbes
// TOP 10 on the same white ground; the world lands as a print on "world." (rev 13: no 9-f cut to a new picture mid-line)

// "And he's still worth about one hundred thirty-three billion dollars."
at(w(146), "p_gesture2", { look: "clean", enter: "fade", push: [1.04, 1.1], focus: [50, 35] });
at(w(151), "rf_bench", { start: 10, look: "blue", enter: "punch", push: [1.06, 1.14] });
at(w(153), "rtx_hero", { start: 40, look: "blue", enter: "cut", push: [1.05, 1.12] });
at(w(154), "q_sign", { start: 20, look: "blue", dim: 0.35, enter: "cut", push: [1.05, 1.12] });

// "So did he actually lose anything?"
at(w(156), "p_seated", { look: "clean", dim: 0.15, enter: "cut", push: [1.04, 1.12], focus: [50, 35] });
at(w(159), "p_gesture", { look: "bw", enter: "cut", push: [1.1, 1.16], focus: [50, 30] });
mont(w(160), [
  ["art_eye_macro3", 3, "bw"],
  ["art_eye_section", 3, "red"],
  ["art_eye_engraving", 2, "thr"],
  ["art_eye_eclipse", 3, "blue"],
]);
at(w(161), "art_eye_blackhole", { look: "blue", enter: "punch", push: [1.0, 1.24] }); // "anything?" — the black hole, in the Bankers blues

export const CLOSE_AT = w(161) + 52; // rev 13: ANYTHING? holds 1.7 s before the close
export const TOTAL = CLOSE_AT + 90;
// ★ REV 14: fewer, longer scenes and smooth changes. A footage shot shorter than MIN_SHOT is dropped (the one before it plays on), unless
// it is the slow grow or the shot after a card (a card's ground carries type; the picture after it must arrive); every change is a 14-f
// cross-fade (FADE_F) — no hard cut, no punch, no blur entrance. The grow stays (it is already a slow, smooth move).
const MIN_SHOT = 45;
const merged = (() => {
  let a = SH.filter(Boolean).sort((x, y) => x.from - y.from);
  for (let pass = 0; pass < 6; pass++) {
    const out = [];
    for (let i = 0; i < a.length; i++) {
      const s = a[i], next = a[i + 1], prev = out[out.length - 1];
      const len = (next ? next.from : TOTAL) - s.from;
      const droppable = !s.card && s.enter !== "grow" && prev && !prev.card && len < MIN_SHOT;
      // a short shot right after a card hands its start to the footage after it (that shot arrives earlier and plays longer)
      const handOn = !s.card && s.enter !== "grow" && prev && prev.card && next && !next.card && next.enter !== "grow" && len < MIN_SHOT;
      if (handOn) { a[i + 1] = { ...next, from: s.from }; continue; }
      if (!droppable) out.push(s);
    }
    if (out.length === a.length) break;
    a = out;
  }
  return a;
})();
const SHOTS = merged
  .map((s, i, arr) => ({ ...s, enter: s.enter === "grow" ? "grow" : i === 0 ? "cut" : "fade", to: i + 1 < arr.length ? arr[i + 1].from : TOTAL }))
  .filter((s, i, arr) => !(i > 0 && s.card && arr[i - 1].card === s.card)); // the same card twice in a row is one card

// ── THE TYPE TRACK (holds still while the pictures cut under it) ──────────────────────────────────
// rev 12: over FOOTAGE every caption is the R3/R5 small bold caps (Cap, or the big Num/Slam figures); the lowercase Inter Tight builds
// live on the CARDS (typed lines, sentences around a framed clip) plus the one designed mixed-scale line ("the shares didn't go ANYWHERE").
const T = [];
const tx = (from, to, draw, opt = {}) => T.push({ from, to, draw, ...opt }); // rev 14 opt: carry (hands its words to the next layout: no fade-out), noIn (has its own entrance)
const cap = (from, to, text, p = {}) => tx(from, to, () => <Cap text={text} {...p} />);
const capw = (from, to, words, p = {}) => tx(from, to, (lf) => <Cap text={words.filter(([, a]) => lf >= a - from).map(([t]) => t).join(" ")} {...p} />); // grows word by word
const ink = K.ink;

// ★ REV 13 (feedback note 9): TEXT LAYOUTS THAT HOLD. A sentence's words build into ONE layout that stays until the sentence (or its
// clause) is over, and every layout holds ≥ 45 f after its last element lands — the pauses in holds.ts make the room. A layout that a
// sentence continues into carries the earlier words with it (e.g. "for thirty days" above STRAIGHT.), so no text flashes by.
/** cumulative caption: [word, frame] pairs, each word shown from its frame — the line only grows, never swaps mid-clause */
const grow = (words, lf, from) => words.filter(([, a]) => lf >= a - from).map(([t]) => t).join(" ");
const capg = (from, to, words, p = {}, opt = {}) => tx(from, to, (lf) => <Cap text={grow(words, lf, from)} {...p} />, opt);
// the card family (rev 13, note 8): white ground, the clip at 880 × 496 centred at y 960, the first words at y 600, the last at y 1320
const CARD_CLIP = { y: 960, w: 880, h: 496 };

// HOOK: "$1" on "about", the real $100 note on "a", "MILLION" on "million" (rev 12b) — each lands IN PLACE with a subtle flicker and a
// small settle (rev 13, note 5), then holds still to the end of the sentence.
// rev 14b (Timur: "Animation needs to be smoother for the million … and especially for the $1 … never do a fade in"): "$1" and "MILLION" rise
// up out of their own line (Rise: masked, ease-out over 16 f), no flicker, no fade, no scale; the note keeps its landing.
const hookWord = (size) => ({ position: "absolute", left: 0, right: 0, top: "50%", transform: "translateY(-50%)", textAlign: "center", fontFamily: SLAM, fontSize: size, lineHeight: 1, letterSpacing: "0.01em", color: K.white, textShadow: "0 14px 60px rgba(0,0,0,0.5)" });
tx(w(5), w(9), (lf) => (
  <>
    <Rise t={lf} n={16} top={650} h={530}><div style={hookWord(440)}>$1</div></Rise>
    <CutOut k="bill" lf={lf} at={w(6) - w(5)} y={930} w={820} rot={-3} />
    <Rise t={lf - (w(7) - w(5))} n={16} top={1120} h={250}><div style={hookWord(200)}>MILLION</div></Rise>
  </>
), { noIn: true });
// two set lines (rev 13): no word left alone on a wrapped second line
capg(4, w(9), [["IN NOVEMBER,", 4], ["ONE", w(2)], ["MAN", w(3)], ["LOST", w(4)]], { y: 1340, size: 50 });
capg(w(5), w(9), [["ABOUT", w(5)], ["A", w(6)], ["MILLION", w(7)], ["DOLLARS.", w(8)]], { y: 1405, size: 50 });
capg(w(9), w(11), [["EVERY", w(9)], ["MINUTE.", w(10)]], { size: 72, y: 1300 });
capg(w(11), w(14), [["FOR", w(11)], ["THIRTY", w(12)], ["DAYS", w(13)]], { size: 60, y: 1300 }, { carry: true });
tx(w(14), w(15), (lf) => (
  <>
    <Cap text="FOR THIRTY DAYS" y={700} color={K.ink} shadow={false} size={56} />
    <ClipWord lf={lf} text="STRAIGHT." k="qct_nic" start={10} len={w(15) - w(14)} size={240} id="straight" look="blue" />
  </>
));

// the name: "THAT'S" above, JENSEN / HUANG, landing on their words, held while one B/W cut follows the grow
tx(w(15), w(18), (lf) => (
  <>
    <Cap text="THAT'S" y={980} size={60} />
    {lf >= w(16) - w(15) && <Big text="JENSEN" size={210} weight={800} y={1180} glow />}
    {lf >= w(17) - w(15) && <Big text="HUANG," size={210} weight={800} y={1390} glow />}
  </>
));
tx(w(18), w(23), (lf) => (
  <>
    <Cap text={grow([["THE", w(18)], ["MAN", w(19)], ["WHO", w(20)], ["RUNS", w(21)]], lf, w(18))} y={1130} size={56} />
    {lf >= w(22) - w(18) && <Big text="NVIDIA," size={190} weight={800} y={1300} glow />}
  </>
));
// one two-line build from "the company" to "power" (rev 13, note 9: no 1-s caption that swaps away)
tx(w(23), w(30), (lf) => (
  <>
    <Cap text={grow([["THE", w(23)], ["COMPANY", w(24)], ["BEHIND", w(25)]], lf, w(23))} y={1220} size={60} />
    {lf >= w(26) - w(23) && <Cap text={grow([["THE", w(26)], ["CHIPS", w(27)], ["THAT", w(28)], ["POWER", w(29)]], lf, w(23))} y={1310} size={72} />}
  </>
), { carry: true });
tx(w(30), w(31), () => (
  <>
    <Cap text="THE CHIPS THAT POWER" y={520} size={60} />
    <Slam text="AI." color={K.white} size={560} />
  </>
));

tx(w(31), w(36), (lf) => (
  <>
    <Typed lf={lf} text="on october 30," cpf={0.8} color={K.ink} cursor={K.blue} size={88} y={600} />
    <Inset k="qct_dimm" start={20} lf={lf} len={w(36) - w(31)} {...CARD_CLIP} look="clean" />
  </>
));
tx(w(36), w(45), (lf) => (
  <>
    <Cap text={grow([["HIS", w(36)], ["FORTUNE", w(37)], ["WAS", w(38)], ["ABOUT", w(39)]], lf, w(36))} y={470} size={60} />
    <Num lf={lf} num="$177" unit="BILLION" numAt={w(42) - w(36)} unitAt={w(43) - w(36)} y={800} size={330} />
  </>
));

tx(w(45), w(50), (lf) => (
  <>
    <Typed lf={lf} text="by december 1," cpf={0.8} color={K.ink} cursor={K.blue} size={88} y={600} />
    <Inset k="hv_a" start={45} lf={lf} len={w(50) - w(45)} {...CARD_CLIP} look="clean" />
  </>
));
tx(w(50), w(58), (lf) => (
  <>
    <Line lf={lf} words={[["forbes", 0], ["had", w(51) - w(50)], ["him", w(52) - w(50)], ["at", w(53) - w(50)]]} size={88} y={600} color={K.ink} glow={false} />
    <Inset k="sh_c" start={20} lf={lf} len={w(58) - w(50)} {...CARD_CLIP} look="clean" />
    <Num lf={lf} num="$133" unit="BILLION" numAt={w(56) - w(50)} unitAt={w(57) - w(50)} y={1330} size={200} unitSize={72} color={K.blue} unitColor={K.ink} shadow={false} />
  </>
));
tx(w(58), w(61), (lf) => (
  <>
    <Cap text="THAT'S" y={470} size={60} />
    <Num lf={lf} num="$44" unit="BILLION" numAt={w(59) - w(58)} unitAt={w(60) - w(58)} y={800} size={380} color={K.red} unitColor={K.white} />
  </>
));
tx(w(61), w(65), (lf) => (
  <>
    <ClipWord lf={lf} text="GONE" k="voa_burnt" start={40} len={w(65) - w(61)} size={460} id="gone" look="hot" />
    <Cap text={grow([["IN", w(62)], ["ONE", w(63)], ["MONTH.", w(64)]], lf, w(61))} y={1340} size={72} />
  </>
));

tx(w(65), w(73), (lf) => (
  <>
    {lf < w(66) - w(65) && <Cap text="ABOUT" y={1330} />}
    <Num lf={lf} num="$1.5" unit={lf >= w(72) - w(65) ? "BILLION A DAY" : lf >= w(71) - w(65) ? "BILLION A" : "BILLION"} numAt={w(66) - w(65)} unitAt={w(70) - w(65)} y={800} size={330} />
  </>
));
tx(w(73), w(78), (lf) => (
  <>
    {lf < w(74) - w(73) && <Cap text="ABOUT" y={1330} />}
    <Num lf={lf} num="$61" unit={lf >= w(77) - w(73) ? "MILLION AN HOUR." : lf >= w(76) - w(73) ? "MILLION AN" : "MILLION"} numAt={w(74) - w(73)} unitAt={w(75) - w(73)} y={800} size={330} />
  </>
));

tx(w(78), w(86), (lf) => (
  <>
    <Cap text={grow([["NVIDIA'S", w(78)], ["SHARES", w(79)]], lf, w(78))} y={470} size={60} />
    {lf >= w(80) - w(78) && <Slam text="FELL" color={K.red} size={340} y={780} shadow />}
    {lf >= w(82) - w(78) && <Num lf={lf} num="25%" unit={null} numAt={w(82) - w(78)} y={1150} size={300} />}
    {lf >= w(84) - w(78) && <Cap text={grow([["IN", w(84)], ["NOVEMBER,", w(85)]], lf, w(78))} y={1440} size={60} />}
  </>
));
tx(w(86), w(92), (lf) => (
  <>
    <Cap text="THEIR" y={430} color={K.ink} shadow={false} size={56} />
    <Inset k="art_fall_ticker" lf={lf} len={w(92) - w(86)} y={790} w={485} h={600} look="blue" fit="contain" push={[1.0, 1.06]} blend="multiply" />
    {lf >= w(87) - w(86) && <Slam text="WORST" color={K.blue} size={300} y={1250} />}
    {lf >= w(88) - w(86) && <Cap text={lf >= w(90) - w(86) ? "MONTH SINCE 2022" : lf >= w(89) - w(86) ? "MONTH SINCE" : "MONTH"} y={1470} color={K.ink} shadow={false} size={56} />}
  </>
));

tx(w(92), w(105), (lf) => (
  <>
    <Cap text={grow([["THE", w(92)], ["WHOLE", w(93)], ["COMPANY", w(94)], ["LOST", w(95)]], lf, w(92))} y={430} size={60} />
    <Num lf={lf} num="$1.26" unit="TRILLION" numAt={w(100) - w(92)} unitAt={w(101) - w(92)} y={800} size={300} />
    {lf >= w(103) - w(92) && <Cap text={grow([["IN", w(103)], ["VALUE.", w(104)]], lf, w(92))} y={1330} size={60} />}
  </>
));

tx(w(105), w(109), (lf) => (
  <>
    <Line lf={lf} words={[["and", 0], ["here's", w(106) - w(105)], ["the", w(107) - w(105)], ["thing.", w(108) - w(105)]]} size={100} y={560} weight={700} />
    <Inset k="art_eye_aperture2" lf={lf} len={w(109) - w(105)} y={1080} w={640} h={640} look="blue" push={[1.0, 1.1]} />
  </>
));
tx(w(109), w(118), (lf) => (
  <>
    <Cap text={grow([["THAT", w(109)], ["MONEY", w(110)], ["WAS", w(111)]], lf, w(109))} y={560} size={60} />
    {lf >= w(112) - w(109) && <Slam text="NEVER" color={K.white} size={360} y={900} shadow />}
    {lf >= w(113) - w(109) && <Cap text={grow([["SITTING", w(113)], ["IN", w(114)], ["A", w(115)], ["BANK", w(116)], ["ACCOUNT.", w(117)]], lf, w(109))} y={1260} size={64} />}
  </>
));

// rev 14: two set lines, no lone word
capg(w(118), w(126), [["HE", w(118)], ["STILL", w(119)], ["HOLDS", w(120)]], { y: 1300, size: 56 });
capg(w(121), w(126), [["ALMOST", w(121)], ["ALL", w(122)], ["OF", w(123)], ["HIS", w(124)], ["SHARES.", w(125)]], { y: 1370, size: 56 }, { noIn: false });
tx(w(126), w(131), (lf) => (
  <>
    <Float k="h100" lf={lf} at={w(127) - w(126)} x={265} y={470} w={420} h={280} rot={-6} look="cool" />
    <Float k="nyse_floor" lf={lf} at={w(128) - w(126)} x={815} y={500} w={400} h={280} rot={5} look="cool" />
    <Float k="hq_aerial" lf={lf} at={w(129) - w(126)} x={270} y={1360} w={420} h={280} rot={4} look="cool" />
    <Float k="sh_a" lf={lf} start={30} len={w(131) - w(129)} at={w(130) - w(126)} x={810} y={1330} w={420} h={236} rot={-5} look="clean" />
    <Line lf={lf} words={[["the", 0], ["shares", w(127) - w(126)], ["didn't", w(128) - w(126)], ["go", w(129) - w(126)]]} size={70} y={840} />
    {lf >= w(130) - w(126) && <Big text="anywhere." size={160} y={990} glow />}
  </>
));
capg(w(131), w(133), [["THEIR", w(131)], ["PRICE", w(132)]], { y: 1300, size: 64 }, { carry: true });
tx(w(133), w(134), () => (
  <>
    <Cap text="THEIR PRICE" y={560} size={64} />
    <Slam text="DID." color={K.red} size={460} />
  </>
));

tx(w(134), w(139), (lf) => (
  <>
    <Line lf={lf} words={[["he", 0], ["fell", w(135) - w(134)], ["out", w(136) - w(134)], ["of", w(137) - w(134)]]} size={88} y={600} color={K.ink} glow={false} />
    <Inset k="sh_g" start={30} lf={lf} len={w(139) - w(134)} {...CARD_CLIP} look="clean" />
    {lf >= w(138) - w(134) && <Big text="forbes'" size={120} weight={700} y={1320} color={K.ink} />}
  </>
));
tx(w(139), w(146), (lf) => (
  <>
    <Slam text={lf >= w(140) - w(139) ? "TOP 10" : "TOP"} color={K.blue} size={380} y={860} />
    <Float k="p_computexB" lf={lf} at={w(140) - w(139)} x={250} y={600} w={330} h={220} rot={-8} look="clean" />
    <Float k="p_computexA" lf={lf} at={w(141) - w(139)} x={870} y={1120} w={330} h={220} rot={7} look="clean" />
    {lf >= w(141) - w(139) && <Cap text={lf >= w(142) - w(139) ? "RICHEST PEOPLE" : "RICHEST"} y={1250} color={K.ink} shadow={false} size={60} track={0.1} />}
    {lf >= w(143) - w(139) && <Cap text={grow([["IN", w(143)], ["THE", w(144)], ["WORLD.", w(145)]], lf, w(139))} y={1340} color={K.ink} shadow={false} size={60} track={0.1} />}
    <Float k="art_world_bluemarble" lf={lf} at={w(145) - w(139)} x={540} y={1540} w={250} h={250} rot={-3} look="clean" />
  </>
));

tx(w(146), w(156), (lf) => (
  <>
    <Cap text={grow([["AND", w(146)], ["HE'S", w(147)], ["STILL", w(148)], ["WORTH", w(149)], ["ABOUT", w(150)]], lf, w(146))} y={470} size={60} />
    <Num lf={lf} num="$133" unit="BILLION" numAt={w(153) - w(146)} unitAt={w(154) - w(146)} y={800} size={330} />
  </>
));

tx(w(156), CLOSE_AT, (lf) => (
  <>
    <Cap text={grow([["SO", w(156)], ["DID", w(157)], ["HE", w(158)], ["ACTUALLY", w(159)]], lf, w(156))} y={520} size={64} />
    {lf >= w(160) - w(156) && <Slam text="LOSE" color={K.white} size={330} y={900} shadow />}
    {lf >= w(161) - w(156) && <Slam text="ANYTHING?" color={K.white} size={200} y={1250} shadow />}
  </>
));

// ── THE FX TRACK (the references' effects, word-synced) ───────────────────────────────────────────
// rev 12: negatives and strobes invert the PICTURE only (pinv / pstrobe) — the type keeps its own colour (no teal FELL, no cream DID.);
// the flat cards never go negative (a negative Bankers blue is orange). Only R3's GONE triplet inverts the whole frame.
// rev 13 (notes 1, 6, 7): no black frames, no negative frames, no white camera flashes, no TV noise, no shakes. The invert is kept for TWO
// deliberate moments only, both on a loss word and on the picture alone (the type keeps its colour): FELL and LOSE.
// ★ REV 14: "too much flashing" — the last two negative strobes (FELL, LOSE) and the light-leak overlays are gone too. No FX at all.
const FX = [];
const FX_OVL_ON = false;
// real film-burn / light-leak / flash overlays (screened) on section turns, when the files are in
const OVL = [
  [w(36), "ovl_leakblue", 14], // rev 13: only the soft blue light leaks stay (the film burns flashed white/orange)
  [w(146), "ovl_leakblue", 12],
];
OVL.forEach(([t, k, d]) => FX_OVL_ON && M[k] && FX.push({ at: t, kind: "ovl", k, d, op: 0.85 }));

// ── SOUND (the Bankers bed + the voice; effects on the cuts and hits, quiet) ──────────────────────
const SFX = [];
SHOTS.forEach((s) => {
  if (s.enter === "punch") SFX.push({ s: "whooshsoft", at: s.from - 4, dur: 14, fade: 5, vol: 0.26 });
  if (s.enter === "grow") SFX.push({ s: "whooshsoft", at: s.from, dur: 28, fade: 10, vol: 0.28 }); // the slow grow
});
FX.forEach((e) => {
  if (e.kind === "pstrobe") SFX.push({ s: "flick", at: e.at, dur: 8, fade: 3, vol: 0.35 });
});
[w(14), w(30), w(61), w(80), w(87), w(112), w(133), w(139)].forEach((t) => SFX.push({ s: "thud", at: t, dur: 22, fade: 8, vol: 0.42 }));
[w(5), w(6), w(7)].forEach((t) => SFX.push({ s: "ee_click_click_01", at: t, dur: 8, fade: 3, vol: 0.16 })); // the hook's three flicker landings, very quiet
[w(127), w(128), w(129), w(130), w(140), w(141), w(145)].forEach((t) => SFX.push({ s: "ee_click_click_01", at: t, dur: 8, fade: 3, vol: 0.18 })); // the prints landing
SFX.push({ s: "ee_impact_dramatic_bass_hit", at: w(61), dur: 40, fade: 12, vol: 0.45 }); // GONE
SFX.push({ s: "sub", at: w(161), dur: 40, fade: 14, vol: 0.4 }); // the black hole
SFX.push({ s: "typing", at: w(31) + 1, dur: 20, fade: 5, vol: 0.3 });
SFX.push({ s: "typing", at: w(45) + 1, dur: 20, fade: 5, vol: 0.3 });

// ── GUARDS ────────────────────────────────────────────────────────────────────────────────────────
// Timur's rev 3/4 rule: a downloaded file at most TWICE in the film, the two uses ≥ 3 s apart. Consecutive shots of one key count once;
// clips inside type components (Inset, ClipWord) are listed here.
const INNER = [
  ["bill", w(6)], // the hook's $100 note (between "$1" and "MILLION")
  ["qct_nic", w(14)], // STRAIGHT. (footage inside the letters)
  ["qct_dimm", w(31)], // on october 30, [clip]
  ["hv_a", w(45)], // by december 1, [clip]
  ["sh_c", w(50)],
  ["voa_burnt", w(61)],
  ["art_fall_ticker", w(86)], // WORST
  ["art_eye_aperture2", w(105)], // and here's the thing.
  ["h100", w(127)], // the four floating prints (R2/R5)
  ["nyse_floor", w(128)],
  ["hq_aerial", w(129)],
  ["sh_a", w(130)],
  ["sh_g", w(134)],
  ["art_world_bluemarble", w(145)], // rev 13: the world as a print on the TOP 10 card
  ["p_computexB", w(140)], // TOP 10, stuck to the letters (R4)
  ["p_computexA", w(141)],
];
(() => {
  const uses = {};
  let prev = null;
  SHOTS.forEach((s) => {
    if (s.k && s.k !== prev) (uses[s.k] ??= []).push(s.from);
    prev = s.k ?? null;
  });
  INNER.forEach(([k, t]) => (uses[k] ??= []).push(t));
  FX.filter((e) => e.kind === "ovl").forEach((e) => (uses[e.k] ??= []).push(e.at));
  for (const [k, ts0] of Object.entries(uses)) {
    const ts = [...ts0].sort((a, b) => a - b);
    if (ts.length > 2) throw new Error(`usecount: ${k} used ${ts.length}× (${ts.join(", ")})`);
    if (ts.length === 2 && ts[1] - ts[0] < 90) throw new Error(`usecount: ${k} used twice within 3 s (${ts.join(", ")})`);
    if (k.startsWith("hm_")) throw new Error(`usecount: ${k} is banned`);
  }
})();
export const USES = SHOTS.map((s) => s.k).filter(Boolean);
export const SHOTLIST = SHOTS;
export const FXLIST = FX; // (for the MP4 sweep: designed events)
export const TEXTLIST = T;

export const Main11 = ({ solo }) => (
  <Film11 shots={SHOTS} texts={T} fx={FX} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_yeat.mp3" bedVol={0.165} sfx={SFX} solo={solo} />
);
