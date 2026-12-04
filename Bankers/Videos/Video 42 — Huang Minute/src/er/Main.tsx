// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15), REV 1 (Timur, 2026-12-04): rebuilt on R1 ("$600 billion") —
// moving footage first (Huang on camera, the chips, the money), fewer and longer shots, smooth grow / dissolve / slide transitions
// (no flash, glitch, whip or punch), every title word solid, spaced and still once it lands (CLAUDE.md section I).
// Every beat is keyed to a word onset of the take (take.ts). Figures only from FACTCHECK.md; every clip/photo credited (media.ts, SOURCES.md).
import React from "react";
import { Film } from "./Film";
import { Footage, Media, Build, Slam, Echo, NumberCard, Framed, CutOut, DocCard, IconRow, Vignette, ramp, src } from "./kit";
import { DayGrid, PriceDrop, RankList } from "./extra";
import { Phrase, SideShade } from "./r1";
import { AbsoluteFill } from "remotion";
import { W, H } from "./theme";
import { VOICE, SHOUT } from "../bnx/fonts";
const smooth = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * t * (t * (t * 6 - 15) + 10); };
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

// ── REV 3 (Timur, 2026-12-04): "a real footage video … can be used only maximum of 2 times throughout the whole video … find a lot more
// footage to diversify the content"; "don't use this one with the red because it's really low quality"; "fully change the hook scene, the
// caption and the background". So: every clip/photo key appears at most twice (scratchpad/usecount42.py proves it), the red interview
// (hm_*) and the clip grid are gone, Huang is shown in his licensed photos (each once, the portrait twice), and new PD footage came in —
// the Bureau of Engraving and Printing's presses (NARA) and NASA Ames' supercomputer (aisles, cables, boards).
/** A licensed still of Huang, always moving (a slow push), graded like the clips. */
const Photo = ({ k, f, len, ...p }) => <Footage s={M[k]} f={f} len={len} grade="warmcool" push={[1.04, 1.12]} {...p} />;

/** THE NEW HOOK BACKGROUND: sheets of $1 notes under the press (BEP), then — on "lost" — a pile of burnt notes (VOA) grows out of a framed card
 *  in the middle of the frame (R1's frame-grow, eased) and keeps playing under the line. Rev 3b (Timur: "the first video and the second one
 *  are really similar … make sure they're different"): the second shot was another press sheet; now money made, then money lost. */
const HookBg = ({ f, len, at }) => {
  const g = smooth((f - at) / 18);
  const fw = 0.46 + 0.54 * g;
  const Wd = W * fw, Hd = H * fw;
  return (
    <AbsoluteFill style={{ isolation: "isolate", zIndex: 0 }}>
      <Clip k="b_press" start={0} f={f} len={len} grade="duo" push={[1.14, 1.24]} focus={[42, 62]} />
      {f >= at && <>
        <div style={{ position: "absolute", inset: 0, background: `rgba(0,10,28,${0.45 * (1 - g)})` }} />
        <div style={{ position: "absolute", left: (W - Wd) / 2, top: (H - Hd) / 2, width: Wd, height: Hd, overflow: "hidden", border: g < 1 ? `${6 * (1 - g)}px solid ${C.white}` : "none", boxShadow: g < 1 ? "0 30px 80px rgba(0,8,24,0.6)" : "none" }}>
          <Media s={M.voa_burnt} video startFrom={0} playbackRate={rate("voa_burnt", 0, len - at)} f={f - at} len={len - at} grade="cool" push={[1.06, 1.14]} focus={[38, 50]} />
        </div>
      </>}
    </AbsoluteFill>
  );
};

/** THE NEW HOOK CAPTION — a ledger stack, centred: the line builds word by word, "LOST" lands in red, and the figure is printed in navy Anton
 *  on a light-blue marker bar that wipes in under it on "million". Every word lands in ≤ 5 f and then holds perfectly still. */
const land = (f, at) => { const k = ramp(f, at, at + 5); return { opacity: f < at ? 0 : k, transform: k < 1 ? `translateY(${(1 - k) * 14}px)` : "none", display: "inline-block" }; };
const HSH = "0 4px 28px rgba(0,8,24,0.7), 0 1px 4px rgba(0,8,24,0.6)";
const HookType = ({ f }) => {
  const mk = smooth((f - w(7)) / 8);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", color: C.white, textShadow: HSH }}>
      <div style={{ fontFamily: VOICE, fontWeight: 800, fontSize: 40, letterSpacing: "0.32em", color: C.marker, ...land(f, w(0)) }}>NOVEMBER 2026</div>
      <div style={{ marginTop: 34, fontFamily: VOICE, fontWeight: 700, fontSize: 84, lineHeight: 1.05, whiteSpace: "nowrap" }}>
        <span style={land(f, w(2))}>one</span>{" "}<span style={land(f, w(3))}>man</span>
      </div>
      <div style={{ marginTop: 10, fontFamily: SHOUT, fontSize: 250, lineHeight: 1, letterSpacing: "0.08em", color: C.red, ...land(f, w(4)) }}>LOST</div>
      <div style={{ marginTop: 30, fontFamily: VOICE, fontWeight: 700, fontSize: 60, whiteSpace: "nowrap" }}>
        <span style={land(f, w(5))}>about</span>{" "}<span style={land(f, w(6))}>a</span>
      </div>
      <div style={{ marginTop: 22, display: "inline-block", position: "relative", padding: "16px 30px 4px", opacity: f < w(7) ? 0 : 1 }}>
        <div style={{ position: "absolute", inset: 0, background: C.marker, transformOrigin: "0 50%", transform: `scaleX(${mk})`, boxShadow: "0 24px 60px rgba(0,8,24,0.45)" }} />
        <div style={{ position: "relative", fontFamily: SHOUT, fontSize: 170, lineHeight: 1, letterSpacing: "0.05em", color: C.ink, textShadow: "none", opacity: ramp(f, w(7) + 3, w(7) + 8) }}>$1,000,000</div>
      </div>
    </div>
  );
};

export const BEATS = [
  // ── HOOK (rev 3: new background — the money presses; new caption — the ledger stack) ──
  B(0, w(9), { id: "hook", enter: "cut", cap: false, hit: w(7), draw: (f, len) => (<>
    <HookBg f={f} len={len} at={w(4) - 6} />
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 85% 48% at 50% 50%, rgba(0,12,32,0.5) 0%, rgba(0,12,32,0.22) 100%)" }} />
    <Vignette k={0.5} />
    <HookType f={f} />
  </>), credit: "Video: U.S. National Archives / Bureau of Engraving and Printing; Voice of America (public domain)" }),
  // the clock: "every MINUTE." over the supercomputer aisle (NASA), then the month grid lights over the same shot
  B(w(9), w(15), { id: "clock", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="a_aisle" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.62)", opacity: ramp(f, w(11) - w(9) - 4, w(11) - w(9) + 6) }} />
    <SideShade side="bottom" k={0.6} from={900} />
    <Phrase f={f} align="center" y={1180} out={w(11) - w(9) - 4} lines={[{ t: "every", at: 0, size: 70, w: 700 }, { t: "MINUTE.", at: w(10) - w(9), font: "shout", size: 240, track: 0.06 }]} />
    {f >= w(11) - w(9) && <>
      <DayGrid f={f - (w(11) - w(9))} from={2} dur={we(14) - w(11) - 8} y={1010} />
      <Build words={[{ t: "30", at: w(12) - w(9), font: "shout", color: C.white }, { t: "DAYS", at: w(13) - w(9), font: "shout", color: C.white }, { t: "STRAIGHT.", at: w(14) - w(9), font: "shout", color: C.marker }]} f={f} size={120} y={380} gap={0.22} />
    </>}
  </>), credit: cr("a_aisle") }),
  // ── WHO ──
  B(w(15), w(22), { id: "who", enter: "grow", cap: false, draw: (f, len) => (<>
    <Photo k="p_portrait" f={f} len={len} focus={[42, 35]} />
    <SideShade side="bottom" k={0.7} from={1000} />
    <Build words={[{ t: "JENSEN", at: w(16) - w(15), font: "shout" }, { t: "HUANG", at: w(17) - w(15), font: "shout", color: C.marker }]} f={f} size={170} y={1380} gap={0.2} maxW={1000} lineH={0.98} />
  </>), credit: cr("p_portrait") }),
  B(w(22), w(23), { id: "nvidia", bg: "navy", draw: (f, len) => (<>
    <Framed s={M.hq_sign} f={f} len={len} y={840} w={960} h={760} border={6} grade="warmcool" push={[1.74, 1.8]} focus={[75, 60]} />
    <Dots f={f} y={840} wd={960} h={760} at={2} />
  </>), credit: cr("hq_sign") }),
  B(w(23), w(27), { id: "company", draw: (f, len) => <Clip k="q_mgx" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[42, 50]} />, credit: cr("q_mgx") }),
  B(w(27), w(30), { id: "chips", enter: "grow", draw: (f, len) => <Clip k="rf_peg" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[62, 50]} />, credit: cr("rf_peg") }),
  B(w(30), w(31), { id: "ai", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="v_chip" start={40} f={f} len={len} grade="duo" push={[1.1, 1.16]} focus={[50, 50]} />
    <Scrim k={0.38} />
    <Slam text="AI." f={f} len={len} size={420} />
  </>), credit: cr("v_chip") }),
  // ── THE NUMBERS ──
  B(w(31), w(36), { id: "oct30", enter: "grow", cap: false, draw: (f, len) => (<>
    <Photo k="p_gesture" f={f} len={len} focus={[55, 35]} />
    <SideShade side="bottom" k={0.75} from={800} />
    <Phrase f={f} align="left" x={72} y={1260} lines={[{ words: [{ t: "On", at: 0 }, { t: "the", at: w(32) - w(31) }], size: 64, w: 700 },
      { t: "OCT 30", at: w(33) - w(31), font: "shout", size: 230, track: 0.05, color: C.marker }]} />
  </>), credit: cr("p_gesture") }),
  B(w(36), w(40), { id: "fortune", enter: "grow", draw: (f, len) => <Clip k="b_feed" f={f} len={len} grade="duo" push={[1.04, 1.1]} focus={[55, 50]} />, credit: cr("b_feed") }),
  B(w(40), w(45), { id: "177", enter: "grow", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="dl_wet" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[42, 55]} />
    <Scrim k={0.5} />
    <NumberCard value={177} roll={we(42) - w(40)} f={f} prefix="$" size={340} y={760} />
    <Echo text="BILLION" f={f} at={w(43) - w(40)} color={C.marker} size={230} y={1070} track={0.12} />
    <Build words={[{ t: "ABOUT · OCT 30", at: w(43) - w(40) + 4, w: 800 }]} f={f} size={46} y={1270} color={C.hot} upper track={0.08} />
  </>), credit: cr("dl_wet") }),
  B(w(45), w(50), { id: "dec1", enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Clip k="rf_slant" start={8} f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[60, 50]} />
    <SideShade side="right" k={0.75} />
    <Phrase f={f} align="right" x={72} y={980} lines={[{ words: [{ t: "By", at: 0 }, { t: "the", at: w(46) - w(45) }], size: 64, w: 700 },
      { t: "DEC 1", at: w(47) - w(45), font: "shout", size: 260, track: 0.05, color: C.marker }]} />
  </>), credit: cr("rf_slant") }),
  B(w(50), w(54), { id: "forbes", enter: "grow", draw: (f, len) => <Photo k="p_lecture" f={f} len={len} grade="bw" focus={[56, 40]} />, credit: cr("p_lecture") }),
  B(w(54), w(58), { id: "133", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="dl_bricks" f={f} len={len} grade="warmcool" push={[1.04, 1.12]} focus={[32, 55]} />
    <Scrim k={0.5} />
    <NumberCard value={133} from={177} roll={we(57) - w(54)} f={f} prefix="$" size={340} y={760} />
    <Echo text="BILLION" f={f} at={w(57) - w(54) + 4} color={C.marker} size={230} y={1070} track={0.12} />
    <Build words={[{ t: "FORBES · DEC 1", at: w(57) - w(54) + 8, w: 800 }]} f={f} size={46} y={1270} color={C.hot} upper track={0.08} />
  </>), credit: cr("dl_bricks") }),
  B(w(58), w(65), { id: "44", enter: "grow", cap: false, hit: w(59) - w(58), draw: (f, len) => (<>
    <Clip k="dl_count" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[45, 60]} />
    <Scrim k={0.5} />
    <Phrase f={f} align="center" y={560} lines={[{ t: "That's", at: 0, size: 64, w: 700 }]} />
    {f >= w(59) - w(58) && <NumberCard value={44} from={0} roll={10} f={f - (w(59) - w(58))} prefix="$" suffix="B" size={340} y={820} />}
    <Echo text="GONE" f={f} at={w(61) - w(58)} color={C.red} size={260} y={1140} track={0.1} />
    <Phrase f={f} align="center" y={1350} lines={[{ words: [{ t: "in", at: w(62) - w(58) }, { t: "one", at: w(63) - w(58) }, { t: "month.", at: w(64) - w(58) }], size: 64, w: 700 }]} />
  </>), credit: cr("dl_count") }),
  B(w(65), w(73), { id: "perday", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="voa_cash" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[16, 55]} />
    <Scrim />
    {f >= w(66) - w(65) && <NumberCard value={1.5} from={0} roll={12} fmt={(n) => n.toFixed(1)} f={f - (w(66) - w(65))} prefix="$" suffix="B" size={300} y={800} />}
    <Build words={[{ t: "A DAY", at: w(72) - w(65), font: "shout", color: C.marker }]} f={f} size={130} y={1110} />
  </>), credit: cr("voa_cash") }),
  B(w(73), w(78), { id: "perhour", enter: "slide", dir: -1, cap: false, draw: (f, len) => (<>
    <Clip k="voa_pile" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[30, 50]} />
    <Scrim />
    {f >= w(74) - w(73) && <NumberCard value={61} from={0} roll={14} f={f - (w(74) - w(73))} prefix="$" suffix="M" size={300} y={800} />}
    <Build words={[{ t: "AN HOUR", at: w(77) - w(73), font: "shout", color: C.marker }]} f={f} size={130} y={1110} />
  </>), credit: cr("voa_pile") }),
  // ── THE SHARES ──
  B(w(78), w(80), { id: "shares", enter: "grow", draw: (f, len) => <Clip k="q_super" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[45, 50]} />, credit: cr("q_super") }),
  B(w(80), w(86), { id: "drop", cap: false, draw: (f, len) => (<>
    <Clip k="a_cables" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.72)" }} />
    <PriceDrop f={f} len={len} drawAt={2} drawLen={w(82) - w(80) - 2} y={960} />
  </>), credit: cr("a_cables") }),
  B(w(86), w(92), { id: "worst", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="q_board" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <SideShade side="bottom" k={0.75} from={700} />
    <Phrase f={f} align="left" x={72} y={1250} lines={[
      { words: [{ t: "their", at: 0 }, { t: "worst", at: w(87) - w(86) }, { t: "month", at: w(88) - w(86) }, { t: "since", at: w(89) - w(86) }], size: 64, w: 700 },
      { t: "2022", at: w(90) - w(86), font: "shout", size: 300, track: 0.06, color: C.marker }]} />
  </>), credit: cr("q_board") }),
  B(w(92), w(97), { id: "whole", enter: "grow", draw: (f, len) => <Clip k="q_sled" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[55, 50]} />, credit: cr("q_sled") }),
  B(w(97), w(105), { id: "126", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="v_board" start={20} f={f} len={len} grade="duo" push={[1.1, 1.18]} focus={[50, 50]} />
    <Scrim k={0.45} />
    <NumberCard value={1.26} from={0} roll={w(101) - w(97)} fmt={(n) => n.toFixed(2)} f={f} prefix="$" size={330} y={780} />
    <Echo text="TRILLION" f={f} at={w(101) - w(97)} color={C.marker} size={220} y={1090} track={0.1} />
    <Build words={[{ t: "IN VALUE · NOVEMBER", at: w(103) - w(97), w: 800 }]} f={f} size={46} y={1280} color={C.hot} upper track={0.08} />
  </>), credit: cr("v_board") }),
  // ── THE TURN (R1 23 s: a moody shot, the line in its empty side) ──
  B(w(105), w(109), { id: "thing", enter: "grow", cap: false, draw: (f, len) => (<>
    <Photo k="p_talkB" f={f} len={len} grade="bw" push={[1.06, 1.12]} focus={[50, 30]} />
    <SideShade side="bottom" k={0.8} from={700} />
    <Phrase f={f} align="right" x={72} y={1280} lines={[{ words: [{ t: "And", at: 0 }, { t: "here's", at: w(106) - w(105) }, { t: "the", at: w(107) - w(105) }], size: 64, w: 700 },
      { t: "THING.", at: w(108) - w(105), font: "shout", size: 240, track: 0.06 }]} />
  </>), credit: cr("p_talkB") }),
  B(w(109), w(118), { id: "never", enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Clip k="dl_stack" f={f} len={len} grade="warmcool" push={[1.04, 1.1]} focus={[30, 50]} />
    <SideShade side="left" k={0.8} />
    <Phrase f={f} align="left" x={72} y={980} lines={[
      { words: [{ t: "That", at: 0 }, { t: "money", at: w(110) - w(109) }, { t: "was", at: w(111) - w(109) }], size: 60, w: 700 },
      { t: "NEVER", at: w(112) - w(109), font: "shout", size: 250, track: 0.06, color: C.marker },
      { words: [{ t: "sitting", at: w(113) - w(109) }, { t: "in", at: w(114) - w(109) }, { t: "a", at: w(115) - w(109) }], size: 60, w: 700 },
      { words: [{ t: "bank", at: w(116) - w(109) }, { t: "account.", at: w(117) - w(109) }], size: 104, w: 800 }]} />
  </>), credit: cr("dl_stack") }),
  B(w(118), w(121), { id: "holds", enter: "grow", draw: (f, len) => <Photo k="p_chairA" f={f} len={len} focus={[48, 50]} />, credit: cr("p_chairA") }),
  B(w(121), w(126), { id: "filing", cap: false, draw: (f, len) => (<>
    <Clip k="b_rolls" f={f} len={len} grade="duo" push={[1.04, 1.1]} focus={[45, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.7)" }} />
    <div style={{ position: "absolute", inset: 0, transform: "scale(1.27)", transformOrigin: "540px 930px" }}><DocCard f={f} len={len} y={930} w={780} form="3" title="Initial Statement of Beneficial Ownership of Securities" filed="DEC 2, 2026" page="SEC FORM 3"
      person={[["Reporting person", "Jensen Huang"], ["Issuer", "NVIDIA Corp (NVDA)"]]}
      cols={["Title of security", "Amount owned", "Ownership"]}
      rows={[{ a: "Common Stock", b: "69,754,918", c: "D · Direct", mark: true }, { a: "Common Stock", b: "see note", c: "I · Indirect" }]}
      note="Indirect holdings through trusts and partnerships: unchanged since the Sept 18, 2026 Form 4 (70,100,666 held directly then)."
      source="Source: SEC Form 3 (Dec 2, 2026) and Form 4 (Sept 18, 2026)" /></div>
  </>), credit: cr("b_rolls") }),
  B(w(126), w(131), { id: "anywhere", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="a_boards" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <SideShade side="bottom" k={0.75} from={700} />
    <Phrase f={f} align="left" x={72} y={1260} lines={[
      { words: [{ t: "The", at: 0 }, { t: "shares", at: w(127) - w(126) }, { t: "didn't", at: w(128) - w(126) }, { t: "go", at: w(129) - w(126) }], size: 64, w: 700 },
      { t: "ANYWHERE.", at: w(130) - w(126), font: "shout", size: 200, track: 0.05, color: C.marker }]} />
  </>), credit: cr("a_boards") }),
  B(w(131), w(134), { id: "price", enter: "slide", dir: -1, cap: false, hit: w(132) - w(131), draw: (f, len) => (<>
    <Clip k="rf_hands" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <Scrim k={0.5} />
    <Build words={[{ t: "Their", at: 0 }, { t: "PRICE", at: w(132) - w(131), font: "shout", s: 3, color: C.white }, { t: "did.", at: w(133) - w(131), font: "accent", s: 1.6, color: C.hot }]} f={f} size={70} y={760} gap={0.18} />
    {f >= w(132) - w(131) && <NumberCard value={152.55} from={204.64} roll={16} fmt={(n) => n.toFixed(2)} f={f - (w(132) - w(131))} prefix="$" size={160} y={1180} sub="PER SHARE · OCT 30 → NOV 30" subSize={36} subColor={C.hot} />}
  </>), credit: cr("rf_hands") }),
  // ── THE LIST + THE QUESTION ──
  B(w(134), w(139), { id: "fell", enter: "grow", draw: (f, len) => <Photo k="p_talkA" f={f} len={len} focus={[50, 30]} />, credit: cr("p_talkA") }),
  B(w(139), w(146), { id: "top10", bg: "white", light: true, enter: "slide", dir: -1, cap: false, draw: (f) => <RankList f={f} y={980} lineAt={w(140) - w(139)} litAt={w(145) - w(139)} photo={src(M.p_portrait)} />, credit: cr("p_portrait") }),
  B(w(146), w(151), { id: "still", enter: "slide", dir: 1, draw: (f, len) => <Photo k="p_gesture2" f={f} len={len} focus={[42, 35]} />, credit: cr("p_gesture2") }),
  B(w(151), w(156), { id: "133b", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="b_stack" f={f} len={len} grade="duo" push={[1.04, 1.1]} focus={[50, 50]} />
    <Scrim k={0.5} />
    <NumberCard value={133} from={100} roll={w(154) - w(151)} f={f} prefix="$" suffix="B" size={320} y={820} sub="STILL" subColor={C.marker} subSize={60} />
  </>), credit: cr("b_stack") }),
  // the question on the moody RTX bench dolly, R1 23 s layout
  B(w(156), 1680, { id: "question", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="rf_bench" start={40} f={f} len={len} grade="cool" push={[1.06, 1.12]} focus={[56, 60]} />
    <Scrim k={0.35} />
    <Build words={[{ t: "So", at: 0 }, { t: "did", at: w(157) - w(156) }, { t: "he", at: w(158) - w(156) }, { t: "actually", at: w(159) - w(156) }, { t: "lose", at: w(160) - w(156), s: 1.5, w: 800 }]} f={f} size={70} y={780} color={C.white} maxW={900} />
    <Stamp text="anything?" f={f} at={w(161) - w(156)} y={1060} size={180} />
  </>), credit: cr("rf_bench") }),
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
SFX.push({ s: "ee_clock_clock_ticking_01", at: w(9), dur: w(15) - w(9), fade: 10, vol: 0.5 }); // the clock shot runs from "every minute" to "straight"
SFX.push({ s: "ee_paper_paper_tear_01", at: w(121) - 2, dur: 26, fade: 8, vol: 0.3 });

export const CLOSE_AT = 1680;
export const TOTAL = CLOSE_AT + 90;
export const Main = ({ solo }) => <Film beats={BEATS} caps={CAPS} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_theranos.mp3" bedVol={1} sfx={SFX} solo={solo} />;
