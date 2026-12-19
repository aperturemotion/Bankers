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
    // ★ 2026-12-19 evening, v5 (Timur on v4: "no repetition … every scene original … detailed textures … the transitions"): fourteen
    //   windows, each its OWN place (scratchpad/REBUILD48.md). Builder in brackets.
    hook: 0,                      // (hook: Timur picks)  "In June, one man became the first trillionaire in history. Six months later, he isn't one. Nobody took the money. So where did it go?"
    listing: S("on", 250),        // A  the Nasdaq MarketSite studio, listing day: "On June 12, SpaceX's shares started trading on the Nasdaq, at a hundred and fifty dollars each."
    closing: S("by", 420),        // A  the cash warehouse, $1.1 trillion: "By the closing bell, Bloomberg and Forbes agreed: Elon Musk was worth about $1.1 trillion."
    peak: S("four", 600),         // D  the desk, the man from behind: "Four days later, the stock hit its all-time high, and Forbes had him at $1.45 trillion. That was the top. Then the shares started falling."
    post: S("on", 868),           // D  the phone by the night window: "On July twenty-fourth, he posted two words: Former Trillionaire."
    news: S("three", 1000),       // N  the newspaper on a wet sidewalk: "Three days later, he was below $700 billion."
    vault: S("but", 1075),        // V  the vault, model rockets inside: "But here's what most people get wrong. It was never cash in a vault. Almost all of it is two things:"
    rocketcar: S("a", 1250),      // L  Starbase, the Starship, pull back to the Tesla: "a rocket company, and a car company."
    open: S("so", 1320),          // D  the trading-floor clock wall at 9:30: "So every morning the market opens, his fortune gets a new price."
    oct: S("in", 1425),           // W  the October wall calendar in a sunlit office: "In October, the shares climbed back, and for three days, he was a trillionaire again."
    dec4: S("then,", 1560),       // N  the electronics-shop window of TVs in the snow: "Then, on December 4, both stocks fell on the same day, and more than $36 billion of his fortune disappeared."
    now: S("by", 1780),           // N  the Nasdaq tower in snowy Times Square, wide: "By December 17, Bloomberg had him at nine hundred forty-six billion. $54 billion short."
    fair: S("he's", 1955),        // W  the money towers + the three company signs, one continuous scene: "He's still the richest person alive, worth more than Jeff Bezos, Mark Zuckerberg and Larry Page put together."
    lineT: S("so", 2125),         // (with the hook)  "So where did the trillion go? Nowhere. It was never money. It was a price, and a price changes every time the market opens." (+ BANKER$ close)
  };

  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
