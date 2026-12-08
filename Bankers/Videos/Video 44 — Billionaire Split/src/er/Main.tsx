// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15), REV 1 (Timur, 2026-12-04): rebuilt on R1 ("$600 billion") —
// moving footage first (Huang on camera, the chips, the money), fewer and longer shots, smooth grow / dissolve / slide transitions
// (no flash, glitch, whip or punch), every title word solid, spaced and still once it lands (CLAUDE.md section I).
// Every beat is keyed to a word onset of the take (take.ts). Figures only from FACTCHECK.md; every clip/photo credited (media.ts, SOURCES.md).
import React from "react";
import { Film } from "./Film";
import { Footage, Media, Build, Slam, Echo, NumberCard, Framed, Collage, CutOut, DocCard, IconRow, Vignette, ramp, src } from "./kit";
import { DayGrid, PriceDrop, RankList, CalPage, RankPanel, FortuneBars, SliceDown } from "./extra";
import { Phrase, SideShade, ClipGrid } from "./r1";
import { PaperLine } from "./rev8";
import { FortunePanel, FortuneReveal, RevealName, schedule } from "./rev9";
import { FootageWord } from "./rev10";
import { AbsoluteFill } from "remotion";
import { W, H } from "./theme";
import { VOICE, SHOUT, SHOUT_W } from "../bnx/fonts";
const smooth = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * t * (t * (t * 6 - 15) + 10); };
import { C } from "./theme";
import { wf, we } from "./take";
import { M, CREDIT, NF } from "./media";

const w = wf;
const B = (from, to, o) => ({ from, to, ...o });
const cr = (k) => CREDIT[k];
/** A navy wash so a figure over busy footage reads at a glance. */
const Scrim = ({ k = 0.26 }) => <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 45% at 50% 45%, rgba(0,17,42,${k + 0.12}) 0%, rgba(0,17,42,${k * 0.7}) 100%)` }} />;

/** A clip never runs out: if the beat (+ the longest overlap) is longer than what is left of the clip, it plays a little slower. */
const rate = (k, start, len) => Math.min(1, (NF[k] - start - 2) / (len + 20));
const Clip = ({ k, start = 0, f, len, ...p }) => <Footage s={M[k]} video startFrom={start} playbackRate={rate(k, start, len)} f={f} len={len} {...p} />;
/** V42 rev 8 (the references, measured: ~85–90 % of their picture changes are HARD CUTS on a word between MOVING clips while the type above
 *  holds still): segs = [{ k, at (local frame), start, focus, grade, push }] — each clip plays on its own clock from its own `at`. */
const ClipCuts = ({ f, segs, len, grade = "cool" }) => {
  let i = 0;
  for (let j = 0; j < segs.length; j++) if (f >= segs[j].at) i = j;
  const g = segs[i], end = i + 1 < segs.length ? segs[i + 1].at : len;
  return <AbsoluteFill key={i}><Clip k={g.k} start={g.start ?? 0} f={f - g.at} len={Math.max(1, end - g.at)} grade={g.grade ?? grade} push={g.push ?? [1.04, 1.1]} focus={g.focus ?? [50, 50]} /></AbsoluteFill>;
};
const FramedClip = ({ k, start = 0, f, len, ...p }) => <Framed s={M[k]} video startFrom={start} rate={rate(k, start, len)} f={f} len={len} {...p} />;

/** R1's logo shot: four light-blue corner dots around a framed picture (x/y = centre, w/h = the frame). */
const Dots = ({ f, x = 540, y, wd, h, at = 4, d = 18 }) => {
  const k = ramp(f, at, at + 6);
  const pts = [[x - wd / 2 - 34, y - h / 2 - 34], [x + wd / 2 + 34, y - h / 2 - 34], [x - wd / 2 - 34, y + h / 2 + 34], [x + wd / 2 + 34, y + h / 2 + 34]];
  return <>{pts.map(([px, py], i) => <div key={i} style={{ position: "absolute", left: px - d / 2, top: py - d / 2, width: d, height: d, background: C.marker, opacity: k }} />)}</>;
};

/** "ANYTHING?" (Timur: "the anything title is not vivid"): white Figtree Black on a solid blue block that wipes in, then holds still. */
const Stamp = ({ text, f, at, y = 1080, size = 190, bg = C.blue, color = C.white }) => {
  if (f < at) return null;
  const k = ramp(f, at, at + 7);
  const t = ramp(f, at + 3, at + 8);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}>
      <div style={{ background: bg, padding: "18px 44px 8px", clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`, boxShadow: "0 24px 60px rgba(0,28,60,0.35)" }}>
        <div style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: size, lineHeight: 1, letterSpacing: "0.01em", color, textTransform: "uppercase", opacity: t, whiteSpace: "nowrap" }}>{text}</div>
      </div>
    </div>
  );
};

// a share/document icon for the "didn't go anywhere" row (100×100 box)
const SHAREF = "M20 6 H62 L82 26 V94 H20 Z M30 36 V44 H72 V36 Z M30 52 V60 H72 V52 Z M30 68 V76 H58 V68 Z";

// ── REV 4 (Timur, 2026-12-04): "too much visuals of only money bills … use background videos of either Jensen Huang or the technology";
// "more videos of Jensen Huang"; "make the video overall a bit more lighter"; "change the style of the caption of Lost and 1 million … not use a
// rectangle border, but something more original"; "on the scenes when there's a date … include some kind of calendar … don't forget to use the
// background"; "if you use a video in one scene … wait for 2 more scenes in order to use it again" (+ max 2 uses); "delete the dot … throughout
// the whole video"; "use the font that was used in the previous bankers videos … keep the capital letters"; the R5 44 s 3×3 grid of visuals.
// So: no money footage after the hook; Huang on camera in 8 beats (Senate Banking Committee hearing, Dec 3 2026, public domain + the Computex
// floor clip); NASA supercomputer simulations; calendar pages on OCT 30 / DEC 1; footage under every beat; Figtree Black caps for every display
// word; lighter grades and shades; the R5 grid on "the company behind the chips that power AI." (scratchpad/usecount42.py checks uses + spacing).
/** A licensed still of Huang, always moving (a slow push), graded like the clips. */
const Photo = ({ k, f, len, ...p }) => <Footage s={M[k]} f={f} len={len} grade="warmcool" push={[1.04, 1.12]} {...p} />;

/** THE HOOK, rev 6 (Timur, 2026-12-04: "there's no hook that brings up anticipation as we usually did" → his pick: THE MINUTE CLOCK).
 *  One beat from "In November," to "straight." (0 → w(15)); the footage changes under a foreground that never cuts:
 *   · the background: the Grace Hopper superchip (q_super) → on "one man" the dark RTX 5090 reveal (rf_dark) grows in (R1 frame-grow) →
 *     on "Every minute." the NASA supercomputer aisle (a_aisle) dissolves in over 12 f; on "For thirty days" a navy wash comes up;
 *   · a STOPWATCH at the top: its hand sweeps ONE lap from "In" to "dollars." while the figure under the line races $0 → $1,000,000 (an
 *     odometer with dim leading zeros, fixed width, the corners closing on it as it lands); the hand keeps lapping, faster, and on "Every
 *     minute." each lap throws off "+$1,000,000"; on "For thirty days" the watch shrinks into the corner of the November calendar, the 30
 *     days light one after another and a counter runs to 43,200 MINUTES (30 × 1,440: the voice's "every minute for thirty days" — the $44B
 *     waits for 24 s). Who it is stays hidden until "That's Jensen Huang". Hand speed ≤ 30°/f (no strobing). Type lands, then holds still. */
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const HookBg = ({ f, at }) => {
  const g = smooth((f - at) / 18);
  const fw = Math.min(1, 0.46 + 0.56 * g); // rev 8: full frame from g ≈ 0.96 on (no sliver of the opener round the edges)
  const Wd = W * fw, Hd = H * fw;
  const dA = w(9), kA = clamp01((f - dA) / 12);
  return (
    <AbsoluteFill style={{ isolation: "isolate", zIndex: 0 }}>
      {f < dA + 12 && <>
        {/* rev 6e (Timur: "again, change the first scene … more catchy and … a more qualified video"): NASA Ames' 1080p supercomputer simulation —
            a rotor's blue ring over a swirling blue-white vortex column on black (PD, "Our Aeronautics Research is a Thing of Beauty", 2020, 31.75–37.2 s;
            the blue plume passage was tried first and read as a murky band in 9:16), framed clear of the source's burned-in credit, with a quick eased pull-back */}
        <AbsoluteFill style={{ transform: `scale(${1.1 - 0.1 * smooth(f / 26)})` }}>
          {/* rev 8 (Timur: "change the video for the hooks into something else … the first video is not connected at all"): the GeForce RTX 5080's
              side lit blue out of the dark (Geekerwan B-roll, CC BY 3.0) — NVIDIA's own product, on frame 0 */}
          <Clip k="rtx_hero" start={0} f={f} len={at + 12} grade="cool" push={[1.0, 1.06]} focus={[60, 50]} />
        </AbsoluteFill>
        {f >= at && <>
          {/* rev 8 (Timur: "there is a small space in the bottom of the video which is lighter, please fix this glitch"): the border is drawn INSIDE the
              card (border-box) and stops once it is under half a pixel — a content-box sub-pixel border left a 1-px white line on the bottom and right edges, f38–45 */}
          {/* rev 5b: the wash and the card fade in LINEARLY over 10 f (the dark RTX card snapped on at full opacity: a −32-level one-frame jump at 27→28) */}
          <div style={{ position: "absolute", inset: 0, background: `rgba(0,10,28,${0.35 * (1 - g) * clamp01((f - at) / 10)})` }} />
          <div style={{ position: "absolute", left: (W - Wd) / 2, top: (H - Hd) / 2, width: Wd, height: Hd, overflow: "hidden", opacity: clamp01((f - at) / 10), boxSizing: "border-box", border: fw < 1 && 6 * (1 - g) >= 0.5 ? `${Math.round(6 * (1 - g))}px solid ${C.white}` : "none", boxShadow: fw < 1 ? "0 30px 80px rgba(0,8,24,0.6)" : "none" }}>
            <Media s={M.b_press} video startFrom={0} playbackRate={1} f={f - at} len={100} grade="duo" push={[1.08, 1.16]} focus={[42, 62]} /> {/* rev 6c (Timur: "use the money bills … of the previous version of the hook"): the BEP press, rev 4's hook shot */}
          </div>
        </>}
      </>}
      {/* rev 8 (Timur: "the background on the 6th second is also just like some random lines … Change that"): NVIDIA hardware that hard-cuts on
          the words under the stopwatch that never moves (the references' cut grammar) — the card on "Every minute", its fan on "For thirty days",
          the card again on "straight." */}
      {f >= dA && <div style={{ position: "absolute", inset: 0, opacity: kA }}><ClipCuts f={f - dA} len={w(15) - dA} segs={[
        { k: "rtx_line", at: 0, start: 0, focus: [44, 50], push: [1.04, 1.1] }, /* rev 9 (Timur: "use another video for the every minute scene on sec 4"): the RTX 5080 line-up */
        { k: "rtx_fan", at: w(11) - dA, start: 0, focus: [55, 55], push: [1.04, 1.1] },
        { k: "rtx_front", at: w(14) - dA, start: 70, focus: [30, 50], push: [1.2, 1.26] }]} /></div>}
    </AbsoluteFill>
  );
};

/** The stopwatch's hand angle (degrees) at hook frame f: lap 1 = "In" → "dollars." (75 f), lap 2 in 30 f, then a lap every 12 f (30°/f). */
const L1 = w(0), L1E = w(8), L2E = w(8) + 30;
const handDeg = (f) => f <= L1 ? 0 : f <= L1E ? 360 * (f - L1) / (L1E - L1) : f <= L2E ? 360 + 360 * (f - L1E) / (L2E - L1E) : 720 + 30 * (f - L2E);
const Stopwatch = ({ f }) => {
  const k = smooth(f / 10);                                     // rev 6b: the first thing on screen, big and centred
  const mv = smooth((f - w(11)) / 12);                         // on "For thirty days": into the calendar's corner
  const cx = 540 + (925 - 540) * mv, cy = 700 + (602 - 700) * mv, r = 290 + (46 - 290) * mv;
  const deg = handDeg(f);
  const lap = ((deg % 360) + 360) % 360;
  const sweep = deg >= 360 && lap < 1e-6 ? 0 : lap;
  const ar = (a) => [Math.sin((a * Math.PI) / 180), -Math.cos((a * Math.PI) / 180)];
  const R = 100;                                                 // drawn in a 240-unit box, scaled to r
  const [ex, ey] = ar(sweep);
  const sector = sweep > 0.5 ? `M0 0 L0 ${-R * 0.9} A${R * 0.9} ${R * 0.9} 0 ${sweep > 180 ? 1 : 0} 1 ${ex * R * 0.9} ${ey * R * 0.9} Z` : "";
  const pulse = f >= L1E ? clamp01((f - L1E) / 12) : 0;
  const [hx, hy] = ar(deg);
  return (
    <div style={{ position: "absolute", left: cx - r * 1.2, top: cy - r * 1.2, width: r * 2.4, height: r * 2.4, opacity: k, transform: k < 1 ? `scale(${0.8 + 0.2 * k})` : "none", filter: "drop-shadow(0 10px 30px rgba(0,8,24,0.6))" }}>
      <svg viewBox="-120 -120 240 240" width="100%" height="100%">
        <rect x={-9} y={-R - 22} width={18} height={14} rx={3} fill={C.white} />
        <rect x={-14} y={-R - 30} width={28} height={9} rx={4} fill={C.white} />
        <g transform="rotate(45)"><rect x={-6} y={-R - 14} width={12} height={10} rx={2} fill={C.white} /></g>
        <circle r={R} fill="rgba(0,17,42,0.42)" stroke={C.white} strokeWidth={6} />
        {sector && <path d={sector} fill="rgba(127,180,242,0.38)" />}
        {Array.from({ length: 60 }, (_, i) => { const [sx, sy] = ar(i * 6); const long = i % 5 === 0; return (
          <line key={i} x1={sx * R * 0.92} y1={sy * R * 0.92} x2={sx * R * (long ? 0.78 : 0.85)} y2={sy * R * (long ? 0.78 : 0.85)} stroke={C.white} strokeWidth={long ? 3.2 : 1.4} opacity={long ? 0.95 : 0.6} />); })}
        <line x1={-hx * R * 0.16} y1={-hy * R * 0.16} x2={hx * R * 0.86} y2={hy * R * 0.86} stroke={C.marker} strokeWidth={5} strokeLinecap="round" />
        <circle r={7} fill={C.white} stroke={C.marker} strokeWidth={3} />
        {pulse > 0 && pulse < 1 && <circle r={R * (1 + 0.22 * pulse)} fill="none" stroke={C.marker} strokeWidth={4} opacity={0.8 * (1 - pulse)} />}
      </svg>
    </div>
  );
};
/** "+$1,000,000" thrown off at the end of each lap on "Every minute." (rising 40 px and fading over 14 f, under the watch). */
const LapChips = ({ f }) => {
  const ends = [L2E, L2E + 12, L2E + 24].filter((e) => e + 14 <= w(11)); // gone before the calendar comes up
  return <>{ends.map((e, i) => { if (f < e || f > e + 14) return null; const q = (f - e) / 14; return (
    <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 1050 - 40 * smooth(q), textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 58, color: C.marker,
      opacity: q < 0.3 ? q / 0.3 : 1 - (q - 0.3) / 0.7, textShadow: "0 4px 18px rgba(0,8,24,0.8)" }}>+$1,000,000</div>); })}</>;
};
/** A fixed-width odometer: dim leading zeros, so the figure never changes width (no jitter). */
const Odo = ({ value, digits, size, color = C.white, dim = 0.28 }) => {
  const raw = String(Math.max(0, Math.round(value))).padStart(digits, "0");
  const grouped = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const firstSig = grouped.search(/[1-9]/);
  return (
    <span style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: size, lineHeight: 1, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", color }}>
      {grouped.split("").map((ch, i) => <span key={i} style={{ opacity: firstSig < 0 || i < firstSig ? dim : 1 }}>{ch}</span>)}
    </span>
  );
};

/** THE HOOK CAPTION (rev 4 → rev 6): the centred stack, now with the $1,000,000 as a racing odometer (ease-in, it lands on "dollars."), the
 *  light-blue viewfinder corners closing on it as it lands. The stack fades out on "Every minute." (5 f, no move). */
const land = (f, at) => { const k = ramp(f, at, at + 5); return { opacity: f < at ? 0 : k, transform: k < 1 ? `translateY(${(1 - k) * 14}px)` : "none", display: "inline-block" }; };
const HSH = "0 4px 28px rgba(0,8,24,0.7), 0 1px 4px rgba(0,8,24,0.6)";
const HookType = ({ f }) => {
  // rev 6b (Timur, 2026-12-04: "delete the captions of November 2026, one man lost, about … instead of the caption, put just the clock in
  // the center and make it more larger"): no type until 3.2 s but the $1,000,000 odometer, under the big centred stopwatch.
  const out = w(9) - 4;
  if (f >= out + 5) return null;
  const o = 1 - clamp01((f - out) / 5);
  const cs = w(2), ce = w(8);
  const q = clamp01((f - cs) / (ce - cs));
  const val = 1000000 * q * q * q;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1070, textAlign: "center", color: C.white, textShadow: HSH, opacity: o }}>
      <div style={{ display: "inline-block", position: "relative", padding: "26px 40px 22px" }}>
        <div style={{ position: "absolute", inset: 0 }}><CornersBox f={f} at={ce - 8} /></div>
        <div style={{ position: "relative", opacity: clamp01((f - cs) / 5) }}>
          <span style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 132, lineHeight: 1 }}>$</span><Odo value={val} digits={7} size={132} />
        </div>
      </div>
    </div>
  );
};
/** "For thirty days": 43,200 MINUTES under the calendar, counting with the days as they light (the DayGrid's own schedule). */
const MinuteCount = ({ f, from, dur }) => {
  if (f < from) return null;
  const q = clamp01((f - from) / dur);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1420, textAlign: "center", opacity: clamp01((f - from) / 5), textShadow: "0 4px 22px rgba(0,8,24,0.75)" }}>
      <Odo value={43200 * q} digits={5} size={120} />
      <div style={{ marginTop: 6, fontFamily: VOICE, fontWeight: 800, fontSize: 38, letterSpacing: "0.14em", color: C.marker }}>MINUTES</div>
    </div>
  );
};

/** NOVEMBER 2026, rev 5: big (Figtree Black 94 px) — NOVEMBER in solid white, 2026 as a light-blue outline — wiped in left to right over 8 f
 *  on "November," and then perfectly still; a short light-blue rule draws under it. No box, no dot. */
const MonthTag = ({ f, at }) => {
  if (f < at) return null;
  const k = smooth((f - at) / 8), k2 = smooth((f - at - 4) / 8), kr = smooth((f - at - 6) / 8);
  return (
    <div style={{ display: "inline-block", position: "relative", paddingBottom: 18 }}>
      <div style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 94, lineHeight: 1, letterSpacing: "0.02em", whiteSpace: "nowrap", textShadow: "none", filter: "drop-shadow(0 6px 22px rgba(0,8,24,0.65))" }}>
        <span style={{ display: "inline-block", color: C.white, clipPath: `inset(-20% ${(1 - k) * 100}% -20% 0)` }}>NOVEMBER</span>{" "}
        <span style={{ display: "inline-block", color: "transparent", WebkitTextStroke: `4px ${C.marker}`, clipPath: `inset(-20% ${(1 - k2) * 100}% -20% 0)` }}>2026</span>
      </div>
      <div style={{ position: "absolute", left: "50%", bottom: 0, width: 220 * kr, height: 8, marginLeft: -110, background: C.marker, borderRadius: 4 }} />
    </div>
  );
};
/** The four corners sized to their parent box. */
const CornersBox = ({ f, at, arm = 54, th = 9 }) => {
  if (f < at) return null;
  const g = smooth((f - at) / 8);
  const off = (1 - g) * 70;
  const side = (sx, sy) => ({ position: "absolute", width: arm, height: arm, opacity: g,
    left: sx < 0 ? -off : undefined, right: sx > 0 ? -off : undefined, top: sy < 0 ? -off : undefined, bottom: sy > 0 ? -off : undefined,
    borderLeft: sx < 0 ? `${th}px solid ${C.marker}` : "none", borderRight: sx > 0 ? `${th}px solid ${C.marker}` : "none",
    borderTop: sy < 0 ? `${th}px solid ${C.marker}` : "none", borderBottom: sy > 0 ? `${th}px solid ${C.marker}` : "none" });
  return <>{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <div key={i} style={side(x, y)} />)}</>;
};

/** R5 44 s ("INFRASTRUCTURE / ALREADY BUILT"): a 3×3 wall of nine different hardware clips that fills tile by tile from the top-right corner, a
 *  small caps sentence centred over it; on "AI." the centre tile (the Grace Hopper module) grows to the full frame. */
const GRID = [
  { k: "q_mgx", focus: [45, 50] }, { k: "rf_peg", focus: [62, 50] }, { k: "q_riser", focus: [45, 50] },
  { k: "a_dimm", focus: [40, 50] }, { k: "v_chip", start: 40, focus: [50, 50] }, { k: "rf_cable", focus: [55, 45] },
  { k: "rf_slant", start: 8, focus: [55, 50] }, { k: "v_board", start: 20, focus: [50, 50] }, { k: "a_cables", focus: [50, 50] },
];
const GRID_ORDER = [2, 1, 5, 0, 4, 8, 3, 7, 6]; // from the top-right corner, as R5
const SentenceCaps = ({ f, words, y = 960, size = 50, out = 1e9 }) => {
  if (f >= out + 5) return null;
  const o = 1 - ramp(f, out, out + 5);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, transform: "translateY(-50%)", textAlign: "center", opacity: o }}>
      {words.map((wd, j) => { const k = ramp(f, wd.at, wd.at + 5); return (
        <span key={j} style={{ display: "inline-block", marginRight: "0.32em", fontFamily: VOICE, fontWeight: 800, fontSize: size, letterSpacing: "0.03em", color: C.white, textTransform: "uppercase",
          textShadow: "0 4px 22px rgba(0,8,24,0.9), 0 1px 4px rgba(0,8,24,0.8)", opacity: f < wd.at ? 0 : k, transform: k < 1 ? `translateY(${(1 - k) * 12}px)` : "none" }}>{wd.t}</span>); })}
    </div>
  );
};

/** R5 22.2–23.6 s ("SHAREHOLDERS / DEMANDED HE STOP"), measured at 24 fps: a full-frame talking clip, heavily BLURRED and darkened, keeps playing
 *  behind (it swaps to a second blurred clip halfway, the tiles staying put); SEVEN small flat 16:9 tiles (~1/3 of the frame wide, no border, no
 *  tilt) arrive one at a time every 3–4 f in a loose RING around the centre (top-left, left, top-right, bottom-left, right, top-centre,
 *  bottom-centre), overlapping a little, the subject showing through the middle; the small caps caption runs low over everything; out on a cut.
 *  Ours (rev 5): Huang at the hearing blurred behind (sh_f → sh_e), seven pictures of THE COMPANY around him — the NVIDIA wall, data centres, the H100, a card
 *  going in, a board, a screen — each popping in over 4 f (scale 0.86 → 1 + fade; R5's one-frame white boxes are flashes, which Timur rejected),
 *  then still. Every tile counts as a use (beat `uses`). */
const RING = [
  { k: "nv_wall", x: 270, y: 520, focus: [62, 28] },
  { k: "a_aisle", x: 240, y: 820, video: true },
  { k: "h100", x: 815, y: 560, focus: [50, 50] },
  { k: "rf_install", x: 330, y: 1100, video: true, focus: [50, 50] },
  { k: "dc_aisle", x: 845, y: 860, focus: [50, 50] },
  { k: "v_board", x: 545, y: 380, video: true, start: 60 },
  { k: "a_screen", x: 700, y: 1130, video: true, focus: [60, 50] },
];
const RingScene = ({ f, len, every = 4, first = 2, swapAt = 20 }) => {
  const tw = 440, th = 248;
  const bgA = f < swapAt + 6;
  const kx = smooth((f - swapAt) / 6);
  return (
    <AbsoluteFill style={{ isolation: "isolate", zIndex: 0, background: C.navy }}>
      <AbsoluteFill style={{ filter: "blur(26px) brightness(0.82)", transform: "scale(1.12)" }}>
        {bgA && <Clip k="sh_f" f={f} len={len} grade="cool" push={[1.02, 1.05]} focus={[43, 30]} />}
        {f >= swapAt && <div style={{ position: "absolute", inset: 0, opacity: kx }}><Clip k="sh_e" f={f - swapAt} len={len - swapAt} grade="cool" push={[1.02, 1.05]} focus={[46, 26]} /></div>}
      </AbsoluteFill>
      {RING.map((t, i) => {
        const at = first + i * every;
        if (f < at) return null;
        const k = smooth((f - at) / 4);
        return (
          <div key={i} style={{ position: "absolute", left: t.x - tw / 2, top: t.y - th / 2, width: tw, height: th, overflow: "hidden", opacity: k,
            transform: k < 1 ? `scale(${0.86 + 0.14 * k})` : "none", boxShadow: "0 14px 36px rgba(0,8,24,0.5)" }}>
            {t.video
              ? <Clip k={t.k} start={t.start ?? 0} f={f - at} len={len - at} grade="cool" push={[1.03, 1.08]} focus={t.focus ?? [50, 50]} />
              : <Footage s={M[t.k]} f={f - at} len={len - at} grade="cool" push={[1.03, 1.08]} focus={t.focus ?? [50, 50]} />}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ── REV 7 (Timur, 2026-12-04: "increase the quality of all videos used … make sure all of them are high qualified"; "after this 36th second …
// all of the scenes are really similar with just captions and nothing in them actually happening … go back to the reference videos … look for
// some scenes where there's something happening more than just captions and a background visual, like more animations or more actions").
/** A clip, blurred and darkened, as the ground behind a framed card (R5/R1). */
const BlurBg = ({ k, start = 0, f, len, focus = [50, 50], dim = 0.72 }) => (
  <AbsoluteFill style={{ filter: `blur(28px) brightness(${dim})`, transform: "scale(1.15)" }}><Clip k={k} start={start} f={f} len={len} grade="cool" push={[1.0, 1.05]} focus={focus} /></AbsoluteFill>
);
/** R1's FRAMED CLIP with an entrance that does something: "grow" (R1 frame-grow, 0.55 → 1 over 14 f) or "drop" (falls in from above, 12 f).
 *  The WHOLE landscape shot is shown (downscaled, so a 720p source stays sharp), 4 px white border, radius 14, soft shadow. */
const CardClip = ({ k, start = 0, f, len, y = 900, wd = 980, ar = 16 / 9, enter = "grow", focus = [50, 50], grade = "cool" }) => {
  const h = Math.round(wd / ar);
  const e = smooth(f / (enter === "drop" ? 12 : 14));
  const tr = enter === "drop" ? (e < 1 ? `translateY(${-180 * (1 - e)}px)` : "none") : (e < 1 ? `scale(${0.55 + 0.45 * e})` : "none");
  return (
    <div style={{ position: "absolute", left: (W - wd) / 2, width: wd, top: y - h / 2, height: h, overflow: "hidden", borderRadius: 14, border: "4px solid rgba(255,255,255,0.9)",
      boxShadow: "0 30px 80px rgba(0,8,24,0.6)", opacity: clamp01(f / 6), transform: tr, background: C.navy }}>
      <Media s={M[k]} video startFrom={start} playbackRate={rate(k, start, len)} f={f} len={len} grade={grade} push={[1.0, 1.05]} focus={focus} />
    </div>
  );
};
/** $1.26 TRILLION as 1,260 squares of $1 billion (the voice's own figure, nothing else): they fill row by row with the roll, then hold still. */
const BillionGrid = ({ f, at, dur, top = 760 }) => {
  const cols = 42, rows = 30, pitch = 21, gap = 4, x0 = (W - cols * pitch) / 2;
  const n = Math.round(1260 * smooth((f - at) / dur));
  const a = clamp01((f - at + 4) / 6);
  return (
    <div style={{ position: "absolute", left: 0, top: top - 30, width: W, opacity: a }}>
      <div style={{ position: "absolute", left: x0 - 24, top: 0, width: cols * pitch + 48, height: rows * pitch + 60, background: "rgba(0,17,42,0.55)", borderRadius: 18 }} />
      <svg width={W} height={rows * pitch + 60} style={{ position: "absolute", left: 0, top: 30 }}>
        {Array.from({ length: 1260 }, (_, i) => {
          const r = Math.floor(i / cols), c = i % cols, lit = i < n;
          return <rect key={i} x={x0 + c * pitch} y={r * pitch} width={pitch - gap} height={pitch - gap} rx={3} fill={lit ? C.marker : "rgba(255,255,255,0.13)"} opacity={lit ? 0.95 : 1} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: rows * pitch + 78, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: 34, letterSpacing: "0.12em", color: C.marker,
        textShadow: "0 3px 14px rgba(0,8,24,0.85)", opacity: clamp01((f - at - dur + 6) / 6) }}>EACH SQUARE = $1 BILLION</div>
    </div>
  );
};
/** "never sitting in a bank account": a generic bank card (no brand, no number) rises in and holds; on "NEVER" a light-blue X draws across it. */
const BankCard = ({ f, at, xAt, cy = 1310, wd = 720 }) => {
  if (f < at) return null;
  const h = Math.round(wd * 0.63);
  const e = smooth((f - at) / 12);
  const dx = (t0) => clamp01((f - t0) / 6);
  const L = Math.hypot(wd, h) * 0.9;
  return (
    <div style={{ position: "absolute", left: (W - wd) / 2, top: cy - h / 2, width: wd, height: h, opacity: clamp01((f - at) / 8), transform: `translateY(${(1 - e) * 90}px) rotate(-4deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 34, overflow: "hidden", background: "linear-gradient(135deg, #0B3F86 0%, #005DC8 55%, #3584DD 100%)",
        border: "2px solid rgba(255,255,255,0.35)", boxShadow: "0 40px 90px rgba(0,8,24,0.65), 0 8px 20px rgba(0,8,24,0.45)" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.16) 46%, rgba(255,255,255,0) 60%)" }} />
        <div style={{ position: "absolute", left: 48, top: 40, fontFamily: VOICE, fontWeight: 800, fontSize: 30, letterSpacing: "0.18em", color: "rgba(255,255,255,0.92)" }}>BANK ACCOUNT</div>
        <svg style={{ position: "absolute", right: 46, top: 34 }} width={54} height={54} viewBox="0 0 54 54">
          {[10, 19, 28, 37].map((r, i) => <path key={i} d={`M${12 + i * 7} ${27 - r * 0.62} A${r} ${r} 0 0 1 ${12 + i * 7} ${27 + r * 0.62}`} fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth={4} strokeLinecap="round" />)}
        </svg>
        <div style={{ position: "absolute", left: 56, top: 128, width: 112, height: 86, borderRadius: 14, background: "linear-gradient(135deg, #F3DE9C 0%, #D2B25E 50%, #A98432 100%)", boxShadow: "inset 0 0 0 2px rgba(90,60,10,0.35)" }}>
          <svg width={112} height={86} style={{ position: "absolute", inset: 0 }}><g stroke="rgba(90,60,10,0.45)" strokeWidth={2} fill="none">
            <path d="M0 30 H36 M0 56 H36 M76 30 H112 M76 56 H112 M36 0 V86 M76 0 V86" /><rect x={36} y={22} width={40} height={42} rx={8} /></g></svg>
        </div>
        <div style={{ position: "absolute", left: 56, top: 250, fontFamily: VOICE, fontWeight: 700, fontSize: 44, letterSpacing: "0.16em", color: "rgba(255,255,255,0.9)", textShadow: "0 2px 6px rgba(0,8,24,0.4)" }}>XXXX XXXX XXXX XXXX</div>
        <div style={{ position: "absolute", left: 56, bottom: 36, fontFamily: VOICE, fontWeight: 800, fontSize: 26, letterSpacing: "0.2em", color: "rgba(255,255,255,0.75)" }}>CHECKING</div>
        <div style={{ position: "absolute", right: 48, bottom: 30, fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 40, letterSpacing: "0.06em", color: "rgba(255,255,255,0.92)" }}>DEBIT</div>
      </div>
      {f >= xAt && <svg width={wd} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 6px 18px rgba(0,8,24,0.7))" }}>
        <line x1={wd * 0.05} y1={h * 0.05} x2={wd * 0.95} y2={h * 0.95} stroke={C.marker} strokeWidth={22} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - dx(xAt))} />
        <line x1={wd * 0.95} y1={h * 0.05} x2={wd * 0.05} y2={h * 0.95} stroke={C.marker} strokeWidth={22} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - dx(xAt + 4))} />
      </svg>}
    </div>
  );
};
/** The shares he holds directly (SEC Form 3, Dec 2, 2026: 69,754,918) as an odometer that rolls in over 18 f and then holds still. */
const ShareOdo = ({ f, at, y, label }) => {
  if (f < at) return null;
  const q = smooth((f - at) / 18);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", opacity: clamp01((f - at) / 5), textShadow: "0 4px 24px rgba(0,8,24,0.85)" }}>
      <Odo value={69754918 * (1 - Math.pow(1 - q, 3))} digits={8} size={128} />
      <div style={{ marginTop: 8, fontFamily: VOICE, fontWeight: 800, fontSize: 36, letterSpacing: "0.12em", color: C.marker }}>{label}</div>
    </div>
  );
};
/** "Their price did.": the two real closes (Oct 30 $204.64 → Nov 30 $152.55, PriceDrop's data) as one falling line that draws in 16 f. */
const FallLine = ({ f, at, y0 = 720, y1 = 1000, x0 = 150, x1 = 930 }) => {
  if (f < at) return null;
  const q = smooth((f - at) / 16);
  const xe = x0 + (x1 - x0) * q, ye = y0 + (y1 - y0) * q;
  const lab = (x, y, t, o, anchor) => <text x={x} y={y} fill={C.white} opacity={o} textAnchor={anchor} fontFamily={VOICE} fontWeight={800} fontSize={30} letterSpacing="0.1em" style={{ filter: "drop-shadow(0 2px 6px rgba(0,8,24,0.9))" }}>{t}</text>;
  return (
    <svg width={W} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <line x1={x0} y1={y0} x2={xe} y2={ye} stroke={C.marker} strokeWidth={10} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 16px rgba(127,180,242,0.7))" }} />
      <circle cx={x0} cy={y0} r={14} fill={C.white} opacity={clamp01((f - at) / 4)} />
      <circle cx={xe} cy={ye} r={14} fill={C.marker} stroke={C.white} strokeWidth={4} />
      {lab(x0, y0 - 34, "OCT 30", clamp01((f - at) / 5), "start")}
      {lab(x1, y1 + 60, "NOV 30", clamp01((f - at - 12) / 5), "end")}
    </svg>
  );
};
/** The hook's stopwatch comes back for the question (a callback to the opening image): it ticks, and stops on "anything?". */
const MiniWatch = ({ f, stopAt, cx = 540, cy = 300, r = 118 }) => {
  const k = smooth(f / 10);
  const deg = 12 * Math.min(f, stopAt);
  const ar = (a) => [Math.sin((a * Math.PI) / 180), -Math.cos((a * Math.PI) / 180)];
  const R = 100, [hx, hy] = ar(deg);
  const pulse = f >= stopAt ? clamp01((f - stopAt) / 12) : 0;
  return (
    <div style={{ position: "absolute", left: cx - r * 1.2, top: cy - r * 1.2, width: r * 2.4, height: r * 2.4, opacity: k, transform: k < 1 ? `scale(${0.8 + 0.2 * k})` : "none", filter: "drop-shadow(0 10px 30px rgba(0,8,24,0.6))" }}>
      <svg viewBox="-120 -120 240 240" width="100%" height="100%">
        <rect x={-9} y={-R - 22} width={18} height={14} rx={3} fill={C.white} />
        <rect x={-14} y={-R - 30} width={28} height={9} rx={4} fill={C.white} />
        <circle r={R} fill="rgba(0,17,42,0.5)" stroke={C.white} strokeWidth={6} />
        {Array.from({ length: 60 }, (_, i) => { const [sx, sy] = ar(i * 6); const long = i % 5 === 0; return (
          <line key={i} x1={sx * R * 0.92} y1={sy * R * 0.92} x2={sx * R * (long ? 0.78 : 0.85)} y2={sy * R * (long ? 0.78 : 0.85)} stroke={C.white} strokeWidth={long ? 3.2 : 1.4} opacity={long ? 0.95 : 0.6} />); })}
        <line x1={-hx * R * 0.16} y1={-hy * R * 0.16} x2={hx * R * 0.86} y2={hy * R * 0.86} stroke={C.marker} strokeWidth={5} strokeLinecap="round" />
        <circle r={7} fill={C.white} stroke={C.marker} strokeWidth={3} />
        {pulse > 0 && pulse < 1 && <circle r={R * (1 + 0.22 * pulse)} fill="none" stroke={C.marker} strokeWidth={4} opacity={0.8 * (1 - pulse)} />}
      </svg>
    </div>
  );
};

const cal = { oct: { month: "OCTOBER", first: 4, days: 31 }, dec: { month: "DECEMBER", first: 2, days: 31 } };

export const BEATS = [
  // ── HOOK (rev 4: the press, then Huang himself on "one man"; LOST and the figure redesigned) ──
  B(0, w(15), { id: "hook", enter: "cut", cap: false, hit: w(8), uses: ["rtx_hero", "b_press", "rtx_line", "rtx_fan", "rtx_front"], draw: (f, len) => (<>
    {/* rev 9 (Timur: "change the idea for the hook scene make something more interesting eye catching a with anticipation" → "Mystery fortune"):
        a live NET WORTH panel from frame 0, its owner blacked out, losing $1,000,000 a minute; the name is revealed in the WHO beat */}
    <HookBg f={f} at={w(2) - 2} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.45)", opacity: clamp01((f - (w(11) - 8)) / 14) }} /> {/* linear, 14 f: an eased ramp dipped −10 levels in one frame */}
    <SideShade side="bottom" k={0.5} from={760} />
    <Vignette k={0.3} />
    <FortunePanel f={f} w={w} />
    <Phrase f={f} align="center" y={1370} out={w(11) - 4} lines={[{ t: "every", at: w(9), size: 70, w: 700 }, { t: "MINUTE.", at: w(10), font: "shout", size: 240 }]} />
    {f >= w(11) && <Build words={[{ t: "30", at: w(12), font: "shout", color: C.white }, { t: "DAYS", at: w(13), font: "shout", color: C.white }, { t: "STRAIGHT.", at: w(14), font: "shout", color: C.marker }]} f={f} size={120} y={1300} gap={0.22} maxW={1000} />}
  </>), credit: `${cr("rtx_hero")}; ${cr("b_press")}` }),
  // ── WHO ──
  B(w(15), w(22), { id: "who", enter: "grow", cap: false, draw: (f, len) => (<>
    <Photo k="p_portrait" f={f} len={len} focus={[42, 35]} />
    <SideShade side="bottom" k={0.55} from={1000} />
    <RevealName f={f} words={[{ t: "JENSEN", at: w(16) - w(15) }, { t: "HUANG", at: w(17) - w(15), color: C.marker }]} y={1300} size={170} /> {/* rev 9: the hook's black bars wipe off his name */}
  </>), credit: cr("p_portrait") }),
  // NVIDIA: the HQ sign, framed with R1's corner dots, now over the moving server rows (rev 4: no plain card)
  B(w(22), w(23), { id: "nvidia", enter: "cut" /* rev 10: a dissolve laid this sign over "JENSEN HUANG" */, draw: (f, len) => (<>
    <Clip k="q_sled" f={f} len={len} grade="cool" push={[1.06, 1.1]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.38)" }} />
    <Framed s={M.hq_sign} f={f} len={len} y={840} w={960} h={760} border={6} grade="warmcool" push={[1.74, 1.8]} focus={[75, 60]} />
    <Dots f={f} y={840} wd={960} h={760} at={2} />
  </>), credit: `${cr("hq_sign")}; ${cr("q_sled")}` }),
  // ── R5 44 s: THE GRID — "the company behind the chips that power AI." ──
  B(w(23), w(31), { id: "grid", cap: false, hit: w(30) - w(23), draw: (f, len) => (<>
    <ClipGrid f={f} len={len} hero={4} growAt={w(30) - w(23) - 2} growLen={16}
      items={GRID.map((g, i) => ({ s: M[g.k], start: g.start ?? 0, focus: g.focus, grade: "cool", rate: rate(g.k, g.start ?? 0, len), at: 2 * GRID_ORDER.indexOf(i) }))} />
    <SentenceCaps f={f} y={960} out={w(30) - w(23) - 4} words={[{ t: "the", at: 0 }, { t: "company", at: w(24) - w(23) }, { t: "behind", at: w(25) - w(23) }, { t: "the", at: w(26) - w(23) }, { t: "chips", at: w(27) - w(23) },
      { t: "that", at: w(28) - w(23) }, { t: "power", at: w(29) - w(23) }]} />
    {f >= w(30) - w(23) && <Slam text="AI." f={f - (w(30) - w(23))} len={len} size={420} />}
  </>), credit: "Video: Charbax, ZMASLO / Wikimedia Commons, CC BY 3.0; NASA Ames Research Center (public domain)" }),
  // ── THE NUMBERS ──
  B(w(31), w(36), { id: "oct30", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="q_sign" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[45, 50]} />
    <SideShade side="bottom" k={0.6} from={1100} />
    <CalPage f={f} {...cal.oct} mark={30} y={1010} w={600} at={2} markAt={w(33) - w(31) - 2} />
    <Phrase f={f} align="center" y={1520} lines={[{ words: [{ t: "On", at: 0 }], size: 56, w: 700 }, // rev 10: "On the OCT 30" read wrong

      { t: "OCT 30", at: w(33) - w(31), font: "shout", size: 200, color: C.marker }]} />
  </>), credit: cr("q_sign") }),
  // rev 8 — THE PAPER LINE (R1 9.4 s, R4 17.0 s, R5 45.6 s: 11–17 % of the references' time is a white card that carries the sentence with a
  // framed MOVING clip inline): "His fortune [Huang on the Computex floor] was about"
  B(w(36), w(40), { id: "fortune", enter: "cut" /* rev 8: hard cut on the word (the references) */, bg: "white", light: true, cap: false, draw: (f, len) => (
    <PaperLine f={f} len={len} topY={560} clipY={960} bottomY={1360}
      top={[{ t: "His", at: 0 }, { t: "FORTUNE", at: w(37) - w(36), big: true, size: 190 }]}
      clip={{ s: M.hv_a, at: 2, start: 0, ar: 1920 / 810, w: 900, grade: "warmcool", focus: [50, 50] }}
      bottom={[{ t: "was", at: w(38) - w(36) }, { t: "about", at: w(39) - w(36) }]} />
  ), credit: cr("hv_a") }),
  B(w(40), w(45), { id: "177", enter: "grow", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="rtx_geforce" f={f} len={len} grade="cool" push={[1.42, 1.48]} focus={[50, 0]} /> {/* rev 8: the GEFORCE RTX lettering sliding past, not a NASA simulation */}
    <Scrim k={0.3} />
    <SideShade side="bottom" k={0.5} from={700} />
    <NumberCard value={177} roll={we(42) - w(40)} f={f} prefix="$" size={280} y={400} />
    <Echo text="BILLION" f={f} at={w(43) - w(40)} color={C.marker} size={170} y={600} />
    <FortuneBars f={f} stage={1} at={2} dur={we(42) - w(40) - 2} />
  </>), credit: cr("rtx_geforce") }),
  B(w(45), w(50), { id: "dec1", enter: "cut" /* rev 8: hard cut on the word (the references) */, cap: false, draw: (f, len) => (<>
    <Clip k="rf_install" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.22)" }} />
    <SideShade side="bottom" k={0.55} from={1100} />
    <CalPage f={f} {...cal.dec} mark={1} y={800} w={620} at={2} markAt={w(47) - w(45) - 2} />
    <Phrase f={f} align="center" y={1420} lines={[{ words: [{ t: "By", at: 0 }], size: 56, w: 700 },

      { t: "DEC 1", at: w(47) - w(45), font: "shout", size: 220, color: C.marker }]} />
  </>), credit: cr("rf_install") }),
  // rev 10: the second PAPER LINE (R1/R4/R5's white card with a framed moving clip): "FORBES [Huang at the hearing] had him at"
  B(w(50), w(54), { id: "forbes", enter: "cut", bg: "white", light: true, cap: false, draw: (f, len) => (
    <PaperLine f={f} len={len} topY={600} clipY={980} bottomY={1340}
      top={[{ t: "FORBES", at: 0, big: true, size: 220 }]}
      clip={{ s: M.sh_c, at: 2, start: 0, ar: 16 / 9, w: 900, grade: "cool", focus: [50, 40] }}
      bottom={[{ t: "had", at: w(51) - w(50) }, { t: "him", at: w(52) - w(50) }, { t: "at", at: w(53) - w(50) }]} />
  ), credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(54), w(58), { id: "133", enter: "cut" /* rev 10: never dissolve type into type */, cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="rtx_die" f={f} len={len} grade="cool" push={[1.06, 1.14]} focus={[50, 50]} /> {/* rev 8: the GPU die itself */}
    <Scrim k={0.45} />
    <SideShade side="bottom" k={0.5} from={700} />
    <NumberCard value={133} from={177} roll={we(57) - w(54)} f={f} prefix="$" size={280} y={400} />
    <Echo text="BILLION" f={f} at={w(57) - w(54) + 4} color={C.white} size={170} y={600} />
    <FortuneBars f={f} stage={2} at={2} dur={we(57) - w(54) - 2} />
  </>), credit: cr("rtx_die") }),
  // rev 6: "SLICE IT DOWN" — $44B in one month → $1.5B a day → $61M an hour, one chart in one place, the footage dissolving underneath.
  B(w(58), w(78), { id: "slice", enter: "grow", cap: false, hit: w(59) - w(58), draw: (f, len) => {
    const o = w(58), tB = w(65) - o, tC = w(73) - o;
    const fadeOut = (t0) => 1 - clamp01((f - t0) / 5);
    return (<>
      <Photo k="nyse_floor" f={f} len={tB + 12} grade="cool" focus={[50, 50]} />
      {f >= tB && <div style={{ position: "absolute", inset: 0, opacity: clamp01((f - tB) / 12) }}><Clip k="q_sign" f={f - tB} len={tC - tB + 12} grade="cool" push={[1.06, 1.12]} focus={[40, 50]} /></div>}
      {f >= tC && <div style={{ position: "absolute", inset: 0, opacity: clamp01((f - tC) / 12) }}><Clip k="qct_rack" f={f - tC} len={len - tC} grade="cool" push={[1.04, 1.1]} focus={[55, 50]} /></div>}
      <Scrim k={0.36} />
      <SideShade side="bottom" k={0.5} from={800} />
      {/* a soft navy band behind the chart, so the pale signature footage never washes the light-blue blocks out */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, height: 560, background: "linear-gradient(180deg, rgba(0,17,42,0) 0%, rgba(0,17,42,0.55) 28%, rgba(0,17,42,0.55) 72%, rgba(0,17,42,0) 100%)", opacity: clamp01((f - (w(59) - o)) / 10) }} />
      {f < tB + 5 && <div style={{ position: "absolute", inset: 0, opacity: fadeOut(tB) }}>
        <Phrase f={f} align="center" y={330} lines={[{ t: "That's", at: 0, size: 64, w: 700 }]} />
        {f >= w(59) - o && <NumberCard value={44} from={0} roll={10} f={f - (w(59) - o)} prefix="$" suffix="B" size={300} y={560} />}
        <FootageWord f={f} at={w(61) - o} text="GONE" y={900} size={330} id="gone"><Clip k="voa_burnt" start={40} f={f} len={len} grade="cool" push={[1.06, 1.12]} focus={[40, 50]} /></FootageWord> {/* rev 10: R3's GONE with footage inside */}
      </div>}
      {f >= w(66) - o && f < tC + 5 && <div style={{ position: "absolute", inset: 0, opacity: fadeOut(tC) }}>
        <NumberCard value={1.5} from={0} roll={12} fmt={(n) => n.toFixed(1)} f={f - (w(66) - o)} prefix="$" suffix="B" size={300} y={560} />
        <Build words={[{ t: "A DAY", at: w(72) - o, font: "shout", color: C.marker }]} f={f} size={130} y={790} />
      </div>}
      {f >= w(74) - o && <>
        <NumberCard value={61} from={0} roll={14} f={f - (w(74) - o)} prefix="$" suffix="M" size={300} y={560} />
        <Build words={[{ t: "AN HOUR", at: w(77) - o, font: "shout", color: C.marker }]} f={f} size={130} y={790} />
      </>}
      <SliceDown f={f} t={{ aGrow: w(59) - o, aLabel: w(63) - o, bSplit: tB + 2, bLift: w(71) - o, cZoom: tC + 2, cSplit: tC + 20, cLift: w(77) - o }} />
    </>);
  }, credit: `${cr("nyse_floor")}; ${cr("q_sign")}; ${cr("qct_rack")}` }),
  // ── THE SHARES ──
  B(w(78), w(80), { id: "shares", enter: "cut" /* rev 8: hard cut on the word (the references) */, draw: (f, len) => <Photo k="hq_endeavor" f={f} len={len} focus={[50, 50]} />, credit: cr("hq_endeavor") }),
  B(w(80), w(86), { id: "drop", cap: false, draw: (f, len) => (<>
    <Clip k="q_riser" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[45, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.6)" }} />
    <PriceDrop f={f} len={len} drawAt={2} drawLen={w(82) - w(80) - 2} y={960} />
  </>), credit: cr("q_riser") }),
  B(w(86), w(92), { id: "worst", enter: "cut" /* rev 8: hard cut on the word (the references) */, cap: false, draw: (f, len) => (<>
    <Clip k="q_board" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <SideShade side="bottom" k={0.6} from={700} />
    <Phrase f={f} align="left" x={72} y={1250} lines={[
      { words: [{ t: "their", at: 0 }, { t: "worst", at: w(87) - w(86) }, { t: "month", at: w(88) - w(86) }, { t: "since", at: w(89) - w(86) }], size: 64, w: 700 },
      { t: "2022", at: w(90) - w(86), font: "shout", size: 300, color: C.marker }]} />
  </>), credit: cr("q_board") }),
  B(w(92), w(97), { id: "whole", enter: "grow", uses: ["sh_f", "sh_e", "nv_wall", "a_aisle", "h100", "rf_install", "dc_aisle", "v_board", "a_screen"], draw: (f, len) => <RingScene f={f} len={len} />, credit: "" }),
  B(w(97), w(105), { id: "126", uses: ["q_super", "qct_nic"], cap: false, hit: 0, draw: (f, len) => (<>
    <ClipCuts f={f} len={len} segs={[{ k: "q_super", at: 0, focus: [45, 50], push: [1.06, 1.12] }, { k: "qct_nic", at: w(101) - w(97), start: 20, focus: [50, 50], push: [1.04, 1.1] }]} />
    <Scrim k={0.36} />
    <NumberCard value={1.26} from={0} roll={w(101) - w(97)} fmt={(n) => n.toFixed(2)} f={f} prefix="$" size={280} y={380} />
    <Echo text="TRILLION" f={f} at={w(101) - w(97)} color={C.marker} size={170} y={580} />
    <BillionGrid f={f} at={2} dur={w(101) - w(97) - 2} top={760} />
    <Build words={[{ t: "IN VALUE IN NOVEMBER", at: w(103) - w(97), w: 800 }]} f={f} size={46} y={1530} color={C.hot} upper track={0.08} />
  </>), credit: `${cr("q_super")}; ${cr("qct_nic")}` }),
  // ── THE TURN (R1 23 s: a moody shot, the line in its empty side) ──
  // rev 8 — the turn as a PAPER LINE: "And here's the [Huang at the hearing] THING."
  B(w(105), w(109), { id: "thing", enter: "cut" /* rev 8: hard cut on the word (the references) */, bg: "white", light: true, cap: false, draw: (f, len) => (
    <PaperLine f={f} len={len} topY={560} clipY={960} bottomY={1390}
      top={[{ t: "And", at: 0 }, { t: "here's", at: w(106) - w(105) }, { t: "the", at: w(107) - w(105) }]}
      clip={{ s: M.sh_d, at: 1, start: 0, w: 900, grade: "bw", focus: [50, 40] }}
      bottom={[{ t: "THING.", at: w(108) - w(105), big: true, size: 250 }]} />
  ), credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(109), w(118), { id: "never", enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Clip k="rf_dark" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[70, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.3)" }} />
    <SideShade side="top" k={0.55} />
    <Phrase f={f} align="center" y={560} lines={[
      { words: [{ t: "That", at: 0 }, { t: "money", at: w(110) - w(109) }, { t: "was", at: w(111) - w(109) }], size: 60, w: 700 },
      { t: "NEVER", at: w(112) - w(109), font: "shout", size: 250, color: C.marker },
      { words: [{ t: "sitting", at: w(113) - w(109) }, { t: "in", at: w(114) - w(109) }, { t: "a", at: w(115) - w(109) }, { t: "bank", at: w(116) - w(109) }, { t: "account.", at: w(117) - w(109) }], size: 60, w: 700 }]} />
    <BankCard f={f} at={4} xAt={w(112) - w(109) + 2} cy={1250} />
  </>), credit: cr("rf_dark") }),
  B(w(118), w(121), { id: "holds", enter: "cut" /* rev 8: hard cut on the word (the references) */, cap: false, draw: (f, len) => (<>
    <BlurBg k="rf_cable" f={f} len={len} />
    <CardClip k="hv_a" start={45} f={f} len={len} y={640} ar={1920 / 810} enter="grow" grade="warmcool" />
    <SentenceCaps f={f} y={300} words={[{ t: "He", at: 0 }, { t: "still", at: w(119) - w(118) }, { t: "holds", at: w(120) - w(118) }, { t: "almost", at: w(121) - w(118) }]} />
    <ShareOdo f={f} at={4} y={1000} label="SHARES HE HOLDS DIRECTLY" />
  </>), credit: cr("hv_a") }),
  B(w(121), w(126), { id: "filing", enter: "slide", dir: -1, cap: false, draw: (f, len) => (<>
    <Clip k="rf_bench" f={f} len={len} grade="cool" push={[1.06, 1.14]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.4)" }} />
    <div style={{ position: "absolute", inset: 0, transform: "scale(1.27)", transformOrigin: "540px 930px" }}><DocCard f={f} len={len} y={930} w={780} form="3" title="Initial Statement of Beneficial Ownership of Securities" filed="DEC 2, 2026" page="SEC FORM 3"
      person={[["Reporting person", "Jensen Huang"], ["Issuer", "NVIDIA Corp (NVDA)"]]}
      cols={["Title of security", "Amount owned", "Ownership"]}
      rows={[{ a: "Common Stock", b: "69,754,918", c: "Direct (D)", mark: true }, { a: "Common Stock", b: "see note", c: "Indirect (I)" }]}
      note="Indirect holdings through trusts and partnerships: unchanged since the Sept 18, 2026 Form 4 (70,100,666 held directly then)."
      source="Source: SEC Form 3 (Dec 2, 2026) and Form 4 (Sept 18, 2026)" /></div>
  </>), credit: cr("rf_bench") }),
  B(w(126), w(131), { id: "anywhere", enter: "cut" /* rev 8: hard cut on the word (the references) */, cap: false, draw: (f, len) => (<>
    <Clip k="q_mgx" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[45, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.3)" }} />
    <SideShade side="bottom" k={0.6} from={700} />
    {/* R2 "His USB Drive": pictures of what he holds land around the words, one per word, and float */}
    <Collage f={f} len={len} items={[
      { s: M.hq_aerial, x: 300, y: 430, w: 400, h: 300, rot: -4, at: 2, focus: [50, 45] },
      { s: M.h100, x: 790, y: 380, w: 400, h: 260, rot: 3, at: w(127) - w(126), focus: [50, 50] },
      { s: M.p_computexA, x: 330, y: 820, w: 420, h: 280, rot: 3, at: w(128) - w(126), focus: [45, 35], grade: "warmcool" },
      { s: M.p_lecture, x: 790, y: 760, w: 380, h: 285, rot: -3, at: w(129) - w(126), focus: [45, 35], grade: "warmcool" },
    ]} />
    <Phrase f={f} align="left" x={72} y={1300} lines={[
      { words: [{ t: "The", at: 0 }, { t: "shares", at: w(127) - w(126) }, { t: "didn't", at: w(128) - w(126) }, { t: "go", at: w(129) - w(126) }], size: 64, w: 700 },
      { t: "ANYWHERE.", at: w(130) - w(126), font: "shout", size: 200, color: C.marker }]} />
  </>), credit: `${cr("q_mgx")}; ${cr("h100")}; ${cr("hq_aerial")}; ${cr("p_computexA")}; ${cr("p_lecture")}` }),
  B(w(131), w(134), { id: "price", enter: "cut" /* rev 8: hard cut on the word (the references) */, cap: false, hit: w(132) - w(131), draw: (f, len) => (<>
    <Clip k="rf_hands" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <Scrim k={0.4} />
    <Build words={[{ t: "Their", at: 0 }, { t: "PRICE", at: w(132) - w(131), font: "shout", s: 3, color: C.white }, { t: "DID.", at: w(133) - w(131), font: "shout", s: 2.2, color: C.marker } /* rev 10: the faint serif "did." was unreadable */]} f={f} size={70} y={430} gap={0.18} />
    <FallLine f={f} at={w(132) - w(131)} y0={720} y1={1010} />
    {f >= w(132) - w(131) && <NumberCard value={152.55} from={204.64} roll={16} fmt={(n) => n.toFixed(2)} f={f - (w(132) - w(131))} prefix="$" size={160} y={1240} sub="PER SHARE, OCT 30 → NOV 30" subSize={36} subColor={C.hot} />}
  </>), credit: cr("rf_hands") }),
  // ── THE LIST + THE QUESTION ──
  // rev 10: the third PAPER LINE — "He FELL [the hearing clip] out of Forbes'"
  B(w(134), w(139), { id: "fell", enter: "cut", bg: "white", light: true, cap: false, draw: (f, len) => (
    <PaperLine f={f} len={len} topY={600} clipY={980} bottomY={1340}
      top={[{ t: "He", at: 0 }, { t: "FELL", at: w(135) - w(134), big: true, size: 220 }]}
      clip={{ s: M.sh_g, at: 2, start: 0, ar: 16 / 9, w: 900, grade: "cool", focus: [50, 40] }}
      bottom={[{ t: "out", at: w(136) - w(134) }, { t: "of", at: w(137) - w(134) }, { t: "Forbes'", at: w(138) - w(134) }]} />
  ), credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(139), w(146), { id: "top10", enter: "cut" /* rev 8: hard cut on the word (the references) */, cap: false, draw: (f, len) => (<>
    <Clip k="qct_dimm" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 60]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.3)" }} />
    <RankPanel f={f} y={980} lineAt={w(140) - w(139)} litAt={w(145) - w(139)} photo={src(M.p_portrait)} />
  </>), credit: `${cr("p_portrait")}; ${cr("qct_dimm")}` }),
  // rev 10: the HOOK'S PANEL COMES BACK with the name revealed (R1's matched-composition call-back): the drums roll down to $133,000,000,000
  B(w(146), w(151), { id: "still", enter: "cut", cap: false, draw: (f, len) => (<>
    <Photo k="p_gesture2" f={f} len={len} focus={[42, 35]} />
    <SideShade side="bottom" k={0.6} from={700} />
    <FortuneReveal f={f} photo={src(M.p_seated)} y={900} value={133000 + 44000 * Math.pow(1 - Math.min(1, Math.max(0, (f - 4) / 18)), 2.2)} rankAt={w(149) - w(146)} />
  </>), credit: cr("p_gesture2") }),
  B(w(151), w(156), { id: "133b", enter: "cut" /* rev 8: hard cut on the word (the references) */, cap: false, hit: 0, draw: (f, len) => (<>
    {/* the call-back: the same fortune chart in the same place, over the same footage as $177B (R1's matched composition) */}
    <Clip k="rtx_geforce" start={110} f={f} len={len} grade="cool" push={[1.42, 1.48]} focus={[45, 0]} />
    <Scrim k={0.3} />
    <SideShade side="bottom" k={0.5} from={700} />
    <NumberCard value={133} from={0} roll={w(154) - w(151)} f={f} prefix="$" size={280} y={400} />
    <Echo text="BILLION" f={f} at={w(154) - w(151)} color={C.marker} size={170} y={600} />
    <FortuneBars f={f} stage={2} at={-100} dur={30} />
  </>), credit: cr("rtx_geforce") }),
  B(w(156), 1680, { id: "question", enter: "grow", cap: false, draw: (f, len) => (<>
    {/* rev 6d (Timur: "the really last video … more aesthetic … right now it's like too zoomed into something black"): the WHOLE card — the clean
        studio shot as a framed 16:9 clip (R1's framed clip) over the blurred pegboard shot of the same card; no crop into black */}
    {/* rev 8 (Timur: "change the video that's in the center to something else actually related to … lose anything"): a banknote set on fire —
        burning through "So did he actually lose", then held up whole and unburnt on "anything?" (the fireproof-banknote demonstration, CC BY-SA 4.0);
        behind it, blurred, VOA's damaged dollars (public domain) */}
    <AbsoluteFill style={{ filter: "blur(28px) brightness(0.7)", transform: "scale(1.15)" }}><Clip k="voa_burnt" f={f} len={len} grade="cool" push={[1.0, 1.04]} focus={[40, 50]} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 50, width: 980, top: 1000 - 276, height: 552, overflow: "hidden", borderRadius: 14, border: "4px solid rgba(255,255,255,0.85)",
      boxShadow: "0 30px 80px rgba(0,8,24,0.55)" }}>
      {f < w(161) - w(156) - 1
        ? <Media s={M.fp_burn} video startFrom={36} playbackRate={1} f={f} len={w(161) - w(156) - 1} grade="warmcool" push={[1.08, 1.14]} focus={[55, 45]} />
        : <Media s={M.fp_whole} video startFrom={40} playbackRate={1} f={f - (w(161) - w(156) - 1)} len={len} grade="warmcool" push={[1.04, 1.08]} focus={[50, 50]} />}
    </div>
    <Build words={[{ t: "So", at: 0 }, { t: "did", at: w(157) - w(156) }, { t: "he", at: w(158) - w(156) }, { t: "actually", at: w(159) - w(156) }, { t: "lose", at: w(160) - w(156), s: 1.5, w: 800 }]} f={f} size={70} y={560} color={C.white} maxW={900} />
    <Stamp text="anything?" f={f} at={w(161) - w(156)} y={1390} size={150} />
  </>), credit: `${cr("fp_burn")}; ${cr("voa_burnt")}` }),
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
// rev 6b: the LOST thud is gone with the word (no sound without a visual)
SFX.push({ s: "thud", at: w(61), dur: 24, fade: 8, vol: 0.45 }); // GONE
// rev 9: the stopwatch is gone — a quiet click on each whole-minute tick of the fortune panel, the clock only under the 30-day time-lapse
schedule(w).ticks.forEach((t) => SFX.push({ s: "ee_click_click_01", at: t, dur: 14, fade: 4, vol: 0.22 }));
SFX.push({ s: "ee_clock_clock_ticking_01", at: schedule(w).lapseA, dur: schedule(w).lapseB - schedule(w).lapseA, fade: 8, vol: 0.35 });
SFX.push({ s: "whooshsoft", at: w(73) + 2, dur: 18, fade: 6, vol: 0.28 }); // rev 6: the zoom into the lit day (16 f)
SFX.push({ s: "ee_paper_paper_tear_01", at: w(121) - 2, dur: 26, fade: 8, vol: 0.3 });
// rev 7: the new actions, each on its own frames, quiet
SFX.push({ s: "ee_whoosh_fast_small_whoosh_01", at: w(109) + 2, dur: 16, fade: 6, vol: 0.22 }); // the bank card rises in
SFX.push({ s: "thud", at: w(112) + 2, dur: 20, fade: 6, vol: 0.3 }); // the X on "NEVER"
SFX.push({ s: "ee_click_click_01", at: w(118) + 4, dur: 18, fade: 4, vol: 0.2 }); // the share odometer

export const CLOSE_AT = 1680;
export const TOTAL = CLOSE_AT + 90;
export const Main = ({ solo }) => <Film beats={BEATS} caps={CAPS} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_theranos.mp3" bedVol={1} sfx={SFX} solo={solo} />;
