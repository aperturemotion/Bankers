// @ts-nocheck
// ★ V41 station NEWS (builder B) — "Buffett passed away on December 1, at 96. His fortune is put at about $158 billion, almost all of it in
//   Berkshire Hathaway shares."  THE DESK (b_desk41): a dark walnut desk at night in an Omaha office, the green banker's lamp, the blotter.
//   · ARRIVAL (boundary 1): A settles on the calendar page (DECEMBER 3 · 2026) filling ≥ 60 %; a hard cut lands on the morning newspaper's
//     front page at a similar size — the masthead THE OMAHA MORNING POST, WEDNESDAY, DECEMBER 2, 2026, WARREN E. BUFFETT / 1930 – 2026 — and
//     glides slowly down over the dek ("passed away on December 1 in Omaha, at 96") while the line is spoken;
//   · "His fortune is put at about $158 billion," — the camera glides down the page and reaches FORTUNE PUT AT ABOUT $158 BILLION on the word;
//   · "almost all of it in Berkshire Hathaway shares." — it glides right into the lamp's pool onto the stack of engraved BERKSHIRE HATHAWAY
//     INC. CLASS A COMMON STOCK certificates (lit warm under the lamp on "Berkshire Hathaway shares."), then pushes into the top certificate's
//     paper (≥ 70 % of the frame at the window's end) — C lands on its own top certificate (boundary 2).
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { DeskSet, newsPt, certPt, TOP } from "./b_desk41";
import { look, undriftShots } from "./b_cam41";

export const DESK_ORIGIN = [400, 0, 0];
const O = DESK_ORIGIN;
const Scene = ({ f }) => <DeskSet mode="news" origin={O} />;
const shots = () => {
  const w = WIN().news, s0 = w.start;
  const fDec = wAt("december1", s0), f96 = wAt("96", s0), fFort = wAt("fortune", s0), f158 = wAt("$158billion", s0), fAlmost = wAt("almost", s0), fBerk = wAt("berkshire", s0);
  return undriftShots([
    // the hard cut: the whole front page filling the frame (masthead at the top, the headline, the dek), the camera already gliding
    { a: s0, b: s0, cut: true, ...look(O, newsPt(0.5, 0.42), 0.92, 82, 2, 38) },
    // "Buffett passed away on December 1, at 96." — a slow glide in to the headline and the dek
    { a: s0 + 1, b: f96 + 8, ...look(O, newsPt(0.5, 0.29), 0.84, 77, 1, 38) },
    // "His fortune is put at about $158 billion," — down the page to the second headline, reached on the figure
    { a: fFort - 10, b: f158 + 6, ...look(O, newsPt(0.42, 0.675), 0.8, 70, -2, 38) },
    // held, creeping in while the figure is spoken
    { a: f158 - 2, b: f158 + 44, ...look(O, newsPt(0.43, 0.685), 0.76, 70, -3, 38) },
    // "almost all of it in Berkshire Hathaway shares." — right into the lamp's pool onto the whole certificate stack
    { a: f158 + 36, b: fBerk + 10, ...look(O, certPt(0.5, 0.56), 1.0, 54, -15, 38) },
    // … and up over it to the straight-down, upright top certificate at ~85 % of the frame width (C's arrival matches)
    { a: fBerk - 6, b: w.end - 6, at: w.end - 6, ...look(O, certPt(0.5, 0.5), 0.9, 87, 0, 38) },
  ]);
};
const sfx = () => [];
export const ST = {
  id: "news", origin: O, from: WIN().news.start - 8, to: WIN().news.end + 8,
  light: { target: [0.03, TOP, 0.05], shadowBox: 0.62, keyI: 1.1, fillI: 0.24, rimI: 0.8, key: [-4, 8, 5] },
  shots, Scene, sfx,
};
