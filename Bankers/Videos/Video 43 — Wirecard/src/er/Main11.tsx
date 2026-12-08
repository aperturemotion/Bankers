// @ts-nocheck
// VIDEO 43 — "Wirecard: €1.9 billion that never existed" (Bankers Video 10 of 15). Built on V42 rev 22's engine (r11.tsx, editorial I.12 +
// I.14 + I.21–I.26: hard cuts on words between moving pictures, the type held across the cuts, the references' negatives / strobes / flashes at
// full stops, one blue stretch (the DAX), one B/W stretch (the press), ≤ 3 figure moments each a different device, ONE montage (the closing
// question), every subject whole and centred through `sj`, official steady footage, the voice never cut, the Artemas song, the SFX kit).
// The story's own figures stay in euros (Timur, 2026-12-07: "Keep euros"). Braun denies the charges: never called a fraudster on screen.
// Marsalek: no photo (the approved script). No news outlet imitated: the FT line runs on archival press footage, never a front page.
// Figures only from FACTCHECK.md; every file in SOURCES.md.
import React from "react";
import { random, AbsoluteFill, Img } from "remotion";
import { Film11, Cap, Line, Build, Slam, Fig, BoxType, Typed, Inset, K, on2s, SOFT } from "./r11";
import { aud } from "../bnx/aud";
import { SANS } from "../bnx/fonts";
import { wf as w } from "./take";
import { M } from "./media";

/** the first key that exists (the shot list names the agent's clips; a stand-in plays until they land) */
const P = (...ks) => ks.find((k) => M[k]) ?? ks[ks.length - 1];

// ── THE PICTURE TRACK ─────────────────────────────────────────────────────────────────────────────
const SH = [];
const CARDS = ["blue", "navy", "deep", "light", "white", "red", "black", "vig", "type", "logo"];
const at = (from, k, p = {}) => {
  if (!M[k] && !CARDS.includes(k) && !k.startsWith("art_")) throw new Error("Main11: unknown media key " + k);
  SH.push(!M[k] && !CARDS.includes(k) ? null : { from, ...(M[k] ? { k } : { card: k }), enter: "cut", look: "clean", ...p });
};
// seeded footage→footage cut offsets (RULES M): {0: 40 %, −1: 25 %, −2: 15 %, −3: 10 %, +1: 10 %}
const cw = (i) => {
  const r = random(`cut-${i}`);
  return w(i) + (r < 0.4 ? 0 : r < 0.65 ? -1 : r < 0.8 ? -2 : r < 0.9 ? -3 : 1);
};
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
    SH.push({ from: t, k, look, enter: "cut", step: true, push: [1.08, 1.08], ...(extra ?? {}) });
    t += d;
    n++;
  }
  return t;
};
// I.26 subject framing: the subject's box in the source (fractions), whole and centred above the caption line
const sj = (subj, o = {}) => ({ subj, sa: [540, 800], maxw: 0.94, maxh: 0.55, ...o });
const art = (subj, o = {}) => ({ subj, sa: [540, 960], maxw: 0.94, maxh: 0.9, ...o });
const NASA = { maxs: 1.35 }; // 720p NASA B-roll: framed, never blown up full frame (I.8)

// HOOK — "One point nine billion euros was on its balance sheet. It never existed." The figure is typed on, letter by letter, on the grey
//   vignette (R1's hook figure); on "It" the ground cuts to black and on "never existed." its digits blink out one by one.
at(0, "vig"); // R1 grey vignette under the type sandwich (Timur, 2026-12-08: copy R1's "$600 billion")
at(w(5), "p_euro_pile", { push: [1.0, 1.08] }); // the pile of notes fills the frame, bottom to top (Timur, 2026-12-08)
at(w(10), "vig"); // the stack again for "It never existed."

// "Wirecard was a German payments company, the money moving behind card payments at shops and websites."
at(w(13), "p_hq_aschheim", { push: [1.03, 1.06], ...sj([0.1, 0.14, 0.86, 0.9]) }); // the wirecard sign on the Aschheim HQ
at(w(16), "p_pay_phone_tap", { push: [1.03, 1.06], ...sj([0.0, 0.05, 1.0, 0.9]) }); // a payment at a terminal
at(cw(17), "p_pay_card_tap", { push: [1.03, 1.07], ...sj([0.0, 0.0, 1.0, 1.0]) }); // a card to a terminal
at(cw(20), "a_cables", { start: 40, ...sj([0.25, 0.1, 0.75, 0.9], NASA) }); // "the money moving" — the network
at(cw(23), "p_pay_card_terminal", { push: [1.03, 1.07], ...sj([0.0, 0.15, 0.9, 1.0]) }); // "card payments"
at(cw(26), "p_pay_cafe", { push: [1.03, 1.07], ...sj([0.1, 0.0, 0.85, 0.75]) }); // "shops and websites."

// THE DAX — the film's one BLUE stretch (w33 → w59), stepped. "In September 2018," on R1's typing card first.
at(w(29) - 3, "type", { step: true });
at(w(33), "p_fse_dax_tiles", { look: "blue", enter: "tiles", step: true, push: [1.04, 1.06], ...sj([0.3, 0.32, 0.76, 0.75]) }); // the DAX tiles on the exchange floor
at(w(37), "p_fse_floor", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.08, 0.0, 0.96, 0.96]) });
at(w(40), "p_fse_floor_pano", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.31, 0.08, 0.75, 0.40], { maxw: 0.9 }) }); // "companies," — the DAX board
at(w(41), "p_cb_tower", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.42, 0.03, 0.58, 1.0]) }); // "taking Commerzbank's place."
at(w(43), "p_cb_skyline", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.2, 0.0, 0.85, 1.0]) }); // "place."
at(w(44), "p_ffm_skyline", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.55, 0.1, 0.95, 0.62]) }); // "That year,"
at(w(48), "p_wirecard_fair", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.0, 0.15, 0.62, 0.75]) }); // "valued it at" — the Wirecard stand
at(w(51), "p_fse_bull_bear", { look: "blue", step: true, push: [1.0, 1.03], ...sj([0.0, 0.62, 0.74, 0.93], { sa: [540, 1450], maxw: 0.92, maxh: 0.36 }) }); // FIGURE MOMENT 1 (R2's counter): the bull and bear under the figure
at(w(54), "p_euro_straps", { look: "blue", step: true, push: [1.0, 1.03], ...sj([0.0, 0.0, 1.0, 1.0], { sa: [540, 1450], maxw: 0.92, maxh: 0.36 }) }); // "euros."
at(w(55), "p_db_towers", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.15, 0.03, 0.88, 0.75]) }); // "More than"
at(w(57), "p_db_logo_tower", { look: "blue", step: true, push: [1.03, 1.06], ...sj([0.2, 0.05, 0.9, 0.95]) }); // "Deutsche Bank."

// THE PRESS — the film's one B/W stretch (archival newspaper presses, PD): "In 2019, the Financial Times [clip] published a series of
//   investigations into its accounts." No outlet's page is imitated: the paper runs through a press.
at(w(59) - 3, "white", { step: true }); // R4's typewriter
at(w(62), "white", { step: true }); // R1's inline clip in the line
at(w(66), "black", { step: true }); // R4 F: the framed press clip, shrinking, the words above and below

// "Germany's regulator, BaFin, answered by banning bets against the stock for two months,"
at(w(73), "p_bafin_frankfurt", { push: [1.03, 1.07], ...sj([0.02, 0.05, 0.98, 0.95]) });
at(w(75), "p_bafin_bonn", { push: [1.03, 1.07], ...sj([0.0, 0.1, 0.75, 0.9]) }); // "BaFin," — its Bonn building with the name sign
at(w(78), "blue", { enter: "punch" }); // BANNING
at(w(79), "p_fse_bull_bear", { push: [1.03, 1.06], ...sj([0.0, 0.62, 0.74, 0.93]) }); // "bets against the stock" — the bull and bear, a second, closer use
at(w(83), "p_fse_exterior_night", { push: [1.03, 1.06], ...sj([0.05, 0.05, 1.0, 0.95]) }); // "for two months,"
// "and investigating the journalists and short sellers instead." — R3/R5's white re-centring build, the slam word replacing it
at(w(86), "white");
at(w(93), "blue"); // INSTEAD.

// 18 JUNE 2020 — the June row (type only: the dates, the day lit on its word), called back on the 19th, 22nd and 25th
at(w(94), "black", { step: true });
at(w(98), "p_ey_eschborn", { push: [1.03, 1.07], ...sj([0.05, 0.0, 0.85, 0.98]) }); // "After the"
at(w(100), "p_ey_sign_telaviv", { push: [1.03, 1.07], ...sj([0.2, 0.15, 0.8, 0.45]) }); // "EY audit," — the firm's name sign
at(w(103), "p_hq_einsteinring", { push: [1.03, 1.07], ...sj([0.08, 0.1, 0.92, 0.96]) }); // "Wirecard says"
at(cw(105), "p_euro_stacks", { push: [1.04, 1.08], ...sj([0.05, 0.25, 1.0, 0.9]) }); // "€1.9 billion"
at(w(111), "p_euro_fan_hand", { push: [1.04, 1.08], ...sj([0.0, 0.05, 0.98, 0.98]) }); // "cash"
at(w(113), "black"); // MISSING. — R3's GONE triplet (negative, black, negative slam)
at(w(114), "p_bdo_tower", { push: [1.03, 1.06], ...sj([0.25, 0.05, 0.75, 0.85]) }); // "The two Philippine banks" — BDO
at(w(118), "p_bpi_branch", { push: [1.03, 1.06], ...sj([0.0, 0.1, 0.6, 0.75]) }); // "said to hold it" — BPI
at(w(122), "p_makati_ayala", { push: [1.03, 1.06], ...sj([0.0, 0.0, 1.0, 0.85]) }); // "say they" — Makati
at(w(124), "blue"); // NEVER (R5 blink)
at(w(127), "black", { step: true }); // JUNE 19
at(w(129), "p_office_empty_desk", { look: "bw", push: [1.03, 1.06], ...sj([0.3, 0.25, 0.95, 0.95], { sa: [540, 760] }) }); // "the CEO, Markus"
at(w(132), "p_wirecard_fair", { look: "bw", push: [1.04, 1.08], ...sj([0.0, 0.05, 0.62, 0.4], { sa: [540, 600], maxh: 0.4 }) }); // "Braun, resigns." — the company's stand, the sign above the name
at(w(134), "black", { step: true }); // JUNE 22
at(w(136), "p_hq_aschheim", { push: [1.06, 1.1], ...sj([0.14, 0.08, 1.0, 0.86]) }); // "the company says the money likely"
at(w(142), "vig"); // "never existed," — the hook's stack again, draining out (R1's matched call-back)
at(w(144), "p_munich_justizpalast_dusk", { push: [1.03, 1.07], ...sj([0.15, 0.1, 0.95, 0.92]) }); // "and Braun is"
at(w(147), "p_munich_justizpalast_front", { push: [1.03, 1.07], ...sj([0.05, 0.05, 0.95, 0.95]) }); // "arrested."

// THE FALL — "The shares fell seventy-two percent in two days."
at(w(148), "p_fse_floor", { push: [1.06, 1.1], ...sj([0.08, 0.0, 0.96, 0.96]) });
at(w(150), "art_fall_icarus2", { push: [1.12, 1.12], look: "glow", step: true }); // FELL — Bruegel's Icarus, held under the slam
at(w(151), "white"); // 72% on paper, then "in two days."
// FIGURE MOMENT 3: "€10,000 in Wirecard on June 17 was about €2,800 by the 19th." — R3's colour flicker, twice
at(w(156), "black", { step: true }); // €10,000 on black (R3's figure card) …
at(w(161), "blue", { step: true }); // … the ground cuts to blue under the held figure on "on June 17"
at(w(165), "art_fall_crash1929", { look: "bw", push: [1.04, 1.08], ...sj([0.0, 0.0, 1.0, 1.0], { sa: [540, 1450], maxh: 0.4 }) }); // the whole picture under the figure
at(w(170), "black", { step: true }); // "by the nineteenth." — the figure held on black

// "June 25: insolvency."
at(w(173), "black", { step: true }); // JUNE 25
at(w(175), "blue"); // INSOLVENCY.
// "A DAX company went from missing cash to bankrupt in a week, and left the DAX that August."
at(w(176), "p_fse_dax_tiles", { push: [1.08, 1.12], ...sj([0.3, 0.32, 0.76, 0.75]) });
at(cw(179), "p_hq_einsteinring", { push: [1.08, 1.14], ...sj([0.22, 0.18, 0.56, 0.36]) }); // the sign, close
at(w(184), "red"); // BANKRUPT
at(w(185), "p_fse_exterior_night", { push: [1.04, 1.08], ...sj([0.2, 0.05, 0.9, 0.92]) });
at(cw(189), "p_fse_floor_pano", { look: "bw", push: [1.04, 1.08], ...sj([0.31, 0.08, 0.75, 0.40], { maxw: 0.9 }) }); // "left the DAX that August."

// MARSALEK — no photo of him (the approved script): his title and name as type on black, then the places, then MOST-WANTED.
at(w(194), "type", { step: true }); // R1's typing card: "Its chief operating officer,"
at(w(198), "black", { step: true }); // the name, big
at(w(200), "p_office_dark_doorway", { look: "bw", push: [1.03, 1.07], ...sj([0.35, 0.0, 0.75, 1.0]) }); // "was fired"
at(w(203), "black"); // VANISHED.
at(w(204), "p_border_by_lt", { push: [1.03, 1.06], ...sj([0.0, 0.4, 1.0, 1.0]) }); // "He later turned out to have fled through"
at(w(212), "p_minsk_avenue", { push: [1.03, 1.06], ...sj([0.25, 0.1, 0.85, 0.95]) }); // "Belarus,"
at(w(213), "p_europol_hq", { push: [1.03, 1.06], ...sj([0.0, 0.0, 1.0, 1.0], { sa: [540, 1250] }) }); // "and he is still on"
at(w(218), "p_europol_sign", { push: [1.03, 1.06], ...sj([0.0, 0.0, 1.0, 1.0], { sa: [540, 1250] }) }); // "Europe's" — Europol
at(w(219), "black", { step: true }); // MOST-WANTED — the frame with no photo

// THE TRIAL — "Braun's trial in Munich began in December 2022. He denies the charges. After more than 270 days of hearings, there is still
//   no verdict."
at(w(221), "p_munich_stadelheim_aerial", { push: [1.03, 1.07], ...sj([0.1, 0.05, 0.95, 0.85]) });
at(w(226) - 3, "type", { step: true }); // "in December 2022."
at(w(230), "white"); // He DENIES the charges.
at(w(234), P("v_court", "art_time_hourglass"), { push: [1.04, 1.08], ...sj([0.2, 0.05, 0.8, 0.95], { sa: [540, 760] }) }); // 270+ days
at(cw(240), "p_munich_court_doors", { push: [1.04, 1.08], ...sj([0.2, 0.05, 0.8, 0.95], { sa: [540, 760] }) });
at(w(246), "black"); // NO VERDICT.

// THE QUESTION — THE ONE MONTAGE: rhyming EYES (who was watching), 2–5 f a link, the question small and pre-laid on top; the black hole on "index fund?"
montR(w(248), w(265), [
  ["art_eye_macro3", "neg", art([0.3, 0.3, 0.55, 0.65], { maxw: 0.5, maxh: 0.4 })],
  ["art_eye_engraving", "thr", { focus: [50, 60] }],
  ["art_time_clockblack", "thrneg", art([0.16, 0.13, 0.78, 0.84], { fill: "black" })],
  ["art_eye_section", "cyan"],
  ["art_eye_aperture", "clean"],
  ["art_money_coin", "thr", art([0.08, 0.06, 0.9, 0.94])],
  ["art_eye_macro2", "bw", { focus: [31, 50] }],
  ["art_time_movement", "blue", art([0.14, 0.05, 0.84, 0.86])],
  ["art_time_dial", "glow", art([0.13, 0.13, 0.88, 0.84])],
  ["art_money_banknote", "thr"],
  ["art_eye_sgra", "clean", art([0.2, 0.1, 0.75, 0.78], { fill: "black" })],
  ["art_time_clockmacro", "neg", { focus: [6, 72] }],
  ["art_eye_aperture2", "red"],
  ["art_eye_macro", "bw", art([0.29, 0.14, 0.71, 0.88], { fill: "black" })],
  ["art_time_astrolabe", "sepia", art([0.12, 0.02, 0.9, 0.98])],
  ["art_money_goldbars", "thr"],
  ["art_eye_silicondisc", "bw", art([0.48, 0.15, 0.93, 0.85])],
  ["art_power_lightning", "bw"],
  ["art_eye_eclipse", "clean"],
  ["art_power_neurons", "glow"],
  ["art_time_melencolia", "bw"],
  ["art_eye_macro3", "red", art([0.3, 0.3, 0.55, 0.65], { maxw: 0.5, maxh: 0.4 })],
  ["art_money_deposit", "thr"],
  ["art_eye_engraving", "cyan", { focus: [50, 40] }],
  ["art_time_hourglass", "bw"],
  ["art_eye_aperture", "neg"],
  ["art_money_goldpour", "glow"],
  ["art_eye_section", "bw"],
  ["art_time_dial", "thr", art([0.13, 0.13, 0.88, 0.84])],
  ["art_eye_macro2", "cyan", { focus: [31, 50] }],
]);
at(w(265), "art_eye_blackhole", { look: "blue", enter: "punch", push: [1.0, 1.0], ...art([0.15, 0.1, 0.85, 0.9], { sa: [540, 1380], maxw: 0.8, maxh: 0.36, fill: "black" }) }); // on black: no square edge // "index fund?" — the black hole, held

export const CLOSE_AT = 2852;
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
const Wd = ({ t, on, x, y = 960, size = 54, color = ink, anchor = "l", weight = 600 }) => (
  <div style={{ position: "absolute", top: y, transform: "translateY(-50%)", ...(anchor === "l" ? { left: x } : { right: 1080 - x }), fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: "-0.06em", color, whiteSpace: "nowrap", visibility: on ? "visible" : "hidden" }}>{t}</div>
);

/** THE HOOK FIGURE — the balance-sheet figure, typed on letter by letter (R1's hook figure, 2 f a letter); from `goAt` its characters blink
 *  out one by one in a seeded order (off, one picture on, gone — on twos) until the line is empty. Type only, no box. */
const FIG = "€1,900,000,000";
const HookFig = ({ lf, typeAt = 0, goAt = 9999, goLen = 30, color = ink, size = 132, y = 900, id = "h" }) => {
  const order = FIG.split("").map((_, i) => [random(`${id}-go-${i}`), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  const step = goLen / FIG.length;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, letterSpacing: "-0.06em", color, whiteSpace: "nowrap" }}>
      {FIG.split("").map((c, i) => {
        let vis = lf >= typeAt + 2 * i;
        const g = Math.floor(lf - goAt - order.indexOf(i) * step);
        if (g >= 0) vis = on2s(g) === 2; // off, on (one picture), gone
        return <span key={i} style={{ visibility: vis ? "visible" : "hidden" }}>{c}</span>;
      })}
    </div>
  );
};
/** THE JUNE ROW — "JUNE 2020" and the dates 18–25 as type on black; the day named lights in the light blue, the days already told stay
 *  white, the rest dark grey. Called back on each date the voice names (the approved script's 18–25 June calendar, as type only). */
// rev 4 (Timur, 2026-12-08 "fix the style"): R1's mixed scale — the day HUGE in the middle, "JUNE 2020" small above, the row small under it
const JuneRow = ({ day }) => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 64, letterSpacing: "-0.04em", lineHeight: 1, color: "#E8E8E8" }}>June 2020</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: 500, fontSize: 560, letterSpacing: "-0.06em", lineHeight: 1, color: K.white }}>{day}</div>
    <div style={{ position: "absolute", left: 150, right: 150, top: 1200, display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 600, fontSize: 52, letterSpacing: "-0.04em", lineHeight: 1 }}>
      {[18, 19, 20, 21, 22, 23, 24, 25].map((d) => (
        <span key={d} style={{ color: d === day ? K.light : d < day ? "#FFFFFF" : "#3A4250" }}>{d}</span>
      ))}
    </div>
  </>
);

/** THE HOOK, R1's "$600 / [bills] / BILLION" (Timur, 2026-12-08: "go study the reference sheets, the reference videos, and the old
 *  videos … the text for 600 billion … the fonts … the style … implement it into the beginning"). Measured on R1 f0–50
 *  (scratchpad/r1f/r1_open.jpg): the grey radial vignette ground; the figure huge and black (#030303), a neo-grotesk at medium weight
 *  with tight tracking; each letter cuts on light grey and steps to black on twos (#C9C9C9 → #6E6E6E → ink); the real notes land OVER
 *  the figure's lower part and fan in behind the first (R1 f10–24); the unit word huge under them; a 1-f +4 % step on each landing,
 *  then an ease-out shrink of −10 % on twos; a negative strobe on alternate frames; a 1-f blur on the last frame.
 *  Ours: "€1.9" (each glyph on its spoken word) / a fan of the real 2013–19 euro notes (CC0 cut-out) / "BILLION" on "billion".
 *  The SAME stack comes back on "It never existed.": the notes go on "never" and the letters drain back to grey and off on "existed." */
const HFIG = "€1.9", HUNIT = "BILLION";
const F19 = [0, 0, w(1), w(2)]; // € and 1 on "One", the point on "point", the 9 on "nine"
const EFAN = [[-10, -9, -3.5], [9, 7, 2.5], [0, 0, 0]]; // three copies of the fan, back → front: R1's stack of fanned notes
const punch = (lf, lands) => {
  let land = 1, prev = null;
  for (const a of lands) { if (lf < a) break; land = (prev == null ? 1 : land * (1 - 0.1 * (1 - Math.exp(-on2s(a - prev - 1) / 10)))) * 1.04; prev = a; }
  if (prev == null) return 1;
  return lf === prev ? land : land * (1 - 0.1 * (1 - Math.exp(-on2s(lf - prev - 1) / 10)));
};
// a letter's ink: cut on light grey, two steps to black on twos (R1); from `out` it steps back the same way and is gone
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
const HookStack = ({ lf, len, figOn, unitOn, notesOn, notesOff = 9999, figOut, unitOut, lands, children }) => (
  <AbsoluteFill style={{ transform: `scale(${punch(lf, lands)})`, transformOrigin: "50% 50%", filter: lf === len - 1 ? "blur(6px)" : undefined }}>
    <HLetters lf={lf} text={HFIG} on={figOn} out={figOut} y={500} size={500} />
    <HLetters lf={lf} text={HUNIT} on={unitOn} out={unitOut} y={1420} size={250} />
    {EFAN.map(([dx, dy, deg], i) => lf >= notesOn + 2 * i && lf < notesOff && (
      <div key={i} style={{ position: "absolute", left: 540 - 540 + dx, top: 975 + dy, width: 1080, transform: `translateY(-50%) rotate(${deg}deg)` }}>
        <Img src={aud(M["euro_fan"])} style={{ width: "100%", display: "block", filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.34))" }} />
      </div>
    ))}
    {children}
  </AbsoluteFill>
);
const all = (n, v) => Array.from({ length: n }, () => v);
const pairs = (n, from) => Array.from({ length: n }, (_, i) => from + Math.floor(i / 2) * 2); // two letters per 2-f step (R1)
// 1 — "One point nine billion euros": the stack builds on its words, the notes land on "euros".
tx(0, w(5), (lf) => (
  <HookStack lf={lf} len={w(5)} figOn={F19} unitOn={pairs(7, w(3))} notesOn={w(4)} lands={[w(2), w(3), w(4)]} />
));
// 2 — "was on its balance sheet.": the notes themselves, full frame bottom to top (the pile Timur asked for), R1's mixed-scale
//   sentence over them — the small words, then "balance" and "sheet." huge, each cut on whole on its word (R1 C8, white, soft shadow).
tx(w(5), w(10), (lf) => {
  const o = (i) => lf >= w(i) - w(5);
  const big = (t, on, y) => <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: 500, fontSize: 250, lineHeight: 1, letterSpacing: "-0.06em", color: K.white, textShadow: SOFT, visibility: on ? "visible" : "hidden", whiteSpace: "nowrap" }}>{t}</div>;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 55% at 50% 48%, rgba(0,0,0,0.5), rgba(0,0,0,0.25))" }} />
      <Line lf={lf} words={L(w(5), ["was", 5], ["on", 6], ["its", 7])} size={76} weight={500} track={-0.06} y={700} shadow />
      {big("balance", o(8), 900)}
      {big("sheet.", o(9), 1150)}
    </>
  );
});
// 3 — "It never existed.": the same stack, settled, cut back on "It" (R1's matched composition); "it never existed." small and black
//   where the notes sat; the notes go on "never", the letters drain back to grey and off on "existed." (two a step, as they came).
tx(w(10), w(13) - 2, (lf) => {
  const N = w(11) - w(10), E = w(12) - w(10);
  return (
    <HookStack lf={lf + 200} len={9999} figOn={all(4, -99)} unitOn={all(7, -99)} notesOn={-99} notesOff={N + 200}
      figOut={pairs(4, E + 200)} unitOut={pairs(7, E + 206)} lands={[]}>
      <Line lf={lf} words={L(w(10), ["it", 10], ["never", 11], ["existed.", 12])} size={84} weight={500} track={-0.06} y={960} color={ink} />
    </HookStack>
  );
});

caps([["WIRECARD", 13]], w(14), { size: 64 });
caps([["WAS A GERMAN", 14], ["PAYMENTS", 17], ["COMPANY,", 18], ["THE MONEY", 19], ["MOVING BEHIND", 21], ["CARD PAYMENTS", 23], ["AT SHOPS", 25], ["AND WEBSITES.", 27]], w(29) - 3);

// THE DAX
tx(w(29) - 3, w(33), (lf) => <BoxType lf={lf} words={L(w(29) - 3, ["In", 29], ["September", 30], ["2018,", 31])} size={46} y={960} />);
caps([["IT JOINED", 33], ["THE DAX,", 35], ["GERMANY'S", 37], ["TOP 30", 38], ["COMPANIES,", 40], ["TAKING", 41], ["COMMERZBANK'S", 42], ["PLACE.", 43]], w(44));
caps([["THAT YEAR,", 44], ["ITS SHARES", 46], ["VALUED IT AT", 48]], w(51));
// FIGURE MOMENT 1 — R2's counter, counting UP from "about", landing on "billion"; the unit on "euros."
tx(w(51), w(55), (lf) => <Fig lf={lf} num="€24" unit="BILLION" rollAt={0} numAt={w(53) - w(51)} unitAt={w(54) - w(51)} mode="count" seed="e24" unitColor={K.white} y={780} size={330} weight={500} />);
caps([["MORE THAN", 55], ["DEUTSCHE BANK.", 57]], w(59) - 3);

// THE PRESS
tx(w(59) - 3, w(62), (lf) => <Typed lf={lf} at={3} text={"In 2019,"} size={120} y={930} color={ink} cursor={ink} />);
tx(w(62), w(66), (lf) => (
  <>
    <Wd t="the Financial Times" on={lf >= 0} x={540} anchor="r" y={760} size={52} />
    <Inset k="v_press_web" start={20} lf={lf} at={0} len={w(66) - w(62)} y={960} w={460} h={345} keyline={null} move="drift" look="bw" />
    <Wd t="published" on={lf >= w(65) - w(62)} x={540} y={1170} size={52} anchor="r" />
  </>
));
tx(w(66), w(73), (lf) => (
  <>
    <Line lf={lf} words={L(w(66), ["a", 66], ["series", 67], ["of", 68], ["investigations", 69])} size={50} weight={600} track={-0.06} y={560} />
    {lf < w(70) - w(66) ? (
      <Inset k="v_press_plates" start={30} lf={lf} at={0} len={w(73) - w(66)} y={900} w={713} h={535} move="shrink" look="bw" />
    ) : (
      <Inset k="v_press_cylinders" start={40} lf={lf} at={0} len={w(73) - w(66)} y={900} w={713} h={535} move="shrink" look="bw" />
    )}
    <Line lf={lf} words={L(w(66), ["into", 70], ["its", 71], ["accounts.", 72])} size={50} weight={600} track={-0.06} y={1260} />
  </>
));

caps([["GERMANY'S", 73], ["REGULATOR,", 74], ["BAFIN,", 75], ["ANSWERED BY", 76]], w(78));
tx(w(78), w(79), (lf) => <Slam lf={lf} text="BANNING" color={K.white} size={330} enter="punch" />);
caps([["BETS AGAINST", 79], ["THE STOCK", 81], ["FOR TWO", 83], ["MONTHS,", 85]], w(86));
tx(w(86), w(89), (lf) => <Build lf={lf} words={L(w(86), ["AND", 86], ["INVESTIGATING", 87], ["THE", 88])} y={960} size={46} color={ink} />);
tx(w(89), w(90), (lf) => <Slam lf={lf} text="JOURNALISTS" color={K.blue} size={215} y={960} />);
tx(w(90), w(93), (lf) => <Build lf={lf} words={L(w(90), ["AND", 90], ["SHORT", 91], ["SELLERS", 92])} y={960} size={46} color={ink} />);
tx(w(93), w(94) - 3, (lf) => <Slam lf={lf} text="INSTEAD." color={K.white} size={300} />);

// 18 JUNE
tx(w(94), w(98), () => <JuneRow day={18} />);
caps([["AFTER THE", 98], ["EY AUDIT,", 100]], w(103));
caps([["WIRECARD SAYS", 103], ["€1.9 BILLION", 105], ["OF CASH", 110], ["IS", 112]], w(113) - 1);
tx(w(113) + 1, w(114), (lf) => <Slam lf={lf} text="MISSING." color={K.red} size={300} />);
caps([["THE TWO", 114], ["PHILIPPINE BANKS", 116], ["SAID TO HOLD IT", 118], ["SAY THEY", 122]], w(124));
tx(w(124), w(127) - 2, (lf) => (
  <>
    <Slam lf={lf} text="NEVER" color={K.white} size={430} enter="blink" />
    {lf >= w(125) - w(124) && <Cap text="HAD IT." y={1270} />}
  </>
));
tx(w(127), w(129), () => <JuneRow day={19} />);
caps([["THE CEO,", 129]], w(131));
tx(w(131), w(133), (lf) => <Line lf={lf} words={L(w(131), ["Markus", 131], ["Braun,", 132])} size={150} weight={700} track={-0.06} y={1450} shadow enter="r4" />);
caps([["RESIGNS.", 133]], w(134));
tx(w(134), w(136), () => <JuneRow day={22} />);
caps([["THE COMPANY SAYS", 136], ["THE MONEY", 139], ["LIKELY", 141]], w(142));
// the hook's stack again, settled, without its notes (they went in the hook): "never existed," small and black where the notes sat, the
//   letters draining back to grey and off on "existed," (R1's matched call-back; the hook's own scene 3, re-used)
tx(w(142), w(144), (lf) => {
  const E = w(143) - w(142);
  return (
    <HookStack lf={lf + 200} len={9999} figOn={all(4, -99)} unitOn={all(7, -99)} notesOn={9999}
      figOut={pairs(4, E + 200)} unitOut={pairs(7, E + 206)} lands={[]}>
      <Line lf={lf} words={L(w(142), ["never", 142], ["existed,", 143])} size={84} weight={500} track={-0.06} y={960} color={ink} />
    </HookStack>
  );
});
caps([["AND BRAUN", 144], ["IS ARRESTED.", 146]], w(148));

// THE FALL
caps([["THE SHARES", 148]], w(150));
tx(w(150), w(151), (lf) => <Slam lf={lf} text="FELL" color={K.red} size={480} enter="blur" />);
tx(w(151), w(153), (lf) => <Slam lf={lf} text="72%" color={K.red} size={560} y={900} enter="grow" />);
tx(w(153), w(156), (lf) => (
  <>
    <Slam text="72%" color={K.red} size={560} y={900} />
    <Build lf={lf} words={L(w(153), ["IN", 153], ["TWO", 154], ["DAYS.", 155])} y={1280} size={46} color={ink} />
  </>
));
// FIGURE MOMENT 3 — R3's colour flicker: €10,000 → €2,800
tx(w(156), w(161), (lf) => <Fig lf={lf} num="€10,000" unit="IN WIRECARD" numAt={0} unitAt={w(159) - w(156)} mode="flicker" accent={K.light} unitColor={K.white} y={760} size={250} weight={600} />);
tx(w(161), w(165), (lf) => <Fig lf={lf} num="€10,000" unit="ON JUNE 17" numAt={0} unitAt={0} mode="cut" color={K.white} unitColor={K.white} y={760} size={250} weight={600} />); // held, on blue
tx(w(165), w(173) - 3, (lf) => <Fig lf={lf} num="€2,800" unit={lf >= w(170) - w(165) ? "BY JUNE 19" : "ABOUT"} numAt={w(166) - w(165)} unitAt={0} mode="flicker" accent={K.red} unitColor={K.white} y={760} size={280} weight={600} />);

// INSOLVENCY
tx(w(173), w(175), () => <JuneRow day={25} />);
tx(w(175), w(176), (lf) => <Slam lf={lf} text="INSOLVENCY." color={K.white} size={225} />);
caps([["A DAX COMPANY", 176], ["WENT FROM", 179], ["MISSING CASH", 181], ["TO", 183]], w(184));
tx(w(184), w(185), (lf) => <Slam lf={lf} text="BANKRUPT" color={K.white} size={300} enter="punch" />);
caps([["IN A WEEK,", 185], ["AND LEFT", 188], ["THE DAX", 190], ["THAT AUGUST.", 192]], w(194) - 2);

// MARSALEK — type only
tx(w(194), w(198), (lf) => <BoxType lf={lf} words={L(w(194), ["Its", 194], ["chief", 195], ["operating", 196], ["officer,", 197])} size={50} y={960} />);
tx(w(198), w(200), (lf) => <Line lf={lf} words={L(w(198), ["Jan", 198], ["Marsalek,", 199])} size={150} weight={700} track={-0.06} y={960} enter="r4" />);
caps([["WAS FIRED", 200], ["AND", 202]], w(203));
tx(w(203), w(204), (lf) => <Slam lf={lf} text="VANISHED." color={K.white} size={270} enter="blink" />);
caps([["HE LATER", 204], ["TURNED OUT", 206], ["TO HAVE FLED", 208], ["THROUGH", 211], ["BELARUS,", 212]], w(213));
// MOST-WANTED — the frame with no photo: the name under the red word, nothing in its place
tx(w(213), w(221) - 3, (lf) => (
  <>
    <Line lf={lf} words={L(w(213), ["and", 213], ["he", 214], ["is", 215], ["still", 216], ["on", 217], ["Europe's", 218])} size={58} weight={600} track={-0.06} y={640} shadow />
    {lf >= w(219) - w(213) && <Slam lf={lf - (w(219) - w(213))} text="MOST-WANTED" color={K.red} size={230} y={900} />}
    {lf >= w(220) - w(213) && <Line lf={lf} words={L(w(213), ["JAN", 220], ["MARSALEK", 220])} size={64} weight={700} track={-0.02} y={1110} />}
  </>
));

// THE TRIAL
caps([["BRAUN'S TRIAL", 221], ["IN MUNICH", 223], ["BEGAN", 225]], w(226) - 3);
tx(w(226) - 3, w(230), (lf) => <BoxType lf={lf} words={L(w(226) - 3, ["in", 226], ["December", 227], ["2022.", 228])} size={46} y={960} />);
tx(w(230), w(231), (lf) => <Build lf={lf} words={L(w(230), ["HE", 230])} y={960} size={46} color={ink} />);
tx(w(231), w(232), (lf) => <Slam lf={lf} text="DENIES" color={K.blue} size={380} y={960} />);
tx(w(232), w(234), (lf) => <Build lf={lf} words={L(w(232), ["THE", 232], ["CHARGES.", 233])} y={960} size={46} color={ink} />);
caps([["AFTER MORE THAN", 234], ["270", 237], ["DAYS", 240], ["OF HEARINGS,", 241], ["THERE IS", 243], ["STILL", 245]], w(246));
tx(w(246), w(247), (lf) => <Slam lf={lf} text="NO" color={K.white} size={480} />);
tx(w(247), w(248) - 2, (lf) => <Slam lf={lf} text="VERDICT." color={K.red} size={300} />);

// THE QUESTION — small, pre-laid, held over the montage and the black hole; a soft dark radial behind the two lines (as the hook's
//   "balance sheet") so the white type reads over the pale links (the engraved eye, the threshold prints)
const QSCRIM = <div style={{ position: "absolute", left: 0, right: 0, top: 760, height: 400, background: "radial-gradient(ellipse 62% 50% at 50% 50%, rgba(0,0,0,0.55), rgba(0,0,0,0) 100%)" }} />;
tx(w(248), w(259), (lf) => (
  <>
    {QSCRIM}
    <Line lf={lf} words={L(w(248), ["If", 248], ["auditors", 249], ["and", 250], ["a", 251], ["regulator", 252])} size={54} weight={600} track={-0.06} y={925} shadow />
    <Line lf={lf} words={L(w(248), ["missed", 253], ["€1.9", 254], ["billion,", 257])} size={54} weight={600} track={-0.06} y={995} shadow />
  </>
));
tx(w(259), CLOSE_AT, (lf) => (
  <>
    {lf >= w(265) - w(259) && <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle 360px at 540px 1380px, rgba(0,0,0,0) 50%, #000 92%)" }} />}
    {QSCRIM}
    <Line lf={lf} words={L(w(259), ["who", 259], ["checks", 260], ["the", 261], ["companies", 262])} size={54} weight={600} track={-0.06} y={925} shadow />
    <Line lf={lf} words={L(w(259), ["in", 263], ["your", 264], ["index", 265], ["fund?", 266])} size={54} weight={600} track={-0.06} y={995} shadow />
  </>
));

// ── THE FX TRACK ─────────────────────────────────────────────────────────────────────────────
// Whole-frame negatives where the type is white or black; picture-only strobes where a word is red; never on a blue card, the blue
// stretch (w33–w59) or a blue montage link.
const FX = [
  { at: w(4) + 4, kind: "strobe", d: 5 }, // R1 31/33/35: the stack strobes negative on alternate frames once the notes have landed
  { at: w(10) - 1, kind: "pre" }, // "sheet." → "It": the stack's negative one frame early (R1 A3)
  { at: w(12), kind: "strobe", d: 5 }, // "existed.": the figure strobes as it blinks out
  { at: w(13) - 2, kind: "flash", d: 2 }, // the full stop
  { at: w(29) - 5, kind: "flash", d: 2 }, // "websites." full stop, into the typing card
  { at: w(33) - 2, kind: "black", d: 2 }, // the section gap into the blue stretch
  { at: w(59) - 5, kind: "flash", d: 2 }, // "Bank." full stop, into the typewriter
  { at: w(73) - 1, kind: "pre" }, // into BaFin
  { at: w(75), kind: "nbox", box: [700, 1080, 300, 220], box2: [620, 1000, 440, 360] }, // "BaFin,"
  { at: w(94) - 3, kind: "flash", d: 3 }, // "instead." full stop, into June
  { at: w(98) - 1, kind: "pre" }, // into the audit
  { at: w(113) - 1, kind: "inv", d: 1 }, // R3 GONE: the frame before MISSING. negative …
  { at: w(113), kind: "black", d: 1 }, // … a black frame …
  { at: w(113) + 1, kind: "inv", d: 1 }, // … the slam lands negative for one frame
  { at: w(127) - 2, kind: "flash", d: 2 }, // "it." full stop, into June 19
  { at: w(133), kind: "inv", d: 1 }, // "resigns."
  { at: w(143), kind: "strobe", d: 5 }, // "existed," — the call-back figure strobes
  { at: w(147), kind: "pstrobe", d: 6 }, // "arrested."
  { at: w(150), kind: "pstrobe", d: 6 }, // FELL — the picture strobes, the red word stays red
  { at: w(173) - 3, kind: "flash", d: 3 }, // "nineteenth." full stop, into June 25
  { at: w(179) - 1, kind: "pre" }, // "went from"
  { at: w(189), kind: "nbox", box: [140, 560, 420, 300], box2: [80, 460, 700, 540] }, // "left"
  { at: w(194) - 2, kind: "flash", d: 2 }, // "August." full stop
  { at: w(212), kind: "inv", d: 1 }, // "Belarus,"
  { at: w(221) - 3, kind: "flash", d: 3 }, // "list." full stop
  { at: w(240), kind: "pre" }, // "days"
  { at: w(248) - 2, kind: "flash", d: 2 }, // "verdict." full stop, into the montage
  { at: w(253), kind: "strobe", d: 5 }, // "missed" — the links and the words strobe
];
const OVL = [
  [w(103), "ovl_leakblue", 14],
  [w(221) + 2, "ovl_leakwarm", 12],
];
OVL.forEach(([t, k, d]) => M[k] && FX.push({ at: t, kind: "ovl", k, d, op: 0.8 }));

// ── SOUND (I.25: the references' kinds at their levels, one sample per kind; each cue on its picture event) ─────────────────────────
const SND = { click: "ov_click", dclick: "ov_dclick", thump: "ov_thump", sweep: "ov_sweep", whoosh: "ov_whoosh", boom: "ov_boom", hit: "ov_boom", impact: "ov_impact", subdrop: "ov_subdrop", riser: "ov_riser", swell: "ov_swell", glitch: "ov_glitch", tick: "ov_tick" };
const LV = { click: 1.75, dclick: 2.04, thump: 1.63, sweep: 1.05, whoosh: 1.37, boom: 1.56, hit: 1.35, impact: 1.05, subdrop: 0.9, riser: 0.7, swell: 0.92, glitch: 1.12, tick: 1.53 };
const RLEN = { riser: 42, swell: 12 };
const SFX = [];
const NO_CLICK = new Set(["click", "dclick", "tick"]); // Timur, 2026-12-08: "remove the clicking sound through every transition"
const fx = (s, at, dur, a = 1, fade) => NO_CLICK.has(s) || SFX.push({ s: SND[s], kind: s, at, dur, fade: fade ?? Math.max(2, Math.round(dur / 3)), vol: +(LV[s] * a).toFixed(3) });
const into = (s, cut, a = 1) => fx(s, cut - RLEN[s], RLEN[s], a, 0);
const hit = (at, a = 1) => fx("hit", at, 8, a, 4);

// HOOK — a tick per two typed characters, the riser under the blink-out cut dead on "Wirecard"
for (let i = 0; i < FIG.length; i += 2) fx("tick", 2 * i, 2, 0.55);
fx("thump", w(2), 8, 0.9); // "€1.9" lands
fx("thump", w(3), 8, 0.8); // BILLION lands
fx("thump", w(4), 8, 0.85); // the notes land on "euros"
fx("glitch", w(10) - 1, 4); // the negative frame
[0, 2, 4].forEach((d) => fx("click", w(12) + d, 2, 1, 1)); // the strobe on "existed."
into("riser", w(13));
fx("boom", w(13), 40, 1, 14); // "Wirecard": the HQ, the beat comes in
fx("dclick", w(16), 6, 0.8);
for (const i of [17, 20, 23, 26]) fx("dclick", cw(i), 6, 0.7);
// THE DAX
[29, 30, 31].forEach((i) => fx("tick", w(i), 2, 0.8)); // the white blocks become words
into("riser", w(33) - 2);
fx("boom", w(33), 40, 1, 14); // the blue stretch
[0, 1, 3].forEach((d) => fx("click", w(33) + d, 2, d ? 0.8 : 1, 1)); // the DAX tiles build
fx("dclick", w(37), 6, 0.8);
fx("dclick", w(41), 6, 0.8);
for (let lf = 0; lf < w(53) - w(51); lf++) if ([0, 2, 4].includes(lf % 7)) fx("tick", w(51) + lf, 2, 0.6 + (0.4 * lf) / (w(53) - w(51)));
fx("thump", w(53), 10, 1.2); // "€24" lands, the song slams back
fx("tick", w(54), 2); // BILLION
// THE PRESS
[0, 3, 6].forEach((c) => fx("tick", w(59) + c, 2, 0.7)); // the typewriter
fx("sweep", w(62), 12); // the press clip drifts into the line
fx("click", w(65), 3); // "published"
fx("sweep", w(66), 10, 0.8); // the framed clip
fx("click", w(70), 3, 0.8); // the clip changes under "into"
fx("glitch", w(73) - 1, 3); // the pre-negative into BaFin
fx("glitch", w(75), 4); // the negative box
into("swell", w(78));
hit(w(78));
fx("click", w(78), 4); // BANNING
[86, 87, 88].forEach((i) => fx("click", w(i), 3)); // AND / INVESTIGATING / THE
fx("click", w(89), 3, 1.2); // JOURNALISTS
hit(w(89), 0.8);
[90, 91, 92].forEach((i) => fx("click", w(i), 3)); // AND SHORT SELLERS
into("swell", w(93));
hit(w(93)); // INSTEAD.
// 18 JUNE → MISSING.
fx("thump", w(94), 8, 0.8); // the June row
fx("glitch", w(98) - 1, 3);
fx("tick", w(105), 2); // €1.9 BILLION
into("riser", w(113) - 1);
fx("impact", w(113), w(114) - w(113), 1, 5);
fx("subdrop", w(113), w(114) - w(113), 1, 5);
fx("sweep", w(114), 9, 0.8);
into("swell", w(124));
fx("click", w(124) + 2, 3, 1.1); // NEVER
hit(w(124) + 2);
fx("thump", w(127), 8, 0.7); // June 19
fx("dclick", w(129), 6, 0.8);
fx("glitch", w(133), 3); // "resigns." negative
fx("thump", w(134), 8, 0.7); // June 22
[0, 2, 4].forEach((d) => fx("click", w(143) + d, 2, 1, 1)); // the call-back strobe
fx("glitch", w(147), 6); // "arrested."
// THE FALL
into("swell", w(150));
fx("boom", w(150), w(151) - w(150), 1, 4); // FELL
fx("thump", w(151), 18, 1, 8); // 72% grows in
[153, 154, 155].forEach((i) => fx("click", w(i), 3, 0.8));
fx("thump", w(156), 8, 0.8); // €10,000 flickers in
fx("tick", w(159), 2);
fx("thump", w(166), 8, 0.9); // €2,800
fx("tick", w(170), 2);
// INSOLVENCY
fx("thump", w(173), 8, 0.7); // June 25
into("riser", w(175));
fx("boom", w(175), 30, 1, 10); // INSOLVENCY.
fx("glitch", w(179) - 1, 3);
into("swell", w(184));
hit(w(184));
fx("click", w(184), 4); // BANKRUPT
fx("glitch", w(189), 4); // the negative box
// MARSALEK — the breather: the song drops out under his title and name
[194, 195, 196, 197].forEach((i) => fx("tick", w(i), 2, 0.7));
fx("thump", w(198), 8, 0.9); // the name
into("swell", w(203));
fx("click", w(203) + 2, 3, 1.1); // VANISHED.
hit(w(203) + 2);
fx("glitch", w(212), 3); // "Belarus,"
[213, 214, 215, 216, 217, 218].forEach((i) => fx("tick", w(i), 2, 0.6));
into("riser", w(219));
fx("impact", w(219), 20, 0.9, 6); // MOST-WANTED
fx("click", w(220), 3); // the name under it
// THE TRIAL
fx("sweep", w(221), 9, 0.8);
[226, 227, 228].forEach((i) => fx("tick", w(i), 2, 0.8));
fx("click", w(230), 3);
into("swell", w(231));
hit(w(231), 0.9); // DENIES
[232, 233].forEach((i) => fx("click", w(i), 3, 0.8));
fx("thump", w(237), 8, 0.7); // 270
fx("glitch", w(240), 3); // the pre-negative
into("riser", w(246));
fx("boom", w(246), 16, 1, 6); // NO
hit(w(247)); // VERDICT.
// THE MONTAGE — a tick on every link, a riser cut dead on the black hole, the boom on "index fund?"
SHOTS.filter((s) => s.from >= w(248) && s.from < w(265)).forEach((s, i, a) => fx("tick", s.from, 2, 0.6 + (0.3 * i) / Math.max(1, a.length - 1)));
fx("glitch", w(253), 6); // "missed"
into("riser", w(265));
fx("boom", w(265), 25, 0.85, 10);

const BED_CUTS = [
  [w(13) - 2, w(13), 0], // the hole before the beat on "Wirecard"
  [w(33) - 2, w(33), 0], // the black gap into the blue stretch
  [w(51), w(53) + 1, 0.4], // under the counter
  [w(113) - 1, w(113) + 1, 0], // MISSING.: the negative and the black frame
  [w(124) - 1, w(124) + 2, 0], // NEVER's blank blink frame
  [w(150) - 2, w(150), 0], // before FELL
  [w(194), w(200), 0], // THE BREATHER (R2's drop-out in the last third): Marsalek's title and name over the voice alone (3.0 s)
  [w(246) - 2, w(246), 0], // before NO VERDICT
  [w(265) - 2, w(265), 0], // before the black hole
];

// ── GUARDS ────────────────────────────────────────────────────────────────────────────────────────
// a downloaded file at most TWICE, the uses ≥ 3 s apart (the montage's links are its own rhymes and are not counted)
const INNER = [
  ["v_press_web", w(62)],
  ["v_press_plates", w(66)],
  ["v_press_cylinders", w(70)],
];
SHOTS.forEach((s) => {
  if (s.to - s.from < 2 && s.from < CLOSE_AT) throw new Error(`Main11: shot ${s.k ?? s.card} at ${s.from} is ${s.to - s.from} f (min 2)`);
});
(() => {
  const uses = {};
  let prev = null;
  SHOTS.forEach((s) => {
    const inMont = s.from >= w(248) && s.from < w(265);
    if (s.k && s.k !== prev && !inMont) (uses[s.k] ??= []).push(s.from);
    prev = s.k ?? null;
  });
  INNER.forEach(([k, t]) => (uses[k] ??= []).push(t));
  for (const [k, ts0] of Object.entries(uses)) {
    const ts = [...ts0].sort((a, b) => a - b);
    if (ts.length > 2) throw new Error(`usecount: ${k} used ${ts.length}× (${ts.join(", ")})`);
    if (ts.length === 2 && ts[1] - ts[0] < 90) throw new Error(`usecount: ${k} used twice within 3 s (${ts.join(", ")})`);
  }
})();
export const USES = SHOTS.map((s) => s.k).filter(Boolean);
export const SHOTLIST = SHOTS;
export const FXLIST = FX;
export const TEXTLIST = T;
export const SFXLIST = SFX;
export const BEDCUTS = BED_CUTS;

export const Main11 = ({ solo }) => (
  <Film11 shots={SHOTS} texts={T} fx={FX} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_artemas.mp3" bedVol={0.173} bedStart={1} bedCuts={BED_CUTS} sfx={SFX} solo={solo} />
);
