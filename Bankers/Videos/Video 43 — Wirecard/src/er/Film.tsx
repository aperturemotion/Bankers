// @ts-nocheck
// The editorial reel runner: a list of BEATS (each keyed to word frames) → smooth grows / dissolves / slides (rev 1: no flashes), the caption
// layer, credits, the Bankers watermark (white on dark, black on the paper cards), the BANKER$ close, and the audio.
import React from "react";
import { aud } from "../bnx/aud";
import { AbsoluteFill, Audio, Sequence, useCurrentFrame, staticFile, interpolate, delayRender, continueRender } from "remotion";
import { C, W } from "./theme";
import { Card, GradeDefs, Caption, ramp, lin } from "./kit";
import { BrandClose, Watermark } from "../bnx/close";
import { SfxLayer } from "../bnx/SfxLayer";
import { FONTS_READY } from "../bnx/fonts";

// How long the OUTGOING beat stays on screen under the incoming one, by the incoming beat's entrance (rev 1, Timur 2026-12-04:
// "make the transitions a lot more smoother … without the flashes"; R1's chip section). No flash, no glitch, no blur-whip.
//  - "grow"     R1's signature: the next shot arrives as a framed card in the middle of the frame and grows (eased) to fill it,
//               while the outgoing shot keeps moving underneath and dims a little;
//  - "dissolve" an eased cross-dissolve; the outgoing shot stays opaque and keeps moving under it (no brightness dip);
//  - "slide"    both pictures travel together one frame-width sideways (eased in-out, no blur);
//  - "cut"      only between two cards of the same ground where only the type changes (the sentence carries on).
export const OVERLAP = { cut: 0, dissolve: 12, grow: 18, slide: 16 };
const smooth = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * t * (t * (t * 6 - 15) + 10); };

/**
 * A beat: { id, from, to, enter: "cut"|"dissolve"|"grow"|"slide", dir (slide: 1 = from the right), bg ("blue"|"navy"|"white"|null),
 *          light (true on paper cards: black watermark, dark caption), cap (false hides the caption layer), credit, draw: (f, len) => JSX }
 */
const BeatView = ({ b, next, f }) => {
  const len = b.to - b.from;
  const lf = f - b.from;
  const e = b.enter ?? "dissolve";
  const ovIn = OVERLAP[e] ?? 0;
  let style = {};
  let frame = null;
  // entrance
  if (lf < ovIn) {
    const k = smooth(lf / ovIn);
    if (e === "dissolve") style = { opacity: k };
    if (e === "slide") style = { transform: `translateX(${(b.dir ?? 1) * (1 - k) * W}px)` };
    if (e === "grow") {
      // V42 rev 8 (Timur: "there is a small space in the botom of the video which is lighter, please fix this glitch"): at 0.46 + 0.54·k the
      // growing shot stayed a few px short of the frame for its last 2–3 frames, so a thin band of the outgoing shot showed round the edges.
      // It now covers the frame (sc = 1, square corners, no keyline) from k ≈ 0.96 on.
      const sc = Math.min(1, 0.46 + 0.56 * k);
      const open = sc < 1 ? 1 - k : 0;
      style = sc < 1 ? { transform: `scale(${sc})`, opacity: smooth(lf / 4), borderRadius: 18 * open, overflow: "hidden", boxShadow: `0 40px 120px rgba(0,8,30,${0.7 * open})` } : {};
      frame = sc < 1 && open > 0.02 ? <AbsoluteFill style={{ border: `${Math.round(14 * (1 - k))}px solid rgba(255,255,255,${0.95 * (1 - k)})`, borderRadius: 18 * (1 - k), pointerEvents: "none" }} /> : null;
    }
  }
  // exit (while the next beat comes in over it)
  let dim = 0;
  if (lf >= len && next) {
    const ov = OVERLAP[next.enter ?? "dissolve"] ?? 0;
    const k = smooth((lf - len) / Math.max(1, ov));
    if (next.enter === "slide") style = { transform: `translateX(${-(next.dir ?? 1) * k * W}px)` };
    if (next.enter === "grow") dim = 0.45 * k;
  }
  return (
    <AbsoluteFill style={style}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {b.bg && <Card bg={b.bg} f={lf} />}
        {b.draw(lf, len)}
        {/* V42 rev 5 (Timur, 2026-12-04: "delete … the small caption on the bottom left corner"): no on-screen source credits; they live in SOURCES.md and the post caption. */}
      </AbsoluteFill>
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(0,10,30,${dim})` }} />}
      {frame}
    </AbsoluteFill>
  );
};

export const Film = ({ beats, caps = [], closeAt, voice, bed, bedStart = 0, bedVol = 1, sfx = [], total, solo }) => {
  const f = useCurrentFrame();
  const [h] = React.useState(() => delayRender("fonts"));
  React.useEffect(() => {
    FONTS_READY.then(() => continueRender(h));
  }, []);
  const i = beats.findIndex((b) => f >= b.from && f < b.to);
  const cur = beats[i];
  const shown = [];
  beats.forEach((b, j) => {
    const next = beats[j + 1];
    const ov = next ? OVERLAP[next.enter ?? "dissolve"] ?? 0 : 18; // the last beat stays under the close's 18-f fade-in
    if (f >= b.from && f < b.to + ov) shown.push({ b, next, j });
  });
  // the incoming beat draws over the outgoing one, except a whip (both slide; order irrelevant)
  shown.sort((a, c) => a.j - c.j);
  const cap = caps.find((c) => f >= c.from && f < c.to);
  const light = cur?.light ? 1 : 0;
  if (solo === "audio") return <AudioLayer {...{ voice, bed, bedStart, bedVol, sfx, total }} />;
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <GradeDefs />
      {shown.map(({ b, next, j }) => (
        <BeatView key={b.id ?? j} b={b} next={next} f={f} />
      ))}
      {cur && cur.cap !== false && cap && f < closeAt && <Caption key={cap.from} text={cap.text} f={f - cap.from} dark={cur.light} />}
      {f >= closeAt && (
        <AbsoluteFill style={{ opacity: smooth((f - closeAt + 1) / 18) }}>{/* rev 1: the close fades in over 18 f (≤ 22 levels a frame) (a hard white → navy cut read as a flash) */}
          <Card bg="navy" f={f - closeAt} />
          <BrandClose at={closeAt + 8} y={960} />
        </AbsoluteFill>
      )}
      <Watermark lit={light} outAt={closeAt + 4} />
      {solo !== "picture" && <AudioLayer {...{ voice, bed, bedStart, bedVol, sfx, total }} />}
    </AbsoluteFill>
  );
};

const AudioLayer = ({ voice, bed, bedStart, bedVol, sfx, total }) => (
  <>
    {voice && <Audio src={aud(voice)} />}
    {bed && <Audio src={aud(bed)} startFrom={bedStart} volume={bedVol} />}
    {sfx.length > 0 && <SfxLayer cues={sfx} total={total} />}
  </>
);
