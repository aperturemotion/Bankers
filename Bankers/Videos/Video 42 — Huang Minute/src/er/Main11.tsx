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
import { Film11, Cap, Line, Build, Big, Stack, Slam, Fig, BoxType, Typed, ClipWord, Inset, Float, Sandwich, K } from "./r11";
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

// HOOK — "In November, one man lost about a million dollars. Every minute. For thirty days straight."
at(0, "rf_dark", { start: 40, move: true, push: [1.3, 1.04], focus: [52, 50] }); // the RTX card out of the dark (its pull-back is the shot's own reveal)
at(w(2), "art_eye_macro", { look: "bw", push: [1.12, 1.32] }); // "one man" — an eye, no face yet
at(w(4), "rf_install"); // "lost" (its negative one frame early)
at(w(5), "vig"); // R1 0–50: the type sandwich on the grey vignette — $1 / the real $100 note / MILLION, each on its own word
// "Every minute." — the TIME chain, the two words held still on top
mont(w(9), [
  ["art_time_clockblack", 4, "thrneg"],
  ["art_time_movement", 3, "blue"],
  ["art_time_sandglass", 3, "clean"],
  ["art_time_clockmacro", 3, "neg", { focus: [6, 72] }],
  ["art_time_dial", 4, "glow"],
  ["art_time_melencolia", 3, "blue", { focus: [55, 45] }],
]);
at(w(9) + 20, "rtx_line", { start: 20 }); // three RTX cards (rev 9: Timur's pick for "every minute")
// "For thirty days straight."
at(w(11), "rtx_front", { start: 10 });
at(w(13), "q_super", { start: 30 });
at(w(14), "white"); // STRAIGHT. — R5's footage-filled word on white, shrinking

// "That's Jensen Huang, the man who runs Nvidia, the company behind the chips that power AI."
at(w(15), "p_chairA", { look: "bw", push: [1.04, 1.12], focus: [50, 35] });
at(w(16), "p_portrait", { look: "bw", push: [1.06, 1.14], focus: [50, 28] }); // R2 "Drew Houston": the name over B/W cuts of him
at(w(17), "p_talkB", { look: "bw", push: [1.04, 1.1], focus: [50, 28] });
at(w(18), "hq_endeavor", { push: [1.06, 1.14] });
at(w(22), "nv_wall", { look: "blue", enter: "tiles", push: [1.04, 1.1], focus: [52, 0] }); // R5 f15–19: the 3×3 tile reveal (the green wall in the blues, I.14)
at(w(23), "rtx_die", { start: 0 });
at(w(25), "v_chip", { start: 75, focus: [38, 50] });
at(w(27), "q_board", { start: 10 });
mont(w(28), [
  ["art_power_lightning", 3, "blue"],
  ["art_power_adam", 4, "thrneg"],
  ["art_power_neurons", 3, "neg"],
  ["art_power_gpudie", 3, "blue"],
  ["art_power_galvani", 3, "bw"], // (its 1-f negative before AI. must not turn orange)
]);
at(w(30), "blue", { enter: "punch" }); // AI. — the accent card (the references' red card), a punch-in (R5 IT f58)

// "On the thirtieth of October, his fortune was about one hundred seventy-seven billion dollars."
at(w(31) - 3, "type"); // R1 243–279: the black typing card, cut in EMPTY 3 f before its first word
at(w(36), "p_lecture", { push: [1.04, 1.1], focus: [50, 35] });
at(w(40), "rtx_hero", { start: 0, focus: [20, 80] });
at(w(43), "rf_slant", { start: 20 });

// "By the first of December, Forbes had him at one hundred thirty-three billion. That's forty-four billion gone in one month."
at(w(45) - 3, "white"); // R4 475–509: the typewriter on white (cut in empty), his Computex clip stuck under it
at(w(50), "white"); // R1 281–311: "Forbes [clip] had him at" — the hearing clip inline on white
at(w(54), "v_board", { start: 10 });
at(w(58), "q_sled", { start: 10 });
at(w(60), "rf_install", { start: 40, look: "bw" });
at(w(61), "voa_burnt", { start: 40, look: "bw", dim: 0.45 }); // GONE (R3: negative, black, the slam word)
mont(w(62), [
  ["art_eye_engraving", 4, "thr"],
  ["art_eye_section", 3, "cyan"],
  ["art_eye_aperture", 3, "blue"],
  ["rtx_fan", 6, "clean", { start: 10, focus: [80, 70] }],
  ["art_eye_silicondisc", 4, "blue", { focus: [82, 50] }],
  ["art_eye_macro2", 3, "blue", { focus: [31, 50] }],
  ["art_eye_sgra", 3, "clean"],
  ["art_eye_eclipse", 12, "clean", { push: [1.0, 1.1] }],
]);

// "About one and a half billion a day. About sixty-one million an hour."
at(w(65), "dc_aisle", { enter: "grow", push: [1.04, 1.12] }); // R2 384–411: the frame-grow into a new section
at(w(70), "rf_peg", { start: 60, look: "bw" });
at(w(73), "q_super", { start: 60 });
at(w(76), "rf_cable", { start: 60 }); // "an hour." (rev 18: the centred hourglass sat under the held $61 — I.21; cables run across the frame)

// "Nvidia's shares fell about twenty-five percent in November, their worst month since twenty twenty-two."
at(w(78), "nyse_floor", { push: [1.04, 1.12], focus: [50, 40] });
mont(w(80), [
  ["art_fall_icarus2", 4, "clean"],
  ["art_fall_phaeton", 3, "thr"],
  ["art_fall_crash1929", 4, "bw"],
  ["art_fall_ixion", 3, "neg"],
  ["art_fall_giants", 3, "thrblue"],
]);
at(w(82), "nyse_bw", { look: "blue", push: [1.1, 1.22], focus: [55, 100] }); // rev 11c: one steady blue print under 25%
at(w(84), "q_riser", { start: 10 });
at(w(86) - 3, "white"); // R3 157–190 / R5 1281: the white re-centring build, the 1870s ticker on the paper

// "The whole company lost around one point two six trillion dollars in value." — R1's colour section: the blue duotone (no negatives in it)
at(w(92), "hq_aerial", { look: "blue", push: [1.3, 1.4], focus: [48, 100] });
at(w(95), "qct_rack", { start: 10, look: "blue" });
at(w(97), "hq_sign", { look: "blue", push: [1.22, 1.32], focus: [48, 30] });
at(w(101), "p_ces", { look: "blue", push: [1.06, 1.14] });
at(w(103), "rf_cable", { start: 10, look: "blue" });

// "And here's the thing. That money was never sitting in a bank account."
at(w(105) - 3, "white"); // R5's final white card: small caps re-centring, then the big word — no picture
at(w(109), "b_stack", { start: 20, look: "bw" }); // the one literal-money line keeps its bills
at(w(112), "blue"); // NEVER (R5 blink)
mont(w(113), [
  ["art_money_goldpour", 5, "clean"],
  ["art_money_banknote", 4, "thr"],
  ["art_money_goldbars", 4, "glow"],
  ["art_money_deposit", 4, "blue"],
  ["art_money_coin", 3, "neg"],
  ["art_money_vault", 23, "bw", { push: [1.02, 1.14] }],
]);

// "He still holds almost all of his shares. The shares didn't go anywhere. Their price did." — R1's B/W stretch on the person
at(w(118), "p_talkA", { look: "bw", push: [1.04, 1.1], focus: [50, 30] });
at(w(121), "p_gesture", { look: "bw", push: [1.05, 1.12], focus: [50, 30] });
at(w(123), "p_chairB", { look: "bw", push: [1.05, 1.12], focus: [50, 32] });
at(w(126), "q_mgx", { start: 10, dim: 0.4 }); // + R1 F5's floating pictures, one per word
at(w(131), "rf_hands", { start: 10 });
at(w(133), "black"); // DID.

// "He fell out of Forbes' top ten richest people in the world."
at(w(134), "blue"); // R4 F: the framed hearing clip on the accent ground, shrinking, the words around it
at(w(139), "white"); // TOP 10 — two photos of him stuck on (R4 "irreplaceable")
at(w(143), "art_world_bluemarble", { push: [1.0, 1.08], fit: "contain" });

// "And he's still worth about one hundred thirty-three billion dollars."
at(w(146), "p_gesture2", { enter: "grow", push: [1.04, 1.1], focus: [50, 35] });
at(w(151), "rf_bench", { start: 10 });
at(w(153), "rtx_hero", { start: 40, focus: [22, 80] });
at(w(154), "q_sign", { start: 20, dim: 0.35 });

// "So did he actually lose anything?"
at(w(156), "p_seated", { dim: 0.15, push: [1.04, 1.12], focus: [50, 35] });
at(w(159), "p_gesture", { look: "bw", push: [1.1, 1.16], focus: [50, 30] });
mont(w(160), [
  ["art_eye_macro3", 3, "neg"],
  ["art_eye_section", 3, "red"],
  ["art_eye_engraving", 2, "thr", { focus: [50, 100], push: [1.34, 1.4] }],
  ["art_eye_eclipse", 3, "cyan"],
]);
at(w(161), "art_eye_blackhole", { look: "blue", enter: "punch", push: [1.0, 1.24] }); // "anything?" — the black hole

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

// HOOK
caps([["IN NOVEMBER,", 0], ["ONE MAN", 2], ["LOST", 4]], w(5));
tx(w(5), w(9), (lf) => (
  <Sandwich lf={lf} len={w(9) - w(5)} top="$1" topAt={0} cut="bill" cutAt={w(6) - w(5)} bottom="MILLION" bottomAt={w(7) - w(5)} topSize={600} bottomSize={205} y={930} />
));
tx(w(9), w(11), (lf) => <Line lf={lf} words={L(w(9), ["every", 9], ["minute.", 10])} size={124} y={960} weight={600} shadow />);
caps([["FOR THIRTY", 11], ["DAYS", 13]], w(14));
tx(w(14), w(15), (lf) => <ClipWord lf={lf} text="STRAIGHT." k="qct_nic" start={10} len={w(15) - w(14)} size={185} id="straight" look="glow" />);

// "That's Jensen Huang," — the name in sentence case over the B/W cuts, each word sliding in on its frame (R4 C)
caps([["THAT'S", 15]], w(16));
tx(w(16), w(18), (lf) => (
  <>
    <Line lf={lf} words={L(w(16), ["Jensen", 16])} size={210} weight={700} track={-0.08} y={1190} shadow enter="r4" />
    <Line lf={lf} words={L(w(16), ["Huang,", 17])} size={210} weight={700} track={-0.08} y={1400} shadow enter="r4" />
  </>
));
caps([["THE MAN", 18], ["WHO RUNS", 20]], w(22));
tx(w(22), w(23), () => <Big text="NVIDIA," size={170} weight={700} track={-0.05} y={1330} shadow />);
caps([["THE COMPANY", 23], ["BEHIND THE", 25], ["CHIPS", 27]], w(28));
tx(w(28), w(30), (lf) => <Line lf={lf} words={L(w(28), ["that", 28], ["power", 29])} size={124} y={960} shadow />);
tx(w(30), w(31) - 3, (lf) => <Slam lf={lf} text="AI." color={K.white} size={720} enter="punch" />);

// "On the 30th of October," — R1's white-block typing on the black card; the moving clip lands under it (a 1-f white box first)
tx(w(31) - 3, w(36), (lf) => (
  <>
    <BoxType lf={lf} words={L(w(31) - 3, ["On", 31], ["the", 32], ["30th", 33], ["of", 34], ["October,", 35])} size={96} y={640} />
    <Inset k="qct_dimm" start={20} lf={lf} at={w(33) - (w(31) - 3)} len={w(36) - w(33)} y={1100} w={900} h={506} move="drift" />
  </>
));
caps([["HIS FORTUNE", 36], ["WAS ABOUT", 38]], w(40));
tx(w(40), w(45) - 3, (lf) => <Fig lf={lf} num="$177" unit="BILLION" numAt={w(42) - w(40)} unitAt={w(43) - w(40)} mode="flicker" y={820} size={330} />);

// "By the first of December," — R4's typewriter (30 a second, a thin bar cursor, the giant pale echo), the Computex clip stuck under it
tx(w(45) - 3, w(50), (lf) => (
  <>
    <Typed lf={lf} at={3} text="By the first of December," size={84} y={560} color={ink} cursor={K.blue} />
    <Inset k="hv_a" start={45} lf={lf} at={w(47) - (w(45) - 3)} len={w(50) - w(47)} y={1080} w={940} h={528} keyline={null} move="shrink" />
  </>
));
// "Forbes [clip] had him at" — R1 F7: the clip inside the sentence, drifting up into place
tx(w(50), w(54), (lf) => (
  <>
    <Line lf={lf} words={L(w(50), ["Forbes", 50])} size={120} y={560} color={ink} weight={600} />
    <Inset k="sh_c" start={20} lf={lf} at={0} len={w(54) - w(50)} y={960} w={880} h={496} keyline={null} move="drift" />
    <Line lf={lf} words={L(w(50), ["had", 51], ["him", 52], ["at", 53])} size={120} y={1360} color={ink} weight={600} />
  </>
));
// $133 — R3 212–239: the figure flickers in at random opacity, on twos, then holds
tx(w(54), w(58), (lf) => <Fig lf={lf} num="$133" unit="BILLION." numAt={w(56) - w(54)} unitAt={w(57) - w(54)} mode="opacity" y={820} size={330} />);
caps([["THAT'S", 58]], w(59));
tx(w(59), w(61), (lf) => <Fig lf={lf} num="$44" unit="BILLION" numAt={0} unitAt={w(60) - w(59)} mode="flicker" accent={K.red} unitColor={K.white} y={820} size={380} />);
tx(w(61) + 1, w(62), (lf) => <Slam lf={lf} text="GONE" color={K.red} size={560} />);
tx(w(62), w(65), (lf) => <Line lf={lf} words={L(w(62), ["in", 62], ["one", 63], ["month.", 64])} size={124} y={960} shadow />);

// R1 F12 stacks: the tiny word above, the huge figure, the tiny words below — each cut on in its slot
tx(w(65), w(73), (lf) => (
  <Stack lf={lf} above={L(w(65), ["About", 65])} big={["$1.5", w(66) - w(65)]} below={L(w(65), ["billion", 70], ["a", 71], ["day.", 72])} size={330} small={70} y={900} />
));
tx(w(73), w(78), (lf) => (
  <Stack lf={lf} above={L(w(73), ["About", 73])} big={["$61", w(74) - w(73)]} below={L(w(73), ["million", 75], ["an", 76], ["hour.", 77])} size={360} small={70} y={900} />
));

caps([["NVIDIA'S", 78], ["NVIDIA'S SHARES", 79]], w(80));
tx(w(80), w(82), (lf) => <Slam lf={lf} text="FELL" color={K.red} size={480} enter="blur" />);
tx(w(82), w(84), (lf) => <Fig lf={lf} num="25%" numAt={0} y={1330} size={400} />);
caps([["IN NOVEMBER,", 84]], w(86) - 3);
tx(w(86) - 3, w(92) - 2, (lf) => {
  const o = w(86) - 3;
  return (
    <>
      <Inset k="art_fall_ticker" lf={lf} at={3} len={w(92) - w(86)} y={620} w={560} h={700} look="clean" fit="contain" push={[1.04, 1.04]} keyline={null} blend="multiply" box={false} move="none" />
      <Build lf={lf} words={L(o, ["THEIR", 86])} y={1020} size={60} color={ink} />
      {lf >= w(87) - o && <Slam lf={lf - (w(87) - o)} text="WORST" color={K.blue} size={360} y={1230} />}
      <Build lf={lf} words={L(o, ["MONTH", 88], ["SINCE", 89], ["2022.", 90])} y={1440} size={60} color={ink} />
    </>
  );
});

// $1.26 trillion — R2 1353–1425: the counter rolls on twos from "one", lands on "six", the unit on "trillion"
caps([["THE WHOLE", 92], ["COMPANY", 94], ["LOST", 95]], w(97));
tx(w(97), w(103), (lf) => <Fig lf={lf} num="$1.26" unit="TRILLION" rollAt={0} numAt={w(100) - w(97)} unitAt={w(101) - w(97)} mode="roll" unitColor={K.white} y={820} size={300} />);
caps([["IN VALUE.", 103]], w(105) - 3);

tx(w(105) - 3, w(109), (lf) => {
  const o = w(105) - 3;
  return (
    <>
      <Build lf={lf} words={L(o, ["AND", 105], ["HERE'S", 106], ["THE", 107])} y={860} size={64} color={ink} />
      {lf >= w(108) - o && <Slam text="THING." color={K.blue} size={340} y={1080} />}
    </>
  );
});
caps([["THAT MONEY", 109], ["WAS", 111]], w(112));
tx(w(112), w(113), (lf) => <Slam lf={lf} text="NEVER" color={K.white} size={430} enter="blink" />);
tx(w(113), w(118), (lf) => (
  <>
    <Line lf={lf} words={L(w(113), ["sitting", 113], ["in", 114], ["a", 115])} size={112} y={890} shadow />
    <Line lf={lf} words={L(w(113), ["bank", 116], ["account.", 117])} size={112} y={1020} shadow />
  </>
));

// "He still holds / almost all / of his shares." — R2: a pre-laid sentence-case block held across three B/W cuts
tx(w(118), w(126), (lf) => (
  <>
    <Line lf={lf} words={L(w(118), ["He", 118], ["still", 119], ["holds", 120])} size={104} y={1190} shadow />
    <Line lf={lf} words={L(w(118), ["almost", 121], ["all", 122])} size={104} y={1300} shadow />
    <Line lf={lf} words={L(w(118), ["of", 123], ["his", 124], ["shares.", 125])} size={104} y={1410} shadow />
  </>
));
// "The shares didn't go anywhere." — R1 F5: small borderless pictures burst out around the words, one per word, and drift
tx(w(126), w(131), (lf) => {
  const o = w(126);
  return (
    <>
      <Float k="h100" lf={lf} at={w(127) - o} x={270} y={470} w={420} h={280} />
      <Float k="nyse_floor" lf={lf} at={w(128) - o} x={815} y={500} w={400} h={280} />
      <Float k="hq_aerial" lf={lf} at={w(129) - o} x={270} y={1390} w={420} h={280} focus={[48, 70]} />
      <Float k="sh_a" lf={lf} start={30} len={w(131) - w(129)} at={w(130) - o} x={810} y={1360} w={420} h={236} />
      <Line lf={lf} words={L(o, ["The", 126], ["shares", 127], ["didn't", 128], ["go", 129])} size={76} y={850} shadow />
      {lf >= w(130) - o && <Big text="anywhere." size={170} y={990} shadow />}
    </>
  );
});
caps([["THEIR PRICE", 131]], w(133));
tx(w(133), w(134), (lf) => <Slam lf={lf} text="DID." color={K.red} size={520} enter="grow" />);

// "He fell out of / [clip] / Forbes'" — R4 F: the framed clip on the accent ground, shrinking ease-out on twos
tx(w(134), w(139), (lf) => (
  <>
    <Line lf={lf} words={L(w(134), ["He", 134], ["fell", 135], ["out", 136], ["of", 137])} size={104} y={560} />
    <Inset k="sh_g" start={30} lf={lf} at={0} len={w(139) - w(134)} y={960} w={900} h={506} move="shrink" />
    <Line lf={lf} words={L(w(134), ["Forbes'", 138])} size={150} y={1370} weight={600} />
  </>
));
tx(w(139), w(143), (lf) => (
  <>
    <Float k="p_computexB" lf={lf} at={w(140) - w(139)} x={300} y={700} w={420} h={280} burst={false} />
    <Float k="p_computexA" lf={lf} at={w(141) - w(139)} x={790} y={1150} w={420} h={280} burst={false} />
    <Slam text={lf >= w(140) - w(139) ? "TOP 10" : "TOP"} color={K.blue} size={380} y={910} />
    <Build lf={lf} words={L(w(139), ["RICHEST", 141], ["PEOPLE", 142])} y={1440} size={60} color={ink} />
  </>
));
caps([["IN THE WORLD.", 143]], w(146), { y: 1560 });

caps([["AND HE'S", 146], ["STILL WORTH", 148]], w(150));
tx(w(150), w(156), (lf) => (
  <Stack lf={lf} above={L(w(150), ["about", 150])} big={["$133", w(153) - w(150)]} below={L(w(150), ["billion", 154], ["dollars.", 155])} size={360} small={72} y={900} />
));

caps([["SO DID", 156], ["SO DID HE", 158], ["ACTUALLY", 159]], w(160));
tx(w(160), w(161), () => <Big text="lose" size={360} weight={600} track={-0.07} y={960} shadow />);
tx(w(161), CLOSE_AT, () => <Big text="anything?" size={205} weight={600} track={-0.07} y={1000} shadow />);

// ── THE FX TRACK (the references' effects, word-synced; RULES.md A) ─────────────────────────────────────────────────
// Whole-frame negatives (type included) where the type is white or black; the picture-only negative (pinv/pstrobe) where the type is red,
// so a loss word never turns cyan; no negative ever on a blue card or the blue-duotone section (its negative is orange).
const FX = [
  { at: w(4) - 1, kind: "pre" }, // "lost": the next shot's negative one frame early (R1 f55/148/444)
  { at: w(8), kind: "strobe", d: 5 }, // "dollars.": three negatives two frames apart on the sandwich (R1 31/33/35)
  { at: w(9) - 2, kind: "flash", d: 1 }, // the full stop (R1 143)
  { at: w(15) - 1, kind: "pre" }, // out of STRAIGHT. into the B/W cuts
  { at: w(17), kind: "nbox", box: [790, 300, 260, 240], box2: [700, 200, 380, 460] }, // "Huang,": a local negative box, then a bigger one 2 f later (R1 361/363)
  { at: w(30) - 1, kind: "inv", d: 1 }, // the last chain link before AI.
  { at: w(45) - 6, kind: "flash", d: 2 }, // "dollars." full stop
  { at: w(58) - 2, kind: "flash", d: 1 }, // "billion." full stop
  { at: w(61) - 1, kind: "inv", d: 1 }, // R3 GONE: the $44 frame negative …
  { at: w(61), kind: "black", d: 1 }, // … a black frame …
  { at: w(61) + 1, kind: "inv", d: 1 }, // … the slam word lands negative for one frame
  { at: w(63), kind: "strobe", d: 5 }, // "one" — the eye chain and its words strobe
  { at: w(65) - 2, kind: "flash", d: 2 }, // "month." full stop
  { at: w(73) - 1, kind: "pre" }, // into "About sixty-one million"
  { at: w(77), kind: "inv", d: 1 }, // "hour."
  { at: w(80), kind: "pstrobe", d: 6 }, // FELL — the picture strobes, the red word stays red
  { at: w(85), kind: "nbox", box: [160, 640, 440, 300], box2: [80, 520, 720, 560] }, // "November," (not on the blue print: its negative is orange)
  { at: w(92) - 2, kind: "black", d: 2 }, // the section gap into the blue-duotone section (R2)
  { at: w(105) - 5, kind: "flash", d: 2 }, // "value." full stop
  { at: w(116), kind: "inv", d: 1 }, // "bank"
  { at: w(118) - 3, kind: "flash", d: 2 }, // "account." full stop
  { at: w(128), kind: "nbox", box: [60, 330, 440, 300], d: 2 }, // R4: 2-f negative boxes on the landing pictures
  { at: w(129), kind: "nbox", box: [580, 1230, 460, 300], d: 2 },
  { at: w(131) - 1, kind: "pre" }, // into "Their price"
  { at: w(146) - 3, kind: "flash", d: 2 }, // "world." full stop
  { at: w(160), kind: "strobe", d: 5 }, // "lose" — the eye chain and the word strobe
];
// R4's light leaks — twice a film, screened over a section turn
const OVL = [
  [w(36), "ovl_leakblue", 14],
  [w(146) + 2, "ovl_leakwarm", 12],
];
OVL.forEach(([t, k, d]) => M[k] && FX.push({ at: t, kind: "ovl", k, d, op: 0.8 }));

// ── SOUND (RULES.md J: a low hit under a slam word or a strobe; the bed drops out for 2 f before a slam; nothing on plain cuts) ──────────
const SFX = [];
[w(14), w(30), w(80), w(87), w(108), w(112), w(133), w(139)].forEach((t) => SFX.push({ s: "thud", at: t, dur: 22, fade: 8, vol: 0.45 }));
[w(8), w(63), w(160)].forEach((t) => SFX.push({ s: "sub", at: t, dur: 18, fade: 8, vol: 0.32 }));
SFX.push({ s: "ee_impact_dramatic_bass_hit", at: w(61) + 1, dur: 40, fade: 12, vol: 0.5 }); // GONE
SFX.push({ s: "sub", at: w(161), dur: 40, fade: 14, vol: 0.4 }); // the black hole
SFX.push({ s: "typing", at: w(31), dur: 34, fade: 6, vol: 0.22 }); // the white-block typing
SFX.push({ s: "typing", at: w(45), dur: 26, fade: 5, vol: 0.28 }); // the typewriter
[w(127), w(128), w(129), w(130), w(140), w(141)].forEach((t) => SFX.push({ s: "ee_click_click_01", at: t, dur: 8, fade: 3, vol: 0.16 })); // the pictures landing
const BED_DIPS = [w(14), w(30), w(61) + 1, w(80), w(112), w(133), w(160)];

// ── GUARDS ────────────────────────────────────────────────────────────────────────────────────────
// Timur's rev 3/4 rule: a downloaded file at most TWICE in the film, the two uses ≥ 3 s apart. Consecutive shots of one key count once;
// clips inside type components (Inset, ClipWord, Float, the sandwich's note) are listed here.
const INNER = [
  ["bill", w(6)], // the hook's $100 note
  ["qct_nic", w(14)], // STRAIGHT.
  ["qct_dimm", w(33)], // On the 30th of October, [clip]
  ["hv_a", w(47)], // By the first of December, [clip]
  ["sh_c", w(50)], // Forbes [clip] had him at
  ["art_fall_ticker", w(86)], // THEIR WORST MONTH
  ["h100", w(127)], // the floating pictures
  ["nyse_floor", w(128)],
  ["hq_aerial", w(129)],
  ["sh_a", w(130)],
  ["sh_g", w(134)], // He fell out of [clip] Forbes'
  ["p_computexB", w(140)], // TOP 10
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
  <Film11 shots={SHOTS} texts={T} fx={FX} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_yeat.mp3" bedVol={0.165} bedDips={BED_DIPS} sfx={SFX} solo={solo} />
);
