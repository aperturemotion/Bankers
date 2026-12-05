// @ts-nocheck
// V42 rev 8 (Timur, 2026-12-05: "look again to the reference videos and make this video more look-alike … the type of video that it uses, the
// type of transitions, the type of different scenes or the combinations … change some of the background videos … actually connect it to the
// topic … analyze the reference really, really detailed and implement it as much as possible … I do like how you implement the bar charts and
// the line charts … keep this"). Measured on the five reels (scratchpad/refdeep): ~85–90 % of their picture changes are HARD CUTS ON A WORD
// between MOVING clips while one small sentence stays put over them; 11–17 % of their time is on a WHITE paper card that always carries an
// object (a framed clip inline with the words, a chart, a document); the footage shows the noun being said. Two pieces for that:
//  • CUTS — a run of moving clips that hard-cut on given frames (word onsets) under type that does not move; each segment cut inside the
//    clip's own camera motion (the eye carries the motion across the cut, R1 12.75–14.7 s, R5 10.3–15.0 s).
//  • PAPER LINE — R1 9.4 / R4 17.0 / R5 45.6: on the paper card, the sentence's first words above, a framed MOVING clip in the middle
//    (≈ 82 % W, thin navy keyline, soft shadow), the last words below; each word lands on its onset and then holds still.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, W } from "./theme";
import { VOICE, SHOUT, SHOUT_W, SHOUT_K } from "../bnx/fonts";
import { Media, ramp } from "./kit";

/** segs: [{ s (media path), at (local frame the segment starts), start (source frame), rate, focus, push, grade }] — sorted by `at`. */
export const Cuts = ({ f, segs, len, grade = "cool" }) => {
  let i = 0;
  for (let j = 0; j < segs.length; j++) if (f >= segs[j].at) i = j;
  const sg = segs[i];
  const end = i + 1 < segs.length ? segs[i + 1].at : len;
  return (
    <AbsoluteFill key={i}>
      <Media s={sg.s} video={sg.video !== false} startFrom={sg.start ?? 0} playbackRate={sg.rate ?? 1} f={f - sg.at} len={Math.max(1, end - sg.at)}
        grade={sg.grade ?? grade} push={sg.push ?? [1.04, 1.1]} focus={sg.focus ?? [50, 50]} />
    </AbsoluteFill>
  );
};

const land = (f, at) => { const k = ramp(f, at, at + 5); return { opacity: f < at ? 0 : k, transform: k < 1 ? `translateY(${(1 - k) * 12}px)` : "none", display: "inline-block" }; };

/**
 * PAPER LINE. `top` / `bottom`: [{t, at, big (true = Figtree Black caps in the logo blue), size}] — the words above and below the clip.
 * `clip`: { s, start, rate, focus, grade, at (frame the frame lands), w, ar }. Drawn on a `bg: "white", light: true` beat.
 */
export const PaperLine = ({ f, len, top = [], bottom = [], clip, topY = 520, bottomY = 1390, clipY = 950 }) => {
  const cw = clip.w ?? 880, ch = cw / (clip.ar ?? 16 / 9);
  const k = ramp(f, clip.at ?? 0, (clip.at ?? 0) + 6);
  const row = (words, y) => (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, transform: "translateY(-50%)", textAlign: "center", lineHeight: 1.05 }}>
      {words.map((w, i) => (
        <span key={i} style={{ ...land(f, w.at), marginRight: "0.28em", fontFamily: w.big ? SHOUT : VOICE, fontWeight: w.big ? SHOUT_W : 700,
          fontSize: w.big ? (w.size ?? 200) * SHOUT_K : (w.size ?? 64), color: w.big ? (w.color ?? C.blue) : C.ink, letterSpacing: w.big ? "0.02em" : "-0.02em",
          textTransform: w.big ? "uppercase" : "none" }}>{w.t}</span>
      ))}
    </div>
  );
  return (
    <AbsoluteFill>
      {row(top, topY)}
      {f >= (clip.at ?? 0) && (
        <div style={{ position: "absolute", left: (W - cw) / 2, top: clipY - ch / 2, width: cw, height: ch, overflow: "hidden", borderRadius: 10,
          outline: `3px solid ${C.ink}`, boxShadow: "0 26px 60px rgba(0,28,60,0.28), 0 6px 14px rgba(0,28,60,0.18)", opacity: k,
          transform: k < 1 ? `scale(${0.9 + 0.1 * k})` : "none" }}>
          <Media s={clip.s} video={clip.video !== false} startFrom={clip.start ?? 0} playbackRate={clip.rate ?? 1} f={f - (clip.at ?? 0)} len={len - (clip.at ?? 0)}
            grade={clip.grade ?? "cool"} push={clip.push ?? [1.02, 1.08]} focus={clip.focus ?? [50, 50]} />
        </div>
      )}
      {row(bottom, bottomY)}
    </AbsoluteFill>
  );
};
