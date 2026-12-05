// @ts-nocheck
// V42 REV 11 (Timur, 2026-12-05; CLAUDE.md editorial I.12): "copy the style exactly … mostly only really text and real assets on the
// screen … good transitions … Any flashes, any camera flashes, any white noise … copy that to a T … the fonts … the inverted effects";
// then "artistic vision … find different images that are related to the image … Different blurs, different motion effects … fast-paced".
// The engine: ONE picture track of contiguous SHOTS (real clips / real photos / art, or a flat card), a TYPE track that holds still while
// the pictures change under it, and an FX track of word-synced reference effects (negative frames and strobes, camera flash, black frame,
// TV noise, white-frame-with-black-box grow, screened film-burn/light-leak overlays). No drawn graphics of any kind.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, useCurrentFrame, delayRender, continueRender, random, interpolate, Easing } from "remotion";
import { aud } from "../bnx/aud";
// ★ REV 13 (feedback note 4: "Use the brand's fonts throughout. The current fonts aren't ours."): the Bankers faces from STYLE.md —
//   Figtree for every caption, sentence and name (SANS below), Anton for figures and slam words (SLAM). Inter Tight is retired.
import { FONTS_READY, SANS, SLAM } from "../bnx/fonts"; // ★ REV 14 (Timur: "Use interbold for the font for like Jensen Huang at 222 frames"): Inter Tight Bold again for every sentence, caption and name; Anton stays on the figures
/** Figtree runs wider than Inter Tight: tracking never tighter than −0.02em, so no letters touch. */
const tk = (t) => Math.max(t ?? 0, -0.04); // rev 14: Inter Tight Bold set tight as in v10, letters still apart
import { BrandClose, Watermark } from "../bnx/close";
import { SfxLayer } from "../bnx/SfxLayer";
import { GradeDefs, Grain } from "./kit";
import { M, NF } from "./media";

export const K = {
  blue: "#005DC8", // Bankers blue — the main colour
  light: "#7FB4F2", // lighter blue
  pale: "#B3CEEF",
  navy: "#001A3D", // darker blue
  deep: "#0A2A5C",
  red: "#E0302B", // loss words (the references' red)
  ink: "#04101F",
  white: "#FFFFFF",
  paper: "#F4F6F8",
};
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const OUT = Easing.bezier(0.17, 0.84, 0.28, 1);
const ease = (f, a, b) => interpolate(f, [a, b], [0, 1], { ...cl, easing: OUT });
const src = (s) => aud(s);

// ── LOOKS (per shot): the references' treatments, kept in the blue family + red ──────────────────────────
export const Defs11 = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {/* Bankers-blue duotone: navy shadows → Bankers blue mids → pale-blue highlights */}
      <filter id="r-blue" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.00 0.00 0.25 0.85 1.00" />
          <feFuncG type="table" tableValues="0.06 0.22 0.52 0.86 1.00" />
          <feFuncB type="table" tableValues="0.16 0.55 0.86 0.98 1.00" />
        </feComponentTransfer>
      </filter>
      {/* rev 13 cool: 55 % of the real colour + 45 % of its luminance tinted Bankers-blue — never a hue rotation */}
      <filter id="r-cool" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.6505 0.1991 0.0371 0 0  0.1215 0.7889 0.0446 0 0  0.1553 0.3054 0.6069 0 0.03  0 0 0 1 0" />
      </filter>
      {/* negative cyan (R3's one inverted frame before GONE) */}
      <filter id="r-cyan" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="-0.30 -0.59 -0.11 0 1  -0.30 -0.59 -0.11 0 1  -0.30 -0.59 -0.11 0 1  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.00 0.05 0.45 0.90" />
          <feFuncG type="table" tableValues="0.04 0.45 0.90 1.00" />
          <feFuncB type="table" tableValues="0.10 0.70 0.98 1.00" />
        </feComponentTransfer>
      </filter>
      {/* red duotone (loss beats) */}
      <filter id="r-red" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.02 0.55 0.88 1.00" />
          <feFuncG type="table" tableValues="0.01 0.05 0.25 0.92" />
          <feFuncB type="table" tableValues="0.03 0.06 0.22 0.90" />
        </feComponentTransfer>
      </filter>
      {/* threshold B/W and its negative (R4 f1293–1316, the hands around the eye) */}
      <filter id="r-thr" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0 0 0 1 1" />
          <feFuncG type="discrete" tableValues="0 0 0 1 1" />
          <feFuncB type="discrete" tableValues="0 0 0 1 1" />
        </feComponentTransfer>
      </filter>
      {/* threshold with blue shadows (a blue print) */}
      <filter id="r-thrblue" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0 0 0 1 1" />
          <feFuncG type="discrete" tableValues="0.36 0.36 0.36 1 1" />
          <feFuncB type="discrete" tableValues="0.78 0.78 0.78 1 1" />
        </feComponentTransfer>
      </filter>
      {/* directional motion blurs for whips (3 strengths) */}
      <filter id="r-hb1" x="-10%" width="120%"><feGaussianBlur stdDeviation="40 0" /></filter>
      <filter id="r-hb2" x="-10%" width="120%"><feGaussianBlur stdDeviation="20 0" /></filter>
      <filter id="r-hb3" x="-10%" width="120%"><feGaussianBlur stdDeviation="8 0" /></filter>
      <filter id="r-vb1" y="-10%" height="120%"><feGaussianBlur stdDeviation="0 44" /></filter>
      <filter id="r-vb2" y="-10%" height="120%"><feGaussianBlur stdDeviation="0 18" /></filter>
    </defs>
  </svg>
);
const LOOK = {
  none: "none",
  clean: "saturate(1.04) contrast(1.06)",
  cool: "url(#r-cool) contrast(1.05) brightness(1.03)", // rev 13: a blue tint over the real colours — no hue flip (it read as an invert on faces)
  hot: "url(#r-red) brightness(1.7) contrast(1.15)", // the slam word's footage fill (R3 GONE: red letters, the clip inside)
  blue: "url(#r-blue)",
  bluedeep: "url(#r-blue) brightness(0.5) contrast(1.15)", // rev 13: the blue print, darker, so white type over a pale picture reads
  cyan: "url(#r-cyan)",
  red: "url(#r-red)",
  thr: "url(#r-thr)",
  thrneg: "url(#r-thr) invert(1)",
  thrblue: "url(#r-thrblue)",
  bw: "grayscale(1) contrast(1.35) brightness(1.02)",
  neg: "invert(1)",
  negblue: "invert(1) url(#r-blue)",
  soft: "blur(5px) brightness(1.15) saturate(0.9)",
  glow: "brightness(1.15) contrast(1.1) saturate(1.1)",
};

// ── A PICTURE (clip or still), cover-cropped, always moving ─────────────────────────────────────────
/** A clip never runs out: if the shot is longer than what is left of the clip, it plays a little slower. */
const rate = (k, start, len) => (NF[k] ? Math.min(1, (NF[k] - start - 2) / (len + 4)) : 1);
export const Pic = ({ k, start = 0, f, len, look = "cool", push = [1.03, 1.1], focus = [50, 50], pan = null, fit = "cover", rot = 0 }) => {
  const g = useCurrentFrame();
  const s = M[k];
  if (!s) throw new Error("r11: unknown media key " + k);
  const video = s.endsWith(".mp4");
  const t = Math.min(1, Math.max(0, f / Math.max(1, len)));
  const sc = push[0] + (push[1] - push[0]) * t;
  const fx = pan ? pan[0][0] + (pan[1][0] - pan[0][0]) * t : focus[0];
  const fy = pan ? pan[0][1] + (pan[1][1] - pan[0][1]) * t : focus[1];
  const st = { width: "100%", height: "100%", objectFit: fit, objectPosition: `${fx}% ${fy}%`, transform: `scale(${sc}) rotate(${rot}deg)`, transformOrigin: `${fx}% ${fy}%` };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ filter: LOOK[look] ?? look }}>
        {video ? (
          <Sequence from={g - f} layout="none">
            <OffthreadVideo src={src(s)} startFrom={start} muted playbackRate={rate(k, start, len)} style={st} />
          </Sequence>
        ) : (
          <Img src={src(s)} style={st} />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** A flat card (the references' red / black / white cards → Bankers blue, the darker and lighter blues, white, red). */
const CARD = { blue: K.blue, navy: K.navy, deep: K.deep, light: K.light, white: K.paper, red: K.red, black: "#020407" };
export const isLightCard = (c) => c === "white" || c === "light";

// ── THE SHOT VIEW (entrances) ──────────────────────────────────────────────────────────────────────
//  cut   — the references' default: a hard cut on the word.
//  grow  — R1/R5: frame 0 = a WHITE frame with a BLACK box in the middle; then the shot grows out of the box (10 f, eased).
//  punch — a scale punch 1.18 → 1 over 5 f with a blur on the first two frames (the "zoom" cut).
//  whip  — slides in 240 px with a horizontal motion blur (3 f).
//  drop  — slides down with a vertical motion blur (3 f).
//  blur  — arrives out of focus and snaps sharp over 6 f (the "different blurs").
export const GROW_F = 28;
export const FADE_F = 20; // rev 14b: 20 f, smoothstep-eased (was 14 f linear); rev 14: "the transitions should also be smoother, not so choppy" — every picture change is a 14-f cross-fade
const ShotView = ({ s, f }) => {
  const lf = f - s.from, len = s.to - s.from;
  const e = s.enter ?? "cut";
  const body = s.card ? (
    <AbsoluteFill style={{ background: CARD[s.card] ?? s.card }}>{s.k && s.inset ? null : null}</AbsoluteFill>
  ) : (
    <AbsoluteFill>
      <Pic k={s.k} start={s.start ?? 0} f={lf} len={len} look={s.look} push={s.push} focus={s.focus} pan={s.pan} rot={s.rot} fit={s.fit ?? "cover"} />
      {s.dim ? <AbsoluteFill style={{ background: `rgba(0,10,28,${s.dim})` }} /> : null}
    </AbsoluteFill>
  );
  let wrap = {};
  if (e === "punch" && lf < 5) {
    const k = ease(lf, 0, 5);
    wrap = { transform: `scale(${1.18 - 0.18 * k})`, filter: lf === 0 ? "blur(6px)" : lf === 1 ? "blur(2.5px)" : undefined };
  }
  // rev 13 (feedback note 2: "No sliding black wipes anywhere"): whip and drop are gone — the Film runner cross-fades them (FADE_F).
  if (e === "blur" && lf < 6) wrap = { filter: `blur(${(6 - lf) * 3.2}px)`, transform: `scale(${1.06 - 0.01 * lf})` }; // no brightness kick
  // rev 13 (feedback note 3: the grow at ~196 "too fast and choppy … a slower, smooth move"): the picture is there from its first frame as
  // a framed print on white (no black box, no negative frame) and grows to full frame over GROW_F frames on an ease-in-out curve.
  if (e === "grow" && lf < GROW_F) {
    const k = interpolate(lf, [0, GROW_F], [0, 1], { ...cl, easing: Easing.bezier(0.45, 0, 0.25, 1) });
    const sc = 0.52 + 0.48 * k;
    return (
      <AbsoluteFill style={{ background: K.paper }}>
        <AbsoluteFill style={{ transform: `scale(${sc})`, overflow: "hidden", boxShadow: k < 0.98 ? "0 24px 60px rgba(0,10,30,0.28)" : undefined }}>{body}</AbsoluteFill>
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={wrap}>{body}</AbsoluteFill>;
};

// ── TYPE (Inter Tight + Anton, as the references) ─────────────────────────────────────────────────
const shadowDark = "0 0 2px rgba(0,0,0,0.9), 0 2px 16px rgba(0,0,0,0.75), 0 0 42px rgba(0,8,24,0.55)"; // rev 12: readable on any picture (white clock faces, pale eyes)
const glowW = "0 0 3px rgba(0,8,24,0.55), 0 2px 18px rgba(0,8,24,0.6), 0 0 26px rgba(255,255,255,0.35)"; // R1 glow + a dark halo so a white word reads on a white picture
/** R3/R5 caption: small bold UPPERCASE grotesk, centred; changes every 1–3 words (one Cap per chunk). */
// rev 14b (Timur: "Change the captions … instead of being all caps, just to lowercase"): captions are lowercase Inter Tight Bold, a size up
export const Cap = ({ text, y = 1270, size = 50, color = K.white, shadow = true, track = -0.01 }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: Math.round(size * 1.12), lineHeight: 1.12, letterSpacing: `${tk(track)}em`, color, textShadow: shadow ? shadowDark : "none" }}>{String(text).toLowerCase()}</div>
);
/** R1: lowercase words of one sentence spread across the frame, each landing on its own word frame, soft glow; still once landed. */
export const Spread = ({ words, lf, size = 74, color = K.white, glow = true, weight = 500 }) => (
  <>
    {words.map(([t, at, x, y, sz], i) =>
      lf >= at ? (
        <div key={i} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", whiteSpace: "nowrap", fontFamily: SANS, fontWeight: weight, fontSize: sz ?? size, letterSpacing: "-0.02em", color, textShadow: glow ? glowW : "none" }}>{t}</div>
      ) : null
    )}
  </>
);
/** R1's sentence build on ONE centred line: every word keeps its place from the start (hidden until its frame), so nothing shifts. */
export const Line = ({ words, lf, y = 960, size = 80, color = K.white, glow = true, weight = 600, track = -0.02 }) => (
  <div style={{ position: "absolute", left: 30, right: 30, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1.05, letterSpacing: `${tk(track)}em`, color, textShadow: glow ? glowW : "0 2px 14px rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}>
    {words.map(([t, at], i) => (
      <span key={i} style={{ visibility: lf >= at ? "visible" : "hidden" }}>{(i ? " " : "") + t}</span>
    ))}
  </div>
);
/** R1 big lowercase line ("it's already happened", "Distribution"). */
export const Big = ({ text, y = 960, size = 160, color = K.white, glow = false, weight = 800, track = -0.04 }) => (
  <div style={{ position: "absolute", left: 30, right: 30, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 0.98, letterSpacing: `${tk(track)}em`, color, textShadow: glow ? glowW : "none" }}>{text}</div>
);
/** R3 slam: Anton caps ("TECHNICALLY", "SHUT DOWN"). */
export const Slam = ({ text, y = 960, size = 300, color = K.white, track = 0.0, shadow = false }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SLAM, fontSize: size, lineHeight: 0.92, letterSpacing: `${track}em`, color, textTransform: "uppercase", whiteSpace: "nowrap", textShadow: shadow ? "0 10px 40px rgba(0,0,0,0.45)" : "none" }}>{text}</div>
);
/** R3 "$100 MILLION": the figure as a big tight grotesk, the unit word in caps under it. Type only, never in a box. */
/** rev 14b: a masked rise — the content slides up into place out of its own line box (overflow hidden), eased, over n frames; no opacity
 *  change, no flicker, no scale. top = the line's centre y; h = the line box height. */
export const Rise = ({ t, n = 14, top, h, children }) => {
  if (t < 0) return null;
  const k = 1 - Math.pow(1 - Math.min(1, t / n), 3);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: top - h / 2, height: h, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, transform: `translateY(${(1 - k) * 100}%)` }}>{children}</div>
    </div>
  );
};
export const Num = ({ lf, num, unit, numAt = 0, unitAt = 0, y = 900, size = 330, color = K.white, unitColor = K.white, unitSize = 104, shadow = true }) => (
  <>
    {lf >= numAt && (
      <Rise t={lf - numAt} top={y} h={size * 1.25}>
        <div style={{ position: "absolute", left: 0, right: 0, top: "50%", transform: "translateY(-50%)", textAlign: "center", fontFamily: SLAM, fontSize: size, lineHeight: 1, letterSpacing: "0.01em", color, textShadow: shadow ? "0 12px 50px rgba(0,0,0,0.45)" : "none" }}>{num}</div>
      </Rise>
    )}
    {unit && lf >= unitAt && (
      <div style={{ position: "absolute", left: 0, right: 0, top: y + size * 0.62, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: unitSize, lineHeight: 1, letterSpacing: "-0.01em", color: unitColor, textShadow: shadow ? "0 8px 30px rgba(0,0,0,0.45)" : "none" }}>{String(unit).toLowerCase()}</div>
    )}
  </>
);
/** R1 "The models ■": lowercase typing with a white block cursor (solid while typing, blinking 8 f on / 8 off after). */
export const Typed = ({ text, lf, at = 0, cpf = 1.4, y = 960, size = 92, color = K.white, cursor = K.white, weight = 600 }) => {
  if (lf < at) return null;
  const n = Math.min(text.length, Math.floor((lf - at) * cpf) + 1);
  const done = n >= text.length;
  const on = !done || Math.floor((lf - at - text.length / cpf) / 8) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, letterSpacing: "-0.02em", color, whiteSpace: "nowrap" }}>
      {text.slice(0, n)}
      <span style={{ display: "inline-block", width: size * 0.5, height: size * 0.78, marginLeft: size * 0.08, verticalAlign: "-0.08em", background: cursor, opacity: on ? 1 : 0 }} />
    </div>
  );
};
/** R3 GONE: Anton letters with a real clip playing inside them (SVG clipPath), on black; it lands on its frame and holds. */
export const ClipWord = ({ text, lf, k, start = 0, len, y = 960, size = 520, look = "glow", id = "cw", track = 0.0 }) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <defs>
        <clipPath id={id}>
          <text x={540} y={y + size * 0.36} textAnchor="middle" fontFamily={SLAM} fontSize={size} letterSpacing={`${track}em`}>{text}</text>
        </clipPath>
      </defs>
    </svg>
    <AbsoluteFill style={{ clipPath: `url(#${id})` }}>
      <Pic k={k} start={start} f={lf} len={len} look={look} push={[1.0, 1.06]} />
    </AbsoluteFill>
  </AbsoluteFill>
);
/** R1 "OpenAI is [clip] now": a real clip framed in the middle of a flat card (no border, no box around type). */
export const Inset = ({ k, start = 0, lf, len, x = 540, y = 960, w = 640, h = 400, look = "clean", push = [1.02, 1.08], focus, fit, shadow = false, blend }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, overflow: "hidden", boxShadow: shadow ? "0 20px 50px rgba(0,10,30,0.35)" : undefined, mixBlendMode: blend }}>
    <Pic k={k} start={start} f={lf} len={len} look={look} push={push} focus={focus} fit={fit ?? "cover"} />
  </div>
);

/** rev 13 (feedback note 5: the $1 / $1 million bill "looks off. Redo it with a subtle flicker as it lands so it feels polished"):
 *  a landing that flickers like a light catching — opacity 0 → .85 → .35 → 1 → .8 → 1 over 6 f — with a gentle 1.04 → 1 settle; then still. */
const FLK = [0, 0.85, 0.35, 1, 0.8, 1];
export const flick = (t) => (t < 0 ? { opacity: 0 } : t >= FLK.length ? {} : { opacity: FLK[t] });
export const settle = (t, n = 8) => (t >= n ? 1 : 1.04 - 0.04 * Easing.bezier(0.2, 0.7, 0.3, 1)(Math.max(0, t) / n));
/** R1 "$600 / [bill] / BILLION": a real cut-out photo sandwiched between two type layers. It lands IN PLACE with the flicker and a
 *  small settle (no slide, no motion blur), then holds still. k = a media key of a cut-out (PNG/WebP with alpha). */
export const CutOut = ({ k, lf, at = 0, x = 540, y = 960, w = 900, rot = -4, shadow = true }) => {
  if (lf < at) return null;
  const t = lf - at;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, transform: `translateY(-50%) rotate(${rot}deg) scale(${settle(t)})`, width: w, ...flick(t) }}>
      <Img src={src(M[k])} style={{ width: "100%", display: "block", filter: shadow ? "drop-shadow(0 18px 40px rgba(0,0,0,0.55))" : undefined }} />
    </div>
  );
};
/** R2/R5: a real photo or clip landing as a small floating print (slight tilt, soft shadow, thin white edge) on its word: 4-f pop
 *  (scale 0.82 → 1 + fade), then still while the footage behind it moves. */
export const Float = ({ k, lf, at = 0, x, y, w = 400, h = 280, rot = 0, start = 0, len = 60, look = "clean", edge = 6 }) => {
  if (lf < at) return null;
  const t = lf - at;
  const k4 = Math.min(1, t / 4);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg) scale(${0.82 + 0.18 * k4})`, opacity: k4, boxShadow: "0 16px 40px rgba(0,0,0,0.5)", border: `${edge}px solid #FFFFFF`, boxSizing: "border-box", overflow: "hidden", background: "#000" }}>
      <Pic k={k} start={start} f={t} len={len} look={look} push={[1.02, 1.08]} />
    </div>
  );
};

// ── FX (word-synced reference effects) ─────────────────────────────────────────────────────────────
//  inv     negative frames for d f (R1 19.0 s, R5 f36)
//  strobe  normal/negative alternating every frame for d f (R4 f276–282, R5 f75–98)
//  flash   a camera flash: white bloom 0.92 → 0.4 → picture overexposed (d = 2–3)
//  black   black frames (R3 before "GONE")
//  noise   TV noise frames (R4 35.8 s), grey static, seeded per frame
//  ovl     a real overlay clip (film burn / light leak / flash burst) screened over the picture
//  shake   a hard 2-frame jolt
const Noise = ({ f, op = 1 }) => (
  <AbsoluteFill style={{ opacity: op }}>
    <svg width={1080} height={1920}>
      <filter id={`nz${f}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed={(f * 7919) % 997} stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1" />
        <feComponentTransfer>
          <feFuncR type="linear" slope="2.6" intercept="-0.75" />
          <feFuncG type="linear" slope="2.6" intercept="-0.75" />
          <feFuncB type="linear" slope="2.6" intercept="-0.72" />
        </feComponentTransfer>
      </filter>
      <rect width="1080" height="1920" filter={`url(#nz${f})`} />
    </svg>
  </AbsoluteFill>
);
export const fxState = (fx, f) => {
  let inv = false, pinv = false, bright = 1, over = [], shake = null;
  for (const e of fx) {
    const lf = f - e.at;
    if (lf < 0 || lf >= (e.d ?? 1)) continue;
    if (e.kind === "inv") inv = !inv;
    if (e.kind === "strobe" && lf % 2 === (e.odd ? 1 : 0)) inv = !inv;
    if (e.kind === "pinv") pinv = !pinv; // rev 12: the picture goes negative, the type keeps its colour (no teal FELL / cream DID.)
    if (e.kind === "pstrobe" && lf % 2 === (e.odd ? 1 : 0)) pinv = !pinv;
    if (e.kind === "flash") {
      bright = Math.max(bright, [2.2, 1.6, 1.25][lf] ?? 1);
      over.push(<AbsoluteFill key={`fl${e.at}`} style={{ background: "#FFFFFF", opacity: [0.92, 0.42, 0.15][lf] ?? 0 }} />);
    }
    if (e.kind === "black") over.push(<AbsoluteFill key={`bk${e.at}`} style={{ background: "#000" }} />);
    if (e.kind === "noise") over.push(<Noise key={`nz${e.at}`} f={f} op={e.op ?? 1} />);
    if (e.kind === "ovl")
      over.push(
        <AbsoluteFill key={`ov${e.at}`} style={{ mixBlendMode: "screen", opacity: e.op ?? 0.9 }}>
          <Pic k={e.k} start={e.start ?? 0} f={lf} len={e.d} look={e.look ?? "none"} push={[1, 1]} />
        </AbsoluteFill>
      );
    // rev 14b (Timur: "when it says lost, these screen shakes … Make sure that never happens again"): the shake effect is REMOVED from the engine
  }
  return { inv, pinv, bright, over, shake };
};

// ── THE RUNNER ─────────────────────────────────────────────────────────────────────────────────────
/** shots: [{ from, to, k | card, start, look, push, focus, enter }] contiguous; texts: [{ from, to, draw: (lf) => JSX }];
 *  fx: [{ at, kind, d }]. The Bankers watermark rides on every frame (black over white/light cards), the BANKER$ close at closeAt. */
// rev 14: every text layout fades in over TXT_IN frames and out over its last TXT_OUT (never a pop or a hard swap); a layout that hands its
// words on to the next one (t.carry) does not fade out. Smoothstep ease.
const TXT_IN = 7, TXT_OUT = 6;
const sm = (x) => x * x * (3 - 2 * x);
// ★ rev 14b (Timur: "never do a fade in animation"): text never fades. A layout arrives with a short eased rise (no opacity change);
// the figures and the hook's words use Rise (a masked rise: the word slides up out of its own line) — see below.
const RISE_F = 12;
const easeOut = (x) => 1 - Math.pow(1 - x, 3);
const textRise = (t, f) => (t.noIn ? 0 : 22 * (1 - easeOut(Math.min(1, Math.max(0, (f - t.from) / RISE_F)))));
export const Film11 = ({ shots, texts, fx, closeAt, total, voice, bed, bedVol = 1, sfx = [], solo }) => {
  const f = useCurrentFrame();
  const [h] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    FONTS_READY.then(() => continueRender(h));
  }, []);
  const audio = solo !== "picture" && (
    <>
      {voice && <AudioTrack s={voice} />}
      {bed && <AudioTrack s={bed} vol={bedVol} />}
      {sfx.length > 0 && <SfxLayer cues={sfx} total={total} />}
    </>
  );
  if (solo === "audio") return <>{audio}</>;
  const si = shots.findIndex((s) => f >= s.from && f < s.to);
  const shot = shots[si];
  const prev = si > 0 ? shots[si - 1] : null;
  const fading = shot && prev && ["fade", "whip", "drop"].includes(shot.enter) && f - shot.from < FADE_F;
  const st = fxState(fx, f);
  const lightNow = shot && shot.card && isLightCard(shot.card) && !st.inv && !st.pinv;
  const closeK = f >= closeAt ? Math.min(1, (f - closeAt + 1) / 10) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <GradeDefs />
      <Defs11 />
      <AbsoluteFill style={{ filter: [st.inv ? "invert(1)" : "", st.bright !== 1 ? `brightness(${st.bright})` : ""].join(" ").trim() || undefined }}>
        {fading && <ShotView s={prev} f={f} />}
        {shot && (
          <AbsoluteFill style={{ filter: st.pinv ? "invert(1)" : undefined, opacity: fading ? sm(interpolate(f - shot.from + 1, [0, FADE_F], [0, 1], cl)) : 1 }}>
            <ShotView s={{ ...shot, enter: fading ? "cut" : shot.enter }} f={f} />
          </AbsoluteFill>
        )}
        {shot && !shot.card && <Grain amt={0.07} />}
        {texts.filter((t) => f >= t.from && f < t.to).map((t, i) => (
          <AbsoluteFill key={`${t.from}-${i}`} style={{ transform: `translateY(${textRise(t, f)}px)` }}>{t.draw(f - t.from)}</AbsoluteFill>
        ))}
        {st.over}
      </AbsoluteFill>
      {f >= closeAt && (
        <AbsoluteFill style={{ opacity: closeK, background: K.navy }}>
          <BrandClose at={closeAt + 6} y={960} />
        </AbsoluteFill>
      )}
      <Watermark lit={lightNow ? 1 : 0} outAt={closeAt + 4} />
      {audio}
    </AbsoluteFill>
  );
};
import { Audio } from "remotion";
const AudioTrack = ({ s, vol = 1 }) => <Audio src={aud(s)} volume={vol} />;
