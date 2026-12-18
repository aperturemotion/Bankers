// @ts-nocheck
// ★ V41 station LINE (rule's cut → the end, origin [0,0,0]; builder A) — THE CALENDAR VAULT, the wall left of the dock door.
//   "He spent 60 years building the fortune. His children have eight to give it away."  (+ the BANKER$ close from ~1916)
//   · ARRIVAL (cut from E's push into the pull quote's paper): square on the stacked torn pages of 1965 … 1970 — the spines of the first
//     column fill the frame — and one slow pull-back into a lateral glide along the long low wall of torn year-blocks, 1965 … 2026
//     ("He spent 60 years building the fortune.");
//   · "His children have eight to give it away." — the glide ends settled on the walnut cubby cabinet after the wall: eight fresh calendar
//     pads stamped 2027 … 2034, their brass picture lights coming on warm one after another from "eight";
//   · the last shot creeps gently on; the integrator's outro pulls back along the view under the BANKER$ close.
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { clamp01 } from "./kit";
import { Vault, SCONCES } from "./a_vault";
import { LineWall, LW_FACE } from "./a_linewall";
import { Calendar } from "./a_calendar";
import { YearBlocks, YearCabinet, blockAt, colX, YB, CAB, CAB_H } from "./a_years";

const T = () => ({ start: WIN().line.start, sixty: wAt("60 years", 1700), fortune: wAt("fortune.", 1700), his: wAt("his", 1830), eight: wAt("eight", 1830), away: wAt("away.", 1880) });
export const LAMPS = () => { const t = T(); return Array.from({ length: 8 }, (_, k) => t.eight + 1 + k * 3.4); };
const litAt = (f) => LAMPS().map((a) => clamp01((f - a) / 4));
const PAGES = [3, 4, 5, 6, 7].map((d) => ({ d, th: 0, p: 1.7 }));
// rev 1: the sconce left of the door (x −4.6) is mounted on its stile's face in front of the line's panelling (the others as in the hook)
const LINE_SCONCES = SCONCES.map(([x, y, z, i]) => [x, y, x < -2 && x > -7 ? LW_FACE : z, i]);
const Scene = ({ f }) => (
  <group>
    <Vault roll={0} sconces={LINE_SCONCES} />
    <LineWall />
    <Calendar pages={PAGES} torn={null} yr={{ from: 2034, to: 2034, k: 0 }} />
    <YearBlocks />
    <YearCabinet lit={litAt(f)} />
  </group>
);
const shots = () => {
  const t = T(), s = t.start, c0 = blockAt(1968), cx = CAB.x, cy = CAB.y0 + CAB_H / 2;
  const front = YB.zBack + YB.d;
  return [
    // the cut: square on the stacked spines of 1965 … 1988 (columns 0–2 fill the frame), from E's pull-quote paper
    { a: s, b: s, cut: true, pos: [colX(1) + 0.03, 0.31, front + 0.98], target: [colX(1), 0.3, front], fov: 40 },
    // "He spent 60 years building the fortune." — one slow pull-back into a lateral glide along the wall (the camera looks along it)
    { a: s + 2, b: t.fortune + 10, pos: [colX(1) + 0.1, 0.88, 1.75], target: [colX(3) + 0.12, 0.3, front], fov: 40 },
    // "His children have eight to give it away." — on along the wall and up to the cabinet: settled square on the eight pads
    // rev 1 (Timur: "make sure it's centred at the end"): the settle and the creep are square on the cabinet's centre (x = CAB.x)
    { a: t.fortune - 12, b: t.eight + 22, pos: [cx, cy + 0.06, 2.95], target: [cx, cy - 0.04, 0.15], fov: 36 },
    // a gentle creep in through the close (the outro pulls back along this view)
    { a: t.eight + 22, b: s + 270, pos: [cx, cy + 0.04, 2.72], target: [cx, cy - 0.04, 0.15], fov: 36 },
  ];
};
const sfx = () => LAMPS().map((a) => cueAt("flick", Math.round(a), 3, 0.11));   // each picture light's switch
const W0 = () => WIN().line;
export const ST = { id: "line", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [-3.4, 0.75, 0.3], shadowBox: 2.0, keyI: 2.2, fillI: 0.38, rimI: 1.3, key: [-7, 8, 3.6] }, shots, Scene, sfx };
