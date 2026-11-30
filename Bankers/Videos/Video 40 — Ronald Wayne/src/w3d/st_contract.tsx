// @ts-nocheck
// ★ V40 station CONTRACT (builder B): "Wayne typed the contract: 45% each for them, 10 for him, to break the tie." (567–724)
//   Wayne's desk under the window (same set as `atari`, the other corner): the blue electric typewriter typing PAGE 1 of the shared
//   partnership agreement (p_props contractTex(0, false) — the same text and layout, revealed row by row as the element moves and the
//   paper rises out of the platen; b_type.tsx reads the rows from the shared page itself). The ownership rows land on their words:
//   WOZNIAK 45% on "45%", JOBS 45% on "each", WAYNE 10% on "10"; clause 3 is typed under "to break the tie".
//   · ARRIVAL (cut at start): C pushes into the garage workbench's wood; we land on the desk's woodgrain beside the typewriter (two
//     pencils on it, the machine's blue flank at the frame edge) and pull back to the typewriter, its page and the lamp.
//   · then ONE slow push to the page as the three rows are typed, ending in the page's paper filling the frame (paper → paper: `mark`
//     lands on the pen-and-ink drawing on the drafting board).
import React from "react";
import { WIN, wAt } from "./windows";
import { undriftShots } from "./b_cam";
import { cueAt } from "../bnx/SfxLayer";
import { Room } from "./b_room";
import { DraftTable } from "./b_draft";
import { Desk, DESK, Typewriter, makeSchedule, pagePt, analysePage } from "./b_type";
import { TABLE_AT } from "./st_atari";

const O = [400, 0, 0];   // the same set as `atari` (the two are never mounted at once)
const Wp = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
export const DESK_AT = [2.9, 0, -1.84];
const TW_AT = [DESK_AT[0] + 0.02, DESK.h, DESK_AT[2] - 0.01];   // the typewriter on the desk (station-local)
export const TC = () => {
  const w = WIN().contract;
  return { start: w.start, end: w.end, p45: wAt("45%", w.start), each: wAt("each", w.start), p10: wAt("10", w.start), tie: wAt("tie.", w.start) };
};
let SCH = null;
const sched = () => { if (!SCH) { const t = TC(); SCH = makeSchedule({ pct: [t.p45, t.each, t.p10] }, t.start); } return SCH; };

const Scene = ({ f }) => {
  const st = sched().at(f);
  return (
    <group>
      <Room />
      <DraftTable position={TABLE_AT} sheet="vellum" />
      <Desk position={DESK_AT}>
        <Typewriter st={st} position={[0.02, DESK.h, -0.01]} />
      </Desk>
    </group>
  );
};
const TWp = (p) => [p[0] + TW_AT[0], p[1] + TW_AT[1], p[2] + TW_AT[2]];
const shots = () => {
  const t = TC(), S = sched(), P = analysePage();
  const tbl = P.bands.filter((b) => b.segs.length >= 2 && b.segs[b.segs.length - 1].x0 > P.w * 0.7);
  const rowsY = (tbl[0].y0 + tbl[2].y1) / 2;
  const lineAt = (f) => S.at(f).line;
  // the ownership rows on the page at the moment each shot lands (the paper rises as it is typed)
  const rowsX = (tbl[0].segs[0].x0 + tbl[0].segs[tbl[0].segs.length - 1].x1) / 2;
  const rows = (f) => TWp(pagePt(rowsX, rowsY, lineAt(f)));
  const wood = [TW_AT[0] + 0.3, DESK.h, TW_AT[2] + 0.2];   // the desk top right of the machine, in front of the pencils
  const r1 = rows(t.p10), r2 = rows(t.end);
  return undriftShots([
    { a: t.start, b: t.start, cut: true, pos: Wp([wood[0] + 0.1, wood[1] + 0.34, wood[2] + 0.22]), target: Wp(wood), fov: 40 },
    // pull back to the typewriter, the page and the lamp as "Wayne typed the contract" — the page's top rows already typed
    { a: t.start + 1, b: t.p45 + 6, pos: Wp([TW_AT[0] + 0.5, TW_AT[1] + 0.55, TW_AT[2] + 0.98]), target: Wp([TW_AT[0] - 0.02, TW_AT[1] + 0.16, TW_AT[2] - 0.05]), fov: 40 },
    // one slow push to the page while WOZNIAK 45%, JOBS 45% and WAYNE 10% type
    { a: t.p45 - 4, b: t.p10 + 14, pos: Wp([r1[0] + 0.1, r1[1] + 0.1, r1[2] + 0.36]), target: Wp(r1), fov: 40 },
    // … ending in the page: the paper fills the frame (paper → paper into `mark`)
    { at: t.end, a: t.p10 + 6, b: t.end + 8, pos: Wp([r2[0] + 0.02, r2[1] + 0.06, r2[2] + 0.29]), target: Wp(r2), fov: 40 },
  ]);
};
const sfx = () => {
  const t = TC(), S = sched();
  const cues = [];
  S.runs.forEach(([a, b]) => {
    const A = Math.max(t.start, Math.round(a)), B = Math.min(t.end + 2, Math.round(b) + 1);
    if (B - A >= 2) cues.push({ ...cueAt("typing", A, B - A, 0.34), fade: 3 });
  });
  S.returns.forEach((r) => { if (r >= t.start && r <= t.end) cues.push(cueAt("ee_click_click_01", r + 1, 6, 0.35)); });
  return cues;
};
export const ST = {
  id: "contract", origin: O, from: WIN().contract.start - 8, to: WIN().contract.end + 8,
  light: { target: [2.9, 0.9, -1.85], shadowBox: 2.2, keyI: 0.3, fillI: 0.14, rimI: 0.5, key: [-5, 9, 6] },
  shots, Scene, sfx,
};
