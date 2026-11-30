// @ts-nocheck
// ★ V40 — THE SCENE WINDOWS (one per sentence group; the integrator owns this file). Frames are the film's frames (30 fps, one clock).
//   A station's `start` is the frame its FIRST SHOT is a cut (`{ a: start, b: start, cut: true, … }`) — every boundary is a designed MATCH CUT
//   (BUILD40.md "Boundaries"), no cross-dissolves. Every station is MOUNTED from start − 8 to end + 8, and its last shot keeps the camera moving
//   gently until end + 8. `end` is the next station's start. Every action keys to a word: wAt("word", after).
import { WORDS, TOTAL } from "./take";
const nrm = (s) => s.toLowerCase().replace(/[^a-z0-9$']/g, "");
// the frame of the first word EQUAL to w (not a prefix: "he" ≠ "held") at or after frame `after`
export const wAt = (w, after = 0) => { const q = nrm(w); const x = WORDS.find((o) => o.at >= after && nrm(o.t) === q); if (!x) throw new Error("windows: no word " + w + " after " + after); return x.at; };
export const wEndAt = (w, after = 0) => { const q = nrm(w); const x = WORDS.find((o) => o.at >= after && nrm(o.t) === q); if (!x) throw new Error("windows: no word " + w + " after " + after); return x.end; };
const S = (w, after = 0) => wAt(w, after) - 4;   // the new picture lands just before its sentence's first word (CLAUDE.md 3-D World §B2)
export const WIN = () => {
  const starts = {
    hook: 0,                      // "In 1976, he owned 10% of Apple. 10% of Apple is worth over $500 billion. He walked away with $800."
    atari: S("ronald"),           // "Ronald Wayne was 41, a draftsman at Atari, where he met Steve Jobs."
    start: S("on", 420),          // "On April 1, 1976, Jobs and Wozniak started Apple."
    contract: S("wayne", 560),    // "Wayne typed the contract: 45% each for them, 10 for him, to break the tie."
    mark: S("he", 720),           // "He drew Apple's first logo and wrote its first manual."
    order: S("then", 810),        // "Then came a big order: 50 computers. Jobs borrowed $15,000 for parts."
    debt: S("in", 990),           // "In a partnership, every partner owes every debt. The Steves had little to lose."
    house: S("wayne", 1140),      // "Wayne had a house, and had already lost a slot machine company."
    exit: S("eleven"),            // "Eleven days in, he quit. Jobs mailed him a check for $800. A year later, he took $1,500 more to give up any claim."
    cost: S("on", 1470),          // "On November 27, 2026, Apple closed at a record: $5.2 trillion."
    ending: S("at", 1670),        // "At 92, Wayne relies on Social Security. He says he doesn't regret leaving."
    sale: S("but", 1820),         // "But one sale stung. Later, he sold his copy of the contract for $500."
    auction: S("in", 1970),       // "In January 2026, it sold for $2.5 million."
    line: S("he", 2090),          // "He doesn't regret the $500 billion. He regrets the $500."  (+ the BANKER$ close)
  };
  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
