// @ts-nocheck
// ★ V40 station CONTRACT (builder B): "Wayne typed the contract: 45% each for them, 10 for him, to break the tie." (567–724)
//   Wayne's desk beside his drafting table on the Atari floor: the blue golf-ball electric typewriter typing PAGE 1 of the shared
//   partnership agreement (p_props contractTex(0, false) — the same text and layout; b_type reads the rows from the shared page itself).
//   ★ rev 1 (Timur: "the printing machine a lot more realistic and the typing a lot more detailed"): one character every 1.25 frames — the
//   element turns and tilts to its glyph, then strikes through the rising ribbon onto the paper; the character appears exactly there; a key
//   goes down with every strike; the paper rises a line at each return. WOZNIAK 45% lands on "45%", JOBS 45% on "each", WAYNE 10% on "10".
//   · ARRIVAL (rev 2, Timur: "straight away change it to the type machine"): C's start ends on the Apple-1 board; a HARD CUT at the window's
//     start straight onto the Selectric already typing — a lit, composed three-quarter view of the whole machine on Wayne's desk (the page,
//     the element, the keyboard, the desk lamp's pool), the camera already gliding slowly in (no paper-size close-up, no blank frame);
//   · then ONE slow push to the page as the ownership rows are typed, ending in the rows filling the frame (paper → paper into `mark`).
import React from "react";
import { WIN } from "./windows";
import { undriftShots } from "./b_cam";
import { cueAt } from "../bnx/SfxLayer";
import { pagePt, analysePage } from "./b_type";
import { Floor, TW_AT, sched, TC } from "./b_floor";
import { ATARI_ORIGIN } from "./st_atari";

const O = ATARI_ORIGIN;   // the same set as `atari` (the two are never mounted at once)
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export { TC };
const Scene = ({ f }) => <Floor sheet="vellum" st={sched().at(f)} />;
const TWp = (p) => [p[0] + TW_AT[0], p[1] + TW_AT[1], p[2] + TW_AT[2]];
const shots = () => {
  const t = TC(), S = sched(), P = analysePage();
  const tbl = P.bands.filter((b) => b.segs.length >= 2 && b.segs[b.segs.length - 1].x0 > P.w * 0.7);
  const rowsY = (tbl[0].y0 + tbl[2].y1) / 2, rowsX = (tbl[0].segs[0].x0 + tbl[0].segs[tbl[0].segs.length - 1].x1) / 2;
  const lineAt = (f) => S.at(f).line;
  const rows = (f) => TWp(pagePt(rowsX, rowsY, lineAt(f)));
  const r1 = rows(t.p10), r2 = rows(t.end);
  return undriftShots([
    // the hard cut: the whole machine typing, from the front right and above, already gliding slowly in …
    { a: t.start, b: t.start, cut: true, pos: Wp([TW_AT[0] + 0.45, TW_AT[1] + 0.52, TW_AT[2] + 1.1]), target: Wp([TW_AT[0] - 0.02, TW_AT[1] + 0.15, TW_AT[2] - 0.03]), fov: 40 },
    // … while "Wayne typed the contract" (≈ 2 mm/f)
    { a: t.start + 1, b: t.p45 + 4, pos: Wp([TW_AT[0] + 0.39, TW_AT[1] + 0.49, TW_AT[2] + 1.0]), target: Wp([TW_AT[0] - 0.02, TW_AT[1] + 0.16, TW_AT[2] - 0.04]), fov: 40 },
    // one slow push to the page while WOZNIAK 45%, JOBS 45% and WAYNE 10% type …
    { a: t.p45 - 4, b: t.p10 + 14, pos: Wp([r1[0] + 0.1, r1[1] + 0.1, r1[2] + 0.4]), target: Wp(r1), fov: 40 },
    // … ending in the rows filling the frame (paper → paper into `mark`)
    { at: t.end, a: t.p10 + 6, b: t.end + 8, pos: Wp([r2[0] + 0.02, r2[1] + 0.06, r2[2] + 0.29]), target: Wp(r2), fov: 40 },
  ]);
};
const sfx = () => {
  const t = TC(), S = sched();
  const cues = [];
  S.runs.forEach(([a, b]) => {
    const A = Math.max(t.start, Math.round(a)), B = Math.min(t.end + 2, Math.round(b) + 1);
    if (B - A >= 2) cues.push({ ...cueAt("typing", A, B - A, 0.3), fade: 3 });
  });
  S.returns.forEach((r) => { if (r >= t.start && r <= t.end) cues.push(cueAt("ee_click_click_01", r + 1, 6, 0.35)); });
  return cues;
};
export const ST = {
  id: "contract", origin: O, from: WIN().contract.start - 8, to: WIN().contract.end + 8,
  light: { target: [2.45, 0.9, 1.0], shadowBox: 2.4, keyI: 0.32, fillI: 0.16, rimI: 0.5, key: [-5, 9, 6] },
  shots, Scene, sfx,
};
