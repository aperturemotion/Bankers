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
    // ★ 2026-12-19 STORY SCRIPT (Timur approved the story version: "where did the trillion go?"). Places: the Nasdaq tower (T), the
    //   Starbase launch pad (L), the desk at night with a man seen from behind (D), the vault / the Tesla / the HQ signs (V).
    hook: 0,                      // T  "In June, one man became the first trillionaire in history. Six months later, he isn't one. Nobody took the money. So where did it go?"
    dayT: S("on", 250),           // T  "On June 12, SpaceX's shares started trading on the Nasdaq, at a hundred and fifty dollars each. By the closing bell, Bloomberg and Forbes agreed: Elon Musk was worth about $1.1 trillion."
    launch: S("four", 600),       // L  "Four days later, the stock hit its all-time high,"
    top: S("and", 690),           // D  "and Forbes had him at $1.45 trillion."
    peak: S("that", 770),         // L  "That was the top."
    slide: S("then", 810),        // D  "Then the shares started falling. On July 24, he posted two words: Former Trillionaire. Three days later, he was below $700 billion."
    vault: S("but", 1075),        // V  "But here's what most people get wrong. It was never cash in a vault. Almost all of it is two things:"
    rocket: S("a", 1250),         // L  "a rocket company,"
    car: S("and", 1280),          // V  "and a car company."
    open: S("so", 1320),          // T  "So every morning the market opens, his fortune gets a new price."
    oct: S("in", 1425),           // D  "In October, the shares climbed back, and for three days, he was a trillionaire again."
    dec4: S("then,", 1560),       // D  "Then, on December 4, both stocks fell on the same day, and more than $36 billion of his fortune disappeared."
    now: S("by", 1780),           // T  "By December 17, Bloomberg had him at nine hundred forty-six billion. $54 billion short."
    fair: S("he's", 1955),        // V  "He's still the richest person alive, worth more than Jeff Bezos, Mark Zuckerberg and Larry Page put together."
    lineT: S("so", 2125),         // T  "So where did the trillion go? Nowhere. It was never money. It was a price, and a price changes every time the market opens." (+ BANKER$ close)
  };

  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
