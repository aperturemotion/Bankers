// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15), REV 1 (Timur, 2026-12-04): rebuilt on R1 ("$600 billion") —
// moving footage first (Huang on camera, the chips, the money), fewer and longer shots, smooth grow / dissolve / slide transitions
// (no flash, glitch, whip or punch), every title word solid, spaced and still once it lands (CLAUDE.md section I).
// Every beat is keyed to a word onset of the take (take.ts). Figures only from FACTCHECK.md; every clip/photo credited (media.ts, SOURCES.md).
import React from "react";
import { Film } from "./Film";
import { Footage, Build, Slam, Echo, NumberCard, Framed, CutOut, DocCard, IconRow, ramp, src } from "./kit";
import { DayGrid, PriceDrop, RankList } from "./extra";
import { C } from "./theme";
import { wf, we } from "./take";
import { M, CREDIT, NF } from "./media";

const w = wf;
const B = (from, to, o) => ({ from, to, ...o });
const cr = (k) => CREDIT[k];
/** A navy wash so a figure over busy footage reads at a glance. */
const Scrim = ({ k = 0.42 }) => <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 45% at 50% 45%, rgba(0,17,42,${k + 0.15}) 0%, rgba(0,17,42,${k}) 100%)` }} />;

/** A clip never runs out: if the beat (+ the longest overlap) is longer than what is left of the clip, it plays a little slower. */
const rate = (k, start, len) => Math.min(1, (NF[k] - start - 2) / (len + 20));
const Clip = ({ k, start = 0, f, len, ...p }) => <Footage s={M[k]} video startFrom={start} playbackRate={rate(k, start, len)} f={f} len={len} {...p} />;
const FramedClip = ({ k, start = 0, f, len, ...p }) => <Framed s={M[k]} video startFrom={start} rate={rate(k, start, len)} f={f} len={len} {...p} />;

/** R1's logo shot: four light-blue corner dots around a framed picture (x/y = centre, w/h = the frame). */
const Dots = ({ f, x = 540, y, wd, h, at = 4, d = 18 }) => {
  const k = ramp(f, at, at + 6);
  const pts = [[x - wd / 2 - 34, y - h / 2 - 34], [x + wd / 2 + 34, y - h / 2 - 34], [x - wd / 2 - 34, y + h / 2 + 34], [x + wd / 2 + 34, y + h / 2 + 34]];
  return <>{pts.map(([px, py], i) => <div key={i} style={{ position: "absolute", left: px - d / 2, top: py - d / 2, width: d, height: d, background: C.marker, opacity: k }} />)}</>;
};

/** "ANYTHING?" (Timur: "the anything title is not vivid"): white Anton on a solid blue block that wipes in, then holds still. */
const Stamp = ({ text, f, at, y = 1080, size = 190, bg = C.blue, color = C.white }) => {
  if (f < at) return null;
  const k = ramp(f, at, at + 7);
  const t = ramp(f, at + 3, at + 8);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}>
      <div style={{ background: bg, padding: "18px 44px 8px", clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, boxShadow: "0 24px 60px rgba(0,28,60,0.35)" }}>
        <div style={{ fontFamily: "Anton", fontSize: size, lineHeight: 1, letterSpacing: "0.05em", color, textTransform: "uppercase", opacity: t, whiteSpace: "nowrap" }}>{text}</div>
      </div>
    </div>
  );
};

// a share/document icon for the "didn't go anywhere" row (100×100 box)
const SHAREF = "M20 6 H62 L82 26 V94 H20 Z M30 36 V44 H72 V36 Z M30 52 V60 H72 V52 Z M30 68 V76 H58 V68 Z";

// Crop focus for the Huang interview clips (he sits right of the frame; the event board with its lettering is kept out of the 9:16 window).
const CLOSE = [58, 34]; // hm_a, hm_b, hm_d close-ups
const MED = [62, 34]; // hm_c, hm_e, hm_f, hm_g, hm_h medium shots

// ── THE BEATS ───────────────────────────────────────────────────────────────────────────────────────────
export const BEATS = [
  // ── HOOK ──
  B(0, w(2), { id: "hook", enter: "cut", draw: (f, len) => (<>
    <Clip k="rf_bench" start={4} f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[56, 60]} />{/* rev 1c: the moody RTX bench dolly (Timur: "a more aesthetic video for the first scene"); frames 0–3 are another shot */}
    <Echo text="NOVEMBER" f={f} color={C.marker} size={300} y={470} track={0.08} />
  </>), credit: cr("rf_bench") }),
  B(w(2), w(5), { id: "oneman", bg: "blue", enter: "grow", cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "one", at: 0 }, { t: "man", at: w(3) - w(2) }]} f={f} size={96} y={420} />
    <FramedClip k="hv_a" f={f} len={len} y={880} w={860} h={640} grade="warmcool" focus={[40, 40]} push={[1.02, 1.06]} />
    {f >= w(4) - w(2) && <Slam text="LOST" f={f - (w(4) - w(2))} len={len} size={250} y={1420} />}
  </>), credit: cr("hv_a") }),
  B(w(5), w(9), { id: "million", bg: "white", light: true, enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "about", at: 0 }, { t: "a", at: w(6) - w(5) }]} f={f} size={64} y={470} color={C.ink} />
    {f >= w(7) - w(5) && <NumberCard value={1000000} from={1} roll={14} f={f - (w(7) - w(5))} prefix="$" size={190} y={740} color={C.ink} />}
    <Echo text="DOLLARS" f={f} at={w(8) - w(5)} color={C.blue} size={210} y={1000} track={0.1} shadow={false} />
    <CutOut s={M.bill} f={f} len={len} x={540} y={1370} w={700} rot={-5} at={w(8) - w(5)} from={[0, 140]} spin={1} />
  </>) }),
  B(w(9), w(11), { id: "minute", bg: "navy", enter: "slide", dir: -1, cap: false, draw: (f, len) => (<>
    <Echo text="$1,000,000" f={f} color={C.marker} size={220} y={720} track={0.05} />
    <Build words={[{ t: "every", at: 0 }, { t: "MINUTE.", at: w(10) - w(9), font: "shout", s: 2.6, color: C.white }]} f={f} size={70} y={1030} gap={0.25} />
  </>) }),
  B(w(11), w(15), { id: "month", bg: "navy", enter: "cut", cap: false, draw: (f, len) => (<>
    <DayGrid f={f} from={2} dur={we(14) - w(11) - 8} y={1010} />
    <Build words={[{ t: "30", at: w(12) - w(11), font: "shout", color: C.white }, { t: "DAYS", at: w(13) - w(11), font: "shout", color: C.white }, { t: "STRAIGHT.", at: w(14) - w(11), font: "shout", color: C.marker }]} f={f} size={120} y={380} gap={0.22} />
  </>) }),
  // ── WHO ──
  B(w(15), w(22), { id: "who", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="hm_b" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={CLOSE} />
    <Build words={[{ t: "JENSEN", at: w(16) - w(15), font: "shout" }, { t: "HUANG", at: w(17) - w(15), font: "shout", color: C.marker }]} f={f} size={170} y={1380} gap={0.2} maxW={1000} lineH={0.98} />
  </>), credit: cr("hm_b") }),
  B(w(22), w(23), { id: "nvidia", bg: "navy", draw: (f, len) => (<>
    <Framed s={M.hq_sign} f={f} len={len} y={840} w={960} h={760} border={6} grade="warmcool" push={[1.74, 1.8]} focus={[75, 60]} />
    <Dots f={f} y={840} wd={960} h={760} at={2} />
  </>), credit: cr("hq_sign") }),
  B(w(23), w(27), { id: "company", draw: (f, len) => <Clip k="q_mgx" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[42, 50]} />, credit: cr("q_mgx") }),
  B(w(27), w(30), { id: "chips", enter: "grow", draw: (f, len) => <Clip k="rf_peg" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[62, 50]} />, credit: cr("rf_peg") }),
  B(w(30), w(31), { id: "ai", bg: "blue", cap: false, hit: 0, draw: (f, len) => <Slam text="AI." f={f} len={len} size={420} /> }),
  // ── THE NUMBERS ──
  B(w(31), w(36), { id: "oct30", bg: "white", light: true, enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "On the", at: 0 }]} f={f} size={64} y={500} color={C.ink} />
    {f >= w(33) - w(31) && <Slam text="OCT 30" f={f - (w(33) - w(31))} len={len} color={C.ink} size={250} y={760} />}
    <FramedClip k="hm_c" f={f} len={len} y={1290} w={620} h={560} grade="warmcool" delay={w(35) - w(31)} push={[1.15, 1.2]} focus={[85, 30]} bc={C.blue} />
  </>), credit: cr("hm_c") }),
  B(w(36), w(40), { id: "fortune", enter: "grow", draw: (f, len) => <Clip k="hm_e" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={MED} />, credit: cr("hm_e") }),
  B(w(40), w(45), { id: "177", bg: "blue", cap: false, hit: 0, draw: (f, len) => (<>
    <NumberCard value={177} roll={we(42) - w(40)} f={f} prefix="$" size={340} y={760} />
    <Echo text="BILLION" f={f} at={w(43) - w(40)} color={C.white} size={230} y={1070} track={0.12} />
    <Build words={[{ t: "ABOUT · OCT 30", at: w(43) - w(40) + 4, w: 800 }]} f={f} size={46} y={1270} color={C.hot} upper track={0.08} />
  </>) }),
  B(w(45), w(50), { id: "dec1", bg: "navy", enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "By the", at: 0 }]} f={f} size={64} y={560} />
    {f >= w(47) - w(45) && <Slam text="DEC 1" f={f - (w(47) - w(45))} len={len} size={300} y={900} color={C.marker} />}
  </>) }),
  B(w(50), w(54), { id: "forbes", enter: "grow", draw: (f, len) => <Clip k="hm_h" f={f} len={len} grade="bw" push={[1.04, 1.1]} focus={MED} />, credit: cr("hm_h") }),
  B(w(54), w(58), { id: "133", bg: "white", light: true, cap: false, hit: 0, draw: (f, len) => (<>
    <NumberCard value={133} from={177} roll={we(57) - w(54)} f={f} prefix="$" size={340} y={760} color={C.ink} />
    <Echo text="BILLION" f={f} at={w(57) - w(54) + 4} color={C.blue} size={230} y={1070} track={0.12} shadow={false} />
    <Build words={[{ t: "FORBES · DEC 1", at: w(57) - w(54) + 8, w: 800 }]} f={f} size={46} y={1270} color={C.blue} upper track={0.08} />
  </>) }),
  B(w(58), w(62), { id: "44", bg: "navy", enter: "slide", dir: -1, cap: false, hit: w(59) - w(58), draw: (f, len) => (<>
    <Build words={[{ t: "That's", at: 0 }]} f={f} size={64} y={500} />
    {f >= w(59) - w(58) && <NumberCard value={44} from={0} roll={10} f={f - (w(59) - w(58))} prefix="$" suffix="B" size={340} y={780} />}
    <Echo text="GONE" f={f} at={w(61) - w(58)} color={C.red} size={260} y={1120} track={0.1} />
  </>) }),
  B(w(62), w(65), { id: "onemonth", bg: "navy", enter: "cut", cap: false, draw: (f, len) => <DayGrid f={f} from={0} dur={14} y={1080} label="ONE MONTH" /> }),
  B(w(65), w(73), { id: "perday", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="voa_cash" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[16, 55]} />
    <Scrim />
    {f >= w(66) - w(65) && <NumberCard value={1.5} from={0} roll={12} fmt={(n) => n.toFixed(1)} f={f - (w(66) - w(65))} prefix="$" suffix="B" size={300} y={800} />}
    <Build words={[{ t: "A DAY", at: w(72) - w(65), font: "shout", color: C.marker }]} f={f} size={130} y={1110} />
  </>), credit: cr("voa_cash") }),
  B(w(73), w(78), { id: "perhour", cap: false, draw: (f, len) => (<>
    <Clip k="voa_pile" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[30, 50]} />
    <Scrim />
    {f >= w(74) - w(73) && <NumberCard value={61} from={0} roll={14} f={f - (w(74) - w(73))} prefix="$" suffix="M" size={300} y={800} />}
    <Build words={[{ t: "AN HOUR", at: w(77) - w(73), font: "shout", color: C.marker }]} f={f} size={130} y={1110} />
  </>), credit: cr("voa_pile") }),
  // ── THE SHARES ──
  B(w(78), w(80), { id: "shares", enter: "grow", draw: (f, len) => <Clip k="q_super" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[45, 50]} />, credit: cr("q_super") }),
  B(w(80), w(86), { id: "drop", bg: "navy", cap: false, draw: (f, len) => <PriceDrop f={f} len={len} drawAt={2} drawLen={w(82) - w(80) - 2} y={960} /> }),
  B(w(86), w(92), { id: "worst", bg: "white", light: true, enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "their", at: 0 }, { t: "worst", at: w(87) - w(86), s: 2.2, w: 800 }, { t: "month", at: w(88) - w(86) }, { t: "since", at: w(89) - w(86) }]} f={f} size={64} y={640} color={C.ink} />
    {f >= w(90) - w(86) && <Slam text="2022" f={f - (w(90) - w(86))} len={len} color={C.blue} size={380} y={1080} track={0.06} shadow={false} />}
  </>) }),
  B(w(92), w(97), { id: "whole", enter: "grow", draw: (f, len) => <Clip k="q_sled" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[55, 50]} />, credit: cr("q_sled") }),
  B(w(97), w(102), { id: "126", bg: "blue", cap: false, hit: 0, draw: (f, len) => (<>
    <NumberCard value={1.26} from={0} roll={w(101) - w(97)} fmt={(n) => n.toFixed(2)} f={f} prefix="$" size={330} y={780} />
    <Echo text="TRILLION" f={f} at={w(101) - w(97)} color={C.marker} size={220} y={1090} track={0.1} />
  </>) }),
  B(w(102), w(105), { id: "value", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="v_board" start={60} f={f} len={len} grade="duo" push={[1.12, 1.18]} focus={[50, 50]} />
    <Scrim k={0.35} />
    <NumberCard value={1.26} fmt={(n) => n.toFixed(2)} f={f} prefix="$" suffix=" TRILLION" size={140} y={720} />
    <Build words={[{ t: "IN VALUE · NOVEMBER", at: 3, w: 800 }]} f={f} size={46} y={860} color={C.hot} upper track={0.08} />
  </>), credit: cr("v_board") }),
  // ── THE TURN ──
  B(w(105), w(109), { id: "thing", bg: "navy", enter: "slide", dir: 1, cap: false, draw: (f) => (
    <Build words={[{ t: "And", at: 0 }, { t: "here's", at: w(106) - w(105) }, { t: "the", at: w(107) - w(105) }, { t: "thing.", at: w(108) - w(105), font: "accent", s: 1.6, color: C.marker }]} f={f} size={76} y={960} />
  ) }),
  B(w(109), w(118), { id: "never", bg: "white", light: true, enter: "slide", dir: -1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "That", at: 0 }, { t: "money", at: w(110) - w(109) }, { t: "was", at: w(111) - w(109) }, { t: "never", at: w(112) - w(109), w: 800, color: C.blue }, { t: "sitting", at: w(113) - w(109) }, { t: "in", at: w(114) - w(109) }, { t: "a", at: w(115) - w(109) }, { t: "bank account.", at: w(116) - w(109), mark: true }]} f={f} size={60} y={540} color={C.ink} maxW={860} />
    <Echo text="NEVER" f={f} at={w(112) - w(109)} color={C.blue} size={300} y={940} track={0.1} shadow={false} />
    <CutOut s={M.bill} f={f} len={len} x={540} y={1360} w={560} rot={4} at={w(116) - w(109)} from={[0, 140]} spin={1} />
  </>) }),
  B(w(118), w(121), { id: "holds", enter: "grow", draw: (f, len) => <Clip k="hm_f" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={MED} />, credit: cr("hm_f") }),
  B(w(121), w(126), { id: "filing", bg: "navy", cap: false, draw: (f, len) => (
    <div style={{ position: "absolute", inset: 0, transform: "scale(1.27)", transformOrigin: "540px 930px" }}><DocCard f={f} len={len} y={930} w={780} form="3" title="Initial Statement of Beneficial Ownership of Securities" filed="DEC 2, 2026" page="SEC FORM 3"
      person={[["Reporting person", "Jensen Huang"], ["Issuer", "NVIDIA Corp (NVDA)"]]}
      cols={["Title of security", "Amount owned", "Ownership"]}
      rows={[{ a: "Common Stock", b: "69,754,918", c: "D · Direct", mark: true }, { a: "Common Stock", b: "see note", c: "I · Indirect" }]}
      note="Indirect holdings through trusts and partnerships: unchanged since the Sept 18, 2026 Form 4 (70,100,666 held directly then)."
      source="Source: SEC Form 3 (Dec 2, 2026) and Form 4 (Sept 18, 2026)" /></div>
  ) }),
  B(w(126), w(131), { id: "anywhere", bg: "navy", enter: "slide", dir: -1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "The", at: 0 }, { t: "shares", at: w(127) - w(126) }, { t: "didn't", at: w(128) - w(126) }, { t: "go", at: w(129) - w(126) }, { t: "anywhere.", at: w(130) - w(126), font: "accent", s: 1.5, color: C.marker }]} f={f} size={64} y={640} />
    <IconRow n={6} f={f} path={SHAREF} size={120} gapPx={26} y={1060} lit={Array.from({ length: 6 }, (_, i) => ({ i, at: 3 + i * 2 }))} />
  </>) }),
  B(w(131), w(134), { id: "price", bg: "blue", enter: "slide", dir: 1, cap: false, hit: w(132) - w(131), draw: (f, len) => (<>
    <Build words={[{ t: "Their", at: 0 }, { t: "PRICE", at: w(132) - w(131), font: "shout", s: 3, color: C.white }, { t: "did.", at: w(133) - w(131), font: "accent", s: 1.6, color: C.hot }]} f={f} size={70} y={760} gap={0.18} />
    {f >= w(132) - w(131) && <NumberCard value={152.55} from={204.64} roll={16} fmt={(n) => n.toFixed(2)} f={f - (w(132) - w(131))} prefix="$" size={160} y={1180} sub="PER SHARE · OCT 30 → NOV 30" subSize={36} subColor={C.hot} />}
  </>) }),
  // ── THE LIST + THE QUESTION ──
  B(w(134), w(139), { id: "fell", enter: "grow", draw: (f, len) => <Clip k="hm_d" start={19} f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[68, 34]} />, credit: cr("hm_d") }),
  B(w(139), w(146), { id: "top10", bg: "white", light: true, enter: "slide", dir: -1, cap: false, draw: (f) => <RankList f={f} y={980} lineAt={w(140) - w(139)} litAt={w(145) - w(139)} photo={src(M.p_portrait)} />, credit: cr("p_portrait") }),
  B(w(146), w(151), { id: "still", enter: "grow", draw: (f, len) => <Clip k="hm_g" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={MED} />, credit: cr("hm_g") }),
  B(w(151), w(156), { id: "133b", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="rf_dark" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[60, 45]} />
    <Scrim k={0.3} />
    <NumberCard value={133} from={100} roll={w(154) - w(151)} f={f} prefix="$" suffix="B" size={320} y={820} sub="STILL" subColor={C.marker} subSize={60} />
  </>), credit: cr("rf_dark") }),
  B(w(156), 1680, { id: "question", bg: "white", light: true, enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Build words={[{ t: "So", at: 0 }, { t: "did", at: w(157) - w(156) }, { t: "he", at: w(158) - w(156) }, { t: "actually", at: w(159) - w(156) }, { t: "lose", at: w(160) - w(156), s: 1.5, w: 800 }]} f={f} size={70} y={780} color={C.ink} maxW={900} />
    <Stamp text="anything?" f={f} at={w(161) - w(156)} y={1060} size={180} />
  </>) }),
];

// ── CAPTIONS (footage beats only): [first word, text] — numerals as on screen. The name has its own title, so no caption repeats it. ──
const CHUNKS = [[0, "IN NOVEMBER,"], [2, "ONE MAN"], [4, "LOST"], [5, "ABOUT A"], [7, "MILLION DOLLARS."], [9, "EVERY MINUTE."], [11, "FOR 30 DAYS"], [14, "STRAIGHT."], [18, "THE MAN"], [20, "WHO RUNS"], [22, "NVIDIA,"], [23, "THE COMPANY"], [25, "BEHIND THE CHIPS"], [28, "THAT POWER"], [30, "AI."], [31, "ON THE 30TH"], [34, "OF OCTOBER,"], [36, "HIS FORTUNE"], [38, "WAS ABOUT"], [40, "$177 BILLION."], [45, "BY THE FIRST"], [48, "OF DECEMBER,"], [50, "FORBES"], [51, "HAD HIM AT"], [54, "$133 BILLION."], [58, "THAT'S"], [59, "$44 BILLION"], [61, "GONE"], [62, "IN ONE MONTH."], [65, "ABOUT"], [66, "$1.5 BILLION"], [71, "A DAY."], [73, "ABOUT"], [74, "$61 MILLION"], [76, "AN HOUR."], [78, "NVIDIA'S SHARES"], [80, "FELL ABOUT"], [82, "25%"], [84, "IN NOVEMBER,"], [86, "THEIR WORST MONTH"], [89, "SINCE 2022."], [92, "THE WHOLE COMPANY"], [95, "LOST AROUND"], [97, "$1.26 TRILLION"], [103, "IN VALUE."], [105, "AND HERE'S THE THING."], [109, "THAT MONEY"], [111, "WAS NEVER"], [113, "SITTING IN"], [115, "A BANK ACCOUNT."], [118, "HE STILL HOLDS"], [121, "ALMOST ALL"], [123, "OF HIS SHARES."], [126, "THE SHARES"], [128, "DIDN'T GO ANYWHERE."], [131, "THEIR PRICE DID."], [134, "HE FELL OUT"], [137, "OF FORBES'"], [139, "TOP 10"], [141, "RICHEST PEOPLE"], [143, "IN THE WORLD."], [146, "AND HE'S STILL"], [149, "WORTH ABOUT"], [151, "$133 BILLION."], [156, "SO DID HE"], [159, "ACTUALLY"], [160, "LOSE ANYTHING?"]];
export const CAPS = CHUNKS.map(([i, text], j) => {
  const from = w(i);
  const nxt = CHUNKS[j + 1] ? w(CHUNKS[j + 1][0]) : from + 45;
  return { from, to: Math.min(nxt, from + 60), text };
});

// ── SOUND (rev 1): a soft whoosh under each grow, a quiet thud where a figure or title lands, the clock under the month, paper under the filing.
// No sub, no glitch sound, no fast whooshes.
const SFX = [];
BEATS.forEach((b) => {
  if (b.enter === "grow") SFX.push({ s: "whooshsoft", at: b.from - 6, dur: 26, fade: 8, vol: 0.4 });
  if (b.enter === "slide") SFX.push({ s: "whooshsoft", at: b.from - 4, dur: 24, fade: 8, vol: 0.32 });
  if (typeof b.hit === "number") SFX.push({ s: "thud", at: b.from + b.hit, dur: 24, fade: 8, vol: 0.5 });
});
SFX.push({ s: "thud", at: w(4), dur: 24, fade: 8, vol: 0.5 }); // LOST
SFX.push({ s: "thud", at: w(61), dur: 24, fade: 8, vol: 0.45 }); // GONE
SFX.push({ s: "ee_clock_clock_ticking_01", at: w(11), dur: w(15) - w(11), fade: 10, vol: 0.5 });
SFX.push({ s: "ee_paper_paper_tear_01", at: w(121) - 2, dur: 26, fade: 8, vol: 0.3 });

export const CLOSE_AT = 1680;
export const TOTAL = CLOSE_AT + 90;
export const Main = ({ solo }) => <Film beats={BEATS} caps={CAPS} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_theranos.mp3" bedVol={1} sfx={SFX} solo={solo} />;
