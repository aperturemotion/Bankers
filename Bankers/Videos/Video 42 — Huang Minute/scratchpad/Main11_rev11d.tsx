// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15), REV 11 (Timur, 2026-12-05; CLAUDE.md editorial I.12):
// "copy the style exactly … mostly only really text and real assets on the screen … the transitions … Any flashes, any camera flashes,
// any white noise … copy that to a T … the fonts … the inverted effects"; colour = the Bankers blue + lighter/darker blues + red; the
// watermark and the BANKER$ close kept; then "artistic vision … find different images that are related to the image … Different blurs,
// different motion effects … fast-paced". Built on r11.tsx (one picture track of real clips/photos/art or a flat card, a type track that
// holds while the pictures cut under it, an FX track of word-synced reference effects). Every frame keyed to a word onset (take.ts).
// Figures only from FACTCHECK.md; every file in SOURCES.md (CC BY authors in the post caption).
import React from "react";
import { Film11, Cap, Line, Big, Slam, Num, Typed, ClipWord, Inset, K } from "./r11";
import { wf as w } from "./take";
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
const mont = (from, items) => {
  let t = from;
  for (const [k, d, look, extra] of items) {
    if (M[k]) SH.push({ from: t, k, look, enter: "cut", push: [1.06, 1.16], ...(extra ?? {}) });
    t += d;
  }
  return t;
};

// HOOK — "In November, one man lost about a million dollars. Every minute. For thirty days straight."
at(0, "rf_dark", { start: 40, look: "glow", push: [1.3, 1.04], focus: [52, 50] }); // the RTX card out of the dark (the most striking shot we hold)
at(w(2), "art_eye_macro", { look: "bw", enter: "punch", push: [1.12, 1.32] }); // "one man" — an eye, no face yet
at(w(4), "fp_burn", { start: 24, look: "cool", push: [1.08, 1.16] }); // "lost" — a banknote in a flame
at(w(5), "dl_count", { start: 10, look: "blue", enter: "whip", push: [1.06, 1.14], focus: [40, 50] }); // "about a million"
at(w(8), "voa_cash", { start: 6, look: "cool", push: [1.12, 1.2], focus: [38, 50] }); // "dollars."
// "Every minute." — the TIME chain
mont(w(9), [
  ["art_time_clockblack", 4, "thr"],
  ["art_time_movement", 3, "blue"],
  ["art_time_sandglass", 3, "clean"],
  ["art_time_clockmacro", 3, "neg"],
  ["art_time_dial", 4, "glow"],
  ["art_time_melencolia", 3, "cyan"],
]);
at(w(10) + 2, "rtx_line", { start: 20, look: "cool", enter: "punch", push: [1.05, 1.12] });
// "For thirty days straight." — fast cuts on the words
at(w(11), "rtx_front", { start: 10, look: "cool", enter: "whip", dir: -1, push: [1.08, 1.16] });
at(w(13), "q_super", { start: 30, look: "blue", enter: "cut", push: [1.05, 1.12] });
at(w(14), "white"); // STRAIGHT. — R3's slam on white

// "That's Jensen Huang, the man who runs Nvidia, the company behind the chips that power AI."
at(w(15), "p_portrait", { look: "clean", enter: "grow", push: [1.04, 1.12], focus: [50, 30] });
at(w(18), "hq_endeavor", { look: "cool", enter: "cut", push: [1.06, 1.14] });
at(w(22), "nv_wall", { look: "clean", enter: "punch", push: [1.04, 1.1] });
at(w(23), "rtx_die", { start: 0, look: "cool", enter: "cut", push: [1.05, 1.15] });
at(w(25), "v_chip", { start: 20, look: "clean", enter: "whip", push: [1.05, 1.12] });
at(w(27), "q_board", { start: 10, look: "cool", enter: "cut", push: [1.06, 1.14] });
// "that power" — the POWER/AI chain
mont(w(28), [
  ["art_power_lightning", 3, "blue"],
  ["art_power_adam", 4, "thrneg"],
  ["art_power_neurons", 3, "neg"],
  ["art_power_gpudie", 3, "blue"],
  ["art_power_galvani", 3, "cyan"],
]);
at(w(30), "blue"); // "AI." on the Bankers-blue card

// "On the thirtieth of October, his fortune was about one hundred seventy-seven billion dollars."
at(w(31), "white"); // typed on white (R4)
at(w(36), "p_lecture", { look: "clean", enter: "blur", push: [1.04, 1.1], focus: [50, 35] });
at(w(40), "rtx_hero", { start: 0, look: "blue", enter: "cut", push: [1.06, 1.14] });
at(w(43), "rf_slant", { start: 20, look: "cool", enter: "cut", push: [1.05, 1.12] });

// "By the first of December, Forbes had him at one hundred thirty-three billion. That's forty-four billion gone in one month."
at(w(45), "navy"); // typed on the dark blue (R1 "The models ■")
at(w(50), "white"); // R1 "OpenAI is [clip] now": the hearing clip inline on white
at(w(54), "v_board", { start: 10, look: "blue", enter: "punch", push: [1.05, 1.12] });
at(w(58), "voa_pile", { start: 10, look: "bw", enter: "whip", push: [1.1, 1.18], focus: [40, 50] });
at(w(61), "black"); // R3: inverted frame, black frame, then the slam word with footage inside
// "in one month." — the EYE/CIRCLE chain I (eye → iris → fan → wafer → eclipse)
mont(w(62), [
  ["art_eye_engraving", 4, "thr"],
  ["art_eye_section", 3, "cyan"],
  ["art_eye_aperture", 3, "blue"],
  ["rtx_fan", 6, "cool", { start: 10 }],
  ["art_eye_silicondisc", 4, "blue"],
  ["art_eye_macro2", 3, "neg"],
  ["art_eye_sgra", 3, "clean"],
  ["art_eye_eclipse", 12, "clean", { push: [1.0, 1.1] }],
]);

// "About one and a half billion a day. About sixty-one million an hour."
at(w(65), "b_sheets", { start: 20, look: "blue", enter: "grow", push: [1.04, 1.1] });
at(w(70), "b_feed", { start: 30, look: "bw", enter: "cut", push: [1.06, 1.12] });
at(w(73), "dl_stack", { start: 6, look: "cool", enter: "whip", push: [1.08, 1.16], focus: [40, 50] });
at(w(76), "art_time_hourglass", { look: "blue", enter: "punch", push: [1.0, 1.12] }); // "an hour." — the TIME chain comes back

// "Nvidia's shares fell about twenty-five percent in November, their worst month since twenty twenty-two."
at(w(78), "nyse_floor", { look: "cool", enter: "blur", push: [1.04, 1.12], focus: [50, 40] });
mont(w(80), [
  ["art_fall_icarus2", 4, "clean"],
  ["art_fall_phaeton", 3, "thr"],
  ["art_fall_crash1929", 4, "bw"],
  ["art_fall_ixion", 3, "neg"],
  ["art_fall_giants", 3, "thrblue"],
]);
at(w(82), "nyse_bw", { look: "thrblue", enter: "cut", push: [1.04, 1.14] }); // rev 11c (Timur: the 25% colour flips "really weird"): one steady blue print, no strobe
at(w(84), "q_riser", { start: 10, look: "cool", enter: "whip", push: [1.05, 1.12] });
at(w(86), "white"); // WORST

// "The whole company lost around one point two six trillion dollars in value."
at(w(92), "hq_aerial", { look: "cool", enter: "drop", push: [1.04, 1.12] });
at(w(95), "qct_rack", { start: 10, look: "red", enter: "cut", push: [1.06, 1.14] });
at(w(97), "hq_sign", { look: "blue", enter: "punch", push: [1.22, 1.32], focus: [48, 30] }); // rev 11c (Timur: q_sled looked like a repeat): the NVIDIA HQ sign wall; rev 11d (Timur: logo off to the right, stairs on the left): eye logo centred, tighter
at(w(103), "rf_cable", { start: 10, look: "cool", enter: "cut", push: [1.06, 1.14] });

// "And here's the thing. That money was never sitting in a bank account."
at(w(105), "black");
at(w(109), "b_stack", { start: 20, look: "bw", enter: "cut", push: [1.05, 1.12] });
at(w(112), "blue"); // NEVER
mont(w(113), [
  ["art_money_goldpour", 5, "clean"],
  ["art_money_banknote", 4, "thr"],
  ["art_money_goldbars", 4, "glow"],
  ["art_money_deposit", 4, "blue"],
  ["art_money_coin", 3, "neg"],
  ["art_money_vault", 23, "bw", { push: [1.02, 1.14] }],
]);

// "He still holds almost all of his shares. The shares didn't go anywhere. Their price did."
at(w(118), "p_talkA", { look: "clean", enter: "blur", push: [1.04, 1.1], focus: [50, 35] });
at(w(123), "p_chairB", { look: "cool", enter: "whip", push: [1.05, 1.12], focus: [50, 35] });
at(w(126), "q_mgx", { start: 10, look: "cool", dim: 0.4, enter: "cut", push: [1.05, 1.12] });
at(w(131), "rf_hands", { start: 10, look: "cool", enter: "cut", push: [1.05, 1.12] });
at(w(133), "navy"); // DID.

// "He fell out of Forbes' top ten richest people in the world."
at(w(134), "blue"); // R4's coloured frame with the framed clip and the words spread across
at(w(139), "white"); // TOP 10
at(w(143), "art_world_bluemarble", { look: "clean", enter: "blur", push: [1.0, 1.08], fit: "contain" }); // rev 11c (Timur: change the "in the world" background): Apollo 17 Blue Marble, NASA, PD

// "And he's still worth about one hundred thirty-three billion dollars."
at(w(146), "p_gesture2", { look: "clean", enter: "drop", push: [1.04, 1.1], focus: [50, 35] });
at(w(151), "rf_bench", { start: 10, look: "blue", enter: "punch", push: [1.06, 1.14] });

// "So did he actually lose anything?"
at(w(156), "fp_whole", { start: 0, look: "clean", dim: 0.3, enter: "cut", push: [1.04, 1.12] });
mont(w(160), [
  ["art_eye_macro3", 3, "neg"],
  ["art_eye_section", 3, "red"],
  ["art_eye_engraving", 2, "thr"],
  ["art_eye_eclipse", 3, "cyan"],
]);
at(w(161), "art_eye_blackhole", { look: "clean", enter: "punch", push: [1.0, 1.24] }); // "anything?" — the black hole, the eye of the film

export const CLOSE_AT = 1680;
export const TOTAL = CLOSE_AT + 90;
const SHOTS = SH.filter(Boolean)
  .sort((a, b) => a.from - b.from)
  .map((s, i, arr) => ({ ...s, to: i + 1 < arr.length ? arr[i + 1].from : TOTAL }));

// ── THE TYPE TRACK (holds still while the pictures cut under it) ──────────────────────────────────
const T = [];
const tx = (from, to, draw) => T.push({ from, to, draw });
const cap = (from, to, text, p = {}) => tx(from, to, () => <Cap text={text} {...p} />);
const ink = K.ink;

cap(4, w(2), "IN NOVEMBER,");
cap(w(2), w(4), "ONE MAN");
cap(w(4), w(5), "LOST", { color: K.red, size: 64 });
tx(w(5), w(9), (lf) => <Num lf={lf} num="$1" unit="MILLION" numAt={w(6) - w(5)} unitAt={w(7) - w(5)} y={820} size={360} />);
tx(w(9), w(11), (lf) => <Line lf={lf} words={[["every", 0], ["minute.", w(10) - w(9)]]} size={120} y={960} />);
cap(w(11), w(12), "FOR");
cap(w(12), w(13), "FOR THIRTY");
cap(w(13), w(14), "FOR THIRTY DAYS");
tx(w(14), w(15), () => <Slam text="STRAIGHT." color={K.blue} size={250} />);

cap(w(15), w(16), "THAT'S", { y: 1300 });
tx(w(16), w(18), (lf) => <Line lf={lf} words={[["Jensen", 0], ["Huang,", w(17) - w(16)]]} size={132} y={1320} weight={600} />);
cap(w(18), w(22), "THE MAN WHO RUNS");
tx(w(22), w(23), () => <Big text="NVIDIA," size={190} weight={800} track={-0.04} y={1300} />);
cap(w(23), w(25), "THE COMPANY");
cap(w(25), w(27), "BEHIND THE");
cap(w(27), w(28), "CHIPS");
tx(w(28), w(30), (lf) => <Line lf={lf} words={[["that", 0], ["power", w(29) - w(28)]]} size={110} y={960} />);
tx(w(30), w(31), () => <Slam text="AI." color={K.white} size={560} />);

tx(w(31), w(36), (lf) => <Typed lf={lf} text="on october 30," cpf={0.8} color={ink} cursor={K.blue} size={88} />);
cap(w(36), w(38), "HIS FORTUNE");
cap(w(38), w(40), "WAS ABOUT");
tx(w(40), w(45), (lf) => <Num lf={lf} num="$177" unit="BILLION" numAt={w(42) - w(40)} unitAt={w(43) - w(40)} y={800} size={330} />);

tx(w(45), w(50), (lf) => <Typed lf={lf} text="by december 1," cpf={0.8} color={K.white} cursor={K.light} size={88} />);
tx(w(50), w(54), (lf) => (
  <>
    <Inset k="sh_c" start={20} lf={lf} len={w(54) - w(50)} y={960} w={880} h={496} />
    <Line lf={lf} words={[["forbes", 0]]} size={96} y={600} color={ink} glow={false} />
    <Line lf={lf} words={[["had", w(51) - w(50)], ["him", w(52) - w(50)], ["at", w(53) - w(50)]]} size={96} y={1320} color={ink} glow={false} />
  </>
));
tx(w(54), w(58), (lf) => <Num lf={lf} num="$133" unit="BILLION" numAt={w(56) - w(54)} unitAt={w(57) - w(54)} y={800} size={330} />);
tx(w(58), w(61) - 1, (lf) => <Num lf={lf} num="$44" unit="BILLION" numAt={w(59) - w(58)} unitAt={w(60) - w(58)} y={800} size={380} color={K.red} unitColor={K.white} />);
tx(w(61) + 1, w(62), (lf) => <ClipWord lf={lf} text="GONE" k="voa_burnt" start={40} len={w(62) - w(61)} size={500} id="gone" look="hot" />);
tx(w(62), w(65), (lf) => <Line lf={lf} words={[["in", 0], ["one", w(63) - w(62)], ["month.", w(64) - w(62)]]} size={112} y={1340} />);

tx(w(65), w(73), (lf) => (
  <>
    <Line lf={lf} words={[["about", 0], ["$1.5", w(66) - w(65)], ["billion", w(70) - w(65)]]} size={96} y={880} />
    <Line lf={lf} words={[["a", w(71) - w(65)], ["day.", w(72) - w(65)]]} size={150} y={1030} weight={600} />
  </>
));
tx(w(73), w(76), (lf) => <Line lf={lf} words={[["about", 0], ["$61", w(74) - w(73)], ["million", w(75) - w(73)]]} size={96} y={960} />);
tx(w(76), w(78), (lf) => <Line lf={lf} words={[["an", 0], ["hour.", w(77) - w(76)]]} size={170} y={1300} weight={600} />);

cap(w(78), w(79), "NVIDIA'S");
cap(w(79), w(80), "NVIDIA'S SHARES");
tx(w(80), w(82), () => <Slam text="FELL" color={K.red} size={420} />);
tx(w(82), w(84), (lf) => <Num lf={lf} num="25%" unit={null} numAt={0} y={900} size={380} color={K.red} />);
cap(w(84), w(86), "IN NOVEMBER,");
tx(w(86), w(92), (lf) => (
  <>
    <Cap text="THEIR" y={730} color={ink} shadow={false} size={56} />
    {lf >= w(87) - w(86) && <Slam text="WORST" color={K.blue} size={330} y={930} />}
    {lf >= w(88) - w(86) && <Cap text={lf >= w(90) - w(86) ? "MONTH SINCE 2022" : lf >= w(89) - w(86) ? "MONTH SINCE" : "MONTH"} y={1150} color={ink} shadow={false} size={56} />}
  </>
));

cap(w(92), w(93), "THE");
cap(w(93), w(94), "THE WHOLE");
cap(w(94), w(95), "THE WHOLE COMPANY");
cap(w(95), w(97), "LOST", { size: 70 });
tx(w(97), w(103), (lf) => <Num lf={lf} num="$1.26" unit="TRILLION" numAt={w(100) - w(97)} unitAt={w(101) - w(97)} y={800} size={300} />);
cap(w(103), w(105), "IN VALUE.");

tx(w(105), w(109), (lf) => <Line lf={lf} words={[["and", 0], ["here's", w(106) - w(105)], ["the", w(107) - w(105)], ["thing.", w(108) - w(105)]]} size={104} y={960} weight={600} />);
cap(w(109), w(110), "THAT");
cap(w(110), w(112), "THAT MONEY WAS");
tx(w(112), w(113), () => <Slam text="NEVER" color={K.white} size={400} />);
tx(w(113), w(118), (lf) => <Line lf={lf} words={[["sitting", 0], ["in", w(114) - w(113)], ["a", w(115) - w(113)], ["bank", w(116) - w(113)], ["account.", w(117) - w(113)]]} size={88} y={960} />);

cap(w(118), w(121), "HE STILL HOLDS", { y: 1330 });
cap(w(121), w(123), "ALMOST ALL", { y: 1330 });
cap(w(123), w(126), "OF HIS SHARES.", { y: 1330 });
tx(w(126), w(131), (lf) => (
  <>
    <Line lf={lf} words={[["the", 0], ["shares", w(127) - w(126)], ["didn't", w(128) - w(126)], ["go", w(129) - w(126)]]} size={70} y={840} />
    {lf >= w(130) - w(126) && <Big text="anywhere." size={168} y={990} glow />}
  </>
));
cap(w(131), w(132), "THEIR");
cap(w(132), w(133), "THEIR PRICE");
tx(w(133), w(134), () => <Slam text="DID." color={K.red} size={460} />);

tx(w(134), w(139), (lf) => (
  <>
    <Inset k="sh_g" start={30} lf={lf} len={w(139) - w(134)} y={960} w={900} h={506} />
    <Line lf={lf} words={[["he", 0], ["fell", w(135) - w(134)], ["out", w(136) - w(134)], ["of", w(137) - w(134)]]} size={96} y={590} glow={false} />
    <Line lf={lf} words={[["forbes'", w(138) - w(134)]]} size={120} y={1330} weight={600} glow={false} />
  </>
));
tx(w(139), w(143), (lf) => (
  <>
    <Slam text={lf >= w(140) - w(139) ? "TOP 10" : "TOP"} color={K.blue} size={380} y={880} />
    {lf >= w(141) - w(139) && <Cap text={lf >= w(142) - w(139) ? "RICHEST PEOPLE" : "RICHEST"} y={1150} color={ink} shadow={false} size={56} track={0.18} />}
  </>
));
cap(w(143), w(146), "IN THE WORLD.", { track: 0.32, size: 52, y: 960 });

cap(w(146), w(148), "AND HE'S");
cap(w(148), w(150), "STILL WORTH");
cap(w(150), w(151), "ABOUT");
tx(w(151), w(156), (lf) => <Num lf={lf} num="$133" unit="BILLION" numAt={w(153) - w(151)} unitAt={w(154) - w(151)} y={800} size={330} />);

cap(w(156), w(158), "SO DID");
cap(w(158), w(159), "SO DID HE");
cap(w(159), w(160), "ACTUALLY");
tx(w(160), w(161), () => <Line lf={99} words={[["lose", 0]]} size={150} y={960} weight={600} />);
tx(w(161), CLOSE_AT, (lf) => <Line lf={lf} words={[["anything?", 0]]} size={150} y={1420} weight={600} />);

// ── THE FX TRACK (the references' effects, word-synced) ───────────────────────────────────────────
const FX = [
  { at: w(4), kind: "inv", d: 1 }, // "lost": one negative frame on the cut (R1 19.0 s)
  { at: w(4), kind: "shake", d: 3 },
  { at: w(7), kind: "flash", d: 3 }, // "million" — the camera flash
  { at: w(8), kind: "inv", d: 1 }, // "dollars."
  { at: w(10), kind: "strobe", d: 6 }, // "minute." — R4's negative strobe
  { at: w(14), kind: "flash", d: 2 }, // STRAIGHT.
  { at: w(15) + 1, kind: "inv", d: 1 }, // R5 f36–37: an inverted white frame with the black box
  { at: w(22), kind: "flash", d: 2 }, // NVIDIA
  { at: w(28), kind: "strobe", d: 4, odd: true },
  { at: w(30), kind: "strobe", d: 4 }, // AI.
  { at: w(30), kind: "shake", d: 3 },
  { at: w(36) - 2, kind: "noise", d: 2 }, // a TV-noise cut out of the white card (R4 35.8 s)
  { at: w(43), kind: "flash", d: 3 }, // "billion"
  { at: w(44), kind: "inv", d: 1 }, // "dollars."
  { at: w(54), kind: "flash", d: 2 },
  { at: w(57), kind: "inv", d: 1 },
  { at: w(61) - 1, kind: "inv", d: 1 }, // R3 GONE: the $44 frame negative …
  { at: w(61), kind: "black", d: 1 }, // … a black frame …
  { at: w(61) + 1, kind: "inv", d: 1 }, // … the slam word lands negative for one frame
  { at: w(61) + 1, kind: "shake", d: 3 },
  { at: w(62) + 4, kind: "strobe", d: 6, odd: true }, // the eye chain flickers negative/positive
  { at: w(64), kind: "flash", d: 2 },
  { at: w(72), kind: "flash", d: 2 }, // "day."
  { at: w(77), kind: "inv", d: 1 }, // "hour."
  { at: w(80), kind: "strobe", d: 8 }, // FELL
  { at: w(80), kind: "shake", d: 3 },
  { at: w(82), kind: "flash", d: 2 }, // 25% — one camera flash on the word (rev 11c: the negative strobe and the flip to black removed)
  { at: w(87), kind: "flash", d: 2 }, // WORST
  { at: w(95), kind: "inv", d: 1 }, // "lost"
  { at: w(101), kind: "flash", d: 3 }, // TRILLION
  { at: w(101), kind: "shake", d: 3 },
  { at: w(105) - 2, kind: "noise", d: 2 }, // into "And here's the thing."
  { at: w(112), kind: "strobe", d: 4 }, // NEVER
  { at: w(113) + 5, kind: "inv", d: 1 },
  { at: w(113) + 13, kind: "inv", d: 1 },
  { at: w(126), kind: "flash", d: 2 },
  { at: w(130), kind: "inv", d: 1 }, // "anywhere."
  { at: w(133), kind: "inv", d: 1 }, // DID.
  { at: w(133), kind: "shake", d: 3 },
  { at: w(139), kind: "flash", d: 2 }, // TOP
  { at: w(143), kind: "noise", d: 1, op: 0.6 }, // into the world
  { at: w(154), kind: "flash", d: 3 }, // BILLION
  { at: w(160), kind: "strobe", d: 11 }, // "lose" — the eye flickers through its colours
  { at: w(161), kind: "flash", d: 2 }, // "anything?" — the black hole
  { at: CLOSE_AT - 3, kind: "noise", d: 3 },
];
// real film-burn / light-leak / flash overlays (screened) on section turns, when the files are in
const OVL = [
  [w(9), "ovl_filmburn1", 10],
  [w(36), "ovl_leakblue", 14],
  [w(65), "ovl_filmburn2", 12],
  [w(92), "ovl_leakwarm", 12],
  [w(146), "ovl_leakblue", 12],
  [w(156), "ovl_dust", 24],
];
OVL.forEach(([t, k, d]) => M[k] && FX.push({ at: t, kind: "ovl", k, d, op: 0.85 }));

// ── SOUND (the Bankers bed + the voice; effects on the cuts and hits, quiet) ──────────────────────
const SFX = [];
SHOTS.forEach((s) => {
  if (s.enter === "whip" || s.enter === "drop") SFX.push({ s: "ee_whoosh_fast_small_whoosh_01", at: s.from - 3, dur: 14, fade: 5, vol: 0.32 });
  if (s.enter === "punch") SFX.push({ s: "whooshsoft", at: s.from - 4, dur: 14, fade: 5, vol: 0.3 });
  if (s.enter === "grow") SFX.push({ s: "whooshsoft", at: s.from - 2, dur: 16, fade: 6, vol: 0.35 });
});
FX.forEach((e) => {
  if (e.kind === "flash") SFX.push({ s: "ee_click_click_01", at: e.at, dur: 10, fade: 3, vol: 0.3 });
  if (e.kind === "noise") SFX.push({ s: "static", at: e.at, dur: Math.max(4, (e.d ?? 1) + 3), fade: 2, vol: 0.55 });
  if (e.kind === "strobe") SFX.push({ s: "flick", at: e.at, dur: 8, fade: 3, vol: 0.4 });
});
[w(14), w(30), w(80), w(87), w(112), w(133), w(139)].forEach((t) => SFX.push({ s: "thud", at: t, dur: 22, fade: 8, vol: 0.45 }));
SFX.push({ s: "ee_impact_dramatic_bass_hit", at: w(61) + 1, dur: 40, fade: 12, vol: 0.5 }); // GONE
SFX.push({ s: "sub", at: w(161), dur: 40, fade: 14, vol: 0.4 }); // the black hole
SFX.push({ s: "typing", at: w(31) + 1, dur: 20, fade: 5, vol: 0.3 });
SFX.push({ s: "typing", at: w(45) + 1, dur: 20, fade: 5, vol: 0.3 });

// ── GUARDS ────────────────────────────────────────────────────────────────────────────────────────
// Timur's rev 3/4 rule: a downloaded file at most TWICE in the film, the two uses ≥ 3 s apart. Consecutive shots of one key count once;
// clips inside type components (Inset, ClipWord) are listed here.
const INNER = [
  ["sh_c", w(50)],
  ["voa_burnt", w(61)],
  ["sh_g", w(134)],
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
  for (const [k, ts] of Object.entries(uses)) {
    if (ts.length > 2) throw new Error(`usecount: ${k} used ${ts.length}× (${ts.join(", ")})`);
    if (ts.length === 2 && ts[1] - ts[0] < 90) throw new Error(`usecount: ${k} used twice within 3 s (${ts.join(", ")})`);
    if (k.startsWith("hm_")) throw new Error(`usecount: ${k} is banned`);
  }
})();
export const USES = SHOTS.map((s) => s.k).filter(Boolean);
export const SHOTLIST = SHOTS;

export const Main11 = ({ solo }) => (
  <Film11 shots={SHOTS} texts={T} fx={FX} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_theranos.mp3" bedVol={1} sfx={SFX} solo={solo} />
);
