// @ts-nocheck
// ★ V48 — THE SCENE WINDOWS (one per sentence group; the integrator owns this file). Frames are the film's frames (30 fps, one clock).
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
    // ★ V48 ChristmasCost (2026-12-23): sixteen windows, none over 7 s of picture (the question carries the BANKER$ close). Builder in brackets.
    hook: 0,                               // A  "Christmas costs 9.1% more than a year earlier."  snowy town at dusk → living-room window, CHRISTMAS +9.1% tag
    depart: S("the", 60),                  // A  "The gifts aren't the main reason."  out of the window, over the roofs → airport departures hall, board +29.7% AIRFARE
    aisle: S("finder"),                    // B  "Finder built a Christmas basket from 13 categories in the government's price data."  store aisle, basket fills
    checkout: S("from", wAt("data.")),     // B  "From November to November, it rose 9.1%, while overall inflation was 3.7%."  two receipts on one scale
    shop: S("gifts", wAt("inflation")),    // C  "Gifts rose 4.3%."  toy and jewelry shop window, snow
    dinner: S("food"),                     // C  "Food for hosting, 3%."  dinner table being set
    highway: S("travel"),                  // D  "Travel rose 21%."  snowy highway at night, tail lights, TRAVEL +21%
    gate: S("airfares"),                   // E  "Airfares jumped 29.7%,"  airport gate, jet bridge, snow
    pump: S("and", wAt("airfares")),       // D  "and gasoline 22.2%."  gas station canopy at night, pump display
    scale1: S("here's"),                   // F  "Here's what almost nobody understands. A price index isn't a simple average of prices."  study, brass balance scale
    envelopes: S("it's", wAt("prices.")),  // C  "It's a weighted basket. Each item counts by how much households actually spend on it."  kitchen island, cash stacks to scale
    scale2: S("so", wAt("households")),    // F  "So when one big part of the holiday jumps, it drags the whole number up."  the suitcase tips the scale, needle to +9.1%
    checkin: S("aaa's"),                   // E  "AAA's booking data puts the average ... flight at about $1,000, up 14%."  check-in counter, boarding pass
    interstate: S("now"),                  // D  "Now, the honest part. AAA still expects about 121 million Americans to travel, almost exactly the record."
    runway: S("but"),                      // E  "But it expects fewer to fly: 7.94 million, down from 8.1 million."  quiet runway at dawn
    question: S("so", wAt("but")),         // F  "So be honest. Are you flying, driving or staying home for Christmas? Tell us below." (+ BANKER$ close)
  };


  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
