// @ts-nocheck
// V42 rev 2 (Timur, 2026-12-04: "make this bankers video as similar as possible to [R1] … most of the scenes have a background video that
// is related to the topic … especially the type of scene that is on second 23 … also the scene from second 3 to 4, the transition of the
// clips"). Two R1 scene types, measured on the reference:
//  • PHRASE (R1 22.7–24.5 s "you which model wrote" / "their last EMAIL" / "They don't CARE"): full-frame moody footage, and the line set in
//    the EMPTY side of the shot — a small sentence line, then ONE big word under it, white, no box, a soft dark shadow; the words land one
//    by one on their onsets and then hold perfectly still (rule: type never moves after it lands). Phrases replace each other (`out`).
//  • CLIP GRID (R1 2.6–3.9 s "Silicon valley will burn this year"): a 3×3 wall of MOVING clips builds tile by tile, the sentence over it, and
//    then ONE tile takes the whole frame (R1 swaps hard; we grow it, eased, as the rest of the film — Timur rejected flashes) and the clip
//    keeps playing full frame while the sentence carries on.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, W, H } from "./theme";
import { VOICE, SHOUT, SHOUT_W, SHOUT_K, shoutTrack } from "../bnx/fonts";
import { Media, Vignette, Grain, ramp } from "./kit";

const smooth = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * t * (t * (t * 6 - 15) + 10); };
const SH = "0 4px 28px rgba(0,8,24,0.65), 0 1px 4px rgba(0,8,24,0.55)";

/**
 * PHRASE: `lines` = [{ words: [{t, at}], size, font: "voice" | "shout", color, w (weight), track }] or the short form {t, at, …} for a
 * one-word line. `align` "left" | "right" | "center"; `x` = the margin from that edge; `y` = the block's centre. `out` = the frame the
 * phrase starts to leave (5-f fade, no move).
 */
export const Phrase = ({ f, lines, x = 80, y = 960, align = "left", out = 1e9 }) => {
  const first = Math.min(...lines.map((l) => (l.words ? l.words[0].at : l.at)));
  if (f < first || f >= out + 5) return null;
  const o = 1 - ramp(f, out, out + 5);
  const pos = align === "center" ? { left: 0, right: 0 } : align === "right" ? { right: x } : { left: x };
  return (
    <div style={{ position: "absolute", ...pos, top: y, transform: "translateY(-50%)", textAlign: align, opacity: o }}>
      {lines.map((l, i) => {
        const words = l.words ?? [{ t: l.t, at: l.at }];
        const shout = l.font === "shout";
        // rev 4: the big word is Figtree Black caps, fitted inside the frame with its margins (est. 0.76 em per cap)
        const nch = words.map((w) => w.t).join(" ").length;
        const avail = W - 2 * (align === "center" ? 72 : x);
        const sz = shout ? Math.min((l.size ?? 56) * SHOUT_K, avail / (nch * 0.76)) : (l.size ?? 56);
        return (
          <div key={i} style={{ fontFamily: shout ? SHOUT : VOICE, fontWeight: shout ? SHOUT_W : (l.w ?? 700), fontSize: sz, lineHeight: shout ? 1.0 : 1.12,
            letterSpacing: shout ? `${shoutTrack(l.track)}em` : "-0.01em", color: l.color ?? C.white, textTransform: shout ? "uppercase" : "none", whiteSpace: "nowrap", textShadow: SH, marginTop: shout ? "0.04em" : 0 }}>
            {words.map((w, j) => {
              const k = ramp(f, w.at, w.at + 5);
              return (
                <span key={j} style={{ display: "inline-block", opacity: f < w.at ? 0 : k, transform: k < 1 ? `translateY(${(1 - k) * 16}px)` : "none", marginRight: j < words.length - 1 ? "0.26em" : 0 }}>{w.t}</span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

/** A soft dark falloff on one side of the frame so a phrase reads on any footage (R1's moody shots are dark where the type sits). */
export const SideShade = ({ side = "left", k = 0.55, from = 0, to = 1920 }) => {
  const dir = side === "left" ? "90deg" : side === "right" ? "270deg" : side === "top" ? "180deg" : "0deg";
  return <div style={{ position: "absolute", left: 0, right: 0, top: from, height: to - from, background: `linear-gradient(${dir}, rgba(0,10,28,${k}) 0%, rgba(0,10,28,${k * 0.45}) 45%, rgba(0,10,28,0) 75%)` }} />;
};

/**
 * CLIP GRID: `items` [{ s, start, focus, grade, at }] fill a cols×rows wall (gaps in navy), each fading in over 4 f on its `at`. At `growAt`
 * the `hero` tile grows (smootherstep, `growLen` f) to the full frame over the others and keeps playing; the rest unmount once covered.
 */
export const ClipGrid = ({ items, f, len, cols = 3, rows = 3, gap = 8, hero = 4, growAt = 1e9, growLen = 16 }) => {
  const cw = (W - gap * (cols - 1)) / cols, ch = (H - gap * (rows - 1)) / rows;
  const g = Math.min(1, 1.04 * smooth((f - growAt) / growLen)); // V42 rev 8: full frame a frame early (no sliver of the grid round the edges)
  return (
    <AbsoluteFill style={{ background: C.navy, isolation: "isolate", zIndex: 0 }}>{/* its own stacking context: the tiles' z-index must not lift them over the type drawn after the grid */}
      {items.map((it, i) => {
        if (f < it.at) return null;
        if (g >= 1 && i !== hero) return null;
        const c = i % cols, r = Math.floor(i / cols);
        let L = c * (cw + gap), T = r * (ch + gap), Wd = cw, Hd = ch;
        if (i === hero) { L *= 1 - g; T *= 1 - g; Wd = cw + (W - cw) * g; Hd = ch + (H - ch) * g; }
        const k = ramp(f, it.at, it.at + 4);
        return (
          <div key={i} style={{ position: "absolute", left: L, top: T, width: Wd, height: Hd, overflow: "hidden", opacity: k, zIndex: i === hero ? 2 : 1,
            boxShadow: i === hero && g > 0 && g < 1 ? "0 30px 80px rgba(0,8,24,0.6)" : "none" }}>
            <Media s={it.s} video startFrom={it.start ?? 0} playbackRate={it.rate ?? 1} f={f - it.at} len={len - it.at} grade={it.grade ?? "cool"} push={it.push ?? [1.04, 1.1]} focus={it.focus ?? [50, 40]} />
          </div>
        );
      })}
      <div style={{ position: "absolute", inset: 0, opacity: g, zIndex: 3, pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 900, background: "linear-gradient(180deg, rgba(0,10,30,0) 0%, rgba(0,10,30,0.55) 100%)" }} />
        <Vignette k={0.5} />
        <Grain amt={0.07} />
      </div>
    </AbsoluteFill>
  );
};
