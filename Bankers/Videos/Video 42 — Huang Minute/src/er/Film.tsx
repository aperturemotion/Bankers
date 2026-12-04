// @ts-nocheck
// The editorial reel runner: a list of BEATS (each keyed to word frames) → hard cuts / whips / punches / flashes / glitches, the caption
// layer, credits, the Bankers watermark (white on dark, black on the paper cards), the BANKER$ close, and the audio.
import React from "react";
import { aud } from "../bnx/aud";
import { AbsoluteFill, Audio, Sequence, useCurrentFrame, staticFile, interpolate, delayRender, continueRender } from "remotion";
import { C, W } from "./theme";
import { Card, GradeDefs, Caption, Credit, Flash, GlitchWrap, ramp, lin } from "./kit";
import { BrandClose, Watermark } from "../bnx/close";
import { SfxLayer } from "../bnx/SfxLayer";
import { FONTS_READY } from "../bnx/fonts";

// How long the OUTGOING beat stays on screen under the incoming one, by the incoming beat's entrance.
export const OVERLAP = { cut: 0, flash: 0, glitch: 0, whip: 7, punch: 5 };

/**
 * A beat: { id, from, to, enter: "cut"|"flash"|"glitch"|"whip"|"punch", dir (whip: 1 = from the right), bg ("blue"|"navy"|"white"|null),
 *          light (true on paper cards: black watermark, dark caption), cap (false hides the caption layer), credit, draw: (f, len) => JSX }
 */
const BeatView = ({ b, next, f }) => {
  const len = b.to - b.from;
  const lf = f - b.from;
  const ov = next ? OVERLAP[next.enter ?? "cut"] ?? 0 : 0;
  let style = {};
  // entrance
  const e = b.enter ?? "cut";
  if (e === "whip" && lf < 7) {
    const k = ramp(lf, 0, 7);
    const dir = b.dir ?? 1;
    style = { transform: `translateX(${dir * (1 - k) * W}px)`, filter: `blur(${(1 - k) * 18}px)` };
  } else if (e === "punch" && lf < 5) {
    const k = ramp(lf, 0, 5);
    style = { transform: `scale(${1.3 - 0.3 * k})`, filter: `blur(${(1 - k) * 14}px)`, opacity: 0.35 + 0.65 * ramp(lf, 0, 3) };
  }
  // exit (during the next beat's overlap)
  if (lf >= len && next) {
    const k = lin(lf - len, 0, ov);
    if (next.enter === "whip") style = { transform: `translateX(${-(next.dir ?? 1) * k * W}px)`, filter: `blur(${k * 18}px)` };
    if (next.enter === "punch") style = { transform: `scale(${1 + 0.35 * k})`, filter: `blur(${k * 12}px)` };
  }
  const inner = (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {b.bg && <Card bg={b.bg} f={lf} />}
      {b.draw(lf, len)}
      {(b.creditFn ? b.creditFn(lf) : b.credit) && <Credit text={b.creditFn ? b.creditFn(lf) : b.credit} dark={b.light} />}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={style}>
      {e === "glitch" ? <GlitchWrap f={lf}>{inner}</GlitchWrap> : inner}
      {e === "flash" && <Flash f={lf} color={b.flashColor ?? "#FFFFFF"} />}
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
    const ov = next ? OVERLAP[next.enter ?? "cut"] ?? 0 : 0;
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
        <AbsoluteFill>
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
