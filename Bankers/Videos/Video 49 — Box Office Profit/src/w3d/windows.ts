// @ts-nocheck
// ★ V49 — THE SCENE WINDOWS (one per sentence group; the integrator owns this file). Frames are the film's frames (30 fps, one clock).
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
    // ★ V49 BoxOfficeProfit (2026-12-25): thirteen windows = thirteen places. Builder in brackets.
    hook: 0,                                 // A  "Avengers: Doomsday made a billion dollars in six days. It may not have made a cent of profit."  night street → theater → empty auditorium, the penny
    street: S("by"),                         // B  "By December 21, the movie had sold about $1.08 billion of tickets worldwide."  rainy neon street overseas, the ticket strip
    splice: S("but", wAt("worldwide.")),     // B  "But theaters generally keep about half."  macro, film-splicing bench
    backlot: S("that"),                      // C  "That leaves Disney with roughly $540 million."  sunny studio backlot, the half-reel on a cart
    corridor: S("then"),                     // C  "Then come the bills. Disney hasn't said what the movie cost."  dim office corridor, BUDGET door
    stage: S("forbes"),                      // D  "Forbes estimates $650 million to make it,"  effects soundstage, performer on wires
    rooftop: S("$258 million"),              // D  "$258 million to market it,"  city rooftop at sunrise, the billboard unrolls
    dock: S("and", wAt("market")),           // E  "and $357 million for distribution and other costs."  freight dock at dawn, cinema-drive cases
    stadium: S("on", wAt("costs.")),         // E  "On those numbers, it needs about $2.5 billion in ticket sales to break even."  aerial, empty stadium at dusk, 43% of seats lit
    booth: S("here's"),                      // F  "Here's what almost nobody understands. Box office isn't profit. It isn't even what the studio takes home."  ticket booth, the $20 bill
    comics: S("in", wAt("home.")),           // F  "In 2019, Avengers: Endgame sold $2.8 billion of tickets. Deadline estimated Disney's share at $1.18 billion."  comic shop, two stacks to scale
    track: S("now"),                         // G  "Now, the honest part. Other estimates put break-even far lower, … And the Forbes figure leaves out merchandise."  running track, golden hour; toy stall
    question: S("so", wAt("merchandise.")),  // A  "So be honest. Did you think a billion dollars meant a profit? Tell us below." the penny again (+ BANKER$ close)
  };
  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
