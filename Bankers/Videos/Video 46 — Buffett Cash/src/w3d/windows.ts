// @ts-nocheck
// ★ V46 — THE SCENE WINDOWS (one per sentence group; the integrator owns this file). Frames are the film's frames (30 fps, one clock).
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
    // ★ V46 BuffettCash (2026-12-20): fifteen windows, none over 7 s of picture (the question carries the BANKER$ close). Builder in brackets.
    hook: 0,                        // V  "Warren Buffett built a $352 billion pile of cash."  push-in, door already swinging, fly INTO the vault
    inflow: S("the", 125),          // V  "The US government pays it about $42 million a day."  the Treasury-sealed stream flows back in, $42M PER DAY
    dec1: S("buffett", 250),        // V  "Buffett died on December 1."  the door in low light, DEC 1, 2026 plate
    filing: S("berkshire", 300),    // G  "Berkshire Hathaway's filing for September 30 shows where the pile sits."  SEP 30 FILING, contents sorted
    grid: S("about", 430),          // G  "About 9 of every 10 dollars are in Treasury bills."  ten stacks, nine become T-bill stacks (the ONE grid)
    abel: S("greg", 530),           // V  "Greg Abel, chief executive since January, decides what happens to it."  the wheel turns by itself
    loan: S("here's", 640),         // T  "Here's what almost nobody understands. A Treasury bill is a short loan to the US government."
    steps: S("you", 805),           // T  "You pay about $9,894 for a three-month bill. Three months later, the government pays you $10,000."  (the ONE steps chart)
    conveyor: S("berkshire", 1015), // C  "Berkshire does that with hundreds of billions."  hundreds of blocks leave on a conveyor stream
    fill: S("at", 1105),            // C  "At the late-November bill rate, its pile earns about $15 billion a year before tax."  (the ONE fill)
    perday: S("that's", 1275),      // C  "That's the $42 million a day."  the counter returns beside the full column
    bars: S("after", 1330),         // B  "After tax, it's more than Berkshire earns from its own railroad, BNSF."  (the ONE bar scene, the light frame)
    honest1: S("now", 1470),        // B  "Now, the honest part. Supporters call the cash dry powder, ready for a giant deal."
    honest2: S("critics", 1630),    // B  "Critics say it's too much money earning bill rates instead of owning businesses."
    question: S("so", 1750),        // V  "So be honest. Would you keep that much in cash, or put it to work? Tell us below." (+ BANKER$ close)
  };

  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
