// @ts-nocheck
// V42 REV 18 (Timur, 2026-12-06; CLAUDE.md editorial I.22): "scrutinize the animations … categorize all the different types of animations
// separately, save their rules … the font … how the text comes in … It needs to look exactly like in the reference videos, but about bankers.
// All the animations, they should be perfected." Every animation below is one of the types catalogued frame by frame in
// Bankers/Resources/style-editorial-reel/catalogue/ (R1.md … R5.md, RULES.md); each one names the reel and frames it copies.
// (Rev 11–17 engine: scratchpad/r11_rev17b.tsx.)
// The engine: ONE picture track of contiguous SHOTS (real clips / photos / art, or a flat card), a TYPE track that holds still while the
// pictures cut under it, and an FX track of word-synced reference effects (negatives, strobes, negative blocks, local negative boxes, flat
// white flash frames, black gaps). Graphics step on twos and threes; footage plays at its own rate.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, useCurrentFrame, delayRender, continueRender, random, interpolate, Easing, Audio } from "remotion";
import { aud } from "../bnx/aud";
import { FONTS_READY, SANS, GOTHIC } from "../bnx/fonts";
import { BrandClose, Watermark } from "../bnx/close";
import { SfxLayer } from "../bnx/SfxLayer";
import { GradeDefs } from "./kit";
import { M, NF } from "./media";
import { MS } from "./msize";

export const K = {
  blue: "#005DC8", // Bankers blue — the references' red accent becomes this
  light: "#7FB4F2", // lighter blue
  pale: "#B3CEEF",
  navy: "#001A3D", // darker blue
  deep: "#0A2A5C",
  red: "#E0302B", // loss words only
  ink: "#030303", // R1 ink on paper
  white: "#FFFFFF",
  paper: "#FAFAFA", // R1/R5 paper
};
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const OUT = Easing.bezier(0.17, 0.84, 0.28, 1);
const easeOut = (t) => OUT(Math.min(1, Math.max(0, t)));
const expOut = (lf, tau) => 1 - Math.exp(-Math.max(0, lf) / tau); // R3 red card / R1 sandwich settle
const sCurve = (t) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };
const src = (s) => aud(s);

/** ON TWOS AND THREES (R1 f3–50 / f1167–1212, R2 f384–411, R4 f355–385, checked by hand: ".=.=.==", ≈12.9 unique images a second).
 *  Every graphic move reads its local frame through this; footage plays at its own rate. */
export const on2s = (lf) => (lf <= 0 ? lf : Math.floor(lf / 7) * 7 + [0, 0, 2, 2, 4, 4, 4][Math.floor(lf) % 7]);

// ── LOOKS (per shot). Footage keeps its own colour (R3/R5: no house grade); the treatments are section accents (R1's red-ASCII duotone
//    → the Bankers-blue duotone, R1's B/W luxury montage → bw) and per-link treatments inside art montages (R4 29.5–33 s). ────────────────
export const Defs11 = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      <filter id="r-blue" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.00 0.00 0.25 0.85 1.00" />
          <feFuncG type="table" tableValues="0.06 0.22 0.52 0.86 1.00" />
          <feFuncB type="table" tableValues="0.16 0.55 0.86 0.98 1.00" />
        </feComponentTransfer>
      </filter>
      <filter id="r-cyan" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="-0.30 -0.59 -0.11 0 1  -0.30 -0.59 -0.11 0 1  -0.30 -0.59 -0.11 0 1  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.00 0.05 0.45 0.90" />
          <feFuncG type="table" tableValues="0.04 0.45 0.90 1.00" />
          <feFuncB type="table" tableValues="0.10 0.70 0.98 1.00" />
        </feComponentTransfer>
      </filter>
      <filter id="r-red" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.02 0.55 0.88 1.00" />
          <feFuncG type="table" tableValues="0.01 0.05 0.25 0.92" />
          <feFuncB type="table" tableValues="0.03 0.06 0.22 0.90" />
        </feComponentTransfer>
      </filter>
      <filter id="r-thr" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0 0 0 1 1" />
          <feFuncG type="discrete" tableValues="0 0 0 1 1" />
          <feFuncB type="discrete" tableValues="0 0 0 1 1" />
        </feComponentTransfer>
      </filter>
      <filter id="r-thrblue" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0.30 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0 0 0 1 1" />
          <feFuncG type="discrete" tableValues="0.36 0.36 0.36 1 1" />
          <feFuncB type="discrete" tableValues="0.78 0.78 0.78 1 1" />
        </feComponentTransfer>
      </filter>
      {/* R5 halftone-ish screen is not used; R1's motion blur on the logo burst: */}
      <filter id="r-hb1" x="-10%" width="120%"><feGaussianBlur stdDeviation="26 0" /></filter>
    </defs>
  </svg>
);
export const LOOK = {
  none: "none",
  clean: "contrast(1.04)", // the footage's own colour (R3/R5)
  cool: "contrast(1.04)", // rev 18: the blanket blue tint is gone — footage keeps its source colour
  hot: "url(#r-red) brightness(1.7) contrast(1.15)",
  blue: "url(#r-blue)", // the section accent (R1's red-ASCII duotone → Bankers blue)
  cyan: "url(#r-cyan)",
  red: "url(#r-red)",
  thr: "url(#r-thr)",
  thrneg: "url(#r-thr) invert(1)",
  thrblue: "url(#r-thrblue)",
  bw: "grayscale(1) contrast(1.25)", // R1's B/W montage
  neg: "invert(1)",
  negblue: "invert(1) url(#r-blue)",
  soft: "blur(5px) brightness(1.15) saturate(0.9)",
  glow: "brightness(1.12) contrast(1.08)",
  sepia: "sepia(0.85) contrast(1.1)", // R4 montage link
};

// ── A PICTURE (clip or still), cover-cropped ─────────────────────────────────────────────────────────
// ★ rev 18 (R3: 77 % archival with no added push; R5: ~30 of 71 shots move only by their subject): a CLIP plays with its own motion and holds
//   its framing (scale = push[0]); a STILL gets its one slow move (R1's headline cards, macro bills). `move` keeps a designed move on a clip.
const rate = (k, start, len) => (NF[k] ? Math.min(1, (NF[k] - start - 2) / (len + 4)) : 1);
// ★ REV 22 (Timur, 2026-12-06: "ensure that … in all the footage scenes and the pictures, the main subject is actually centered on the video";
//   "a graphics card is displayed horizontally … leaves the main part of it out of frame"; CLAUDE.md editorial I.26): SUBJECT FRAMING.
//   subj = the subject's box in the source [x0, y0, x1, y1] (fractions). The picture is scaled so the box fits inside maxw × maxh of the
//   frame (never larger than the cover scale × push, never above `maxs` source pixels per frame pixel — a sub-1080p clip is never blown up)
//   and placed so the box's centre lands on `sa` (default the frame centre); a picture bigger than the frame is clamped to cover it, a
//   smaller one stays wholly inside it. Where it does not cover the frame, `fill` paints behind it: "blur" = the same picture, cover-cropped,
//   blurred and darkened (R1's framed clip over its own blurred copy); "black" = black (art on black, the globe). `box` = the container size.
export const subjGeom = (k, subj, sc, p0, sa = [540, 960], maxw = 0.92, maxh = 0.8, maxs = 99, box = [1080, 1920]) => {
  const [W, H] = MS[k];
  const [x0, y0, x1, y1] = subj;
  const [BW, BH] = box;
  const bw = Math.max(1, (x1 - x0) * W), bh = Math.max(1, (y1 - y0) * H);
  const sCov = Math.max(BW / W, BH / H);
  const sFit = Math.min((maxw * BW) / bw, (maxh * BH) / bh, maxs);
  const S = Math.min(sCov * p0, sFit) * (sc / p0);
  const pw = W * S, ph = H * S;
  let left = sa[0] - ((x0 + x1) / 2) * pw, top = sa[1] - ((y0 + y1) / 2) * ph;
  left = pw >= BW ? Math.min(0, Math.max(BW - pw, left)) : Math.min(BW - pw, Math.max(0, left));
  top = ph >= BH ? Math.min(0, Math.max(BH - ph, top)) : Math.min(BH - ph, Math.max(0, top));
  const covers = pw >= BW - 0.5 && ph >= BH - 0.5;
  return { left, top, pw, ph, covers };
};
export const Pic = ({ k, start = 0, f, len, look = "clean", push: push0 = [1.03, 1.1], focus = [50, 50], pan = null, fit = "cover", rot = 0, move = false, step = false, smooth = false, subj = null, sa, fill = "blur", maxw, maxh, maxs, box = [1080, 1920] }) => {
  const g = useCurrentFrame();
  const s = M[k];
  if (!s) throw new Error("r11: unknown media key " + k);
  const video = s.endsWith(".mp4");
  // ★ rev 19 (review13 #1): a still in a FULL-RATE stretch (R3/R5) is frozen or moves ≤ 3 % over the whole shot; in a stepped stretch
  //   (R1/R2/R4) its move is posterized with the rest of the picture by the runner.
  const push = !video && !step && !smooth && Math.abs(push0[1] - push0[0]) > 0.03 ? [push0[0], push0[0] + 0.03 * Math.sign(push0[1] - push0[0])] : push0;
  const t = Math.min(1, Math.max(0, f / Math.max(1, len)));
  const moving = !video || move;
  // ★ (Timur 2026-12-09: the UBS zoom "a bit shaky") `smooth`: every frame (never on twos), eased in and out, drawn as ONE transform
  //   of a picture laid out at its start size — the layout box never re-snaps to whole pixels, so the zoom cannot jitter.
  const ts = t * t * (3 - 2 * t);
  const sc = smooth ? push[0] + (push[1] - push[0]) * ts : moving ? push[0] + (push[1] - push[0]) * (move && video ? easeOut(t * 1.6) : t) : push[0];
  const fx = pan && moving ? pan[0][0] + (pan[1][0] - pan[0][0]) * t : pan ? pan[0][0] : focus[0];
  const fy = pan && moving ? pan[0][1] + (pan[1][1] - pan[0][1]) * t : pan ? pan[0][1] : focus[1];
  if (subj && MS[k]) {
    const sa2 = sa ?? [box[0] / 2, box[1] / 2];
    const g2 = subjGeom(k, subj, smooth ? push[0] : sc, push[0], sa2, maxw, maxh, maxs, box);
    const ps = { position: "absolute", left: g2.left, top: g2.top, width: g2.pw, height: g2.ph, objectFit: "fill", boxShadow: g2.covers ? undefined : "0 0 46px rgba(0,0,0,0.55)",
      ...(smooth ? { transform: `scale(${sc / push[0]})`, transformOrigin: `${sa2[0] - g2.left}px ${sa2[1] - g2.top}px`, willChange: "transform" } : {}) };
    // the fill is drawn at a quarter size and scaled up (the blur is the same, the compositing four times cheaper)
    const fs = { width: "100%", height: "100%", objectFit: "cover" };
    const fillEl = g2.covers || fill !== "blur" ? null : (
      <div style={{ position: "absolute", left: (box[0] * 3) / 8, top: (box[1] * 3) / 8, width: box[0] / 4, height: box[1] / 4, transform: "scale(4.4)", transformOrigin: "50% 50%", filter: "blur(9px) brightness(0.5) saturate(0.85)" }}>
        {video ? (
          <Sequence from={g - f} layout="none">
            <OffthreadVideo src={src(s)} startFrom={start} muted playbackRate={rate(k, start, len)} style={fs} />
          </Sequence>
        ) : (
          <Img src={src(s)} style={fs} />
        )}
      </div>
    );
    return (
      <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
        <AbsoluteFill style={{ filter: LOOK[look] ?? look }}>
          {fillEl}
          {video ? (
            <Sequence from={g - f} layout="none">
              <OffthreadVideo src={src(s)} startFrom={start} muted playbackRate={rate(k, start, len)} style={ps} />
            </Sequence>
          ) : (
            <Img src={src(s)} style={ps} />
          )}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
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

// ── GROUNDS (the references' cards; their red card → Bankers blue) ───────────────────────────────────────────
//  white  R1/R5 paper #FAFAFA        black  R1 #030303        blue  the accent card (R3 #AD0000 / R5 #980002 → #005DC8)
//  vig    R1 0–50 sandwich: grey radial #F8F8F8 → #8F8F8F     type  R1 243–279 typing card: black with a #111 radial glow
//  logo   R5 #EBEBEB                 navy   the darker blue
const GROUND = {
  white: K.paper,
  black: "#030303",
  blue: K.blue,
  navy: K.navy,
  deep: K.deep,
  light: K.light,
  red: K.red,
  logo: "#EBEBEB",
  vig: "radial-gradient(ellipse 78% 62% at 50% 48%, #F8F8F8 0%, #DADADA 45%, #8F8F8F 100%)",
  type: "#030303", // rev 19: R1's glow hugs the LINE (drawn by BoxType), not a fixed full-frame radial
};
export const isLightCard = (c) => c === "white" || c === "light" || c === "vig" || c === "logo";

// ── THE SHOT VIEW (how a picture arrives) ─────────────────────────────────────────────────────────────────
//  cut    the grammar (R1 114, R2 104, R3 70, R4 ~95, R5 61): a hard cut on the word, nothing else.
//  punch  R1 f12/f17 + R3 f1676: the new shot arrives a step bigger (×1.14) and settles on an exponential ease-out, on twos; no blur.
//  grow   R2 384–411 / R1 399–423: the incoming clip as a centred frame on black, first frame a WHITE BOX of its size (R1/R5 A9), then the
//         picture growing ease-out 0.62 → full frame in 26 f, on twos (it reaches the frame exactly).
//  tiles  R5 f15–19: the shot split 3×3 with 3-px dark seams; each tile is a 1-f white box, then its picture (4 + 3 + 2 tiles over 4 f).
//  (whip / drop / blur entrances are not in the references' grammar — any old one plays as a cut.)
const TILE_ORDER = [[0, 0, 0], [0, 1, 0], [1, 0, 0], [2, 1, 0], [0, 2, 1], [1, 1, 1], [2, 0, 1], [1, 2, 3], [2, 2, 3]]; // [row, col, box frame]
const ShotView = ({ s, f }) => {
  const lf = f - s.from, len = s.to - s.from;
  const e = s.enter ?? "cut";
  const body = s.card ? (
    <AbsoluteFill style={{ background: GROUND[s.card] ?? s.card }} />
  ) : (
    <AbsoluteFill>
      <Pic k={s.k} start={s.start ?? 0} f={lf} len={len} look={s.look} push={s.push} focus={s.focus} pan={s.pan} rot={s.rot} fit={s.fit ?? "cover"} move={s.move} step={!!s.step} smooth={!!s.smooth} subj={s.subj} sa={s.sa} fill={s.fill} maxw={s.maxw} maxh={s.maxh} maxs={s.maxs} />
      {s.dim ? <AbsoluteFill style={{ background: `rgba(0,0,0,${s.dim})` }} /> : null}
    </AbsoluteFill>
  );
  if (e === "punch" && lf < 28) {
    const k = expOut(on2s(lf), 6);
    return <AbsoluteFill style={{ transform: `scale(${1.14 - 0.14 * k})` }}>{body}</AbsoluteFill>;
  }
  if (e === "grow" && lf < 27) {
    // ★ rev 19 (review13 #14, R2 f384–411 measured): the frame starts at 78 % on PAPER (or the outgoing card's ground), ~60 % of the move in
    //   the first 6 f (≥ 90 % W by +6 f), the full frame by +26 f, on the 2-2-3 grid; no white box, no black ground.
    const s0 = 0.78, TAU = 6.5, END = 26;
    const k = Math.min(1, (1 - Math.exp(-on2s(lf) / TAU)) / (1 - Math.exp(-END / TAU)));
    const sc = Math.min(1, s0 + (1 - s0) * k);
    return (
      <AbsoluteFill style={{ background: GROUND[s.growGround ?? "white"] }}>
        <AbsoluteFill style={{ transform: `scale(${sc})`, overflow: "hidden" }}>{body}</AbsoluteFill>
      </AbsoluteFill>
    );
  }
  if (e === "tiles") {
    const W = 360, H = 640;
    return (
      <AbsoluteFill style={{ background: "#030303" }}>
        {body}
        {TILE_ORDER.map(([r, c, b], i) =>
          lf < b ? <div key={i} style={{ position: "absolute", left: c * W, top: r * H, width: W, height: H, background: "#030303" }} /> : lf === b ? <div key={i} style={{ position: "absolute", left: c * W, top: r * H, width: W, height: H, background: K.paper }} /> : null
        )}
        {[1, 2].map((i) => (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: i * W - 2, top: 0, width: 4, height: 1920, background: "rgba(3,3,3,0.85)" }} />
            <div style={{ position: "absolute", left: 0, top: i * H - 2, width: 1080, height: 4, background: "rgba(3,3,3,0.85)" }} />
          </React.Fragment>
        ))}
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill>{body}</AbsoluteFill>;
};

// ── TYPE ────────────────────────────────────────────────────────────────────────────────────────────────
// Inter Tight (the reels' SF-Pro / Inter-Display class): sentences 500–600 sentence case at −0.06…−0.08 em (R1/R2/R4), captions 700 CAPS at
// −0.03 em (R3/R5), figures 800 with the digits touching (R1 $600, R3 $100); slam words BEBAS NEUE caps (R3 CRASHED/SHUT DOWN, R5 squeezed).
// R1/R3/R5 set type with no shadow; over footage Bankers uses R2's SOFT shadow; on cards nothing.
export const SOFT = "0 2px 14px rgba(0,0,0,0.42), 0 0 3px rgba(0,0,0,0.3)";
/** C4 — R3/R5 caption over footage: 700 caps, one line, 1–3 words, swapped whole (one Cap per phrase). */
export const Cap = ({ text, y = 1270, size = 52, color = K.white, shadow = true, track = -0.03, weight = 700 }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1.04, letterSpacing: `${track}em`, textTransform: "uppercase", whiteSpace: "nowrap", color, textShadow: shadow ? SOFT : "none" }}>{text}</div>
);
/** C2 — a PRE-LAID line (R1 200–239 / 1365–1397, R2, R4): laid out at its final width; each word switches on in its own slot on its frame,
 *  so the first word sits off-centre. enter "cut" (default) | "r4" (R4 C: one picture at 50 % then 100 % while it slides 25 px right→left,
 *  on twos). blend "difference" = R4's white type over footage / montages. */
export const Line = ({ words, lf, y = 960, size = 80, color = K.white, weight = 600, track = -0.07, shadow = false, blend, enter = "cut", gap = 0.26, align = "center", x = 540 }) => (
  <div style={{ position: "absolute", left: align === "center" ? 20 : x, right: align === "center" ? 20 : undefined, top: y, transform: "translateY(-50%)", textAlign: align, fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1.0, letterSpacing: `${track}em`, color, textShadow: shadow ? SOFT : "none", whiteSpace: "nowrap", mixBlendMode: blend }}>
    {words.map(([t, at], i) => {
      const on = lf >= at;
      const q = on2s(lf - at);
      const st = enter === "r4" && on && q < 6 ? { opacity: q < 2 ? 0.5 : 1, transform: `translateX(${25 * (1 - easeOut(q / 6))}px)` } : {};
      return (
        <span key={i} style={{ display: "inline-block", visibility: on ? "visible" : "hidden", marginLeft: i ? `${gap}em` : 0, ...st }}>{t}</span>
      );
    })}
  </div>
);
/** C3 — a RE-CENTRING build (R3 white cards f157–190, R5 1281–1331): each word snaps on and the line re-centres on that frame. */
export const Build = ({ words, lf, y = 960, size = 60, color = K.ink, weight = 700, track = 0, caps = true, shadow = false }) => (
  <div style={{ position: "absolute", left: 30, right: 30, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1.05, letterSpacing: `${track}em`, textTransform: caps ? "uppercase" : "none", color, whiteSpace: "nowrap", textShadow: shadow ? SOFT : "none" }}>
    {words.filter(([, at]) => lf >= at).map(([t]) => t).join(" ")}
  </div>
);
/** A big word or line, cut on (C1 / R1 C8 single giant word). */
export const Big = ({ text, y = 960, size = 160, color = K.white, weight = 600, track = -0.07, shadow = false, caps = false }) => (
  <div style={{ position: "absolute", left: 20, right: 20, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 0.98, letterSpacing: `${track}em`, color, textShadow: shadow ? SOFT : "none", textTransform: caps ? "uppercase" : "none", whiteSpace: "nowrap" }}>{text}</div>
);
/** R1 F12 / E3 mixed scale, stacked variant ("That" above "Reputation", "is worth" below): tiny words above, ONE huge word, tiny words
 *  below; every word cut on in its pre-laid slot. above/below: [[text, at]]; big: [text, at]. Ratio 3–6×. */
export const Stack = ({ lf, above = [], big, below = [], y = 960, size = 300, small = 64, color = K.white, weight = 800, smallWeight = 600, track = -0.065, shadow = true }) => {
  const sm = (ws, top) => (
    <div style={{ position: "absolute", left: 20, right: 20, top, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: smallWeight, fontSize: small, letterSpacing: "-0.05em", color, textShadow: shadow ? SOFT : "none", whiteSpace: "nowrap" }}>
      {ws.map(([t, at], i) => (
        <span key={i} style={{ visibility: lf >= at ? "visible" : "hidden", marginLeft: i ? "0.26em" : 0 }}>{t}</span>
      ))}
    </div>
  );
  return (
    <>
      {above.length > 0 && sm(above, y - size * 0.5 - small * 0.55)}
      {lf >= big[1] && (
        <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 0.9, letterSpacing: `${track}em`, color, textShadow: shadow ? SOFT : "none", whiteSpace: "nowrap" }}>{big[0]}</div>
      )}
      {below.length > 0 && sm(below, y + size * 0.5 + small * 0.6)}
    </>
  );
};
/** SLAM words — BEBAS NEUE caps, one word, centred (R3, R5; the reels' red → Bankers blue or white; red only for a loss word).
 *  enter: "cut" (default) | "blur" (R3 CRASHED f404–419: heavy blur clearing in ~6 f while the scale eases 1.31 → 1 over ~15 f) | "grow"
 *  (R3 SHUT DOWN f585–602: an S-curve grow ×0.48 → 1 in ~17 f, no blur) | "punch" (R5 IT f58: 1 frame at 128 %, then 100 %) | "blink"
 *  (R5 DELUSION 119–122 / TECHNICALLY 648–651: word, a blank frame, word). All on twos. squeeze = R5's narrower cut (≈0.74). */
export const Slam = ({ text, lf = 99, y = 960, size = 480, color = K.white, track = 0.0, enter = "cut", squeeze = 1, shadow = false, step = false }) => {
  // ★ rev 19 (review13 #12, R3 CRASHED f404–419 / SHUT DOWN f585–603 re-measured): R3's slams change EVERY frame (a new width each frame),
  //   and the blur is on ONE frame only; `step` puts a slam inside an R1/R2/R4 stretch back on the 2-2-3 grid.
  const q = step ? on2s(lf) : lf;
  let sc = 1, blur = 0, vis = true;
  if (enter === "blur" && lf < 16) { sc = 1.33 - 0.33 * Math.min(1, expOut(q, 4.5) / expOut(15, 4.5)); blur = lf === 0 ? 14 : 0; }
  if (enter === "grow" && lf < 19) sc = 0.47 + 0.53 * sCurve(q / 18);
  if (enter === "punch" && lf < 1) sc = 1.28;
  if (enter === "blink" && lf === 1) vis = false;
  if (!vis) return null;
  return (
    <div style={{ position: "absolute", left: -200, right: -200, top: y, transform: `translateY(-50%) scale(${sc * squeeze}, ${sc})`, filter: blur ? `blur(${blur.toFixed(1)}px)` : undefined, textAlign: "center", fontFamily: GOTHIC, fontSize: size, lineHeight: 0.9, letterSpacing: `${track}em`, color, textTransform: "uppercase", whiteSpace: "nowrap", textShadow: shadow ? SOFT : "none" }}>{text}</div>
  );
};
/** FIGURES (Inter Tight 800, digits touching). mode:
 *  "cut"     cut on (R1 C1).
 *  "flicker" R3 f1–11: the figure alternates accent/white EVERY frame for 10 f and settles in the accent; the unit word in caps about half
 *            its height, pale and slightly see-through (R3 MILLION #C8C8A5 → a pale blue-grey).
 *  "opacity" R3 212–239: the line flickers in at random opacity on twos for ~20 f, then holds.
 *  "roll"    R2 1353–1425: random digits, one value per unique image (on twos), trending up from rollAt and landing late on numAt; no comma.
 *  The unit is cut on at unitAt. */
/** ★ rev 19 (review13 #4/#13): figures are Inter Tight 500–600 at −0.02…−0.04 em, digits NOT touching (R1 $600 stem/height 0.14, R3 $100
 *  0.16, R2's counters 400–500). mode "count" = R2 f1353–1425 / f1842–1866: one value per unique image on the 2-2-3 grid, starting at 5–20 %
 *  of the target and rising in ≥ 80 % of steps (seeded, so every render is the same), landing on numAt and holding. */
const gridIdx = (q) => (q < 0 ? -1 : Math.floor(q / 7) * 3 + [0, 0, 1, 1, 2, 2, 2][Math.floor(q) % 7]);
const countVal = (num, k, n, seed) => {
  const m = num.match(/^([^0-9]*)([0-9][0-9.,]*)(.*)$/);
  if (!m) return num;
  const target = parseFloat(m[2].replace(/,/g, ""));
  const dec = (m[2].split(".")[1] ?? "").length;
  const a = 0.05 + 0.15 * random(`${seed}-start`);
  let v = a, lastUp = a;
  for (let i = 1; i <= k; i++) {
    const p = i / Math.max(1, n);
    const up = a + (0.97 - a) * Math.pow(p, 0.8);
    v = random(`${seed}-dip-${i}`) < 0.15 ? lastUp * (0.86 + 0.1 * random(`${seed}-d-${i}`)) : up * (0.97 + 0.06 * random(`${seed}-j-${i}`));
    if (v > lastUp) lastUp = v;
  }
  return m[1] + (Math.min(v, 0.99) * target).toFixed(dec) + m[3];
};
export const Fig = ({ lf, num, unit, numAt = 0, unitAt = 0, rollAt = 0, y = 820, size = 330, color = K.white, accent = K.light, unitColor = "#D2DCE8", unitSize, mode = "cut", shadow = true, unitCaps = true, weight = 600, track = -0.03, seed = "count" }) => {
  const us = unitSize ?? Math.round(size * 0.36);
  let numEl = null;
  if (mode === "count" && lf >= rollAt && lf < numAt) numEl = countVal(num, gridIdx(lf - rollAt), gridIdx(numAt - rollAt), seed);
  else if (mode === "roll" && lf >= rollAt && lf < numAt) {
    const q = on2s(lf - rollAt), n = numAt - rollAt;
    const digits = num.replace(/[^0-9]/g, "");
    const p = q / Math.max(1, n);
    let shown = "";
    let di = 0;
    for (const ch of num) {
      if (/[0-9]/.test(ch)) {
        const target = +digits[di];
        const r = Math.floor(random(`roll${q}-${di}`) * 10);
        shown += di === 0 ? String(Math.min(9, Math.max(0, Math.round(target * p + r * (1 - p) * 0.3)))) : String(r);
        di++;
      } else shown += ch;
    }
    numEl = shown;
  } else if (lf >= numAt) numEl = num;
  let col = color, op = 1;
  if (mode === "flicker" && lf >= numAt) { const t = lf - numAt; col = t < 10 ? (t % 2 === 0 ? accent : K.white) : accent; }
  if (mode === "opacity" && lf >= numAt) { const t = on2s(lf - numAt); op = t < 20 ? 0.3 + 0.7 * random(`op${t}`) : 1; }
  return (
    <>
      {numEl != null && (
        <div style={{ position: "absolute", left: -100, right: -100, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: `${track}em`, color: col, opacity: op, textShadow: shadow ? SOFT : "none", whiteSpace: "nowrap", fontVariantNumeric: mode === "roll" || mode === "count" ? "tabular-nums" : undefined }}>{numEl}</div>
      )}
      {unit && lf >= unitAt && (
        <div style={{ position: "absolute", left: 0, right: 0, top: y + size * 0.6, textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: us, lineHeight: 1, letterSpacing: "-0.04em", color: unitColor, opacity: mode === "flicker" ? 0.9 : op, textTransform: unitCaps ? "uppercase" : "none", textShadow: shadow ? SOFT : "none", whiteSpace: "nowrap" }}>{unit}</div>
      )}
    </>
  );
};
/** C5 — R1 243–279 WHITE-BLOCK TYPING on the "type" ground: the line pre-laid; before each word a white box of that word's size holds (up to
 *  6 f), then becomes the word. #E8E8E8 type with a soft white glow. words: [[text, at]]. */
// ★ rev 19 (review13 #11, R1 f243–279): the line ALONE at 48–52 % H, cap 2.6–3.2 % W, the glow an ellipse = the line box + 40 % (it hugs
//   the line), no picture on the card; the finished line holds ≥ 10 f.
export const BoxType = ({ words, lf, y = 960, size = 46, color = "#E8E8E8", weight = 500, track = -0.06, lead = 6 }) => (
  <div style={{ position: "absolute", left: 20, right: 20, top: y, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1.0, letterSpacing: `${track}em`, color, textShadow: "0 0 12px rgba(255,255,255,0.3)", whiteSpace: "nowrap" }}>
    <span style={{ position: "relative", display: "inline-block" }}>
    {lf >= words[0][1] - lead && <span style={{ position: "absolute", left: "-20%", right: "-20%", top: "-70%", bottom: "-70%", background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0) 100%)" }} />}
    {words.map(([t, at], i) => {
      const prev = i ? words[i - 1][1] : -999;
      const boxFrom = Math.max(prev, at - lead);
      const box = lf >= boxFrom && lf < at;
      const on = lf >= at;
      return (
        <span key={i} style={{ display: "inline-block", marginLeft: i ? "0.24em" : 0, position: "relative", visibility: on || box ? "visible" : "hidden", color: box ? "transparent" : undefined, textShadow: box ? "none" : undefined }}>
          {t}
          {box && <span style={{ position: "absolute", left: "-0.02em", right: "-0.02em", top: "0.08em", bottom: "-0.06em", background: "#F2F2F2" }} />}
        </span>
      );
    })}
    </span>
  </div>
);
/** C6 — R4 475–509 TYPEWRITER: ~30 characters a second (cpf 1), a thin bar INK cursor, a giant pale echo of the typed text behind.
 *  ★ rev 19 (review13 #11): TWO lines ("\n" in text) centred at 45–50 % H, cap 6–8 % W; the echo is the typed text one WORD per line at 3.3×,
 *  covering ≥ 80 % of the frame's height and cropped by its sides (R4's echo fills the landscape frame top to bottom). */
export const Typed = ({ text, lf, at = 0, cpf = 1, y = 940, size = 104, color = K.ink, cursor = K.ink, weight = 500, track = -0.06, echo = true, echoColor = "#E6E6E6", lead = 1.08 }) => {
  if (lf < at) return null;
  const flat = text.replace(/\n/g, " ");
  const n = Math.min(flat.length, Math.floor((lf - at) * cpf) + 1);
  const done = n >= flat.length;
  const on = !done || lf - at - flat.length / cpf < 6; // R4: the cursor stays 6 f after the last letter, then is gone
  const lines = text.split("\n");
  let used = 0;
  const shown = lines.map((ln) => { const s0 = ln.slice(0, Math.max(0, n - used)); used += ln.length + 1; return s0; });
  const cur = shown.reduce((a, s0, i) => (s0.length ? i : a), 0);
  const ew = flat.slice(0, n).split(" ").filter(Boolean);
  const es = size * 3.3;
  return (
    <>
      {echo && (
        <div style={{ position: "absolute", left: -600, right: -600, top: 960, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: es, lineHeight: 0.98, letterSpacing: `${track}em`, color: echoColor, whiteSpace: "nowrap" }}>
          {ew.map((wd, i) => <div key={i}>{wd}</div>)}
        </div>
      )}
      {/* R4 E8: the lines LEFT-aligned inside a block that is centred as a whole (pre-laid at full width); line 2 exists only once it
          starts, so the block moves up half a line then (R4 f487) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: y, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}>
        <div style={{ textAlign: "left", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: lead, letterSpacing: `${track}em`, color, whiteSpace: "nowrap" }}>
          {lines.map((ln, i) => (i > cur ? null : (
            <div key={i}>
              {shown[i]}
              {i === cur && <span style={{ display: "inline-block", width: Math.max(4, size * 0.063), height: size * 1.05, marginLeft: size * 0.03, verticalAlign: "-0.2em", background: cursor, opacity: on ? 1 : 0 }} />}
              <span style={{ visibility: "hidden" }}>{ln.slice(shown[i].length)}</span>
            </div>
          )))}
          {/* keep the block's width = the longest line from the first frame */}
          <div style={{ height: 0, overflow: "hidden" }}>{lines.reduce((a, b) => (b.length > a.length ? b : a), "")}</div>
        </div>
      </div>
    </>
  );
};
/** C13 — R5 755–780 THEN/IN/2012: heavy caps (Inter Tight 800) with a moving clip inside the letters, on white, the word shrinking
 *  continuously (26 → 18 % of H over 1.1 s; here 1.0 → 0.72 over the shot, on twos). */
export const ClipWord = ({ text, lf, k, start = 0, len, y = 960, size = 300, look = "glow", id = "cw", track = -0.04, shrink = 0.28, f0 = 0 }) => {
  // f0 (rev 5, 2026-12-09): the frame of the word at which THIS clip cuts in — the clip inside the letters changes on a word while the word holds
  const sc = 1 - shrink * Math.min(1, lf / Math.max(1, len)); // rev 19: R5 is a full-rate reel — the word shrinks every frame
  return (
    <AbsoluteFill style={{ transform: `scale(${sc})`, transformOrigin: `540px ${y}px` }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <clipPath id={id}>
            <text x={540} y={y + size * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={size} letterSpacing={`${track}em`}>{text}</text>
          </clipPath>
        </defs>
      </svg>
      <AbsoluteFill style={{ clipPath: `url(#${id})` }}>
        <Pic k={k} start={start} f={lf - f0} len={len - f0} look={look} push={[1.0, 1.0]} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/** A FRAMED CLIP on a card (R1 F7 inline clip 281–311, R3 red card 54–89, R4 F 720–820). Its first frame is a WHITE BOX of its own size
 *  (R1/R5 A9); then the picture, square corners, a 2-px keyline, no shadow, no radius, and ONE designed move on twos:
 *  move "shrink" (R4: −10…−14 % ease-out) | "drift" (R1: drifts up 46 px ease-out over ~30 f) | "none". */
export const Inset = ({ k, start = 0, lf, at = 0, len, x = 540, y = 960, w = 640, h = 400, look = "clean", push = [1.0, 1.04], focus, fit, keyline = "rgba(255,255,255,0.9)", move = "shrink", blend, box = true, subj, maxw, maxh }) => {
  if (lf < at) return null;
  const t = lf - at;
  if (box && t === 0) return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, background: K.paper, mixBlendMode: blend ? undefined : undefined }} />;
  const q = on2s(t);
  const sc = move === "shrink" ? 1.1 - 0.1 * expOut(q, 9) : 1;
  const dy = move === "drift" ? 46 * (1 - easeOut(q / 30)) : 0;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + dy, width: w, height: h, overflow: "hidden", transform: `scale(${sc})`, border: keyline ? `2px solid ${keyline}` : undefined, boxSizing: "border-box", mixBlendMode: blend }}>
      <Pic k={k} start={start} f={t} len={len} look={look} push={push} focus={focus} fit={fit ?? "cover"} subj={subj} maxw={maxw ?? 1} maxh={maxh ?? 1} box={[w, h]} />
    </div>
  );
};
/** F1 — R1 0–50 THE TYPE SANDWICH on the grey vignette: the figure on top (black #030303, 800, letters fading in light grey → black two at
 *  a time on twos, C8), the real cut-out landing OVER the words (cut on, soft drop shadow), the unit word under it (C8); a 1-frame scale
 *  STEP UP as each element lands (R1 f12 +3.7 %, f17 +4.5 %), then an ease-out shrink to −10 % on twos (f17 → f44); a 1-f blur on its last
 *  frame (R1 f50). */
// ★ rev 19 (review13 #5, R1 f0–50 measured): figure and unit in Inter Tight 500 at −0.03 em with gaps between the glyphs; a FAN of 3 notes
//   (each offset 3–8 px / 2–5°) spanning ≥ 80 % W, covering 35–50 % of the figure's glyph height and 15–30 % of the unit's; the group fills
//   the frame (the figure's ink from the top edge, as R1's $600), centred on 50 % H. The per-letter fade, the 1-f +4 % steps on each landing
//   and the −10 % ease-out shrink on the 2-2-3 grid stay as rev 18 had them (they match R1).
export const Sandwich = ({ lf, len, top, topAt, cut, cutAt, bottom, bottomAt, topSize = 1000, bottomSize = 270, topY = 560, cutY = 1010, bottomY = 1330, noteW = 960, weight = 500, track = -0.03 }) => {
  const lands = [topAt, cutAt, bottomAt].filter((a) => a != null).sort((a, b) => a - b);
  let sc = 1, prev = null, land = 1;
  for (const a of lands) {
    if (lf < a) break;
    const before = prev == null ? 1 : land * (1 - 0.1 * expOut(on2s(a - prev - 1), 10));
    land = before * 1.04;
    prev = a;
  }
  if (prev != null) sc = lf === prev ? land : land * (1 - 0.1 * expOut(on2s(lf - prev - 1), 10));
  const letters = (txt, at, size, top0) => {
    const q = on2s(lf - at);
    return (
      <div style={{ position: "absolute", left: -300, right: -300, top: top0, transform: "translateY(-50%)", textAlign: "center", fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: `${track}em`, whiteSpace: "nowrap" }}>
        {[...txt].map((ch, i) => {
          const a = q - i * 1; // two letters per 2-f step
          const c = a < 0 ? null : a < 2 ? "#C9C9C9" : a < 4 ? "#6E6E6E" : K.ink;
          return <span key={i} style={{ color: c ?? "transparent" }}>{ch}</span>;
        })}
      </div>
    );
  };
  const FAN = [[-7, -6, -4.5], [6, 4, 2.5], [0, 0, -1]]; // [dx px, dy px, deg] back → front
  return (
    <AbsoluteFill style={{ transform: `scale(${sc})`, transformOrigin: "50% 50%", filter: lf === len - 1 ? "blur(6px)" : undefined }}>
      {lf >= topAt && letters(top, topAt, topSize, topY)}
      {bottom && lf >= bottomAt && letters(bottom, bottomAt, bottomSize, bottomY)}
      {cut && lf >= cutAt && FAN.map(([dx, dy, deg], i) => (
        <div key={i} style={{ position: "absolute", left: 540 - noteW / 2 + dx, top: cutY + dy, width: noteW, transform: `translateY(-50%) rotate(${deg}deg)` }}>
          <Img src={src(M[cut])} style={{ width: "100%", display: "block", filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.38))" }} />
        </div>
      ))}
    </AbsoluteFill>
  );
};
/** R1 F5 200–239 / R2 714–882 / R5 ring: small BORDERLESS pictures around the words (no tilt, no frame). Each is a 1-f white box of its
 *  size, then its picture; it bursts out from `from` (R1: from the centre, ease-out, ~9 f, with motion blur on the first steps) and keeps
 *  drifting slowly outward, on twos. */
export const Float = ({ k, lf, at = 0, x, y, w = 400, h = 280, start = 0, len = 60, look = "clean", burst = true, focus, subj }) => {
  if (lf < at) return null;
  const t = lf - at;
  const q = on2s(t);
  const kb = burst ? easeOut(q / 9) : 1;
  const drift = 1 + 0.05 * Math.min(1, q / 60);
  const cx = 540 + (x - 540) * kb * drift, cy = 960 + (y - 960) * kb * drift;
  const sc = (burst ? 0.55 + 0.45 * kb : 1) * (1 + 0.04 * Math.min(1, q / 60));
  if (t === 0) return <div style={{ position: "absolute", left: cx - (w * sc) / 2, top: cy - (h * sc) / 2, width: w * sc, height: h * sc, background: K.paper }} />;
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, transform: `scale(${sc})`, overflow: "hidden", filter: burst && q < 4 ? "url(#r-hb1)" : undefined }}>
      <Pic k={k} start={start} f={t} len={len} look={look} push={[1.0, 1.04]} focus={focus} subj={subj} maxw={1} maxh={1} box={[w, h]} />
    </div>
  );
};

// ── FX (word-synced reference effects) ─────────────────────────────────────────────────────────────────────
//  inv     A3/A5 — a full-frame negative (type included, white → black) for d frames: 1 f = R1's single negative, 2–10 f = a block.
//  pre     A3 — R1 f55/148/444: the NEXT shot's negative shown one frame before its cut (at = cut − 1).
//  strobe  A4 — R1 31/33/35: negative on alternate frames (neg, pos, neg …) for d frames, type included.
//  pinv / pstrobe — the same on the PICTURE only (used where the type is coloured — a red loss word must not turn cyan).
//  nbox    A6 — R1 361/363: a local negative box (difference-white rectangle) for 1 f, then a clearly bigger one 2 f later; R4: d frames.
//  flash   A7 — R1 143/241/971: a FLAT near-white frame (#FAFAFA), no fade, 1–5 f, at a full stop.
//  black   A8 — a black frame / gap (R1 198–199, R2's 2–14-f section gaps); keep: true holds the type over it (R3 433–437).
//  ovl     a real overlay clip screened on top (R4's light leaks — at most 2 a film).
//  (TV noise and screen shake are in no reel — removed from the engine.)
const nboxEl = (key, [x, y, w, h]) => <div key={key} style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FFFFFF", mixBlendMode: "difference" }} />;
export const fxState = (fx, f) => {
  let inv = false, pinv = false, over = [], pre = false, blackPic = false;
  for (const e of fx) {
    const lf = f - e.at;
    if (lf < 0 || lf >= (e.d ?? (e.kind === "nbox" && e.box2 ? 3 : 1))) continue;
    if (e.kind === "inv") inv = !inv;
    if (e.kind === "strobe" && lf % 2 === 0) inv = !inv;
    if (e.kind === "pinv") pinv = !pinv;
    if (e.kind === "pstrobe" && lf % 2 === (e.odd ? 1 : 0)) pinv = !pinv;
    if (e.kind === "pre") pre = true;
    if (e.kind === "nbox") {
      if (e.box2) { if (lf === 0) over.push(nboxEl(`nb${e.at}`, e.box)); if (lf === 2) over.push(nboxEl(`nb2${e.at}`, e.box2)); }
      else over.push(nboxEl(`nb${e.at}`, e.box));
    }
    if (e.kind === "flash") over.push(<AbsoluteFill key={`fl${e.at}`} style={{ background: K.paper }} />);
    if (e.kind === "black") { if (e.keep) blackPic = true; else over.push(<AbsoluteFill key={`bk${e.at}`} style={{ background: "#030303" }} />); }
    if (e.kind === "ovl")
      over.push(
        <AbsoluteFill key={`ov${e.at}`} style={{ mixBlendMode: "screen", opacity: e.op ?? 0.8 }}>
          <Pic k={e.k} start={e.start ?? 0} f={lf} len={e.d} look={e.look ?? "none"} push={[1, 1]} />
        </AbsoluteFill>
      );
  }
  return { inv, pinv, over, pre, blackPic };
};

// ── THE RUNNER ─────────────────────────────────────────────────────────────────────────────────────────────
/** shots: [{ from, to, k | card, start, look, push, focus, enter }] contiguous; texts: [{ from, to, draw: (lf) => JSX }]; fx: [{ at, kind, d }].
 *  The Bankers watermark rides on every frame (black over light cards), the BANKER$ close at closeAt. bedDips: frames where the song drops
 *  out for 2 f before a slam (R5 57, 106–108, 299–300). No grain layer (R1/R5 have none). */
// ★ rev 19: bedCuts [[from, to, gain]] are SWITCHED bed changes linked to a picture event (R2's mutes and drop-outs, R4's hard stops, R2's
//   bed slamming back 1 f after a counter lands) — never a smooth duck; the rev 18 pre-slam dips are gone (no reel has them: R1 none,
//   R5's "dips" are its 808's own gaps). A shot with step: true is posterized to the 2-2-3 grid as a WHOLE picture (R1/R2/R4: the footage
//   too, ~13 images a second), anchored on its own cut, so the cut itself still lands on its word.
// ★ rev 21: bedStart (frames into the song file) lines a beat of the song up with a picture event (V42: the Artemas track's first kick on "That's").
export const Film11 = ({ shots, texts, fx, closeAt, total, voice, bed, bedVol = 1, bedStart = 0, bedDips = [], bedCuts = [], sfx = [], solo }) => {
  const f = useCurrentFrame();
  const [h] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    FONTS_READY.then(() => continueRender(h));
  }, []);
  const bedV = React.useCallback((g) => {
    const c = bedCuts.find(([a, b]) => g >= a && g < b);
    if (c) return bedVol * c[2];
    return bedDips.some((d) => g >= d - 2 && g < d) ? bedVol * 0.12 : bedVol;
  }, [bedVol, bedDips, bedCuts]);
  const audio = solo !== "picture" && (
    <>
      {voice && <Audio src={aud(voice)} volume={1} />}
      {bed && <Audio src={aud(bed)} startFrom={bedStart} volume={bedDips.length || bedCuts.length ? bedV : bedVol} />}
      {sfx.length > 0 && <SfxLayer cues={sfx} total={total} />}
    </>
  );
  if (solo === "audio") return <>{audio}</>;
  const st = fxState(fx, f);
  const shot = shots.find((s) => f >= s.from && f < s.to);
  const nextShot = st.pre ? shots.find((s) => f + 1 >= s.from && f + 1 < s.to) : null;
  const tf = nextShot ? f + 1 : f; // a "pre" frame is the NEXT frame's negative, its type included
  const shown = nextShot ?? shot;
  const lightNow = shown && shown.card && isLightCard(shown.card) && !st.inv && !st.pinv && !st.pre;
  const closeK = f >= closeAt ? 1 : 0; // rev 19 (review13 #16): no reel dissolves at its end — a hard cut to the BANKER$ close
  const pf = nextShot ? nextShot.from : shown && shown.step ? shown.from + on2s(f - shown.from) : f;
  const pic = shown && (st.blackPic ? <AbsoluteFill style={{ background: "#030303" }} /> : <ShotView s={shown} f={pf} />);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <GradeDefs />
      <Defs11 />
      <AbsoluteFill style={{ filter: st.inv || st.pre ? "invert(1)" : undefined, isolation: "isolate" }}>
        {pic && (st.pinv ? <AbsoluteFill style={{ filter: "invert(1)" }}>{pic}</AbsoluteFill> : pic)}
        {texts.filter((t) => tf >= t.from && tf < t.to).map((t, i) => (
          <AbsoluteFill key={`${t.from}-${i}`}>{t.draw(tf - t.from)}</AbsoluteFill>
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
