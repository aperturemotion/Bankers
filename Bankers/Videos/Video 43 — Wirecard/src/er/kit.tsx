// @ts-nocheck
// THE BANKERS EDITORIAL REEL KIT (CLAUDE.md 2026-12-03 section C–E). Every beat of a film is one of these components, keyed to word frames.
// All components take `f` = frames since the beat started (lf) and `len` = the beat's length, and draw into the 1080×1920 frame.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, interpolate, Easing, useCurrentFrame, random } from "remotion";
import { C, W, H, CAP_Y } from "./theme";
import { VOICE, SHOUT, ACCENT, SHOUT_W, SHOUT_K, shoutTrack } from "../bnx/fonts";
import { aud } from "../bnx/aud";

export const OUT = Easing.bezier(0.17, 0.84, 0.28, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ramp = (f, a, b, e = OUT) => interpolate(f, [a, b], [0, 1], { ...cl, easing: e });
export const lin = (f, a, b) => interpolate(f, [a, b], [0, 1], cl);
export const src = (s) => (/^(https?:|data:)/.test(s) ? s : aud(s)); // aud(): the embedded data in the Studio bundle, staticFile() otherwise

// ── TEXTURE ────────────────────────────────────────────────────────────────────────────────────────
/** Animated film grain: a pre-made noise tile shifted to a new random offset every frame (cheap), overlay blend. */
export const Grain = ({ amt = 0.07 }) => {
  const f = useCurrentFrame();
  const x = Math.floor(random(`gx${f}`) * 512), y = Math.floor(random(`gy${f}`) * 512);
  return (
    <AbsoluteFill style={{ backgroundImage: `url(${aud("fx/grain.png")})`, backgroundPosition: `${x}px ${y}px`, opacity: amt, mixBlendMode: "overlay", pointerEvents: "none" }} />
  );
};
export const Vignette = ({ k = 0.55, color = "0,8,24" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 62% at 50% 48%, rgba(${color},0) 55%, rgba(${color},${k}) 100%)`, pointerEvents: "none" }} />
);

// ── CARDS (the references' solid red / black / white cards → blue / navy / paper) ───────────────────────
export const Card = ({ bg = "blue", f = 0 }) => {
  const d = Math.sin(f / 40) * 3;
  const g =
    bg === "blue"
      ? `radial-gradient(ellipse 90% 70% at ${50 + d}% 42%, #1A74DA 0%, ${C.blue} 45%, ${C.blueDeep} 100%)`
      : bg === "navy"
      ? `radial-gradient(ellipse 85% 65% at ${50 + d}% 45%, ${C.navyLift} 0%, #031A3D 40%, ${C.navy} 100%)`
      : `radial-gradient(ellipse 90% 70% at ${50 + d}% 40%, #FFFFFF 0%, ${C.paper} 55%, ${C.paperEdge} 100%)`;
  return (
    <AbsoluteFill style={{ background: g }}>
      <Grain amt={bg === "white" ? 0.05 : 0.08} />
    </AbsoluteFill>
  );
};

// ── GRADES (section D: one per shot, all in the blue family) ─────────────────────────────────────────
/** SVG filter defs, mounted once by Main. */
export const GradeDefs = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {/* blue duotone: shadows navy #00112A → highlights #CFE3FB */}
      <filter id="g-duo" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.03 0.10 0.42 0.90" />
          <feFuncG type="table" tableValues="0.13 0.30 0.66 0.95" />
          <feFuncB type="table" tableValues="0.27 0.56 0.92 1.00" />
        </feComponentTransfer>
      </filter>
      {/* deep duotone (darker, more contrast) */}
      <filter id="g-duo2" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.00 0.00 0.05 0.45 1.0" />
          <feFuncG type="table" tableValues="0.03 0.08 0.30 0.70 1.0" />
          <feFuncB type="table" tableValues="0.10 0.25 0.70 0.95 1.0" />
        </feComponentTransfer>
      </filter>
      {/* blue thermal / inverted (R1 52 s, R4's treated beats) */}
      <filter id="g-thermal" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="-0.30 -0.59 -0.11 0 1  -0.30 -0.59 -0.11 0 1  -0.30 -0.59 -0.11 0 1  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.00 0.10 0.70 0.95" />
          <feFuncG type="table" tableValues="0.05 0.35 0.88 1.00" />
          <feFuncB type="table" tableValues="0.20 0.75 0.98 1.00" />
        </feComponentTransfer>
      </filter>
      {/* hard threshold (R4's black-and-white hands/eye) */}
      <filter id="g-thresh" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0 0 1 1" />
          <feFuncG type="discrete" tableValues="0 0 1 1" />
          <feFuncB type="discrete" tableValues="0 0 1 1" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
);
const GRADE = {
  none: { filter: "none" },
  cool: { filter: "saturate(0.82) contrast(1.05) brightness(1.1)", tint: ["#2F74D0", "soft-light", 0.32] }, // rev 4: lighter (Timur: "too dark")
  duo: { filter: "url(#g-duo)" },
  duo2: { filter: "url(#g-duo2)" },
  bw: { filter: "grayscale(1) contrast(1.1) brightness(1.08)", tint: ["#1C5FB8", "color", 0.16] },
  bwhard: { filter: "grayscale(1) contrast(1.55) brightness(0.92)" },
  thermal: { filter: "url(#g-thermal)" },
  thresh: { filter: "url(#g-thresh)" },
  warmcool: { filter: "saturate(0.95) contrast(1.04) brightness(1.08)", tint: ["#2F74D0", "soft-light", 0.2] },
};

// ── FOOTAGE (section C: always moving, graded, cover-cropped) ─────────────────────────────────────────
/**
 * A clip or still filling a box (default the whole frame). `push` = [scale at start, scale at end]; `pan` = [x%, y%] at start → end
 * of the object-position; `focus` = object-position x%/y% for the crop. Video: `video` true, `startFrom` in frames of the source.
 */
export const Media = ({ s, video = false, startFrom = 0, f, len, grade = "cool", push = [1.04, 1.12], pan = null, focus = [50, 50], style = {}, fit = "cover", playbackRate = 1, muted = true, volume = 0 }) => {
  const g = useCurrentFrame();
  const t = lin(f, 0, Math.max(1, len));
  const sc = push[0] + (push[1] - push[0]) * t;
  const fx = pan ? pan[0][0] + (pan[1][0] - pan[0][0]) * t : focus[0];
  const fy = pan ? pan[0][1] + (pan[1][1] - pan[0][1]) * t : focus[1];
  const G = GRADE[grade] ?? GRADE.cool;
  const common = { width: "100%", height: "100%", objectFit: fit, objectPosition: `${fx}% ${fy}%`, transform: `scale(${sc})`, transformOrigin: `${fx}% ${fy}%`, filter: G.filter };
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: C.navy, ...style }}>
      {video ? (
        // OffthreadVideo reads the time of its nearest Sequence; the beats are not Sequences, so the clip is put on one that starts on
        // the frame this shot starts (g − f). Without it every clip played at the film's absolute time — past its end, i.e. frozen.
        <Sequence from={g - f} layout="none">
          <OffthreadVideo src={src(s)} startFrom={startFrom} muted={muted} volume={volume} playbackRate={playbackRate} style={common} />
        </Sequence>
      ) : (
        <Img src={src(s)} style={common} />
      )}
      {G.tint && <div style={{ position: "absolute", inset: 0, background: G.tint[0], mixBlendMode: G.tint[1], opacity: G.tint[2] }} />}
    </div>
  );
};

/** Full-frame footage beat with the film texture and an optional dark foot for the caption. */
export const Footage = (p) => (
  <AbsoluteFill>
    <Media {...p} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 760, background: "linear-gradient(180deg, rgba(0,10,30,0) 0%, rgba(0,10,30,0.4) 100%)" }} />
    <Vignette k={0.32} />
    <Grain amt={0.07} />
  </AbsoluteFill>
);

// ── TYPE ──────────────────────────────────────────────────────────────────────────────────────────────
/** A word that pops in on its frame: 3 f, scale 1.18 → 1, opacity 0 → 1. */
const pop = (f, at, d = 3) => {
  const k = ramp(f, at, at + d);
  return { opacity: f < at ? 0 : 0.25 + 0.75 * k, transform: `scale(${1.18 - 0.18 * k})` };
};

/**
 * SENTENCE BUILD (R1/R2/R4): the line's words appear one by one on their frames, centred, spaced. Each word: {t, at, s (size multiplier),
 * font ("voice"|"shout"|"accent"), color}. `size` base px. `cursor`: a block cursor after the last shown word. `y` = the block's centre.
 */
export const Build = ({ words, f, size = 52, y = 960, color = C.white, cursor = false, maxW = 900, gap = 0.32, lineH = 1.08, weight = 700, upper = false, track = -0.02 }) => {
  const shown = words.filter((w) => f >= w.at);
  const cur = shown.length;
  return (
    <div style={{ position: "absolute", left: (W - maxW) / 2, width: maxW, top: y, transform: "translateY(-50%)", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline", columnGap: `${gap}em`, rowGap: 0, fontSize: size, lineHeight: lineH }}>
      {words.map((w, i) => {
        const fam = w.font === "shout" ? SHOUT : w.font === "accent" ? ACCENT : VOICE;
        const st = pop(f, w.at);
        return (
          <span key={i} style={{ fontFamily: fam, fontWeight: w.font === "voice" || !w.font ? (w.w ?? weight) : w.font === "shout" ? SHOUT_W : 400, fontStyle: w.font === "accent" ? "italic" : "normal", fontSize: `${(w.s ?? 1) * (w.font === "shout" ? SHOUT_K : 1)}em`, letterSpacing: w.font === "shout" ? `${shoutTrack(w.track)}em` : `${w.track ?? track}em`, color: w.color ?? color, textTransform: upper || w.font === "shout" ? "uppercase" : "none", display: "inline-block", whiteSpace: "nowrap", visibility: f >= w.at ? "visible" : "hidden", ...st, transformOrigin: "50% 60%" }}>
            {w.mark ? <Marked on={ramp(f, w.at + 2, w.at + 10)}>{w.t}</Marked> : w.t}
            {cursor && i === cur - 1 && <span style={{ display: "inline-block", width: "0.42em", height: "0.9em", marginLeft: "0.12em", background: w.color ?? color, verticalAlign: "-0.08em" }} />}
          </span>
        );
      })}
    </div>
  );
};

/** The light-blue highlighter behind a phrase, wiping left → right. */
export const Marked = ({ on, children, color = C.marker }) => (
  <span style={{ position: "relative", display: "inline-block" }}>
    <span style={{ position: "absolute", left: "-0.08em", right: "-0.08em", top: "0.08em", bottom: "0.02em", background: color, transformOrigin: "0 50%", transform: `scaleX(${on})`, zIndex: 0 }} />
    <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
  </span>
);

/** SLAM WORD (R3 CRASHED, R5 IT ISN'T): one word, Anton, settles from 1.12× in 6 f and then HOLDS STILL.
 *  Rev 1 (Timur, 2026-12-04: "the 2022 caption also shakes a lot … scan the whole video for these kind of shakes"): type never scales
 *  or drifts after it has landed — a slow continuous scale on text re-rasterises it every frame and reads as a shake. */
export const Slam = ({ text, f, len, color = C.white, size = 250, y = 960, maxW = 960, track = 0.02, shadow = true }) => {
  const k = ramp(f, 0, 6);
  const sc = 1.12 - 0.12 * k;
  return (
    <div style={{ position: "absolute", left: (W - maxW) / 2, width: maxW, top: y, transform: k < 1 ? `translateY(-50%) scale(${sc})` : "translateY(-50%)", textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: size * SHOUT_K, lineHeight: 0.95, color, letterSpacing: `${shoutTrack(track)}em`, textTransform: "uppercase", opacity: k, textShadow: shadow ? "0 8px 40px rgba(0,10,40,0.35)" : "none" }}>
      {text}
    </div>
  );
};

/** TITLE WORD (was the pale "echo"). Rev 1 (Timur: "November … is not seen because it coincides with the background", "the billion is
 *  just the letters are like on each other … make it more vivid, and divide the letters", "the never caption … is not seen at all"):
 *  a solid, readable word — full opacity, letters spaced apart (+0.06em), fitted inside the frame, a dark shadow on photos — that lands
 *  in 6 f and then holds still. `op` < 1 is no longer used anywhere. */
export const Echo = ({ text, f, color = C.white, size = 520, y = 960, op = 1, font = "shout", track = 0.06, maxW = 980, shadow = true, at = 0 }) => {
  if (f < at) return null;
  const k = ramp(f, at, at + 6);
  const n = String(text).length;
  const fit = Math.min(font === "shout" ? size * SHOUT_K : size, maxW / (n * (font === "shout" ? 0.74 + shoutTrack(track) : 0.6 + track)));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: k < 1 ? `translateY(-50%) scale(${1.1 - 0.1 * k})` : "translateY(-50%)", textAlign: "center", fontFamily: font === "shout" ? SHOUT : VOICE, fontWeight: font === "shout" ? SHOUT_W : 800, fontSize: fit, letterSpacing: `${font === "shout" ? shoutTrack(track) : track}em`, lineHeight: 0.95, color, opacity: k * op, whiteSpace: "nowrap", textTransform: font === "shout" ? "uppercase" : "none", textShadow: shadow ? "0 6px 30px rgba(0,10,40,0.55), 0 2px 6px rgba(0,10,40,0.45)" : "none" }}>
      {text}
    </div>
  );
};

/** NUMBER CARD (R3 "$100 MILLION", "8 WEEKS"): the figure huge in Anton; `roll` frames to count up from `from`; `fmt` formats. */
export const NumberCard = ({ value, from = 0, roll = 0, f, prefix = "", suffix = "", fmt = (n) => Math.round(n).toLocaleString("en-US"), size = 300, y = 900, color = C.white, sub = null, subColor = null, subSize = 70 }) => {
  const k = roll > 0 ? ramp(f, 0, roll, Easing.bezier(0.2, 0.6, 0.2, 1)) : 1;
  const v = from + (value - from) * k;
  const pk = ramp(f, 0, 5);
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: `translateY(-50%) scale(${1.25 - 0.25 * pk})`, textAlign: "center", fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: size * SHOUT_K, lineHeight: 1, color, opacity: 0.2 + 0.8 * pk, fontVariantNumeric: "tabular-nums" }}>
        {prefix}
        {fmt(v)}
        {suffix}
      </div>
      {sub && (
        <div style={{ position: "absolute", left: 0, right: 0, top: y + size * SHOUT_K * 0.62, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: subSize, letterSpacing: "0.04em", color: subColor ?? color, textTransform: "uppercase", opacity: ramp(f, 3, 8) }}>
          {sub}
        </div>
      )}
    </>
  );
};

// ── FRAMES, COLLAGES, CUT-OUTS ────────────────────────────────────────────────────────────────────────
/** A framed clip/photo (R3 "Three [clip] rockets", R4's framed interview): border, shadow, a punch-in on entry and a slow push inside. */
export const Framed = ({ s, video = false, startFrom = 0, rate = 1, f, len, x = 540, y = 900, w = 900, h = 506, border = 8, bc = C.white, grade = "cool", push = [1.02, 1.1], rot = 0, focus = [50, 50], delay = 0 }) => {
  const k = ramp(f, delay, delay + 6);
  if (f < delay) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${0.86 + 0.14 * k}) rotate(${rot}deg)`, opacity: k, boxShadow: "0 30px 70px rgba(0,8,30,0.55), 0 6px 16px rgba(0,8,30,0.4)", outline: `${border}px solid ${bc}`, background: C.navy, overflow: "hidden" }}>
      <Media s={s} video={video} startFrom={startFrom} playbackRate={rate} f={f - delay} len={len - delay} grade={grade} push={push} focus={focus} />
    </div>
  );
};

/** COLLAGE (R5 "DEMANDED HE STOP", R2 floating photos): tiles that land one by one at slight angles; `items` [{s, x, y, w, h, rot, at, grade}]. */
export const Collage = ({ items, f, len }) => (
  <>
    {items.map((it, i) => {
      if (f < it.at) return null;
      const k = ramp(f, it.at, it.at + 6);
      const dr = (i % 2 ? 1 : -1) * 6 * lin(f, it.at, len);
      return (
        <div key={i} style={{ position: "absolute", left: it.x - it.w / 2, top: it.y - it.h / 2, width: it.w, height: it.h, transform: `translate(${dr}px, ${(1 - k) * 40}px) rotate(${it.rot ?? 0}deg) scale(${1.12 - 0.12 * k})`, opacity: k, boxShadow: "0 24px 50px rgba(0,8,30,0.55)", outline: `${it.border ?? 6}px solid ${it.bc ?? C.white}`, overflow: "hidden", background: C.navy }}>
          <Media s={it.s} video={it.video} startFrom={it.startFrom ?? 0} f={f - it.at} len={len - it.at} grade={it.grade ?? "cool"} push={[1.02, 1.08]} focus={it.focus ?? [50, 50]} />
        </div>
      );
    })}
  </>
);

/** CUT-OUT (a $100 bill between two words, floating products): a transparent PNG with a soft shadow, floating. */
export const CutOut = ({ s, f, len, x = 540, y = 960, w = 700, rot = 0, at = 0, from = [0, 120], spin = 2 }) => {
  if (f < at) return null;
  const k = ramp(f, at, at + 8);
  const fl = Math.sin((f - at) / 22) * 6;
  return (
    <Img src={src(s)} style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `translate(${from[0] * (1 - k)}px, calc(-50% + ${from[1] * (1 - k) + fl}px)) rotate(${rot + spin * lin(f, at, len)}deg)`, opacity: k, filter: "drop-shadow(0 30px 40px rgba(0,8,30,0.5)) drop-shadow(0 6px 10px rgba(0,8,30,0.35))" }} />
  );
};

/** GRID OF CLIPS (R1 the CEOs): n tiles, each lands on its own frame. items [{s, video, at, grade}]; cols/rows. */
export const Grid = ({ items, f, len, cols = 2, rows = 3, top = 260, bottom = 1660, gapPx = 10 }) => {
  const cw = (W - gapPx * (cols + 1)) / cols, ch = (bottom - top - gapPx * (rows - 1)) / rows;
  return (
    <>
      {items.map((it, i) => {
        if (f < it.at) return null;
        const c = i % cols, r = Math.floor(i / cols);
        const k = ramp(f, it.at, it.at + 4);
        return (
          <div key={i} style={{ position: "absolute", left: gapPx + c * (cw + gapPx), top: top + r * (ch + gapPx), width: cw, height: ch, overflow: "hidden", opacity: k, transform: `scale(${1.06 - 0.06 * k})` }}>
            <Media s={it.s} video={it.video} startFrom={it.startFrom ?? 0} f={f - it.at} len={len - it.at} grade={it.grade ?? "cool"} push={[1.04, 1.1]} focus={it.focus ?? [50, 40]} />
          </div>
        );
      })}
    </>
  );
};

/** LOGO / ICON CARD (R1): a mark centred with four light-blue corner dots; `marks` swap on their frames [{s, at, w}]. */
export const LogoCard = ({ marks, f, y = 900, box = 360, dot = C.marker }) => {
  const cur = [...marks].reverse().find((m) => f >= m.at);
  const k = cur ? ramp(f, cur.at, cur.at + 4) : 0;
  const d = 12;
  return (
    <>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
        <div key={i} style={{ position: "absolute", left: 540 + sx * (box / 2 + 16) - d / 2, top: y + sy * (box / 2 + 16) - d / 2, width: d, height: d, borderRadius: d, background: dot, boxShadow: `0 0 14px ${dot}` }} />
      ))}
      {cur && <Img src={src(cur.s)} style={{ position: "absolute", left: 540 - (cur.w ?? box * 0.8) / 2, top: y, width: cur.w ?? box * 0.8, transform: `translateY(-50%) scale(${1.15 - 0.15 * k})`, opacity: k, filter: cur.filter ?? "none" }} />}
    </>
  );
};

/**
 * DOCUMENT / FILING CARD (R1 10.5 s), rev 1 (Timur, 2026-12-04: "on sec 44 the words on the paper also shake, and make this card more
 * detailed"): OUR neutral design of a real filing page (never a copy of an agency's or outlet's layout): a form header box (form no.,
 * statement title, filed date), the reporting person block, a holdings TABLE with column heads and rows, the key cell marked in light
 * blue, footnote, page number, on a warm paper stock with fibre texture, a fold crease, a lifted corner with its shadow and a binder clip.
 * It lands (6 f) and then HOLDS STILL: only the background moves. Every figure from FACTCHECK.md.
 * `form`, `title`, `filed`, `person`, `rows` [{a, b, c, mark}], `note`, `source`.
 */
export const DocCard = ({ f, len, form = "", title = "", filed = "", person = [], cols = ["", "", ""], rows = [], note = "", source = "", y = 930, w = 940, tilt = -1.6, page = "Page 1 of 2" }) => {
  const k = ramp(f, 0, 8);
  const mk = ramp(f, 8, 18);
  const ink = "#14243C";
  const rule = (h, o = 1) => <div style={{ height: h, background: ink, opacity: o }} />;
  return (
    <div style={{ position: "absolute", left: 540 - w / 2, top: y, width: w, transform: k < 1 ? `translateY(calc(-50% + ${(1 - k) * 60}px)) rotateZ(${tilt}deg) scale(${1.04 - 0.04 * k})` : `translateY(-50%) rotateZ(${tilt}deg)`, opacity: k }}>
      {/* the sheet */}
      <div style={{ position: "relative", boxSizing: "border-box", padding: "46px 50px 40px", color: ink, fontFamily: VOICE,
        background: "linear-gradient(176deg,#FFFEFA 0%, #F7F4EC 55%, #EFEBE0 100%)",
        boxShadow: "0 50px 100px rgba(0,8,30,0.6), 0 10px 24px rgba(0,8,30,0.4), inset 0 0 0 1px rgba(120,110,90,0.18)",
        clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 46px), calc(100% - 46px) 100%, 0 100%)" }}>
        {/* paper fibre + a soft horizontal fold */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${aud("fx/grain.png")})`, opacity: 0.09, mixBlendMode: "multiply" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: "52%", height: 26, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(90,80,60,0.10) 48%, rgba(255,255,255,0.5) 52%, rgba(0,0,0,0) 100%)" }} />
        {/* header: form box | title | filed */}
        <div style={{ display: "flex", alignItems: "stretch", border: `3px solid ${ink}`, marginBottom: 18 }}>
          <div style={{ width: 170, borderRight: `3px solid ${ink}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "10px 0" }}>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "0.18em" }}>FORM</div>
            <div style={{ fontFamily: SHOUT, fontWeight: SHOUT_W, fontSize: 80, lineHeight: 0.95 }}>{form}</div>
          </div>
          <div style={{ flex: 1, padding: "14px 20px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: "0.2em", color: "#44546C" }}>U.S. SECURITIES FILING</div>
            <div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.12, marginTop: 6 }}>{title}</div>
          </div>
          <div style={{ width: 190, borderLeft: `3px solid ${ink}`, padding: "12px 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "0.16em", color: "#44546C" }}>FILED</div>
            <div style={{ fontSize: 30, fontWeight: 800, marginTop: 4 }}>{filed}</div>
          </div>
        </div>
        {/* reporting person */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, border: `2px solid ${ink}`, marginBottom: 18 }}>
          {person.map(([lab, val], i) => (
            <div key={i} style={{ padding: "10px 16px", borderRight: i % 2 === 0 ? `2px solid ${ink}` : "none", borderTop: i > 1 ? `2px solid ${ink}` : "none" }}>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "0.16em", color: "#5B6A80" }}>{lab}</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 2 }}>{val}</div>
            </div>
          ))}
        </div>
        {/* holdings table */}
        <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "0.16em", marginBottom: 6 }}>TABLE I — SHARES BENEFICIALLY OWNED</div>
        {rule(3)}
        <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr 0.9fr", padding: "8px 0", fontSize: 16, fontWeight: 800, letterSpacing: "0.12em", color: "#5B6A80" }}>
          {cols.map((c, i) => <div key={i} style={{ textAlign: i === 0 ? "left" : "right", paddingRight: i === 2 ? 4 : 0 }}>{c}</div>)}
        </div>
        {rule(1, 0.6)}
        {rows.map((r, i) => (
          <div key={i}>
            <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr 0.9fr", padding: "13px 0", fontSize: 29, alignItems: "baseline" }}>
              <div style={{ fontWeight: 700 }}>{r.a}</div>
              <div style={{ textAlign: "right", fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{r.mark ? <Marked on={mk}>{r.b}</Marked> : r.b}</div>
              <div style={{ textAlign: "right", fontWeight: 600, color: "#33445E", paddingRight: 4 }}>{r.c}</div>
            </div>
            {rule(1, 0.35)}
          </div>
        ))}
        {note && <div style={{ marginTop: 14, fontSize: 21, lineHeight: 1.35, fontWeight: 600, color: "#2A3A52" }}>{note}</div>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 20 }}>
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "0.08em", color: "#6A7890", textTransform: "uppercase", maxWidth: 600 }}>{source}</div>
          <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "0.08em", color: "#6A7890", marginRight: 40 }}>{page}</div>
        </div>
      </div>
      {/* the lifted corner and its shadow */}
      <div style={{ position: "absolute", right: 0, bottom: 0, width: 46, height: 46, background: "linear-gradient(315deg, rgba(0,0,0,0) 48%, #E4DFD2 50%, #FBF9F3 100%)", filter: "drop-shadow(-4px -4px 6px rgba(0,8,30,0.28))" }} />
      {/* binder clip on the top edge */}
      <div style={{ position: "absolute", left: w / 2 - 70, top: -34, width: 140, height: 58, borderRadius: "10px 10px 6px 6px", background: "linear-gradient(180deg,#2A3548 0%, #10161F 70%, #273142 100%)", boxShadow: "0 8px 14px rgba(0,8,30,0.5), inset 0 2px 0 rgba(255,255,255,0.25)" }} />
      <div style={{ position: "absolute", left: w / 2 - 54, top: -72, width: 108, height: 46, borderRadius: "40px 40px 0 0", border: "6px solid #C9D1DC", borderBottom: "none", boxShadow: "0 -1px 0 rgba(0,0,0,0.3)" }} />
    </div>
  );
};

/** ICON TIMELINE (R3's rockets): n icons in a row, grey, those in `lit` light up on their frames; `path` an SVG path in a 100×100 box. */
export const IconRow = ({ n, f, lit = [], path, y = 1120, size = 150, gapPx = 40, on = C.white, off = "rgba(255,255,255,0.28)", fail = [] }) => {
  const tot = n * size + (n - 1) * gapPx;
  return (
    <div style={{ position: "absolute", left: 540 - tot / 2, top: y - size / 2, display: "flex", gap: gapPx }}>
      {Array.from({ length: n }, (_, i) => {
        const l = lit.find((q) => q.i === i);
        const fl = fail.find((q) => q.i === i);
        const kk = l ? ramp(f, l.at, l.at + 5) : 0;
        const kf = fl ? ramp(f, fl.at, fl.at + 4) : 0;
        const appear = ramp(f, i * 2, i * 2 + 5);
        const col = kf > 0 ? C.red : kk > 0 ? on : off;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 100 100" style={{ opacity: appear, transform: `scale(${1 + 0.15 * kk * (1 - lin(f, (l?.at ?? 0) + 5, (l?.at ?? 0) + 12))})`, filter: kk > 0 ? `drop-shadow(0 0 18px ${C.marker})` : "none" }}>
            <path d={path} fill={col} fillRule="evenodd" />
          </svg>
        );
      })}
    </div>
  );
};

// ── CAPTION + CREDIT ──────────────────────────────────────────────────────────────────────────────────
/** The small bold UPPERCASE caption over footage (R3/R5): Figtree 800, ~46 px, centred at CAP_Y, white with a soft shadow, no pill. */
export const Caption = ({ text, f, dark = false, size = 46, y = CAP_Y }) => {
  const k = ramp(f, 0, 3);
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, transform: `translateY(-50%) scale(${1.06 - 0.06 * k})`, textAlign: "center", fontFamily: VOICE, fontWeight: 800, fontSize: size, lineHeight: 1.12, letterSpacing: "0.02em", textTransform: "uppercase", color: dark ? C.ink : C.white, opacity: k, textShadow: dark ? "none" : "0 2px 10px rgba(0,8,30,0.85), 0 0 3px rgba(0,8,30,0.6)" }}>
      {text}
    </div>
  );
};
/** Credit for a sourced photo/clip: small grey type, bottom-left, above the watermark band. */
export const Credit = ({ text, dark = false }) =>
  text ? (
    <div style={{ position: "absolute", left: 44, bottom: 250, maxWidth: 640, fontFamily: VOICE, fontWeight: 600, fontSize: 19, letterSpacing: "0.02em", color: dark ? C.creditOnLight : C.credit, textShadow: dark ? "none" : "0 1px 4px rgba(0,8,30,0.8)" }}>
      {text}
    </div>
  ) : null;

// ── ACCENTS / TRANSITIONS (section E) ─────────────────────────────────────────────────────────────────
/** A 1–2 f flash frame (white or light blue) on a cut. */
export const Flash = ({ f, color = "#FFFFFF", d = 2 }) => (f < d ? <AbsoluteFill style={{ background: color, opacity: f === 0 ? 0.85 : 0.35 }} /> : null);
/** Glitch on the first frames of a beat: horizontal slice displacement + a light-blue/navy channel ghost. Wraps the beat's picture. */
export const GlitchWrap = ({ f, d = 4, children }) => {
  if (f >= d) return <>{children}</>;
  const r = (s) => random(`gl${s}${f}`);
  const bands = Array.from({ length: 6 }, (_, i) => ({ top: Math.floor(r(`t${i}`) * 1800), h: 30 + Math.floor(r(`h${i}`) * 140), dx: (r(`x${i}`) - 0.5) * 160 }));
  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={{ transform: `translateX(${(r("g") - 0.5) * 24}px)`, mixBlendMode: "screen", opacity: 0.5, filter: "url(#g-duo)" }}>{children}</AbsoluteFill>
      {bands.map((b, i) => (
        <AbsoluteFill key={i} style={{ clipPath: `inset(${b.top}px 0 ${Math.max(0, H - b.top - b.h)}px 0)`, transform: `translateX(${b.dx}px)` }}>
          {children}
        </AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};
