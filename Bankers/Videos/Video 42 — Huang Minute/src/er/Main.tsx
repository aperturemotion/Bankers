// @ts-nocheck
// VIDEO 42 — "He lost $1 million every minute" (Bankers Video 9 of 15), REV 1 (Timur, 2026-12-04): rebuilt on R1 ("$600 billion") —
// moving footage first (Huang on camera, the chips, the money), fewer and longer shots, smooth grow / dissolve / slide transitions
// (no flash, glitch, whip or punch), every title word solid, spaced and still once it lands (CLAUDE.md section I).
// Every beat is keyed to a word onset of the take (take.ts). Figures only from FACTCHECK.md; every clip/photo credited (media.ts, SOURCES.md).
import React from "react";
import { Film } from "./Film";
import { Footage, Media, Build, Slam, Echo, NumberCard, Framed, CutOut, DocCard, IconRow, Vignette, ramp, src } from "./kit";
import { DayGrid, PriceDrop, RankList, CalPage, RankPanel, FortuneBars, SliceDown } from "./extra";
import { Phrase, SideShade, ClipGrid } from "./r1";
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
  const fw = 0.46 + 0.54 * g;
  const Wd = W * fw, Hd = H * fw;
  const dA = w(9), kA = clamp01((f - dA) / 12);
  return (
    <AbsoluteFill style={{ isolation: "isolate", zIndex: 0 }}>
      {f < dA + 12 && <>
        {/* rev 6d (Timur: "change the really first video to something … really, really attention-grabbing"): the RTX 5090 coming out of the dark under
            a sweeping light (ZMASLO, 1080p), from mid-reveal so frame 0 already shows the card, at 1.5×, brightened, with a quick eased pull-back */}
        <AbsoluteFill style={{ filter: "brightness(1.35) contrast(1.06)", transform: `scale(${1.28 - 0.28 * smooth(f / 26)})` }}>
          <Media s={M.rf_dark} video startFrom={40} playbackRate={1.5} f={f} len={at + 12} grade="cool" push={[1.0, 1.06]} focus={[58, 45]} />
        </AbsoluteFill>
        {f >= at && <>
          {/* rev 5b: the wash and the card fade in LINEARLY over 10 f (the dark RTX card snapped on at full opacity: a −32-level one-frame jump at 27→28) */}
          <div style={{ position: "absolute", inset: 0, background: `rgba(0,10,28,${0.35 * (1 - g) * clamp01((f - at) / 10)})` }} />
          <div style={{ position: "absolute", left: (W - Wd) / 2, top: (H - Hd) / 2, width: Wd, height: Hd, overflow: "hidden", opacity: clamp01((f - at) / 10), border: g < 1 ? `${6 * (1 - g)}px solid ${C.white}` : "none", boxShadow: g < 1 ? "0 30px 80px rgba(0,8,24,0.6)" : "none" }}>
            <Media s={M.b_press} video startFrom={0} playbackRate={1} f={f - at} len={100} grade="duo" push={[1.08, 1.16]} focus={[42, 62]} /> {/* rev 6c (Timur: "use the money bills … of the previous version of the hook"): the BEP press, rev 4's hook shot */}
          </div>
        </>}
      </>}
      {f >= dA && <div style={{ position: "absolute", inset: 0, opacity: kA }}><Clip k="a_aisle" f={f - dA} len={w(15) - dA} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} /></div>}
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

const cal = { oct: { month: "OCTOBER", first: 4, days: 31 }, dec: { month: "DECEMBER", first: 2, days: 31 } };

export const BEATS = [
  // ── HOOK (rev 4: the press, then Huang himself on "one man"; LOST and the figure redesigned) ──
  B(0, w(15), { id: "hook", enter: "cut", cap: false, hit: w(8), uses: ["rf_dark", "b_press", "a_aisle"], draw: (f, len) => (<>
    <HookBg f={f} at={w(2) - 2} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.45)", opacity: clamp01((f - (w(11) - 8)) / 14) }} /> {/* linear, 14 f: an eased ramp dipped −10 levels in one frame */}
    <SideShade side="bottom" k={0.5} from={760} />
    <Vignette k={0.3} />
    <HookType f={f} />
    <Phrase f={f} align="center" y={1370} out={w(11) - 4} lines={[{ t: "every", at: w(9), size: 70, w: 700 }, { t: "MINUTE.", at: w(10), font: "shout", size: 240 }]} />
    {f >= w(11) && <>
      <DayGrid f={f - w(11)} from={2} dur={we(14) - w(11) - 8} y={1010} />
      <Build words={[{ t: "30", at: w(12), font: "shout", color: C.white }, { t: "DAYS", at: w(13), font: "shout", color: C.white }, { t: "STRAIGHT.", at: w(14), font: "shout", color: C.marker }]} f={f} size={120} y={330} gap={0.22} maxW={1000} />
      <MinuteCount f={f} from={w(11) + 2} dur={we(14) - w(11) - 8} />
    </>}
    <Stopwatch f={f} />
    <LapChips f={f} />
  </>), credit: `${cr("rf_dark")}; ${cr("b_press")}; ${cr("a_aisle")}` }),
  // ── WHO ──
  B(w(15), w(22), { id: "who", enter: "grow", cap: false, draw: (f, len) => (<>
    <Photo k="p_portrait" f={f} len={len} focus={[42, 35]} />
    <SideShade side="bottom" k={0.55} from={1000} />
    <Build words={[{ t: "JENSEN", at: w(16) - w(15), font: "shout" }, { t: "HUANG", at: w(17) - w(15), font: "shout", color: C.marker }]} f={f} size={170} y={1380} gap={0.2} maxW={1000} lineH={0.98} />
  </>), credit: cr("p_portrait") }),
  // NVIDIA: the HQ sign, framed with R1's corner dots, now over the moving server rows (rev 4: no plain card)
  B(w(22), w(23), { id: "nvidia", draw: (f, len) => (<>
    <Clip k="a_rows" f={f} len={len} grade="cool" push={[1.06, 1.1]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.38)" }} />
    <Framed s={M.hq_sign} f={f} len={len} y={840} w={960} h={760} border={6} grade="warmcool" push={[1.74, 1.8]} focus={[75, 60]} />
    <Dots f={f} y={840} wd={960} h={760} at={2} />
  </>), credit: `${cr("hq_sign")}; ${cr("a_rows")}` }),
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
    <Clip k="sh_a" f={f} len={len} grade="cool" push={[1.02, 1.07]} focus={[46, 26]} />
    <SideShade side="bottom" k={0.6} from={1100} />
    <CalPage f={f} {...cal.oct} mark={30} y={1010} w={600} at={2} markAt={w(33) - w(31) - 2} />
    <Phrase f={f} align="center" y={1520} lines={[{ words: [{ t: "On", at: 0 }, { t: "the", at: w(32) - w(31) }], size: 56, w: 700 },
      { t: "OCT 30", at: w(33) - w(31), font: "shout", size: 200, color: C.marker }]} />
  </>), credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(36), w(40), { id: "fortune", enter: "slide", dir: 1, draw: (f, len) => <Clip k="hv_a" f={f} len={len} grade="warmcool" push={[1.02, 1.08]} focus={[44, 35]} />, credit: cr("hv_a") }),
  B(w(40), w(45), { id: "177", enter: "grow", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="n_globe" f={f} len={len} grade="none" push={[1.1, 1.18]} focus={[50, 50]} />
    <Scrim k={0.3} />
    <SideShade side="bottom" k={0.5} from={700} />
    <NumberCard value={177} roll={we(42) - w(40)} f={f} prefix="$" size={280} y={400} />
    <Echo text="BILLION" f={f} at={w(43) - w(40)} color={C.marker} size={170} y={600} />
    <FortuneBars f={f} stage={1} at={2} dur={we(42) - w(40) - 2} />
  </>), credit: "Video: NASA Ames Research Center (public domain)" }),
  B(w(45), w(50), { id: "dec1", enter: "slide", dir: -1, cap: false, draw: (f, len) => (<>
    <Clip k="rf_install" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.22)" }} />
    <SideShade side="bottom" k={0.55} from={1100} />
    <CalPage f={f} {...cal.dec} mark={1} y={800} w={620} at={2} markAt={w(47) - w(45) - 2} />
    <Phrase f={f} align="center" y={1420} lines={[{ words: [{ t: "By", at: 0 }, { t: "the", at: w(46) - w(45) }], size: 56, w: 700 },
      { t: "DEC 1", at: w(47) - w(45), font: "shout", size: 220, color: C.marker }]} />
  </>), credit: cr("rf_install") }),
  B(w(50), w(54), { id: "forbes", enter: "grow", draw: (f, len) => <Clip k="sh_c" f={f} len={len} grade="cool" push={[1.02, 1.07]} focus={[53, 28]} />, credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(54), w(58), { id: "133", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="n_flow" f={f} len={len} grade="none" push={[1.06, 1.14]} focus={[45, 50]} />
    <Scrim k={0.3} />
    <SideShade side="bottom" k={0.5} from={700} />
    <NumberCard value={133} from={177} roll={we(57) - w(54)} f={f} prefix="$" size={280} y={400} />
    <Echo text="BILLION" f={f} at={w(57) - w(54) + 4} color={C.white} size={170} y={600} />
    <FortuneBars f={f} stage={2} at={2} dur={we(57) - w(54) - 2} />
  </>), credit: "Video: NASA Ames Research Center (public domain)" }),
  // rev 6: "SLICE IT DOWN" — $44B in one month → $1.5B a day → $61M an hour, one chart in one place, the footage dissolving underneath.
  B(w(58), w(78), { id: "slice", enter: "grow", cap: false, hit: w(59) - w(58), draw: (f, len) => {
    const o = w(58), tB = w(65) - o, tC = w(73) - o;
    const fadeOut = (t0) => 1 - clamp01((f - t0) / 5);
    return (<>
      <Photo k="nyse_floor" f={f} len={tB + 12} grade="cool" focus={[50, 50]} />
      {f >= tB && <div style={{ position: "absolute", inset: 0, opacity: clamp01((f - tB) / 12) }}><Clip k="q_sign" f={f - tB} len={tC - tB + 12} grade="cool" push={[1.06, 1.12]} focus={[40, 50]} /></div>}
      {f >= tC && <div style={{ position: "absolute", inset: 0, opacity: clamp01((f - tC) / 12) }}><Clip k="a_screen" f={f - tC} len={len - tC} grade="cool" push={[1.04, 1.1]} focus={[62, 50]} /></div>}
      <Scrim k={0.36} />
      <SideShade side="bottom" k={0.5} from={800} />
      {/* a soft navy band behind the chart, so the pale signature footage never washes the light-blue blocks out */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, height: 560, background: "linear-gradient(180deg, rgba(0,17,42,0) 0%, rgba(0,17,42,0.55) 28%, rgba(0,17,42,0.55) 72%, rgba(0,17,42,0) 100%)", opacity: clamp01((f - (w(59) - o)) / 10) }} />
      {f < tB + 5 && <div style={{ position: "absolute", inset: 0, opacity: fadeOut(tB) }}>
        <Phrase f={f} align="center" y={330} lines={[{ t: "That's", at: 0, size: 64, w: 700 }]} />
        {f >= w(59) - o && <NumberCard value={44} from={0} roll={10} f={f - (w(59) - o)} prefix="$" suffix="B" size={300} y={560} />}
        <Echo text="GONE" f={f} at={w(61) - o} color={C.marker} size={200} y={790} />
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
  }, credit: `${cr("nyse_floor")}; ${cr("q_sign")}; ${cr("a_screen")}` }),
  // ── THE SHARES ──
  B(w(78), w(80), { id: "shares", enter: "grow", draw: (f, len) => <Photo k="hq_endeavor" f={f} len={len} focus={[50, 50]} />, credit: cr("hq_endeavor") }),
  B(w(80), w(86), { id: "drop", cap: false, draw: (f, len) => (<>
    <Clip k="a_boards" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.6)" }} />
    <PriceDrop f={f} len={len} drawAt={2} drawLen={w(82) - w(80) - 2} y={960} />
  </>), credit: cr("a_boards") }),
  B(w(86), w(92), { id: "worst", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="q_board" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <SideShade side="bottom" k={0.6} from={700} />
    <Phrase f={f} align="left" x={72} y={1250} lines={[
      { words: [{ t: "their", at: 0 }, { t: "worst", at: w(87) - w(86) }, { t: "month", at: w(88) - w(86) }, { t: "since", at: w(89) - w(86) }], size: 64, w: 700 },
      { t: "2022", at: w(90) - w(86), font: "shout", size: 300, color: C.marker }]} />
  </>), credit: cr("q_board") }),
  B(w(92), w(97), { id: "whole", enter: "grow", uses: ["sh_f", "sh_e", "nv_wall", "a_aisle", "h100", "rf_install", "dc_aisle", "v_board", "a_screen"], draw: (f, len) => <RingScene f={f} len={len} />, credit: "" }),
  B(w(97), w(105), { id: "126", cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="q_super" f={f} len={len} grade="cool" push={[1.06, 1.14]} focus={[45, 50]} />
    <Scrim k={0.34} />
    <NumberCard value={1.26} from={0} roll={w(101) - w(97)} fmt={(n) => n.toFixed(2)} f={f} prefix="$" size={330} y={780} />
    <Echo text="TRILLION" f={f} at={w(101) - w(97)} color={C.marker} size={220} y={1080} />
    <Build words={[{ t: "IN VALUE IN NOVEMBER", at: w(103) - w(97), w: 800 }]} f={f} size={46} y={1270} color={C.hot} upper track={0.08} />
  </>), credit: cr("q_super") }),
  // ── THE TURN (R1 23 s: a moody shot, the line in its empty side) ──
  B(w(105), w(109), { id: "thing", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="sh_d" f={f} len={len} grade="bw" push={[1.02, 1.07]} focus={[46, 26]} />
    <SideShade side="bottom" k={0.65} from={900} />
    <Phrase f={f} align="center" y={1420} lines={[{ words: [{ t: "And", at: 0 }, { t: "here's", at: w(106) - w(105) }, { t: "the", at: w(107) - w(105) }], size: 64, w: 700 },
      { t: "THING.", at: w(108) - w(105), font: "shout", size: 240 }]} />
  </>), credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(109), w(118), { id: "never", enter: "slide", dir: 1, cap: false, draw: (f, len) => (<>
    <Clip k="rf_dark" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[70, 50]} />
    <SideShade side="left" k={0.5} />
    <Phrase f={f} align="left" x={72} y={980} lines={[
      { words: [{ t: "That", at: 0 }, { t: "money", at: w(110) - w(109) }, { t: "was", at: w(111) - w(109) }], size: 60, w: 700 },
      { t: "NEVER", at: w(112) - w(109), font: "shout", size: 250, color: C.marker },
      { words: [{ t: "sitting", at: w(113) - w(109) }, { t: "in", at: w(114) - w(109) }, { t: "a", at: w(115) - w(109) }], size: 60, w: 700 },
      { words: [{ t: "bank", at: w(116) - w(109) }, { t: "account.", at: w(117) - w(109) }], size: 104, w: 800 }]} />
  </>), credit: cr("rf_dark") }),
  B(w(118), w(121), { id: "holds", enter: "grow", draw: (f, len) => <Clip k="hv_a" start={45} f={f} len={len} grade="warmcool" push={[1.02, 1.08]} focus={[42, 35]} />, credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(121), w(126), { id: "filing", cap: false, draw: (f, len) => (<>
    <Clip k="n_globe" start={60} f={f} len={len} grade="none" push={[1.2, 1.3]} focus={[50, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.4)" }} />
    <div style={{ position: "absolute", inset: 0, transform: "scale(1.27)", transformOrigin: "540px 930px" }}><DocCard f={f} len={len} y={930} w={780} form="3" title="Initial Statement of Beneficial Ownership of Securities" filed="DEC 2, 2026" page="SEC FORM 3"
      person={[["Reporting person", "Jensen Huang"], ["Issuer", "NVIDIA Corp (NVDA)"]]}
      cols={["Title of security", "Amount owned", "Ownership"]}
      rows={[{ a: "Common Stock", b: "69,754,918", c: "Direct (D)", mark: true }, { a: "Common Stock", b: "see note", c: "Indirect (I)" }]}
      note="Indirect holdings through trusts and partnerships: unchanged since the Sept 18, 2026 Form 4 (70,100,666 held directly then)."
      source="Source: SEC Form 3 (Dec 2, 2026) and Form 4 (Sept 18, 2026)" /></div>
  </>), credit: "Video: NASA Ames Research Center (public domain)" }),
  B(w(126), w(131), { id: "anywhere", enter: "grow", cap: false, draw: (f, len) => (<>
    <Clip k="a_rows" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <SideShade side="bottom" k={0.6} from={700} />
    <Phrase f={f} align="left" x={72} y={1260} lines={[
      { words: [{ t: "The", at: 0 }, { t: "shares", at: w(127) - w(126) }, { t: "didn't", at: w(128) - w(126) }, { t: "go", at: w(129) - w(126) }], size: 64, w: 700 },
      { t: "ANYWHERE.", at: w(130) - w(126), font: "shout", size: 200, color: C.marker }]} />
  </>), credit: cr("a_rows") }),
  B(w(131), w(134), { id: "price", enter: "slide", dir: -1, cap: false, hit: w(132) - w(131), draw: (f, len) => (<>
    <Clip k="rf_hands" f={f} len={len} grade="cool" push={[1.04, 1.1]} focus={[50, 50]} />
    <Scrim k={0.36} />
    <Build words={[{ t: "Their", at: 0 }, { t: "PRICE", at: w(132) - w(131), font: "shout", s: 3, color: C.white }, { t: "did.", at: w(133) - w(131), font: "accent", s: 1.6, color: C.hot }]} f={f} size={70} y={760} gap={0.18} />
    {f >= w(132) - w(131) && <NumberCard value={152.55} from={204.64} roll={16} fmt={(n) => n.toFixed(2)} f={f - (w(132) - w(131))} prefix="$" size={160} y={1180} sub="PER SHARE, OCT 30 → NOV 30" subSize={36} subColor={C.hot} />}
  </>), credit: cr("rf_hands") }),
  // ── THE LIST + THE QUESTION ──
  B(w(134), w(139), { id: "fell", enter: "grow", draw: (f, len) => <Clip k="sh_g" f={f} len={len} grade="cool" push={[1.02, 1.07]} focus={[50, 26]} />, credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  B(w(139), w(146), { id: "top10", enter: "slide", dir: -1, cap: false, draw: (f, len) => (<>
    <Clip k="n_flow" start={60} f={f} len={len} grade="none" push={[1.2, 1.28]} focus={[60, 50]} />
    <div style={{ position: "absolute", inset: 0, background: "rgba(0,17,42,0.3)" }} />
    <RankPanel f={f} y={980} lineAt={w(140) - w(139)} litAt={w(145) - w(139)} photo={src(M.p_portrait)} />
  </>), credit: `${cr("p_portrait")}; Video: NASA Ames Research Center (public domain)` }),
  B(w(146), w(151), { id: "still", enter: "slide", dir: 1, draw: (f, len) => <Photo k="p_gesture2" f={f} len={len} focus={[42, 35]} />, credit: cr("p_gesture2") }),
  B(w(151), w(156), { id: "133b", enter: "slide", dir: -1, cap: false, hit: 0, draw: (f, len) => (<>
    <Clip k="sh_b" f={f} len={len} grade="cool" push={[1.02, 1.07]} focus={[53, 26]} />
    <SideShade side="bottom" k={0.6} from={900} />
    <NumberCard value={133} from={100} roll={w(154) - w(151)} f={f} prefix="$" suffix="B" size={300} y={1260} sub="STILL" subColor={C.marker} subSize={60} />
  </>), credit: "Video: U.S. Senate Committee on Banking, Housing, and Urban Affairs (public domain)" }),
  // the question on the moody RTX bench dolly, R1 23 s layout
  B(w(156), 1680, { id: "question", enter: "grow", cap: false, draw: (f, len) => (<>
    {/* rev 6d (Timur: "the really last video … more aesthetic … right now it's like too zoomed into something black"): the WHOLE card — the clean
        studio shot as a framed 16:9 clip (R1's framed clip) over the blurred pegboard shot of the same card; no crop into black */}
    <AbsoluteFill style={{ filter: "blur(28px) brightness(0.78)", transform: "scale(1.15)" }}><Clip k="rf_peg" f={f} len={len} grade="cool" push={[1.0, 1.04]} focus={[55, 50]} /></AbsoluteFill>
    <div style={{ position: "absolute", left: 50, width: 980, top: 1000 - 276, height: 552, overflow: "hidden", borderRadius: 14, border: "4px solid rgba(255,255,255,0.85)",
      boxShadow: "0 30px 80px rgba(0,8,24,0.55)" }}>
      <Media s={M.rf_slant} video startFrom={40} playbackRate={rate("rf_slant", 40, len)} f={f} len={len} grade="cool" push={[1.0, 1.05]} focus={[50, 50]} />
    </div>
    <Build words={[{ t: "So", at: 0 }, { t: "did", at: w(157) - w(156) }, { t: "he", at: w(158) - w(156) }, { t: "actually", at: w(159) - w(156) }, { t: "lose", at: w(160) - w(156), s: 1.5, w: 800 }]} f={f} size={70} y={560} color={C.white} maxW={900} />
    <Stamp text="anything?" f={f} at={w(161) - w(156)} y={1390} size={150} />
  </>), credit: cr("rf_slant") }),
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
SFX.push({ s: "ee_clock_clock_ticking_01", at: w(0), dur: w(15) - w(0), fade: 10, vol: 0.45 }); // rev 6: the stopwatch runs from "In" to "straight."
SFX.push({ s: "whooshsoft", at: w(73) + 2, dur: 18, fade: 6, vol: 0.28 }); // rev 6: the zoom into the lit day (16 f)
SFX.push({ s: "ee_paper_paper_tear_01", at: w(121) - 2, dur: 26, fade: 8, vol: 0.3 });

export const CLOSE_AT = 1680;
export const TOTAL = CLOSE_AT + 90;
export const Main = ({ solo }) => <Film beats={BEATS} caps={CAPS} closeAt={CLOSE_AT} total={TOTAL} voice="vo_trimmed.wav" bed="bed_theranos.mp3" bedVol={1} sfx={SFX} solo={solo} />;
