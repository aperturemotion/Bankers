// @ts-nocheck
// VIDEO 44 — "If every billionaire shared with everyone" (Bankers Video 11 of 15; the UBS Billionaire Ambitions Report of 3 Dec 2026).
// Built on V43 rev 4's engine (= V42 rev 22's r11.tsx; editorial I.12 + I.14 + I.21–I.26 and the V43 notes): hard cuts on words between
// moving pictures with the type held across the cuts, R1's "$600 / BILLS / BILLION" type sandwich as the hook ("$?" / the $100 fan /
// "YOU GET?") and as its answer ("$2,370" / the fan / "ONCE."), the references' negatives / strobes / flashes at full stops, ONE blue stretch
// (the count), ONE B/W stretch (the year), ≤ 3 figure devices each different (count + roll, flicker, the stack), ONE montage (the crowds), every
// subject whole and centred (`sj` + SJ boxes + MS sizes), steady licensed footage, the voice never cut, the SICKO MODE instrumental (rev 5), the SFX kit
// without clicks.
// A THOUGHT EXPERIMENT: never says the wealth could be paid out as cash. No billionaire's face, no AI image of anyone. Figures only from
// FACTCHECK.md; every file in SOURCES.md.
import React from "react";
import { random, AbsoluteFill, Img } from "remotion";
import { Pic, Inset } from "./r11";
import { Film11, Cap, Line, Build, Slam, Fig, BoxType, ClipWord, Stack, K, on2s, SOFT } from "./r11";
import { aud } from "../bnx/aud";
import { SANS } from "../bnx/fonts";
import { wf as w } from "./take";
import { M } from "./media";
import { SJ } from "./subj";
import { MS } from "./msize";

/** the first key that exists (the shot list names the new footage; a stand-in plays until it lands) */
const P = (...ks) => ks.find((k) => M[k]) ?? ks[ks.length - 1];

// ── THE ROLES (which file plays each part; filled from scratchpad/media_new.json) ───────────────────────────────────────
const V = {
  // the Earth (NASA, PD): orbit clips as cover crops, the whole-globe photos framed whole on black
  earth: "c_earth_limb", // Expedition 65, the limb at day (ISS hardware bottom-right: focus left)
  earth2: "c_earth_storm", // a storm from orbit
  night: "c_earth_night", // Europe/Africa lights from orbit
  globe: "c_blackmarble_globe", // the Black Marble globe turning
  marble: "p_blue_marble_apollo17",
  marble2: "p_blue_marble_2012",
  nightA: "p_black_marble_americas",
  nightE: "p_black_marble_europe_africa",
  ubs1: "p_ubs_tower_logo", // the red keys + UBS wordmark on a tower
  ubs2: "p_ubs_keys_emblem_c", // the three keys carved in stone, 1872 (cut to 5:4, 2026-12-09)
  // WEALTH — 2026-12-09 (Timur: "keep trying for real wealth footage"): real yachts, a private jet, a villa and New York (Mixkit free
  // licence / Coverr, not AI); the coin cut out of its background; the two vaults stay
  yacht: "w_yacht_dock", // a motor yacht moored, whole
  yacht3: "w_yacht_dusk", // a yacht at dusk
  towers: "w_nyc_towers", // the Manhattan towers from the Brooklyn Bridge
  jet: "w_jet", // a private jet on the apron
  yacht2: "w_marina", // a harbour full of yachts
  coin: "coin_center", // the $20 double eagle, cut out, centred behind the figure (precomposed 1080x1920)
  villa: "w_villa", // a stone villa with a pool
  towers2: "w_nyc_night", // the Manhattan skyline at night
  gold: "art_money_deposit", // the safe-deposit vault
  vault: "art_money_vault", // the vault door
  crowd: "c_shibuya_crossing", // the only licensed crowd clip (soft source: framed on the crowd band, never full frame)
  wallst: "p_wall_street",
  bull: "p_charging_bull",
  nyse: "nyse_bw",
  cash: P("c_cash_count", "dl_count"), // hands counting dollar notes
  cash2: "voa_cash",
  stacks: "b_stack", // stacks of $100 notes
  bricks: "dl_bricks",
  pile: "voa_pile",
  press: "b_press",
  sheets: "b_sheets",
  scale: "a_balance_scale",
};
// subject boxes + sizes for the stand-ins (looked at on scratchpad/v44look/stills_sheet.jpg)
Object.assign(SJ, {
  art_money_vault: [0.18, 0.2, 0.88, 0.82], art_money_goldbars: [0.0, 0.25, 1.0, 0.95], art_money_goldpour: [0.35, 0.0, 1.0, 0.9],
  art_money_deposit: [0.0, 0.0, 1.0, 1.0], /* Timur 2026-12-09: the whole wall, the same space left and right */ art_money_banknote: [0.0, 0.0, 1.0, 1.0], nyse_bw: [0.0, 0.1, 0.75, 1.0],
});
Object.assign(MS, {
  art_money_vault: [1892, 1440], art_money_goldbars: [2560, 1440], art_money_goldpour: [2560, 1440], art_money_deposit: [1188, 1440],
  art_money_banknote: [2495, 1333], nyse_bw: [1920, 1271], nyse_floor: [1530, 1920],
});
Object.assign(SJ, {
  w_yacht_dock: [0.0, 0.3, 1.0, 0.85], w_yacht_dusk: [0.08, 0.33, 0.75, 0.75], w_marina: [0.12, 0.3, 0.98, 0.95], w_jet: [0.22, 0.28, 0.96, 0.76],
  w_villa: [0.0, 0.05, 1.0, 0.95], w_nyc_towers: [0.0, 0.05, 1.0, 0.7], w_nyc_night: [0.2, 0.3, 0.9, 0.78],
  // the money clips shown WHOLE (2026-12-09 scan: their cover crops cut the notes off at the edges)
  b_stack: [0, 0, 1, 1], b_press: [0, 0, 1, 1], // the VOA clips carry their logo in the top-right corner: the box stops at x 0.8 so the clamp crops it off
  dl_bricks: [0, 0, 0.8, 1], voa_pile: [0, 0, 0.8, 1], dl_count: [0.05, 0, 0.8, 1], voa_cash: [0.05, 0, 0.8, 1],
});
const MONEY2 = { sa: [540, 1330], maxw: 0.86, maxh: 0.3 }; // Timur 2026-12-09: the $19.7 money clips, one size, room on every side
const MIDLOW = { sa: [540, 1330], maxw: 0.94, maxh: 0.38 }; // a whole picture centred under a figure held high
// ★ Timur 2026-12-09: every visual centred on x 540 and WHOLE; whole objects (the Earth, the emblem, the logo) as large as fits and STILL
const WHOLE = (subj, o = {}) => ({ subj, sa: [540, 960], maxw: 0.96, maxh: 0.9, push: [1, 1], ...o });
const EARTH_A = [0.17, 0.17, 0.835, 0.845]; // the Apollo 17 globe in its photo
const EARTH_B = [0.07, 0.07, 0.93, 0.93]; // the 2012 Blue Marble globe
const LIMB = { focus: [28, 45] }; // the ISS truss sits bottom-right of the limb clip
const NIGHT = { start: 100, focus: [55, 40] }; // the lights come in from source frame ~100


// ── THE PICTURE TRACK ─────────────────────────────────────────────────────────────────────────────
const SH = [];
const CARDS = ["blue", "navy", "deep", "light", "white", "red", "black", "vig", "type", "logo"];
const at = (from, k, p = {}) => {
  if (!M[k] && !CARDS.includes(k)) throw new Error("Main11: unknown media key " + k);
  SH.push({ from, ...(M[k] ? { k } : { card: k }), enter: "cut", look: "clean", ...p });
};
// seeded footage→footage cut offsets (RULES M): {0: 40 %, −1: 25 %, −2: 15 %, −3: 10 %, +1: 10 %}
const cw = (i) => {
  const r = random(`cut-${i}`);
  return w(i) + (r < 0.4 ? 0 : r < 0.65 ? -1 : r < 0.8 ? -2 : r < 0.9 ? -3 : 1);
};
// I.26 subject framing: the subject's box in the source (fractions, SJ from the footage report), whole and centred above the caption line
const sj = (subj, o = {}) => ({ subj, sa: [540, 800], maxw: 0.94, maxh: 0.55, ...o });
const S = (k, o = {}) => (SJ[k] ? sj(SJ[k], o) : {});
const art = (subj, o = {}) => ({ subj, sa: [540, 960], maxw: 0.94, maxh: 0.9, ...o });
/** THE montage (one per film): frozen rhyming links 2–5 f ({2: 60 %, 3: 30 %, 4: 7 %, 5: 3 %}), never > 3 equal lengths in a row. */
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
    SH.push({ from: t, k, look, enter: "cut", step: true, push: [1.08, 1.08], ...S(k, { sa: [540, 960], maxw: 0.94, maxh: 0.9 }), ...(extra ?? {}) });
    t += d;
    n++;
  }
  return t;
};
const LOWTYPE = { sa: [540, 700], maxh: 0.5 }; // the subject above the hook's type (it sits low)
const LOWSUBJ = { sa: [540, 1450], maxw: 0.92, maxh: 0.36 }; // the subject under a figure held high

// HOOK — "If every billionaire on Earth split their money with everyone alive, how much would you get?" The pictures cut on the words under
//   R1's mixed-scale lines (small words, ONE huge word); on "how" the ground cuts to R1's grey vignette and the type sandwich builds: "$?" /
//   the fan of real $100 notes on "would" / "YOU GET?".
at(0, V.earth, { push: [1.0, 1.04], ...LIMB }); // frame 0: the Earth turning — v1's opener restored (Timur 2026-12-09: "keep it as it was before with the Earth … only for the first seconds")
at(w(2), V.yacht, { push: [1.03, 1.07], ...S(V.yacht, LOWTYPE) }); // "billionaire"
at(w(4), V.marble, WHOLE(EARTH_A, { fill: "black" })); // "Earth" — the whole globe, centred and still
at(w(5), V.stacks, { start: 25, ...S(V.stacks, LOWTYPE) }); // "split their money"
at(w(8), V.crowd, { ...S(V.crowd, { ...LOWTYPE, maxs: 0.9 }) }); // "with everyone alive,"
at(w(11), "vig"); // "how much would you get?" — the type sandwich

// THE REPORT — "On the third of December, UBS counted them. For the first time ever,"
at(w(16), "type", { step: true }); // R1's typing card
const UBSF = WHOLE([0, 0, 1, 1], { sa: [540, 600], maxw: 0.88, maxh: 0.42 }); // Timur 2026-12-09: "cancel the zoom in of both UBS visuals … a format similar to the scene at 15 s" — the whole photo framed at 88 % over its own blur, room on all four sides, above the UBS type, no push
at(w(21), V.ubs1, UBSF); // U B S — the whole tower photo, framed, still
at(cw(24), V.ubs2, UBSF); // "counted them." — the keys and 1872 (5:4 cut), framed, still
at(w(26), "white"); // FOR THE FIRST TIME (R3/R5 re-centring build)
at(w(30), "blue", { enter: "punch" }); // EVER,

// THE COUNT — the film's one BLUE stretch (w31 → w47), stepped: the wealth low, the figures above.
at(w(31), V.towers, { look: "blue", step: true, push: [1.03, 1.06], ...S(V.towers) }); // "there are"
at(w(33), "w_jet_c", { look: "blue", ...WHOLE([0, 0, 1, 1], { ...LOWSUBJ, maxw: 0.88 }) }); // the jet whole, blurred room left and right (Timur 2026-12-09) // "more than" — FIGURE DEVICE 1 (R2's counter)
at(w(36), V.yacht2, { look: "blue", ...WHOLE([0, 0, 1, 1], { ...LOWSUBJ, maxw: 0.88 }) }); // "thousand" — the marina whole, framed like the jet before it: blurred room left and right (Timur 2026-12-09: "make sure that it also has spaces on left and on the right like the photo of the plane")
at(w(37), V.coin, { look: "blue", step: true, push: [1, 1] }); // "billionaires." — the coin, cut out, centred behind "3,000" (Timur 2026-12-09)
at(w(38), V.towers2, { look: "blue", step: true, push: [1.0, 1.03], ...S(V.towers2, { sa: [540, 1330], maxw: 0.92, maxh: 0.36 }) }); // "Three thousand three hundred and two," — the roll
at(w(43), V.gold, { look: "blue", step: true, push: [1, 1], ...S(V.gold, { sa: [540, 1000], maxw: 0.88, maxh: 0.62 }) }); // "two," lands — the vault centred and larger
at(w(44), V.vault, { look: "blue", step: true, ...WHOLE([0, 0, 1, 1], { sa: [540, 880], maxw: 0.88, maxh: 0.62 }) }); // sa 1000 → 880 (Timur 2026-12-09: "move it a bit higher so the 3,302 billionaires caption is in the middle of the photo, and TO BE EXACT on the blurred background"): 950×723, y 519–1241 // "to be exact." — the whole vault door at 88 %, blurred room left and right like the deposit vault before it (Timur 2026-12-09: "when the vault photo appears, make sure it also has the space on the left and right")

// THE PILE — "Together they own nineteen point seven trillion dollars. A record."
at(w(47), "w_pool", WHOLE([0, 0, 1, 1], { sa: [540, 880], maxw: 0.88, maxh: 0.5 })); // "Together" — a pool terrace (rev 5: the towers' second use replaced), centred, blurred room left and right
at(cw(49), "w_gold_bars", WHOLE([0, 0, 1, 1], { sa: [540, 880], maxw: 0.88, maxh: 0.5 })); // "they own" — gold bars on a shelf (rev 5: the jet's second use replaced), the same box as the pool
at(w(50), V.stacks, { start: 45, ...S(V.stacks, MIDLOW) }); // FIGURE DEVICE 2 (R3's colour flicker): $19.7 over the notes
at(cw(52), "dl_bricks_c", WHOLE([0, 0, 1, 1], MONEY2)); // "seven" — the dirty bundles, blurred room left and right (Timur 2026-12-09)
at(w(54), "voa_pile_c", WHOLE([0, 0, 1, 1], MONEY2)); // "dollars." — the sliced note, the SAME size and place as the bundles before it
at(w(55), "blue"); // A RECORD.

// THE YEAR — the film's one B/W stretch (w57 → w75)
at(w(57), V.wallst, { look: "bw", push: [1.03, 1.07], focus: [50, 50] }); // "That's up" — the street FULL SCREEN, no blur band (Timur 2026-12-09)
at(w(59), "c_chart_up", { look: "bw", ...WHOLE([0, 0, 1, 1], { maxw: 0.88, maxh: 0.36 }) }); // "almost" — a market chart climbing (Timur 2026-12-09: the bull → something the voice says), centred, blurred room left and right
const YR = { look: "bw", ...WHOLE([0, 0, 1, 1], { sa: [540, 1400], maxw: 0.88, maxh: 0.36 }) }; // rev 5: under the held 25%, three pictures cut on the words
at(w(60), "w_aerial_pools", YR); // "twenty-five percent"
at(w(62), "w_watch", YR); // "in a"
at(w(64), "w_aerial_palms", YR); // "single year."
at(w(66), "black"); // $3.9 with the notes running inside the letters (R5), on black so the pale notes read
at(w(71), V.press, { look: "bw", ...S(V.press) }); // "added" — the presses
at(cw(73), V.nyse, { look: "bw", ...WHOLE([0, 0, 1, 1], { sa: [540, 940], maxw: 0.88, maxh: 0.4 }) }); // "twelve months." — the whole floor photo, blurred room left and right (Timur 2026-12-09)

// THE SPLIT — "Now split nineteen point seven trillion between about eight point three billion people."
at(w(75), "c_pizza", { look: "bw", ...WHOLE([0, 0, 1, 1], { sa: [540, 1400], maxw: 0.88, maxh: 0.36 }) }); // "Now split" — hands taking slices off one plate (rev 5)
at(w(78), "c_usd_stack", { look: "bw", ...WHOLE([0, 0, 1, 1], { sa: [540, 1400], maxw: 0.88, maxh: 0.36 }) }); // "point" — the notes, the same box
at(w(81), V.earth2, { push: [1.0, 1.04] }); // "between" — a straight cut to the sky full screen (Timur 2026-12-09: no zoom-in transition)
at(w(83), V.globe, { ...S(V.globe, { sa: [540, 640], maxh: 0.42, fill: "black" }) }); // "eight point three billion people." — ONE Earth, the lit globe turning, held under the whole 8.3 caption (Timur 2026-12-09: "keep one video of just like one Earth throughout")

// THE ANSWER — "Everyone on Earth gets about two thousand three hundred seventy dollars. Once."
at(w(88), "c_earth_blue", { push: [1, 1] }); // "Everyone on Earth" — the blue curve of the Earth from the ISS, cut vertical from NASA's 4K master (Timur 2026-12-09: the night clip was "low qualified")
at(w(91), "w_cash_hand", { start: 22, ...WHOLE([0.2, 0.15, 0.85, 0.75], { maxw: 1.0, maxh: 0.5, fill: "black" }) }); // "gets about" — a dollar note handed from one hand to another, the note centred on black (Timur: "something else connected to the voiceover")
at(w(93), "vig"); // the hook's stack answers: "$2,370" / the notes / "ONCE."

// THE KICKER — "And then there would be no billionaires left."
at(w(100), "w_yacht_dusk_c", WHOLE([0, 0, 1, 1], { maxw: 0.9, maxh: 0.5 })); // "And then" — the yacht at dusk, cropped a little at every edge, the bow in frame, centred with blur on all four sides (Timur 2026-12-09)
at(cw(102), V.villa, { ...S(V.villa) }); // "there would be" — the villa
at(w(105), "black"); // NO — R3's GONE triplet (negative, black, negative slam)
at(w(106), "blue"); // BILLIONAIRES
at(w(107), "black"); // LEFT.

// "Just 8.3 billion people," — R5's 3×3 GRID (rev 5, Timur's pick 5): nine ordinary people (licensed stock, no one named), the tiles filling one by
//   one from the top-right corner 2 f apart, the line small on top; it replaces the montage of repeated crowds and globes.
at(w(108), "navy");
// "each about $2,370 richer." — hands with the notes; THE BREATHER (the song drops out, the voice alone)
const RICH = WHOLE([0, 0, 1, 1], { sa: [540, 1010], maxw: 0.88, maxh: 0.5 });
at(w(114), "w_cash_100", RICH); // "each about" — crisp new $100 notes turning (Timur 2026-12-09: no "rusty" money)
at(w(118), "c_count_money", RICH); // "three hundred seventy" — someone counting notes into her hand (rev 5: three pictures, not one held 3 s)
at(w(122), "c_couple", RICH); // "richer." — two people laughing

// THE QUESTION — "So is that a lot of money, or a little?"
at(w(123), "white"); // R3/R5's white re-centring build
at(w(130), "blue"); // OR A / LITTLE?

export const CLOSE_AT = 1386;
export const TOTAL = CLOSE_AT + 90;
const SHOTS = SH.filter(Boolean)
  .sort((a, b) => a.from - b.from)
  .map((s, i, arr) => ({ ...s, to: i + 1 < arr.length ? arr[i + 1].from : TOTAL }));

// ── THE TYPE TRACK ──────────────────────────────────────────────────────────────────────────────
const T = [];
const tx = (from, to, draw) => T.push({ from, to, draw });
const caps = (list, end, p = {}) => list.forEach(([t, i], j) => tx(w(i), j + 1 < list.length ? w(list[j + 1][1]) : end, () => <Cap text={t} {...p} />));
const L = (from, ...pairs) => pairs.map(([t, i]) => [t, w(i) - from]);
const ink = K.ink;

/** THE STACK — R1's "$600 / [bills] / BILLION" (CLAUDE.md, the V43 hook rule): the grey radial vignette; the figure huge and black, Inter
 *  Tight 500 at −0.03 em; every letter cuts on light grey and steps to black on twos (#C9C9C9 → #6E6E6E → ink); the real $100 notes land OVER
 *  the figure's lower half and fan in behind the first (3 copies, 2 f apart); the unit word huge under them; a 1-f +4 % step on each
 *  landing, then an ease-out −10 % shrink on twos; a 1-f 6-px blur on the last frame. */
const FAN = [[-10, -9, -3.5], [9, 7, 2.5], [0, 0, 0]]; // three copies of the fan, back → front
const punch = (lf, lands) => {
  let land = 1, prev = null;
  for (const a of lands) { if (lf < a) break; land = (prev == null ? 1 : land * (1 - 0.1 * (1 - Math.exp(-on2s(a - prev - 1) / 10)))) * 1.04; prev = a; }
  if (prev == null) return 1;
  return lf === prev ? land : land * (1 - 0.1 * (1 - Math.exp(-on2s(lf - prev - 1) / 10)));
};
const tone = (lf, on, out = 9999) => {
  if (lf < on) return null;
  if (lf >= out) { const q = on2s(lf - out); return q < 2 ? "#6E6E6E" : q < 4 ? "#C9C9C9" : null; }
  const q = on2s(lf - on);
  return q < 2 ? "#C9C9C9" : q < 4 ? "#6E6E6E" : ink;
};
const HLetters = ({ lf, text, on, out, y, size }) => (
  <div style={{ position: "absolute", left: -300, right: -300, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: 500, fontSize: size, lineHeight: 1, letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>
    {[...text].map((ch, i) => <span key={i} style={{ color: tone(lf, on[i], out ? out[i] : undefined) ?? "transparent" }}>{ch}</span>)}
  </div>
);
const HookStack = ({ lf, len, top, topSize, topY = 500, unit, unitSize, figOn, unitOn, notesOn, notesOff = 9999, figOut, unitOut, lands }) => (
  <AbsoluteFill style={{ transform: `scale(${punch(lf, lands)})`, transformOrigin: "50% 50%", filter: lf === len - 1 ? "blur(6px)" : undefined }}>
    <HLetters lf={lf} text={top} on={figOn} out={figOut} y={topY} size={topSize} />
    <HLetters lf={lf} text={unit} on={unitOn} out={unitOut} y={1420} size={unitSize} />
    {FAN.map(([dx, dy, deg], i) => lf >= notesOn + 2 * i && lf < notesOff && (
      <div key={i} style={{ position: "absolute", left: dx, top: 975 + dy, width: 1080, transform: `translateY(-50%) rotate(${deg}deg)` }}>
        <Img src={aud(M["usd_fan"])} style={{ width: "100%", display: "block", filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.34))" }} />
      </div>
    ))}
  </AbsoluteFill>
);
const pairs = (n, from) => Array.from({ length: n }, (_, i) => from + Math.floor(i / 2) * 2); // two letters per 2-f step (R1)

// HOOK 1 — R1's mixed scale over the cuts: small words above, ONE huge word, small words below (each word cut on whole, on its word)
tx(0, w(5), (lf) => <Stack lf={lf} above={L(0, ["if", 0], ["every", 1])} big={["billionaire", w(2)]} below={L(0, ["on", 3], ["Earth", 4])} y={1270} size={190} small={70} weight={600} />);
tx(w(5), w(11), (lf) => <Stack lf={lf} above={L(w(5), ["split", 5], ["their", 6])} big={["money", w(7) - w(5)]} below={L(w(5), ["with", 8], ["everyone", 9], ["alive,", 10])} y={1270} size={300} small={70} weight={600} />);
// HOOK 2 — the stack: "$" on "how", "?" on "much", the notes on "would", YOU on "you", GET? on "get"
tx(w(11), w(16), (lf) => {
  const o = (i) => w(i) - w(11);
  return <HookStack lf={lf} len={w(16) - w(11)} top="$?" topSize={560} topY={520} unit="YOU GET?" unitSize={190}
    figOn={[0, o(12)]} unitOn={[...pairs(4, o(14)), ...pairs(4, o(15))]} notesOn={o(13)} lands={[0, o(12), o(13), o(15)]} />;
});

// THE REPORT
tx(w(16), w(21), (lf) => <BoxType lf={lf} words={L(w(16), ["On", 16], ["the", 17], ["3rd", 18], ["of", 19], ["December,", 20])} size={50} y={960} />);
tx(w(21), w(26) - 2, (lf) => (
  <>
    <Line lf={lf} words={L(w(21), ["U", 21], ["B", 22], ["S", 23])} size={300} weight={700} track={-0.04} gap={0.02} y={1230} shadow />
    <Line lf={lf} words={L(w(21), ["counted", 24], ["them.", 25])} size={70} weight={600} track={-0.06} y={1470} shadow />
  </>
));
// rev 5 (Timur's pick 3): the white card carries a picture — R1's framed clip in the middle of the sentence (champagne poured: a first)
const CARDCLIP = { x: 540, y: 1060, w: 900, h: 506, keyline: "rgba(0,28,60,0.85)", move: "none" };
tx(w(26), w(30), (lf) => (
  <>
    <Build lf={lf} words={L(w(26), ["FOR", 26], ["THE", 27], ["FIRST", 28], ["TIME", 29])} y={600} size={56} color={ink} />
    <Inset lf={lf} k="w_champagne" start={10} len={w(30) - w(26)} {...CARDCLIP} />
  </>
));
tx(w(30), w(31), (lf) => <Slam lf={lf} text="EVER," color={K.white} size={480} enter="punch" />);

// THE COUNT — FIGURE DEVICE 1: R2's counter up to 3,000, then R2's roll to the exact 3,302
tx(w(31), w(38), (lf) => (
  <>
    {lf >= w(33) - w(31) && <Cap text="MORE THAN" y={520} size={60} />}
    <Fig lf={lf} num="3,000" unit="BILLIONAIRES" rollAt={w(33) - w(31)} numAt={w(36) - w(31)} unitAt={w(37) - w(31)} mode="count" seed="b3000" unitColor={K.white} y={780} size={330} weight={500} />
  </>
));
tx(w(38), w(47) - 3, (lf) => (
  <>
    {lf >= w(43) - w(38) && ( // Timur 2026-12-09: the white figure over the pale wall/vault was not fully seen — a soft navy backing behind the type
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 600px 430px at 540px 880px, rgba(0,17,42,0.86) 0%, rgba(0,17,42,0.72) 45%, rgba(0,17,42,0.3) 75%, rgba(0,17,42,0) 100%)" }} />
    )}
    <Fig lf={lf} num="3,302" unit="BILLIONAIRES" rollAt={0} numAt={w(43) - w(38)} unitAt={0} mode="roll" seed="b3302" unitColor={K.white} y={780} size={330} weight={500} />
    {lf >= w(44) - w(38) && <Cap text="TO BE EXACT." y={1330} size={60} />} {/* below the vault door (ends y 1241), on the blur */}
  </>
));

// THE PILE — FIGURE DEVICE 2: R3's colour flicker
caps([["TOGETHER", 47], ["THEY OWN", 48]], w(50));
tx(w(50), w(55), (lf) => <Fig lf={lf} num="$19.7" unit="TRILLION" numAt={0} unitAt={w(53) - w(50)} mode="flicker" accent={K.light} unitColor={K.white} y={610} size={360} weight={600} />); // y 760 → 610 (Timur 2026-12-09: TRILLION overlapped the bottom photo) — TRILLION ends above the clips
tx(w(55), w(56), (lf) => <Line lf={lf} words={[["a", 0]]} size={90} weight={600} track={-0.06} y={960} />);
tx(w(56), w(57) - 2, (lf) => <ClipWord lf={lf} text="RECORD." k="w_gold_pour" start={20} len={w(57) - 2 - w(56)} y={960} size={250} look="clean" id="cwrec" shrink={0.12} />); // rev 5: R3's footage-filled word — molten gold inside the letters

// THE YEAR (B/W)
caps([["THAT'S UP", 57], ["ALMOST", 59]], w(60));
tx(w(60), w(62), (lf) => <Slam lf={lf} text="25%" color={K.white} size={520} y={560} enter="grow" shadow />);
tx(w(62), w(66) - 2, (lf) => (
  <>
    <Slam text="25%" color={K.white} size={520} y={560} shadow />
    <Build lf={lf} words={L(w(62), ["IN", 62], ["A", 63], ["SINGLE", 64], ["YEAR.", 65])} y={930} size={56} color={K.white} shadow />
  </>
));
// $3.9 — R5's footage-filled word: the notes run inside the letters on paper
tx(w(66), w(71), (lf) => (
  <>
    {lf < w(69) - w(66) ? <ClipWord lf={lf} text="$3.9" k={V.sheets} len={w(71) - w(66)} y={860} size={480} look="bw" id="cw39" />
      : <ClipWord lf={lf} text="$3.9" k="c_three_dollars" start={20} f0={w(69) - w(66)} len={w(71) - w(66)} y={860} size={480} look="bw" id="cw39b" />}
    <Build lf={lf} words={L(w(66), ["TRILLION", 69], ["DOLLARS", 70])} y={1300} size={56} color={K.white} />
  </>
));
caps([["ADDED IN", 71], ["TWELVE MONTHS.", 73]], w(75) - 2);

// THE SPLIT — R1's mixed scale on paper, then the crowds under the held figure
tx(w(75), w(81), (lf) => <Stack lf={lf} above={L(w(75), ["now", 75], ["split", 76])} big={["$19.7", w(77) - w(75)]} below={L(w(75), ["trillion", 80])} y={640} size={340} small={80} weight={500} />);
caps([["BETWEEN", 81], ["ABOUT", 82]], w(83));
tx(w(83), w(88) - 2, (lf) => <Stack lf={lf} big={["8.3", 0]} below={L(w(83), ["billion", 86], ["people.", 87])} y={1240} size={330} small={80} weight={600} />);

// THE ANSWER — the hook's stack again (R1's matched call-back): "$2,370" glyph by glyph on its words, the notes on "dollars.", ONCE.
caps([["EVERYONE", 88], ["ON EARTH", 89], ["GETS ABOUT", 91]], w(93));
tx(w(93), w(100) - 2, (lf) => {
  const o = (i) => w(i) - w(93);
  // "$2" on "two", "," on "thousand", "3" on "three", "7" on "seventy", "0" two frames later
  return <HookStack lf={lf} len={w(100) - 2 - w(93)} top="$2,370" topSize={300} topY={560} unit="ONCE." unitSize={250}
    figOn={[0, 0, o(94), o(95), o(97), o(97) + 2]} unitOn={pairs(5, o(99))} notesOn={o(98)} lands={[0, o(95), o(97), o(98), o(99)]} />;
});

// THE KICKER
caps([["AND THEN", 100], ["THERE WOULD BE", 102]], w(105) - 1);
tx(w(105) + 1, w(106), (lf) => <Slam lf={lf} text="NO" color={K.white} size={560} />);
tx(w(106), w(107), (lf) => <Slam lf={lf} text="BILLIONAIRES" color={K.white} size={230} enter="punch" />);
tx(w(107), w(108) - 2, (lf) => <Slam lf={lf} text="LEFT." color={K.white} size={520} enter="blink" />);
// the montage: the line small and pre-laid over a soft dark radial (the links are pale and dark in turn)
const QSCRIM = <div style={{ position: "absolute", left: 0, right: 0, top: 760, height: 400, background: "radial-gradient(ellipse 62% 50% at 50% 50%, rgba(0,0,0,0.55), rgba(0,0,0,0) 100%)" }} />;
const GRID = ["g_people1", "g_people2", "g_people3", "g_people4", "g_people5", "g_people6", "g_people7", "g_people8", "g_people9"];
const GORDER = [2, 1, 5, 0, 4, 8, 3, 7, 6]; // R5: from the top-right corner, 2 f apart
const GW = (1080 - 4 * 8) / 3, GH = (1920 - 4 * 8) / 3;
const PeopleGrid = ({ lf, len }) => (
  <AbsoluteFill style={{ background: "#00112A", isolation: "isolate", zIndex: 0 }}>
    {GRID.map((k, i) => {
      const on = GORDER.indexOf(i) * 2;
      if (lf < on) return null;
      const r = Math.floor(i / 3), c = i % 3;
      return (
        <div key={k} style={{ position: "absolute", left: 8 + c * (GW + 8), top: 8 + r * (GH + 8), width: GW, height: GH, overflow: "hidden" }}>
          <Pic k={k} f={lf - on} len={len} look="clean" fit="cover" push={[1, 1]} box={[GW, GH]} />
        </div>
      );
    })}
  </AbsoluteFill>
);
tx(w(108), w(114), (lf) => (
  <>
    <PeopleGrid lf={lf} len={w(114) - w(108)} />
    {QSCRIM}
    <Line lf={lf} words={L(w(108), ["just", 108], ["8.3", 109], ["billion", 112], ["people,", 113])} size={64} weight={600} track={-0.06} y={960} shadow />
  </>
));
caps([["EACH ABOUT", 114], ["$2,370", 116], ["RICHER.", 122]], w(123) - 2, { y: 1420 }); // under the lowered money clip

// THE QUESTION — R3/R5's white re-centring build; the blue card and the slam on "little?"; a hard cut into the close
tx(w(123), w(130), (lf) => (
  <>
    <Build lf={lf} words={L(w(123), ["SO", 123], ["IS", 124], ["THAT", 125], ["A", 126], ["LOT", 127], ["OF", 128], ["MONEY,", 129])} y={600} size={56} color={ink} />
    <Inset lf={lf} k="c_cash_table" start={0} len={w(130) - w(123)} {...CARDCLIP} />
  </>
)); // rev 5 (Timur's pick 1): the white question card carries a framed moving clip of a small stack of notes
tx(w(130), w(132), (lf) => <Build lf={lf} words={L(w(130), ["OR", 130], ["A", 131])} y={960} size={50} color={K.white} />);
tx(w(132), CLOSE_AT, (lf) => <Slam lf={lf} text="LITTLE?" color={K.white} size={360} enter="blur" />);

// ── THE FX TRACK ─────────────────────────────────────────────────────────────────────────────
// Whole-frame negatives where the type is white or black; picture-only strobes where a word sits on a picture; never on a blue card,
// the blue stretch (w31–w47) or a blue montage link. Flashes at full stops only.
const FX = [
  { at: w(2), kind: "pre" }, // "billionaire": the yacht's negative one frame early (R1 A3)
  { at: w(8), kind: "nbox", box: [700, 260, 300, 220], box2: [620, 180, 440, 360] }, // "with everyone" — beside the crowd
  { at: w(13) + 4, kind: "strobe", d: 5 }, // R1 31/33/35: the stack strobes once the notes have landed
  { at: w(16) - 2, kind: "flash", d: 2 }, // "get?" — into the typing card
  { at: w(24), kind: "inv", d: 1 }, // "counted"
  { at: w(26) - 2, kind: "flash", d: 2 }, // "them." full stop
  { at: w(47) - 3, kind: "flash", d: 3 }, // "exact." full stop, out of the blue stretch
  { at: w(54), kind: "pstrobe", d: 6 }, // "dollars." — the pile strobes, the figure keeps its colour
  { at: w(57) - 2, kind: "flash", d: 2 }, // "record." full stop, into the B/W year
  { at: w(59) - 1, kind: "pre" }, // into the bull
  { at: w(75) - 2, kind: "flash", d: 2 }, // "months." full stop
  { at: w(91) - 1, kind: "pre" }, // "gets"
  { at: w(99), kind: "strobe", d: 5 }, // "Once." — the stack strobes
  { at: w(100) - 2, kind: "flash", d: 2 }, // the full stop
  { at: w(105) - 1, kind: "inv", d: 1 }, // R3 GONE: the frame before NO negative …
  { at: w(105), kind: "black", d: 1 }, // … a black frame …
  { at: w(105) + 1, kind: "inv", d: 1 }, // … the slam lands negative for one frame
  { at: w(108) - 2, kind: "flash", d: 2 }, // "left." full stop, into the montage
  { at: w(123) - 2, kind: "flash", d: 2 }, // "richer." full stop
];
const OVL = [
  [w(47), "ovl_leakwarm", 12], // the gold of the pile
  [w(88) + 2, "ovl_leakblue", 14], // the Earth at night
];
OVL.forEach(([t, k, d]) => M[k] && FX.push({ at: t, kind: "ovl", k, d, op: 0.8 }));

// ── SOUND (I.25: the references' kinds at their levels, one sample per kind; each cue on its picture event; no clicks) ───────────────
const SND = { click: "ov_click", dclick: "ov_dclick", thump: "ov_thump", sweep: "ov_sweep", whoosh: "ov_whoosh", boom: "ov_boom", hit: "ov_boom", impact: "ov_impact", subdrop: "ov_subdrop", riser: "ov_riser", swell: "ov_swell", glitch: "ov_glitch", tick: "ov_tick" };
const LV = { click: 1.75, dclick: 2.04, thump: 1.63, sweep: 1.05, whoosh: 1.37, boom: 1.56, hit: 1.35, impact: 1.05, subdrop: 0.9, riser: 0.7, swell: 0.92, glitch: 1.12, tick: 1.53 };
const RLEN = { riser: 42, swell: 12 };
const SFX = [];
const NO_CLICK = new Set(["click", "dclick", "tick"]); // Timur, 2026-12-08: "remove the clicking sound through every transition"
const fx = (s, at, dur, a = 1, fade) => NO_CLICK.has(s) || SFX.push({ s: SND[s], kind: s, at, dur, fade: fade ?? Math.max(2, Math.round(dur / 3)), vol: +(LV[s] * a).toFixed(3) });
const into = (s, cut, a = 1) => fx(s, cut - RLEN[s], RLEN[s], a, 0);
const hit = (at, a = 1) => fx("hit", at, 8, a, 4);

// HOOK
fx("boom", 0, 40, 0.9, 14); // the Earth, the beat comes in
fx("glitch", w(2), 3); // the pre-negative
fx("sweep", w(5), 10, 0.8); // the notes
fx("glitch", w(8), 4); // the negative box
fx("thump", w(11), 8, 0.9); // "$"
fx("thump", w(12), 8, 0.8); // "?"
fx("thump", w(13), 8, 0.85); // the notes land
fx("thump", w(15), 8, 0.8); // GET?
into("riser", w(16));
// THE REPORT
fx("boom", w(21), 30, 0.9, 10); // UBS
fx("glitch", w(24), 3); // "counted" negative
into("swell", w(30));
hit(w(30)); // EVER,
into("riser", w(31) - 2);
fx("boom", w(31), 40, 1, 14); // the blue stretch
fx("thump", w(36), 10, 1.1); // 3,000 lands
fx("thump", w(43), 10, 1.2); // 3,302 lands
fx("sweep", w(47), 10, 0.8);
// THE PILE
fx("thump", w(50), 8, 0.9); // $19.7 flickers in
fx("glitch", w(54), 6); // the strobe
into("swell", w(56));
hit(w(56) + 2); // RECORD.
// THE YEAR
fx("glitch", w(59) - 1, 3);
fx("thump", w(60), 18, 1, 8); // 25% grows in
fx("sweep", w(66), 12); // the notes inside $3.9
// THE SPLIT
fx("thump", w(77), 10, 1); // $19.7
fx("thump", w(83), 10, 1); // 8.3
// THE ANSWER
fx("glitch", w(91) - 1, 3);
fx("thump", w(93), 8, 0.9); // $2
fx("thump", w(95), 8, 0.8); // 3
fx("thump", w(98), 8, 0.85); // the notes
into("swell", w(99));
hit(w(99)); // ONCE.
// THE KICKER
into("riser", w(105) - 1);
fx("impact", w(105), w(106) - w(105), 1, 5); // NO
fx("subdrop", w(105), w(106) - w(105), 1, 5);
hit(w(106), 0.9); // BILLIONAIRES
fx("boom", w(107), 16, 1, 6); // LEFT.
into("riser", w(114)); // the montage's riser, cut dead into the breather
// THE QUESTION
fx("sweep", w(123), 9, 0.8);
into("swell", w(132));
fx("boom", w(132), 25, 0.85, 10); // LITTLE?

const BED_CUTS = [
  [w(16) - 2, w(16), 0], // the hole into the typing card
  [w(31) - 2, w(31), 0], // into the blue stretch
  // (the 0.4 duck "under the counter", w(33)–w(36), removed 2026-12-09: Timur, "make sure the loudness after 9.3 second is the same of the song")
  [w(56) - 1, w(56) + 2, 0], // RECORD.'s blank blink frame
  [w(105) - 1, w(105) + 1, 0], // NO: the negative and the black frame
  [w(114), w(123), 0], // THE BREATHER (R2's drop-out in the last third): "each about $2,370 richer." over the voice alone (3.0 s)
  [w(132) - 2, w(132), 0], // before LITTLE?
];

// ── GUARDS ────────────────────────────────────────────────────────────────────────────────────────
// a downloaded file at most TWICE, the uses ≥ 3 s apart (the montage's links are its own rhymes and are not counted)
const INNER = [[V.sheets, w(66)], ["c_three_dollars", w(69)], ["w_gold_pour", w(56)], ["w_champagne", w(26)], ["c_cash_table", w(123)]];
SHOTS.forEach((s) => {
  if (s.to - s.from < 2 && s.from < CLOSE_AT) throw new Error(`Main11: shot ${s.k ?? s.card} at ${s.from} is ${s.to - s.from} f (min 2)`);
});
export const GUARD = (() => {
  const uses = {}, errs = [];
  let prev = null;
  SHOTS.forEach((s) => {
    const inMont = s.from >= w(108) && s.from < w(114);
    if (s.k && s.k !== prev && !inMont) (uses[s.k] ??= []).push(s.from);
    prev = s.k ?? null;
  });
  INNER.forEach(([k, t]) => (uses[k] ??= []).push(t));
  for (const [k, ts0] of Object.entries(uses)) {
    const ts = [...ts0].sort((a, b) => a - b);
    if (ts.length > 2) errs.push(`usecount: ${k} used ${ts.length}× (${ts.join(", ")})`);
    if (ts.length === 2 && ts[1] - ts[0] < 90) errs.push(`usecount: ${k} used twice within 3 s (${ts.join(", ")})`);
  }
  if (errs.length) throw new Error("Main11 GUARD:\n" + errs.join("\n"));
  return errs;
})();
export const USES = SHOTS.map((s) => s.k).filter(Boolean);
export const SHOTLIST = SHOTS;
export const FXLIST = FX;
export const TEXTLIST = T;
export const SFXLIST = SFX;
export const BEDCUTS = BED_CUTS;

export const Main11 = ({ solo }) => (
  <Film11 shots={SHOTS} texts={T} fx={FX} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_sicko_edit.wav" bedVol={0.346} bedStart={0} bedCuts={BED_CUTS} sfx={SFX} solo={solo} />
);
