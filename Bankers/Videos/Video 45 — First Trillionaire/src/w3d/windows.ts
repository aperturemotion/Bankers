// @ts-nocheck
// ★ V41 — THE SCENE WINDOWS (one per sentence group; the integrator owns this file). Frames are the film's frames (30 fps, one clock).
//   A station's `start` is the frame its FIRST SHOT is a cut (`{ a: start, b: start, cut: true, … }`) — every boundary is a designed MATCH CUT
//   (BUILD41.md "Boundaries"), no cross-dissolves. Every station is MOUNTED from start − 8 to end + 8, and its last shot keeps the camera moving
//   gently until end + 8. `end` is the next station's start. Every action keys to a word: wAt("word", after).
import { WORDS, TOTAL } from "./take";
const nrm = (s) => s.toLowerCase().replace(/[^a-z0-9$']/g, "");
// the frame of the first word EQUAL to w (not a prefix: "he" ≠ "held") at or after frame `after`
export const wAt = (w, after = 0) => { const q = nrm(w); const x = WORDS.find((o) => o.at >= after && nrm(o.t) === q); if (!x) throw new Error("windows: no word " + w + " after " + after); return x.at; };
export const wEndAt = (w, after = 0) => { const q = nrm(w); const x = WORDS.find((o) => o.at >= after && nrm(o.t) === q); if (!x) throw new Error("windows: no word " + w + " after " + after); return x.end; };
const S = (w, after = 0) => wAt(w, after) - 4;   // the new picture lands just before its sentence's first word (CLAUDE.md 3-D World §B2)
export const WIN = () => {
  const starts = {
    hook: 0,                      // "Warren Buffett's three children now have to give away about $53 million. Every day. For 8 years."
    news: S("buffett", 200),      // "Buffett passed away on December 1, at 96. His fortune is put at about $158 billion, almost all of it in Berkshire Hathaway shares."
    plan: S("he", 490),           // "He didn't leave it to them. 99.5% goes to charity, and his children decide where: Susie, Howard and Peter."
    catch: S("all", 700),         // "All three have to agree on every gift. And every share has to be given away by December 31, 2034."
    math: S("that's", 930),       // "That's about $156 billion in about 8 years. Roughly $19 billion a year."
    why: S("he", 1130),           // "He set that date in July 2026, for one reason: My children are unfortunately growing older. They're 73, 71 and 68."
    before: S("he'd", 1400),      // "He'd already given away more than $60 billion while he was alive."
    rule: S("back", 1500),        // "Back in 1986, he said a rich parent should leave their children enough money to feel they could do anything, but not so much that they could do nothing."
    line: S("he", 1750),          // "He spent 60 years building the fortune. His children have eight to give it away."  (+ the BANKER$ close)
  };
  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
