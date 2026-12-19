// @ts-nocheck
// ★ V45 — THE SCENE WINDOWS (one per sentence group; the integrator owns this file). Frames are the film's frames (30 fps, one clock).
//   A station's `start` is the frame its FIRST SHOT is a cut (`{ a: start, b: start, cut: true, … }`) — every boundary is a designed hard cut
//   between SETTLED framings or a paper match cut (BUILD45.md "Boundaries"), no cross-dissolves. Every station is MOUNTED from start − 8 to
//   end + 8, and its last shot keeps the camera moving gently until end + 8. `end` is the next station's start. Every action keys to a word:
//   wAt("word", after).
import { WORDS, TOTAL } from "./take";
const nrm = (s) => s.toLowerCase().replace(/[^a-z0-9$']/g, "");
// the frame of the first word EQUAL to w (not a prefix: "he" ≠ "held") at or after frame `after`
export const wAt = (w, after = 0) => { const q = nrm(w); const x = WORDS.find((o) => o.at >= after && nrm(o.t) === q); if (!x) throw new Error("windows: no word " + w + " after " + after); return x.at; };
export const wEndAt = (w, after = 0) => { const q = nrm(w); const x = WORDS.find((o) => o.at >= after && nrm(o.t) === q); if (!x) throw new Error("windows: no word " + w + " after " + after); return x.end; };
const S = (w, after = 0) => wAt(w, after) - 4;   // the new picture lands just before its sentence's first word (CLAUDE.md 3-D World §B2)
export const WIN = () => {
  const starts = {
    // ★ 2026-12-19 REBUILD (Timur: "no made up visuals or objects"): three real places — the Nasdaq MarketSite tower in Times Square (T),
    //   a desk at night with its screens (D), the cash vault (V). Sub-windows split a sentence where the picture switches place.
    hook: 0,                      // T  "In June, Elon Musk became the first trillionaire in history. Six months later, he isn't one."
    day: S("on", 170),            // D  "On June 12,"  — the desk calendar
    dayT: S("spacex", 200),       // T  "SpaceX started trading on the Nasdaq. That day, Bloomberg and Forbes put Musk at about $1.1 trillion."
    top: S("four", 400),          // D  "Four days later, at its highest, Forbes had him at about $1.45 trillion."
    slide: S("then", 560),        // D  "Then SpaceX shares fell. He called himself a former trillionaire. By July 27, he was below $700 billion."
    swings: S("almost", 790),     // D  "Almost all of it is SpaceX and Tesla stock, so it moves every day. In October, he was a trillionaire again, for 3 days."
    dec4: S("on", 1010),          // D  "On December 4, both stocks fell, and he lost more than $36 billion in a single day."
    now: S("on", 1190),           // T  "On December 17, Bloomberg had him at about $946 billion. About $54 billion short."
    lesson: S("a", 1405),         // V  "A fortune like this isn't a pile of cash."
    lessonD: S("it's", 1490),     // D  "It's a number of shares times today's price. Change the price, and the fortune changes with it."
    fair: S("he's", 1640),        // V  "He's still the richest person alive, by a long way: worth more than Jeff Bezos, Mark Zuckerberg and Larry Page put together."
    line: S("he", 1860),          // V  "He didn't lose a trillion dollars."
    lineT: S("he", 1925),         // T  "He lost the price that made him one."  (+ the BANKER$ close)
  };

  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
