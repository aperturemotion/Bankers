// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15) — the first film in THE BANKERS EDITORIAL REEL style
// (CLAUDE.md 2026-12-03). Every beat is keyed to a word onset of the take (take.ts, word numbers = VO_SCRIPT.txt order).
// Figures only from FACTCHECK.md; every sourced photo/clip credited (media.ts CREDIT, SOURCES.md).
import React from "react";
import { Film } from "./Film";
import { Footage, Media, Build, Slam, Echo, NumberCard, Framed, CutOut, DocCard, IconRow, Vignette, Grain, ramp, lin } from "./kit";
import { DayGrid, PriceDrop, RankList } from "./extra";
import { C } from "./theme";
import { WORDS, wf, we } from "./take";
import { M, CREDIT } from "./media";

const w = wf;
const B = (from, to, o) => ({ from, to, ...o });
const cr = (k) => CREDIT[k];
/** A navy wash so a figure over a busy photo reads at a glance. */
const Scrim = ({ k = 0.42 }) => <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 45% at 50% 45%, rgba(0,17,42,${k + 0.15}) 0%, rgba(0,17,42,${k}) 100%)` }} />;

/** Several shots inside one beat: hard cuts at their own frames (lf), each shot pushing on its own clock. */
const Cuts = ({ f, len, shots }) => {
  const i = shots.reduce((a, s, j) => (f >= s.at ? j : a), 0);
  const s = shots[i];
  const end = shots[i + 1]?.at ?? len;
  return <Footage key={i} s={s.s} video={s.video} startFrom={s.startFrom ?? 0} f={f - s.at} len={end - s.at} grade={s.grade ?? "cool"} push={s.push ?? [1.06, 1.14]} focus={s.focus ?? [50, 40]} pan={s.pan ?? null} />;
};
const cutCredit = (shots, f) => cr(shots.reduce((a, s) => (f >= s.at ? s.k : a), shots[0].k));

// a share/document icon for the "didn't go anywhere" row (100×100 box)
const SHARE = "M22 8 H64 L80 24 V92 H22 Z M64 8 V24 H80 M32 40 H70 M32 52 H70 M32 64 H58";
const SHAREF = "M20 6 H62 L82 26 V94 H20 Z M30 36 V44 H72 V36 Z M30 52 V60 H72 V52 Z M30 68 V76 H58 V68 Z";

// ── THE BEATS ───────────────────────────────────────────────────────────────────────────────────────────
const S7 = [{ at: 0, s: M.p_lecture, k: "p_lecture", grade: "bw", focus: [55, 30] }, { at: w(16) - w(15), s: M.p_portrait, k: "p_portrait", grade: "bw", focus: [50, 30], push: [1.0, 1.08] }];
const S8 = [{ at: 0, s: M.p_gesture, k: "p_gesture", focus: [55, 30] }, { at: w(20) - w(18), s: M.p_gesture2, k: "p_gesture2", focus: [50, 30] }];
const S15 = [{ at: 0, s: M.p_computexA, k: "p_computexA", focus: [55, 35] }, { at: w(38) - w(36), s: M.p_computexB, k: "p_computexB", focus: [65, 35] }];
const S18 = [{ at: 0, s: M.p_chairA, k: "p_chairA", grade: "bw", focus: [45, 45] }, { at: w(51) - w(50), s: M.p_chairB, k: "p_chairB", grade: "bw", focus: [45, 40] }];
const S27 = [{ at: 0, s: M.hq_aerial, k: "hq_aerial", grade: "cool", focus: [50, 60], push: [1.04, 1.16] }, { at: w(95) - w(92), s: M.hq_endeavor, k: "hq_endeavor", grade: "duo", focus: [55, 50] }];
const S31 = [{ at: 0, s: M.p_talkA, k: "p_talkA", focus: [50, 30] }, { at: w(120) - w(118), s: M.p_talkB, k: "p_talkB", focus: [50, 30], grade: "bw" }];
const S35 = [{ at: 0, s: M.p_computexC, k: "p_computexC", focus: [40, 45] }, { at: w(138) - w(134), s: M.p_ces, k: "p_ces", grade: "duo2", focus: [50, 60], push: [1.3, 1.4] }];
const S37 = [{ at: 0, s: M.p_portrait, k: "p_portrait", grade: "cool", focus: [50, 32], push: [1.12, 1.2] }, { at: w(149) - w(146), s: M.p_seated, k: "p_seated", grade: "cool", focus: [50, 35] }];

export const BEATS = [
  // ── HOOK ──
  B(0, w(2), { id: "hook", draw: (f, len) => (<>
    <Footage s={M.p_portrait} f={f} len={len} grade="bwhard" push={[1.18, 1.26]} focus={[50, 30]} />
    <Echo text="NOVEMBER" f={f} size={330} y={520} op={0.16} font="shout" drift={50} />
  </>), credit: cr("p_portrait") }),
  B(w(2), w(4), { id: "oneman", bg: "blue", enter: "flash", cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "one", at: 0 }]} f={f} size={96} y={500} />
    <Framed s={M.p_seated} f={f} len={len} y={940} w={560} h={700} grade="duo2" delay={1} focus={[50, 30]} />
    <Build words={[{ t: "man", at: w(3) - w(2) }]} f={f} size={96} y={1390} />
  </>), credit: cr("p_seated") }),
  B(w(4), w(5), { id: "lost", bg: "navy", enter: "cut", cap: false, hit: true, draw: (f, len) => <Slam text="LOST" f={f} len={len} size={330} /> }),
  B(w(5), w(9), { id: "million", bg: "white", light: true, enter: "punch", cap: false, draw: (f, len) => (<>
    <Echo text="DOLLARS" f={f} color={C.ink} size={360} y={1260} op={0.06} font="shout" />
    <Build words={[{ t: "about", at: 0 }, { t: "a", at: w(6) - w(5) }]} f={f} size={64} y={560} color={C.ink} />
    {f >= w(7) - w(5) && <NumberCard value={1000000} from={1} roll={14} f={f - (w(7) - w(5))} prefix="$" size={190} y={800} color={C.ink} />}
    <CutOut s={M.bill} f={f} len={len} x={540} y={1130} w={820} rot={-5} at={w(8) - w(5)} from={[0, 160]} />
  </>) }),
  B(w(9), w(11), { id: "minute", bg: "navy", enter: "cut", cap: false, draw: (f, len) => (<>
    <Echo text="$1,000,000" f={f} size={300} y={600} op={0.09} font="shout" />
    <Build words={[{ t: "every", at: 0 }, { t: "MINUTE.", at: w(10) - w(9), font: "shout", s: 3.6, color: C.marker }]} f={f} size={70} y={980} gap={0.1} />
  </>) }),
  B(w(11), w(15), { id: "month", bg: "navy", enter: "whip", dir: 1, cap: false, draw: (f, len) => (<>
    <DayGrid f={f} from={2} dur={we(14) - w(11) - 8} y={1010} />
    <Build words={[{ t: "30", at: w(12) - w(11), font: "shout", s: 1, color: C.white }, { t: "DAYS", at: w(13) - w(11), font: "shout", color: C.white }, { t: "STRAIGHT.", at: w(14) - w(11), font: "shout", color: C.marker }]} f={f} size={120} y={380} gap={0.22} />
  </>) }),
  // ── WHO ──
  B(w(15), w(18), { id: "who", enter: "punch", draw: (f, len) => (<>
    <Cuts f={f} len={len} shots={S7} />
    <Build words={[{ t: "JENSEN", at: w(16) - w(15), font: "shout" }, { t: "HUANG", at: w(17) - w(15), font: "shout", color: C.marker }]} f={f} size={190} y={860} gap={0.15} maxW={1000} lineH={0.95} />
  </>), cap: false, creditFn: (f) => cutCredit(S7, f) }),
  B(w(18), w(22), { id: "runs", draw: (f, len) => <Cuts f={f} len={len} shots={S8} />, creditFn: (f) => cutCredit(S8, f) }),
  B(w(22), w(23), { id: "nvidia", draw: (f, len) => <Footage s={M.hq_sign} f={f} len={len} grade="cool" push={[1.1, 1.22]} focus={[60, 55]} />, credit: cr("hq_sign") }),
  B(w(23), w(27), { id: "company", draw: (f, len) => <Footage s={M.v_chip} video startFrom={30} f={f} len={len} grade="cool" push={[1.25, 1.32]} focus={[45, 50]} />, credit: cr("v_chip") }),
  B(w(27), w(29), { id: "chips", bg: "white", light: true, enter: "cut", cap: false, draw: (f, len) => (<>
    <Framed s={M.h100} f={f} len={len} y={900} w={960} h={600} border={0} grade="none" push={[1.04, 1.12]} focus={[50, 55]} />
    <Build words={[{ t: "chips", at: 0, font: "accent", s: 2.4, color: C.blue }]} f={f} size={70} y={1360} />
  </>), credit: cr("h100") }),
  B(w(29), w(30), { id: "power", draw: (f, len) => <Footage s={M.dc_aisle} f={f} len={len} grade="cool" push={[1.08, 1.22]} focus={[50, 50]} />, credit: cr("dc_aisle") }),
  B(w(30), w(31), { id: "ai", bg: "blue", enter: "flash", cap: false, hit: true, draw: (f, len) => (<>
    <Echo text="AI" f={f} size={900} y={980} op={0.08} font="shout" drift={30} />
    <Slam text="AI." f={f} len={len} size={420} />
  </>) }),
  // ── THE NUMBERS ──
  B(w(31), w(36), { id: "oct30", bg: "white", light: true, enter: "whip", dir: 1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "On the", at: 0 }]} f={f} size={64} y={520} color={C.ink} />
    {f >= w(33) - w(31) && <Slam text="OCT 30" f={f - (w(33) - w(31))} len={len} color={C.ink} size={250} y={820} />}
    <Framed s={M.p_computexB} f={f} len={len} y={1270} w={620} h={400} grade="cool" delay={w(35) - w(31)} focus={[65, 35]} bc={C.blue} />
  </>), credit: cr("p_computexB") }),
  B(w(36), w(40), { id: "fortune", draw: (f, len) => <Cuts f={f} len={len} shots={S15} />, creditFn: (f) => cutCredit(S15, f) }),
  B(w(40), w(43), { id: "177", bg: "blue", enter: "punch", cap: false, hit: true, draw: (f, len) => (<>
    <Echo text="BILLION" f={f} size={420} y={1250} op={0.1} font="shout" />
    <NumberCard value={177} roll={we(42) - w(40)} f={f} prefix="$" suffix="B" size={340} y={860} />
  </>) }),
  B(w(43), w(45), { id: "177b", draw: (f, len) => (<>
    <Footage s={M.p_ces} f={f} len={len} grade="duo" push={[1.1, 1.18]} focus={[50, 45]} />
    <Scrim k={0.35} />
    <NumberCard value={177} f={f} prefix="$" suffix=" BILLION" size={150} y={740} />
    <Build words={[{ t: "ABOUT · OCT 30", at: 3, w: 800 }]} f={f} size={44} y={880} color={C.hot} upper />
  </>), cap: false, credit: cr("p_ces") }),
  B(w(45), w(50), { id: "dec1", bg: "navy", enter: "cut", cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "By the", at: 0 }]} f={f} size={64} y={560} />
    {f >= w(47) - w(45) && <Slam text="DEC 1" f={f - (w(47) - w(45))} len={len} size={300} y={900} color={C.marker} />}
  </>) }),
  B(w(50), w(54), { id: "forbes", draw: (f, len) => <Cuts f={f} len={len} shots={S18} />, creditFn: (f) => cutCredit(S18, f) }),
  B(w(54), w(58), { id: "133", bg: "white", light: true, enter: "punch", cap: false, hit: true, draw: (f, len) => (<>
    <Echo text="BILLION" f={f} color={C.ink} size={420} y={1250} op={0.06} font="shout" />
    <NumberCard value={133} from={177} roll={we(57) - w(54)} f={f} prefix="$" suffix="B" size={340} y={860} color={C.ink} sub="FORBES · DEC 1" subColor={C.blue} subSize={52} />
  </>) }),
  B(w(58), w(61), { id: "44", bg: "blue", enter: "cut", cap: false, hit: true, draw: (f, len) => (<>
    <Build words={[{ t: "That's", at: 0 }]} f={f} size={64} y={560} />
    {f >= w(59) - w(58) && <NumberCard value={44} from={0} roll={10} f={f - (w(59) - w(58))} prefix="$" suffix="B" size={360} y={900} />}
  </>) }),
  B(w(61), w(62), { id: "gone", bg: "navy", enter: "flash", cap: false, hit: true, draw: (f, len) => (<>
    <Echo text="GONE" f={f} size={700} y={980} op={0.07} font="shout" drift={40} />
    <Slam text="GONE" f={f} len={len} size={330} color={C.red} />
  </>) }),
  B(w(62), w(65), { id: "onemonth", bg: "navy", enter: "cut", cap: false, draw: (f, len) => (<>
    <DayGrid f={f} from={0} dur={14} y={1080} label="ONE MONTH" />
  </>) }),
  B(w(65), w(73), { id: "perday", enter: "whip", dir: -1, cap: false, draw: (f, len) => (<>
    <Footage s={M.nyse_bw} f={f} len={len} grade="bw" push={[1.08, 1.18]} focus={[40, 50]} />
    <Scrim />
    {f >= w(66) - w(65) && <NumberCard value={1.5} from={0} roll={12} fmt={(n) => n.toFixed(1)} f={f - (w(66) - w(65))} prefix="$" suffix="B" size={300} y={800} />}
    <Build words={[{ t: "A DAY", at: w(72) - w(65), font: "shout", color: C.marker }]} f={f} size={130} y={1110} />
  </>), credit: cr("nyse_bw") }),
  B(w(73), w(78), { id: "perhour", enter: "cut", cap: false, draw: (f, len) => (<>
    <Footage s={M.nyse_floor} f={f} len={len} grade="cool" push={[1.08, 1.2]} focus={[50, 45]} />
    <Scrim />
    {f >= w(74) - w(73) && <NumberCard value={61} from={0} roll={14} f={f - (w(74) - w(73))} prefix="$" suffix="M" size={300} y={800} />}
    <Build words={[{ t: "AN HOUR", at: w(77) - w(73), font: "shout", color: C.marker }]} f={f} size={130} y={1110} />
  </>), credit: cr("nyse_floor") }),
  // ── THE SHARES ──
  B(w(78), w(80), { id: "shares", enter: "punch", draw: (f, len) => <Footage s={M.nv_wall} f={f} len={len} grade="duo" push={[1.1, 1.2]} focus={[45, 40]} />, credit: cr("nv_wall") }),
  B(w(80), w(86), { id: "drop", bg: "navy", enter: "cut", cap: false, draw: (f, len) => <PriceDrop f={f} len={len} drawAt={2} drawLen={w(82) - w(80) - 2} y={960} /> }),
  B(w(86), w(92), { id: "worst", bg: "white", light: true, enter: "whip", dir: 1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "their", at: 0 }, { t: "worst", at: w(87) - w(86), s: 2.2, w: 800 }, { t: "month", at: w(88) - w(86) }, { t: "since", at: w(89) - w(86) }]} f={f} size={64} y={640} color={C.ink} />
    {f >= w(90) - w(86) && <Slam text="2022" f={f - (w(90) - w(86))} len={len} color={C.blue} size={380} y={1080} />}
  </>) }),
  B(w(92), w(97), { id: "whole", draw: (f, len) => <Cuts f={f} len={len} shots={S27} />, creditFn: (f) => cutCredit(S27, f) }),
  B(w(97), w(102), { id: "126", bg: "blue", enter: "punch", cap: false, hit: true, draw: (f, len) => (<>
    <Echo text="TRILLION" f={f} size={380} y={1250} op={0.1} font="shout" />
    <NumberCard value={1.26} from={0} roll={w(101) - w(97)} fmt={(n) => n.toFixed(2)} f={f} prefix="$" size={330} y={820} />
    <Build words={[{ t: "TRILLION", at: w(101) - w(97), font: "shout", color: C.marker }]} f={f} size={150} y={1120} />
  </>) }),
  B(w(102), w(105), { id: "value", draw: (f, len) => (<>
    <Footage s={M.v_board} video startFrom={60} f={f} len={len} grade="duo" push={[1.2, 1.3]} focus={[50, 50]} />
    <Scrim k={0.35} />
    <NumberCard value={1.26} fmt={(n) => n.toFixed(2)} f={f} prefix="$" suffix=" TRILLION" size={150} y={700} />
    <Build words={[{ t: "IN VALUE · NOVEMBER", at: 3, w: 800 }]} f={f} size={44} y={840} color={C.hot} upper />
  </>), cap: false, credit: cr("v_board") }),
  // ── THE TURN ──
  B(w(105), w(109), { id: "thing", bg: "navy", enter: "glitch", cap: false, draw: (f) => (
    <Build words={[{ t: "And", at: 0 }, { t: "here's", at: w(106) - w(105) }, { t: "the", at: w(107) - w(105) }, { t: "thing.", at: w(108) - w(105), font: "accent", s: 1.6, color: C.marker }]} f={f} size={76} y={960} cursor />
  ) }),
  B(w(109), w(118), { id: "never", bg: "white", light: true, enter: "cut", cap: false, draw: (f, len) => (<>
    <Echo text="NEVER" f={Math.max(0, f - (w(112) - w(109)))} color={C.ink} size={560} y={1300} op={f >= w(112) - w(109) ? 0.06 : 0} font="shout" />
    <Build words={[{ t: "That", at: 0 }, { t: "money", at: w(110) - w(109) }, { t: "was", at: w(111) - w(109) }, { t: "never", at: w(112) - w(109), s: 3.2, w: 800, color: C.blue }, { t: "sitting", at: w(113) - w(109) }, { t: "in", at: w(114) - w(109) }, { t: "a", at: w(115) - w(109) }, { t: "bank account.", at: w(116) - w(109), mark: true }]} f={f} size={60} y={720} color={C.ink} maxW={860} />
    <CutOut s={M.bill} f={f} len={len} x={540} y={1300} w={620} rot={4} at={w(116) - w(109)} from={[0, 140]} />
  </>) }),
  B(w(118), w(121), { id: "holds", draw: (f, len) => <Cuts f={f} len={len} shots={S31} />, creditFn: (f) => cutCredit(S31, f) }),
  B(w(121), w(126), { id: "filing", bg: "navy", enter: "punch", cap: false, draw: (f, len) => (
    <DocCard f={f} len={len} y={940} head="SEC filing · Dec 2, 2026" title="Jensen Huang — NVIDIA common stock" lines={["Held directly: 69,754,918 shares", "Plus shares held through trusts", "and partnerships — unchanged since Sept 18"]} mark={{ line: 0, a: 0, b: 32 }} source="Source: SEC Forms 3 and 4 (Sept 18 and Dec 2, 2026)" titleSize={58} />
  ) }),
  B(w(126), w(131), { id: "anywhere", bg: "navy", enter: "cut", cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "The", at: 0 }, { t: "shares", at: w(127) - w(126) }, { t: "didn't", at: w(128) - w(126) }, { t: "go", at: w(129) - w(126) }, { t: "anywhere.", at: w(130) - w(126), font: "accent", s: 1.5, color: C.marker }]} f={f} size={64} y={640} />
    <IconRow n={6} f={f} path={SHAREF} size={120} gapPx={26} y={1060} lit={Array.from({ length: 6 }, (_, i) => ({ i, at: 3 + i * 2 }))} />
  </>) }),
  B(w(131), w(134), { id: "price", bg: "blue", enter: "flash", cap: false, hit: true, draw: (f, len) => (<>
    <Build words={[{ t: "Their", at: 0 }, { t: "PRICE", at: w(132) - w(131), font: "shout", s: 3, color: C.white }, { t: "did.", at: w(133) - w(131), font: "accent", s: 1.6, color: C.hot }]} f={f} size={70} y={760} gap={0.18} />
    {f >= w(132) - w(131) && <NumberCard value={152.55} from={204.64} roll={16} fmt={(n) => n.toFixed(2)} f={f - (w(132) - w(131))} prefix="$" size={160} y={1180} sub="PER SHARE · OCT 30 → NOV 30" subSize={36} subColor={C.hot} />}
  </>) }),
  // ── THE LIST + THE QUESTION ──
  B(w(134), w(139), { id: "fell", draw: (f, len) => <Cuts f={f} len={len} shots={S35} />, creditFn: (f) => cutCredit(S35, f) }),
  B(w(139), w(146), { id: "top10", bg: "white", light: true, enter: "whip", dir: -1, cap: false, draw: (f) => <RankList f={f} y={980} lineAt={w(140) - w(139)} litAt={w(145) - w(139)} /> }),
  B(w(146), w(151), { id: "still", draw: (f, len) => <Cuts f={f} len={len} shots={S37} />, creditFn: (f) => cutCredit(S37, f) }),
  B(w(151), w(156), { id: "133b", enter: "punch", cap: false, hit: true, draw: (f, len) => (<>
    <Footage s={M.p_seated} f={f} len={len} grade="duo2" push={[1.12, 1.2]} focus={[50, 35]} />
    <Scrim k={0.3} />
    <NumberCard value={133} from={100} roll={w(154) - w(151)} f={f} prefix="$" suffix="B" size={320} y={820} sub="STILL" subColor={C.marker} subSize={60} />
  </>), credit: cr("p_seated") }),
  B(w(156), 1680, { id: "question", bg: "white", light: true, enter: "cut", cap: false, draw: (f, len) => (<>
    <Echo text="ANYTHING?" f={Math.max(0, f - (w(161) - w(156)))} color={C.blue} size={420} y={1320} op={f >= w(161) - w(156) ? 0.07 : 0} font="shout" />
    <Build words={[{ t: "So", at: 0 }, { t: "did", at: w(157) - w(156) }, { t: "he", at: w(158) - w(156) }, { t: "actually", at: w(159) - w(156) }, { t: "lose", at: w(160) - w(156), s: 3.2, w: 800 }, { t: "anything?", at: w(161) - w(156), font: "accent", s: 2, color: C.blue }]} f={f} size={64} y={900} color={C.ink} maxW={880} />
  </>) }),
];

// ── CAPTIONS (footage beats only): [first word, text] — numerals as on screen ───────────────────────────────
const CHUNKS = [[0, "IN NOVEMBER,"], [2, "ONE MAN"], [4, "LOST"], [5, "ABOUT A"], [7, "MILLION DOLLARS."], [9, "EVERY MINUTE."], [11, "FOR 30 DAYS"], [14, "STRAIGHT."], [15, "THAT'S"], [16, "JENSEN HUANG,"], [18, "THE MAN"], [20, "WHO RUNS"], [22, "NVIDIA,"], [23, "THE COMPANY"], [25, "BEHIND THE CHIPS"], [28, "THAT POWER"], [30, "AI."], [31, "ON THE 30TH"], [34, "OF OCTOBER,"], [36, "HIS FORTUNE"], [38, "WAS ABOUT"], [40, "$177 BILLION."], [45, "BY THE FIRST"], [48, "OF DECEMBER,"], [50, "FORBES"], [51, "HAD HIM AT"], [54, "$133 BILLION."], [58, "THAT'S"], [59, "$44 BILLION"], [61, "GONE"], [62, "IN ONE MONTH."], [65, "ABOUT"], [66, "$1.5 BILLION"], [71, "A DAY."], [73, "ABOUT"], [74, "$61 MILLION"], [76, "AN HOUR."], [78, "NVIDIA'S SHARES"], [80, "FELL ABOUT"], [82, "25%"], [84, "IN NOVEMBER,"], [86, "THEIR WORST MONTH"], [89, "SINCE 2022."], [92, "THE WHOLE COMPANY"], [95, "LOST AROUND"], [97, "$1.26 TRILLION"], [103, "IN VALUE."], [105, "AND HERE'S THE THING."], [109, "THAT MONEY"], [111, "WAS NEVER"], [113, "SITTING IN"], [115, "A BANK ACCOUNT."], [118, "HE STILL HOLDS"], [121, "ALMOST ALL"], [123, "OF HIS SHARES."], [126, "THE SHARES"], [128, "DIDN'T GO ANYWHERE."], [131, "THEIR PRICE DID."], [134, "HE FELL OUT"], [137, "OF FORBES'"], [139, "TOP 10"], [141, "RICHEST PEOPLE"], [143, "IN THE WORLD."], [146, "AND HE'S STILL"], [149, "WORTH ABOUT"], [151, "$133 BILLION."], [156, "SO DID HE"], [159, "ACTUALLY"], [160, "LOSE ANYTHING?"]];
export const CAPS = CHUNKS.map(([i, text], j) => {
  const from = w(i);
  const nxt = CHUNKS[j + 1] ? w(CHUNKS[j + 1][0]) : from + 45;
  return { from, to: Math.min(nxt, from + 60), text };
});

// ── SOUND: a short whoosh on whips/punches, a soft thud on slams and number cards, the clock under the month, a sub under the turn ──
const SFX = [];
BEATS.forEach((b) => {
  if (b.enter === "whip") SFX.push({ s: "ee_whoosh_fast_small_whoosh_01", at: b.from - 6, dur: 24, fade: 8, vol: 0.55 });
  if (b.enter === "punch") SFX.push({ s: "ee_whoosh_low_fast_whoosh", at: b.from - 4, dur: 22, fade: 8, vol: 0.5 });
  if (b.hit) SFX.push({ s: "thud", at: b.from, dur: 24, fade: 8, vol: 0.7 });
  if (b.enter === "glitch") SFX.push({ s: "sub", at: b.from, dur: 30, fade: 10, vol: 0.8 });
});
SFX.push({ s: "ee_clock_clock_ticking_01", at: w(11), dur: w(15) - w(11), fade: 10, vol: 0.55 });
SFX.push({ s: "ee_paper_paper_tear_01", at: w(121) - 2, dur: 26, fade: 8, vol: 0.35 });

export const CLOSE_AT = 1680;
export const TOTAL = CLOSE_AT + 90;
export const Main = ({ solo }) => <Film beats={BEATS} caps={CAPS} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_theranos.mp3" bedVol={1} sfx={SFX} solo={solo} />;
