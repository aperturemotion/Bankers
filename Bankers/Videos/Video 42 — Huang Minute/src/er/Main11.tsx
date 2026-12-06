// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15). REV 18 (Timur, 2026-12-06; CLAUDE.md editorial I.22): every animation
// rebuilt from the frame-by-frame catalogue of the five reference reels (Bankers/Resources/style-editorial-reel/catalogue/R1–R5.md, RULES.md):
// hard cuts on words between MOVING pictures (no push added on clips), the type held across the cuts and cut on whole on its syllable, the
// R1 type sandwich on the grey vignette, R1 white-block typing, R4's typewriter and pre-laid slide-ins, R3's colour flicker and blur-clear slam,
// R5's 3×3 tile reveal, footage-filled word, blink slam and white re-centring build, R2's frame-grow and rolling counter, R1's floating
// pictures; 1-f full-frame negatives (often the next shot's, one frame early), negative strobes, local negative boxes, flat white flash
// frames at full stops, black gaps; Inter Tight + Bebas Neue; footage in its own colour with one blue-duotone and one B/W stretch; every graphic
// move on twos. No shake, no TV noise, no whip/drop/blur cuts, no grain, no slides or dissolves between scenes.
// (Rev 12b / v10 + rev 17b's subject audit: scratchpad/Main11_rev17b.tsx.) Figures only from FACTCHECK.md; every file in SOURCES.md.
import React from "react";
import { random } from "remotion";
import { Film11, Cap, Line, Build, Slam, Fig, BoxType, Typed, ClipWord, Inset, Float, Sandwich, K } from "./r11";
import { SANS } from "../bnx/fonts";
import { wf as w } from "./take";
import { M } from "./media";

// ── THE PICTURE TRACK ─────────────────────────────────────────────────────────────────────────────
const SH = [];
const CARDS = ["blue", "navy", "deep", "light", "white", "red", "black", "vig", "type", "logo"];
const at = (from, k, p = {}) => {
  if (!M[k] && !CARDS.includes(k) && !k.startsWith("art_")) throw new Error("Main11: unknown media key " + k); // a typo must not turn into a held card
  SH.push(!M[k] && !CARDS.includes(k) ? null : { from, ...(M[k] ? { k } : { card: k }), enter: "cut", look: "clean", ...p });
};
/** An art montage (R4 29.5–33 s): rhyming real images, 2–5 f each, each link with its own treatment, the words held still on top.
 *  items: [key, frames, look, extra?]. A missing file is skipped (its frames go to the previous link). Returns the frame after the last link. */
const mont = (from, items) => {
  let t = from;
  for (const [k, d, look, extra] of items) {
    if (M[k]) SH.push({ from: t, k, look, enter: "cut", push: [1.06, 1.16], ...(extra ?? {}) });
    t += d;
  }
  return t;
};

// ★ REV 19 RANDOMNESS (review13 #9, RULES M): picture cuts between two pieces of FOOTAGE sit −3…+1 f off the word onset, drawn per cut from
//   {0: 40 %, −1: 25 %, −2: 15 %, −3: 10 %, +1: 10 %} with a fixed seed (the same every render); card cuts, "pre" negatives and type stay
//   on the onset. Montage links take 2–5 f from {2: 60 %, 3: 30 %, 4: 7 %, 5: 3 %}, never more than 3 equal lengths in a row.
const cw = (i) => {
  const r = random(`cut-${i}`);
  return w(i) + (r < 0.4 ? 0 : r < 0.65 ? -1 : r < 0.8 ? -2 : r < 0.9 ? -3 : 1);
};
/** THE montage (one per film, R4 f884–990 / R2 f626–659 / R1 f741–781): frozen links of rhyming real images, lengths drawn as above,
 *  from `from` until `to` (the last link takes the remainder). items: [key, look, extra?]. Links are stepped and frozen (push held). */
const montR = (from, to, items) => {
  let t = from, run = 0, last = 0, n = 0;
  for (const [k, look, extra] of items) {
    if (t >= to) break;
    let d;
    for (let tries = 0; ; tries++) {
      const r = random(`link-${n}-${tries}`);
      d = r < 0.6 ? 2 : r < 0.9 ? 3 : r < 0.97 ? 4 : 5;
      if (!(d === last && run >= 3)) break;
    }
    run = d === last ? run + 1 : 1;
    last = d;
    if (t + d > to || n === items.length - 1) d = to - t;
    if (!M[k]) throw new Error("montR: unknown key " + k);
    SH.push({ from: t, k, look, enter: "cut", step: true, push: [1.08, 1.08], ...(extra ?? {}) });
    t += d;
    n++;
  }
  return t;
};

// HOOK — "In November, one man lost about a million dollars." (R3/R5 captions over footage at the full rate, then R1's sandwich, stepped)
at(0, "rf_dark", { start: 40, move: true, push: [1.3, 1.04], focus: [52, 50] }); // the RTX card out of the dark (its pull-back is the shot's own reveal)
at(cw(2), "art_eye_macro", { push: [1.2, 1.22] }); // "one man" — an eye, no face yet (its own colour; a still moves ≤ 3 % at the full rate)
at(w(4), "rf_install"); // "lost" (its negative one frame early)
at(w(5), "vig", { step: true }); // R1 0–50: the type sandwich on the grey vignette — $1 / a fan of real $100 notes / MILLION, each on its word
// "Every minute. For thirty days straight." — hard cuts between MOVING clips under the caption (rev 19: the TIME chain is gone — one montage a film)
at(w(9), "rtx_line", { start: 20 }); // three RTX cards (rev 9: Timur's pick for "every minute")
at(cw(10), "qct_dimm", { start: 120 });
at(w(11), "rtx_front", { start: 10 });
at(cw(13), "q_super", { start: 30 });
at(w(14), "white"); // STRAIGHT. — R5's footage-filled word on white, shrinking every frame

// "That's Jensen Huang," — R2 "Drew Houston": the name over B/W cuts of him. THE film's one B/W stretch (1.5 s), stepped.
at(w(15), "p_chairA", { look: "bw", step: true, push: [1.04, 1.1], focus: [50, 35] });
at(w(16), "p_portrait", { look: "bw", step: true, push: [1.06, 1.14], focus: [50, 28] });
at(w(17), "p_talkB", { look: "bw", step: true, push: [1.04, 1.1], focus: [50, 28] });
// "the man who runs Nvidia,"
at(w(18), "hq_endeavor", { push: [1.06, 1.08] });
at(w(22), "nv_wall", { look: "blue", enter: "tiles", push: [1.04, 1.06], focus: [52, 0] }); // R5 f15–19: the 3×3 tile reveal (the green wall in the blues, I.14)
// "the company behind the chips that power" — R1's carousel BURST (f300–360: a new picture on every word), stepped: 8 changes in 50 f
at(cw(23), "rtx_die", { start: 0, step: true });
at(cw(24), "v_chip", { start: 75, focus: [38, 50], step: true });
at(cw(25), "q_board", { start: 10, step: true });
at(cw(26), "rtx_fan", { start: 30, focus: [70, 60], step: true });
at(cw(27), "qct_rack", { start: 98, focus: [73, 50], step: true }); // rev 20: its steadiest window (the card on the green board), stabilised
at(cw(28), "q_mgx", { start: 100, step: true });
at(cw(29), "rf_peg", { start: 10, step: true });
at(w(30), "blue", { enter: "punch" }); // AI. — the accent card (the references' red card), a punch-in (R5 IT f58)

// "On the thirtieth of October," — R1 243–279: the black typing card, cut in EMPTY 3 f before its first word; the line ALONE (no picture)
at(w(31) - 3, "type", { step: true });
// "his fortune was about one hundred seventy-seven billion dollars." — captions over footage (not a figure moment: review13 #4)
at(w(36), "p_lecture", { push: [1.04, 1.06], focus: [50, 35] });
at(cw(40), "rtx_hero", { start: 0, focus: [20, 80] });
at(cw(43), "rf_slant", { start: 20 });

// "By the first of December," — R4 475–509: the typewriter on white, two lines, the echo filling the frame, two photos stuck on (stepped)
at(w(45) - 3, "white", { step: true });
at(w(50), "white", { step: true }); // R1 281–311: "Forbes [clip] had him at" — the clip INSIDE the line, 40 % W
// "one hundred thirty-three billion." — captions over footage
at(w(54), "v_board", { start: 90 }); // rev 20: past the arm (the board itself, I.24), its steadiest window, stabilised
at(cw(56), "rf_bench", { start: 60 });
// "That's forty-four billion gone in one month." — FIGURE MOMENT 2 of 3: R3's $100 MILLION / GONE (flicker, negative, black, negative slam)
at(w(58), "q_sled", { start: 10 });
at(cw(60), "rf_install", { start: 40 });
at(w(61), "voa_burnt", { start: 40, dim: 0.45 }); // GONE
at(w(62), "rtx_fan", { start: 10, focus: [80, 70] }); // "in one month." — 3 hard cuts between moving clips under the held caption
at(cw(63), "q_mgx", { start: 20 });
at(cw(64), "rf_hands", { start: 50 });

// "About one and a half billion a day. About sixty-one million an hour." — R2 384–411: the frame-grow on paper into a new section (stepped)
at(w(65), "dc_aisle", { enter: "grow", step: true, push: [1.04, 1.1] });
at(cw(70), "rf_peg", { start: 60, step: true });
at(w(73), "q_super", { start: 60, step: true });
at(cw(76), "rf_cable", { start: 60, step: true });

// "Nvidia's shares fell about twenty-five percent in November," — R3: FELL slams over ONE held picture (no montage under it)
at(w(78), "nyse_floor", { push: [1.04, 1.07], focus: [50, 40], step: true }); // rev 19: the shares section is stepped (R4), so the film reaches the stepped share (55–85 %)
at(w(80), "art_fall_icarus2", { push: [1.12, 1.12], look: "glow", step: true }); // FELL — Bruegel's Icarus, held still under the slam
at(w(82), "nyse_bw", { push: [1.16, 1.19], focus: [55, 100], step: true });
at(cw(84), "q_riser", { start: 10, step: true });
// "their worst month since twenty twenty-two." — R3/R5 white re-centring build: ONE line at 50 % H, the slam word replaces it, no picture
at(w(86) - 3, "white");

// "The whole company lost around one point two six trillion dollars" — R1's colour section: THE film's one blue-duotone stretch (3.4 s),
//   stepped as R2's counter shot is; FIGURE MOMENT 3 of 3: R2's counter, counting UP
at(w(92), "hq_aerial", { look: "blue", step: true, push: [1.3, 1.4], focus: [48, 100] });
at(cw(95), "rtx_line", { start: 40, look: "blue", step: true }); // rev 20: qct_rack is handheld throughout (jitter 2.8–9 px in every 22-f window) → the steady row of RTX cards
at(w(97), "hq_sign", { look: "blue", step: true, push: [1.22, 1.3], focus: [48, 30] });
at(w(101), "p_ces", { look: "blue", step: true, push: [1.44, 1.5], focus: [50, 0] }); // rev 19: the stage pushed BELOW the figure (a held centred figure never sits on a centred subject)
at(w(103), "rf_cable", { start: 10 }); // "in value." — back to the footage's own colour

// "And here's the thing." — R5's final white card: small caps re-centring, then the big word REPLACES the line (no picture)
at(w(105) - 3, "white");
// "That money was never sitting in a bank account."
at(w(109), "b_stack", { start: 20 }); // the one literal-money line keeps its bills
at(w(112), "blue"); // NEVER (R5 blink)
at(w(113), "black", { step: true }); // R1 f270: the sentence small on black

// "He still holds almost all of his shares. The shares didn't go anywhere." — THE BREATHER (review13 #8): one uninterrupted 3.9-s shot of
//   him talking — R4 f700–830's framed clip on the ground, 66 % W (I.8: a 720p clip is never stretched full frame), the words around it
at(w(118), "black", { step: true });
// "Their price did."
at(w(131), "rf_slant", { start: 100 }); // rev 19: a dark product shot, so "THEIR PRICE" reads (rf_hands is white under the caption)
at(w(133), "black"); // DID. (R3 SHUT DOWN grow, every frame)

// "He fell out of Forbes' top ten richest people in the world." — R4 F: the framed clip on the accent ground; then R4 "irreplaceable"
at(w(134), "blue", { step: true });
at(w(139), "white", { step: true }); // TOP 10 — two small photos of him stuck over the letters
at(w(143), "art_world_bluemarble", { push: [1.0, 1.02], fit: "contain" });

// "And he's still worth about one hundred thirty-three billion dollars." — the frame-grow again (R2), stepped to the end of the line
at(w(146), "p_gesture2", { enter: "grow", step: true, push: [1.04, 1.1], focus: [50, 35] });
at(cw(151), "rf_bench", { start: 10, step: true });
at(cw(153), "rtx_hero", { start: 40, focus: [22, 80], step: true });
at(cw(154), "q_sign", { start: 20, step: true });

// "So did he actually lose anything?" — THE ONE MONTAGE (R4 f884–990): ~20 frozen rhyming links of the EYE / circle, 2–5 f each, the line
//   small and pre-laid on top; the black hole holds on "anything?". No link is blue where the "lose" strobe lands (its negative is orange).
montR(w(156), w(161), [
  ["art_eye_macro3", "neg"],
  ["art_eye_engraving", "thr", { focus: [50, 60] }],
  ["art_time_clockblack", "thrneg"],
  ["art_eye_section", "cyan"],
  ["art_eye_aperture", "clean"],
  ["art_time_movement", "blue"],
  ["art_eye_macro2", "bw", { focus: [31, 50] }],
  ["art_money_coin", "thr"],
  ["art_time_dial", "glow"],
  ["art_power_gpudie", "blue"],
  ["art_eye_sgra", "clean"],
  ["art_time_clockmacro", "neg", { focus: [6, 72] }],
  ["art_eye_aperture2", "red"],
  ["art_eye_macro", "bw"],
  ["art_time_astrolabe", "sepia"],
  ["art_power_gpudie2", "thr"],
  ["art_world_bluemarble", "clean", { fit: "contain" }],
  ["art_eye_silicondisc", "bw", { focus: [82, 50] }],
  ["art_eye_eclipse", "clean"],
]);
at(w(161), "art_eye_blackhole", { look: "blue", enter: "punch", push: [1.0, 1.0] }); // "anything?" — the black hole, held

export const CLOSE_AT = 1680;
export const TOTAL = CLOSE_AT + 90;
const SHOTS = SH.filter(Boolean)
  .sort((a, b) => a.from - b.from)
  .map((s, i, arr) => ({ ...s, to: i + 1 < arr.length ? arr[i + 1].from : TOTAL }));

// ── THE TYPE TRACK (held still while the pictures cut under it; every word cut on whole on its frame) ───────────────────────────────
const T = [];
const tx = (from, to, draw) => T.push({ from, to, draw });
/** R3/R5 captions over footage: whole 1–3-word phrases, each cut on at its first word, replaced by the next. list: [[text, word]]. */
const caps = (list, end, p = {}) => list.forEach(([t, i], j) => tx(w(i), j + 1 < list.length ? w(list[j + 1][1]) : end, () => <Cap text={t} {...p} />));
/** words → [[text, local frame]] for a pre-laid line starting at frame `from`. */
const L = (from, ...pairs) => pairs.map(([t, i]) => [t, w(i) - from]);
const ink = K.ink;

// ★ rev 19 TYPE (review13 #2/#3/#15/#17): a line of ≥ 3 words is SMALL (cap 2.6–4.5 % W: Inter Tight 40–60 px, ≤ 55 % W, ≤ 2 lines) and sits on
//   a flat card at 46–54 % H; footage carries only the 1–3-word caps captions (66 % H) or one hero word; one hero per card.
/** A word placed by its left (anchor "l") or right (anchor "r") edge — for R1's inline-clip line. */
const Wd = ({ t, on, x, y = 960, size = 54, color = ink, anchor = "l", weight = 600 }) => (
  <div style={{ position: "absolute", top: y, transform: "translateY(-50%)", ...(anchor === "l" ? { left: x } : { right: 1080 - x }), fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: "-0.06em", color, whiteSpace: "nowrap", visibility: on ? "visible" : "hidden" }}>{t}</div>
);

// HOOK
caps([["IN NOVEMBER,", 0], ["ONE MAN", 2], ["LOST", 4]], w(5));
tx(w(5), w(9), (lf) => (
  <Sandwich lf={lf} len={w(9) - w(5)} top="$1" topAt={0} cut="bill" cutAt={w(6) - w(5)} bottom="MILLION" bottomAt={w(7) - w(5)} topSize={1100} topY={610} cutY={930} bottomY={1207} />
));
caps([["EVERY MINUTE.", 9], ["FOR THIRTY", 11], ["DAYS", 13]], w(14));
tx(w(14), w(15), (lf) => <ClipWord lf={lf} text="STRAIGHT." k="qct_nic" start={10} len={w(15) - w(14)} size={185} id="straight" look="glow" />);

// "That's Jensen Huang," — the name in sentence case, ONE line low beside/below his face (R2 f828–852), each word sliding in (R4 C)
caps([["THAT'S", 15]], w(16));
tx(w(16), w(18), (lf) => <Line lf={lf} words={L(w(16), ["Jensen", 16], ["Huang,", 17])} size={150} weight={700} track={-0.06} y={1450} shadow enter="r4" />);
caps([["THE MAN", 18], ["WHO RUNS", 20], ["NVIDIA,", 22], ["THE COMPANY", 23], ["BEHIND THE", 25], ["CHIPS", 27], ["THAT POWER", 28]], w(30));
tx(w(30), w(31) - 3, (lf) => <Slam lf={lf} text="AI." color={K.white} size={720} enter="punch" />);

// "On the 30th of October," — R1's white-block typing: the line alone at 50 % H, cap ≈ 3 % W, the glow hugging it
tx(w(31) - 3, w(36), (lf) => <BoxType lf={lf} words={L(w(31) - 3, ["On", 31], ["the", 32], ["30th", 33], ["of", 34], ["October,", 35])} size={46} y={960} />);
caps([["HIS FORTUNE", 36], ["WAS ABOUT", 38], ["$177", 40], ["BILLION", 43], ["DOLLARS.", 44]], w(45) - 6);

// "By the first of December," — R4's typewriter: two lines left-aligned in a centred block at 47 % H, cap ≈ 7 % W, an ink bar cursor, the
//   echo one word per line filling the frame, two small photos stuck on (a 6.5 %-W square left of line 1, a 15.6 %-W photo over the letters)
tx(w(45) - 3, w(50), (lf) => {
  const o = w(45) - 3;
  return (
    <>
      <Typed lf={lf} at={3} text={"By the first\nof December,"} size={104} y={900} color={ink} cursor={ink} />
      <Float k="p_portrait" lf={lf} at={w(47) - o} x={196} y={842} w={72} h={72} burst={false} focus={[50, 28]} />
      <Float k="p_ces" lf={lf} at={w(49) - o + 6} x={470} y={962} w={168} h={104} burst={false} />
    </>
  );
});
// "Forbes [clip] had him at" — R1 F7 281–311: the moving clip INSIDE the one line (40 % W), drifting up into place
tx(w(50), w(54), (lf) => (
  <>
    <Wd t="Forbes" on={lf >= 0} x={312} anchor="r" />
    <Inset k="sh_c" start={20} lf={lf} at={0} len={w(54) - w(50)} y={960} w={430} h={242} keyline={null} move="drift" />
    <Wd t="had him at" on={lf >= w(51) - w(50)} x={772} />
  </>
));
caps([["$133", 54], ["BILLION.", 57]], w(58) - 2);
caps([["THAT'S", 58]], w(59));
// FIGURE MOMENT 2: R3 f1–36 — the figure flickers in (accent/white every frame), its unit under it, then GONE (negative, black, negative slam)
tx(w(59), w(61), (lf) => <Fig lf={lf} num="$44" unit="BILLION" numAt={0} unitAt={w(60) - w(59)} mode="flicker" accent={K.red} unitColor={K.white} y={840} size={290} weight={600} />);
tx(w(61) + 1, w(62), (lf) => <Slam lf={lf} text="GONE" color={K.red} size={560} />);
caps([["IN ONE MONTH.", 62]], w(65) - 2);

caps([["ABOUT", 65], ["$1.5", 66], ["$1.5 BILLION", 70], ["A DAY.", 71]], w(73));
caps([["ABOUT", 73], ["$61 MILLION", 74], ["AN HOUR.", 76]], w(78));

caps([["NVIDIA'S SHARES", 78]], w(80));
tx(w(80), w(82), (lf) => <Slam lf={lf} text="FELL" color={K.red} size={480} enter="blur" />);
caps([["25%", 82], ["IN NOVEMBER,", 84]], w(86) - 3);
// "their worst month since 2022." — ONE line at 50 % H; WORST replaces it; then the rest of the line replaces WORST
tx(w(86) - 3, w(87), (lf) => <Build lf={lf} words={L(w(86) - 3, ["THEIR", 86])} y={960} size={46} color={ink} />);
tx(w(87), w(88), (lf) => <Slam lf={lf} text="WORST" color={K.blue} size={360} y={960} />);
tx(w(88), w(92) - 2, (lf) => <Build lf={lf} words={L(w(88), ["MONTH", 88], ["SINCE", 89], ["2022.", 90])} y={960} size={46} color={ink} />);

// FIGURE MOMENT 3: R2's counter — Inter Tight 500, counting UP on the 2-2-3 grid from "one", landing on "six", the unit on "trillion", held
caps([["THE WHOLE", 92], ["COMPANY", 94], ["LOST", 95]], w(97));
tx(w(97), w(103), (lf) => <Fig lf={lf} num="$1.26" unit="TRILLION" rollAt={0} numAt={w(100) - w(97)} unitAt={w(101) - w(97)} mode="count" seed="t126" unitColor={K.white} y={800} size={280} weight={500} />);
caps([["IN VALUE.", 103]], w(105) - 5);

tx(w(105) - 3, w(108), (lf) => <Build lf={lf} words={L(w(105) - 3, ["AND", 105], ["HERE'S", 106], ["THE", 107])} y={960} size={46} color={ink} />);
tx(w(108), w(109), () => <Slam text="THING." color={K.blue} size={340} y={960} />);
caps([["THAT MONEY", 109], ["WAS", 111]], w(112));
tx(w(112), w(113), (lf) => <Slam lf={lf} text="NEVER" color={K.white} size={430} enter="blink" />);
tx(w(113), w(118) - 3, (lf) => <Line lf={lf} words={L(w(113), ["sitting", 113], ["in", 114], ["a", 115], ["bank", 116], ["account.", 117])} size={52} weight={500} track={-0.06} y={960} />);

// THE BREATHER — R4 f700–830: his clip framed (66 % W, a 2-px keyline, shrinking ease-out) on black, the sentence pre-laid above and below
tx(w(118), w(131), (lf) => {
  const o = w(118);
  const s2 = lf >= w(126) - o;
  return (
    <>
      <Inset k="sh_f" start={0} lf={lf} at={0} len={w(131) - w(118)} y={900} w={713} h={401} move="shrink" />
      {!s2 && <Line lf={lf} words={L(o, ["He", 118], ["still", 119], ["holds", 120])} size={50} weight={600} track={-0.06} y={600} />}
      {!s2 && <Line lf={lf} words={L(o, ["almost", 121], ["all", 122], ["of", 123], ["his", 124], ["shares.", 125])} size={50} weight={600} track={-0.06} y={1200} />}
      {s2 && <Line lf={lf} words={L(o, ["The", 126], ["shares", 127], ["didn't", 128], ["go", 129])} size={50} weight={600} track={-0.06} y={600} />}
      {s2 && <Line lf={lf} words={L(o, ["anywhere.", 130])} size={50} weight={600} track={-0.06} y={1200} />}
    </>
  );
});
caps([["THEIR PRICE", 131]], w(133));
tx(w(133), w(134), (lf) => <Slam lf={lf} text="DID." color={K.red} size={520} enter="grow" />);

// "He fell out of [clip] Forbes'" — R4 F: the framed clip (60 % W) on the accent ground, shrinking, the words small around it
tx(w(134), w(139), (lf) => (
  <>
    <Line lf={lf} words={L(w(134), ["He", 134], ["fell", 135], ["out", 136], ["of", 137])} size={54} weight={600} track={-0.06} y={640} />
    <Inset k="hv_a" start={45} lf={lf} at={0} len={w(139) - w(134)} y={960} w={650} h={366} move="shrink" focus={[50, 40]} />
    <Line lf={lf} words={L(w(134), ["Forbes'", 138])} size={54} weight={600} track={-0.06} y={1280} />
  </>
));
// TOP 10 — R4 "irreplaceable": the hero word with two small photos (≈ 14 % W) stuck OVER its letters, one line under it
tx(w(139), w(143), (lf) => (
  <>
    <Slam text={lf >= w(140) - w(139) ? "TOP 10" : "TOP"} color={K.blue} size={380} y={930} />
    <Float k="p_computexB" lf={lf} at={w(140) - w(139)} x={372} y={880} w={150} h={150} burst={false} />
    <Float k="p_computexA" lf={lf} at={w(141) - w(139)} x={742} y={1000} w={150} h={150} burst={false} />
    <Build lf={lf} words={L(w(139), ["RICHEST", 141], ["PEOPLE", 142])} y={1150} size={46} color={ink} />
  </>
));
caps([["IN THE WORLD.", 143]], w(146) - 3, { y: 1560 });

caps([["AND HE'S", 146], ["STILL WORTH", 148], ["ABOUT", 150], ["$133", 151], ["BILLION", 154], ["DOLLARS.", 155]], w(156) - 3);

// THE MONTAGE's words: small, pre-laid in two lines, held over the links and the black hole
tx(w(156), CLOSE_AT, (lf) => (
  <>
    <Line lf={lf} words={L(w(156), ["So", 156], ["did", 157], ["he", 158], ["actually", 159])} size={54} weight={600} track={-0.06} y={925} shadow />
    <Line lf={lf} words={L(w(156), ["lose", 160], ["anything?", 161])} size={54} weight={600} track={-0.06} y={995} shadow />
  </>
));

// ── THE FX TRACK (the references' effects, word-synced; RULES.md A) ─────────────────────────────────────────────────
// Whole-frame negatives (type included) where the type is white or black; the picture-only strobe (pstrobe) where the type is red, so a loss
// word never turns cyan; no negative ever on a blue card, a blue-duotone picture or the blue section (their negative is orange).
const FX = [
  { at: w(4) - 1, kind: "pre" }, // "lost": the next shot's negative one frame early (R1 f55/148/444)
  { at: w(8), kind: "strobe", d: 5 }, // "dollars.": three negatives two frames apart on the sandwich (R1 31/33/35)
  { at: w(9) - 2, kind: "flash", d: 1 }, // the full stop (R1 143)
  { at: w(15) - 1, kind: "pre" }, // out of STRAIGHT. into the B/W cuts
  { at: w(17), kind: "nbox", box: [700, 1120, 300, 220], box2: [620, 1040, 440, 360] }, // "Huang,": a local negative box beside the face, then a bigger one 2 f later (R1 361/363)
  { at: w(30) - 1, kind: "inv", d: 1 }, // the last burst cut before AI.
  { at: w(45) - 6, kind: "flash", d: 2 }, // "dollars." full stop
  { at: w(58) - 2, kind: "flash", d: 1 }, // "billion." full stop
  { at: w(61) - 1, kind: "inv", d: 1 }, // R3 GONE: the $44 frame negative …
  { at: w(61), kind: "black", d: 1 }, // … a black frame …
  { at: w(61) + 1, kind: "inv", d: 1 }, // … the slam word lands negative for one frame
  { at: w(63), kind: "strobe", d: 5 }, // "one" (month) — the footage and its caption strobe
  { at: w(65) - 2, kind: "flash", d: 2 }, // "month." full stop
  { at: w(73) - 1, kind: "pre" }, // into "About sixty-one million"
  { at: w(77), kind: "inv", d: 1 }, // "hour."
  { at: w(80), kind: "pstrobe", d: 6 }, // FELL — the picture strobes, the red word stays red
  { at: w(85), kind: "nbox", box: [160, 640, 440, 300], box2: [80, 520, 720, 560] }, // "November," on the riser clip
  { at: w(92) - 2, kind: "black", d: 2 }, // the section gap into the blue section (R2)
  { at: w(105) - 5, kind: "flash", d: 2 }, // "value." full stop
  { at: w(116), kind: "inv", d: 1 }, // "bank" (the black card: white → black)
  { at: w(118) - 3, kind: "flash", d: 2 }, // "account." full stop
  { at: w(131) - 1, kind: "pre" }, // into "Their price" (the bed comes back on this frame)
  { at: w(146) - 3, kind: "flash", d: 2 }, // "world." full stop
  { at: w(156) - 3, kind: "flash", d: 1 }, // "dollars." full stop, into the montage
  { at: w(160), kind: "strobe", d: 5 }, // "lose" — the montage links and the words strobe
];
// R4's light leaks — twice a film, screened over a section turn
const OVL = [
  [w(36), "ovl_leakblue", 14],
  [w(146) + 2, "ovl_leakwarm", 12],
];
OVL.forEach(([t, k, d]) => M[k] && FX.push({ at: t, kind: "ovl", k, d, op: 0.8 }));

// ── SOUND (rev 19: the five reels' effects, scored by ear AND by meter — scratchpad/sfx/R*/SFX_R*.md; Timur's rules 16–18 + §2.5.3) ─────────
// Every cue is linked to a visual and lasts exactly as long as it (rule 18): it starts on the visual's first frame (SfxLayer's AUDIO_LEAD
// plays the file's onset on that frame) and is faded out on the frame the move ends. Subtle (rule 16), no ping (rule 17), no riser (§2.5.3).
// Front-loaded as the reels are (≈ half the cues in the first 12 s); nothing on typing, the typewriter, plain footage cuts, the montage
// links or the white flashes; in the last 2 s before the close only the final image's boom (R1's ending boom), ending on the close.
//   click   R5's one-click-per-word on a card and its click trains on a strobe / a tile build (one click per changed frame)
//   dclick  R1's double-click on a logo / burst cut
//   thump   R3's thump on each hook-figure landing (the same sample each time)
//   sweep   R2's soft down-sweep on a picture's arrival (1 kHz → 300 Hz, 9–12 f)
//   whoosh  R2's one soft whoosh on the frame-grow
//   boom    R2/R4's wide low boom on a section turn / a loss word
//   impact + subdrop  R3's loudest moment (GONE): an impact and a sub drop under it
// The kit's files (public/sfx/ov_*.wav, Openverse CC0 / CC BY — SFX_SOURCES.md), one sample per kind, reused; SfxLayer holds their levels.
const SND = { click: "ov_click", dclick: "ov_dclick", thump: "ov_thump", sweep: "ov_sweep", whoosh: "ov_whoosh", boom: "ov_boom", impact: "ov_impact", subdrop: "ov_subdrop" };
const SFX = [];
const fx = (s, at, dur, vol = 1, fade) => SFX.push({ s: SND[s], at, dur, fade: fade ?? Math.max(2, Math.round(dur / 3)), vol });
// HOOK
fx("thump", w(5), 8, 0.42); // "$1" lands (levels: sfxmix42.py, each cue −16…−24 dB under voice + bed)
fx("sweep", w(6), 9, 0.29); // the notes fan in
fx("thump", w(7), 8, 0.6); // "MILLION" lands
[0, 2, 4].forEach((d) => fx("click", w(8) + d, 2, 0.8, 1)); // the strobe on "dollars.": one click per negative frame
fx("click", w(14), 4, 0.65); // STRAIGHT. cut on
fx("click", w(22), 3, 0.7); // the NVIDIA tiles: the first tile …
fx("click", w(22) + 4, 3, 0.6); // … and the last
for (let i = 23; i <= 29; i++) fx("dclick", cw(i), 6, i === 23 ? 0.4 : 0.55); // the burst of hardware cuts
fx("click", w(30), 4, 0.55); // AI. punches in
fx("sweep", w(50), 12, 0.38); // the Forbes clip drifts up into the line
fx("thump", w(59), 8, 0.55); // "$44" flickers in
fx("impact", w(61), w(62) - w(61), 0.25, 5); // GONE: the black frame, the negative slam
fx("subdrop", w(61), w(62) - w(61), 0.265, 5); // impact + sub drop together ≈ −16 dB under voice + bed
fx("whoosh", w(65), 26, 0.5); // the server aisle frame-grows in (26 f)
fx("boom", w(80), w(82) - w(80), 0.38, 6); // FELL clears its blur under the picture strobe
[86, 87, 88, 89, 90].forEach((i) => fx("click", i === 86 ? w(86) - 3 : w(i), 3, i === 87 ? 1.0 : i === 89 ? 0.6 : 0.7)); // THEIR / WORST / MONTH / SINCE / 2022.
[105, 106, 107].forEach((i) => fx("click", i === 105 ? w(105) - 3 : w(i), 3, 0.7)); // AND / HERE'S / THE
fx("click", w(108), 3, 1.0); // THING.
fx("click", w(112) + 2, 3, 0.9); // NEVER (after its blank blink frame)
fx("boom", w(118), 30, 0.33, 12); // the breather: the framed clip arrives and shrinks; the song drops out
fx("subdrop", w(131) - 1, 10, 0.27, 4); // the song comes back on the pre-negative frame
fx("thump", w(133), 18, 0.27, 8); // DID. grows in (18 f)
fx("boom", w(161), 25, 0.36, 10); // the black hole punches in on "anything?"
// Switched bed changes linked to picture events (R2): under the counter the song drops to 40 % and slams back 1 f after the figure lands;
// the breather (R2's 3.6-s drop-out in the last third) holds only the voice, the song back on the pre-negative frame.
const BED_CUTS = [
  [w(97), w(100) + 1, 0.4],
  [w(118), w(131) - 1, 0],
];

// ── GUARDS ────────────────────────────────────────────────────────────────────────────────────────
// Timur's rev 3/4 rule: a downloaded file at most TWICE in the film, the two uses ≥ 3 s apart. Consecutive shots of one key count once;
// clips inside type components (Inset, ClipWord, Float, the sandwich's note) are listed here.
const INNER = [
  ["bill", w(6)], // the hook's $100 notes
  ["qct_nic", w(14)], // STRAIGHT.
  ["p_portrait", w(47)], // the typewriter's stuck photos
  ["p_ces", w(49)],
  ["sh_c", w(50)], // Forbes [clip] had him at
  ["sh_f", w(118)], // the breather's framed clip
  ["hv_a", w(134)], // He fell out of [clip] Forbes'
  ["p_computexB", w(140)], // TOP 10
  ["p_computexA", w(141)],
];
SHOTS.forEach((s) => {
  if (s.to - s.from < 2 && s.from < CLOSE_AT) throw new Error(`Main11: shot ${s.k ?? s.card} at ${s.from} is ${s.to - s.from} f (min 2)`);
});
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
export const SFXLIST = SFX; // (for sfxmix42.py: the cues and the switched bed)
export const BEDCUTS = BED_CUTS;

export const Main11 = ({ solo }) => (
  <Film11 shots={SHOTS} texts={T} fx={FX} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_yeat.mp3" bedVol={0.165} bedCuts={BED_CUTS} sfx={SFX} solo={solo} />
);
