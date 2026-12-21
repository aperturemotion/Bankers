// @ts-nocheck
// ★ V47 — THE SCENE WINDOWS (one per sentence group; the integrator owns this file). Frames are the film's frames (30 fps, one clock).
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
    // ★ V47 EquifaxGlitch (2026-12-21): seventeen windows, none over 7 s of picture (the question carries the BANKER$ close). Builder in brackets.
    hook: 0,                          // H  "A computer glitch sent wrong credit scores and data on about 4 million Americans."
    fund: S("equifax", 140),          // H  "Equifax agreed to pay $100 million."  pull back out of the window, the $100M cash block beside the tower
    dates: S("between", 230),         // D  "Between March 17 and April 8, 2022,"  the corridor wall calendar flips
    cables: S("a", 325),              // D  "a coding issue at Equifax sent lenders some wrong credit scores."  fibre pulses → a bank branch screen
    street: S("it", 450),             // R  "It hit people applying for loans, insurance and other services."  spring street, kitchen table
    court: S("equifax", 560),         // C  "Equifax denies breaking the law, but agreed to settle."  Atlanta federal courthouse → courtroom
    porch: S("the", 650),             // R  "The estimated payment is $95 to $280 per valid claim."  snowy porch, mailbox, EST. $95–$280
    office: S("here's", 800),         // I  "Here's what almost nobody understands. Your credit score isn't a fact about you."  home office, laptop
    datacenter: S("it's", 940),       // D  "It's a calculation a computer runs every time a lender asks."  hyperscale aisle, EVERY REQUEST
    macro: S("change", 1040),         // D  "Change the code, and the number changes."  macro on a monitor, one character, the dial
    ratesheet: S("and", 1120),        // C  "And that number helps set your interest rate."  lender's rate sheet, highlight slides up one tier
    mortgage: S("on", 1185),          // I  "On a $400,000 mortgage, a rate a quarter point higher costs about $68 a month."  kitchen at night, statement
    postoffice: S("the", 1360),       // R  "The deadline to file is December 28."  snowy post office, street clock, DEC 28 sign
    doormat: S("eligible", 1440),     // R  "Eligible people were sent a notice with a claim ID."  envelope on a doormat, CLAIM ID window
    honest1: S("now", 1515),          // H  "Now, the honest part. Equifax has said fewer than 300,000 consumers saw their score move 25 points or more."
    cutoff: S("but", 1725),           // C  "But for a borrower near a lender's cutoff, a few points can decide the rate."  approval screen, CUTOFF line
    question: S("so", 1850),          // I  "So be honest. How often do you check your credit score? Tell us below." (+ BANKER$ close)
  };


  const ids = Object.keys(starts), out = {};
  ids.forEach((id, i) => { out[id] = { start: starts[id], end: i + 1 < ids.length ? starts[ids[i + 1]] : TOTAL }; });
  return out;
};
