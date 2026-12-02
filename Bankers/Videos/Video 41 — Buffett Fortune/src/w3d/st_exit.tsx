// @ts-nocheck
// ★ V40 station EXIT (builder D): "Eleven days in, he quit. Jobs mailed him a check for $800. A year later, he took $1,500 more to
//   give up any claim."  The same set as house (d_house.tsx, origin [1500, 0, 0]), continuing house's push without a cut.
//   start → "quit."   the camera glides on into the garage onto the workbench: the typed one-page AMENDMENT, dated April 12, 1976
//                     (the date line on "Eleven days in"), then creeps in until the paragraph "RONALD G. WAYNE hereby withdraws as a
//                     partner" fills the frame on "quit." — the paper fills the frame:
//   "Jobs" (cut)      MATCH CUT paper → paper: the typed envelope "Mr. Ronald G. Wayne" lying on the open door of the curbside mailbox
//                     at the kerb; one slow pull back and up — the mailbox, U.S. MAIL, the street lamp's blue light — as the $800 check
//                     slides out of the envelope onto the door (lands on "$800.").
//   "A year later"    the $1,500 check (1977) comes out of the box over them and settles beside it, on the door (on "$1,500").
//   "give up any claim." → end   REV2: NO crane into the sky — one slow push down into the $1,500 check until its pale printed face
//                     fills the frame at the window's end (boundary exit → cost: E lands on a matching pale newspaper page).
import React from "react";
import { Sky, ease } from "./kit";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { HouseSet, HOUSE_O, PAGE_AT, DOOR_AT, MAIL, MBX } from "./d_house";
import { HOUSE_LIGHT } from "./st_house";
import { CHECK } from "./p_props";

const A = (p) => [p[0] + HOUSE_O[0], p[1] + HOUSE_O[1], p[2] + HOUSE_O[2]];
const W0 = () => WIN().exit;
const T = () => {
  const w = W0(), s = w.start;
  const jobs = wAt("jobs", s), d800 = wAt("$800.", s), d1500 = wAt("$1,500", s), claim = wAt("claim.", s);
  return {
    start: s, end: w.end, eleven: wAt("eleven", s), quit: wAt("quit.", s), jobs, d800, year: wAt("year", s), d1500, give: wAt("give", s), claim,
    cut: jobs + 2,                                   // the match cut (paper → paper), just after "Jobs" begins
    slide800: [d800 - 12, d800 + 8],                 // the $800 check slides out of the envelope, resting during "$800."
    slide1500: [d1500 - 16, d1500 + 2],              // the $1,500 check comes out of the box and settles, on "$1,500"
  };
};
// the page's lines (page uv from the top-left; the page is 0.216 × 0.279, lying at PAGE_AT, turned PAGE_RY about y). off = a camera offset
// in the PAGE's own frame (x along its lines, z toward its foot), so the typed lines sit level in the frame
const PAGE_RY = 0.02;
const onPage = (u, v, off = [0, 0, 0]) => {
  const x = (u - 0.5) * 0.216 + off[0], z = (v - 0.5) * 0.279 + off[2], c = Math.cos(PAGE_RY), s = Math.sin(PAGE_RY);
  return [PAGE_AT[0] + x * c + z * s, PAGE_AT[1] + off[1], PAGE_AT[2] - x * s + z * c];
};
// the envelope on the open door (its centre DOOR_AT(MAIL.env) + 6 mm in x, turned ENV_RY): the typed name sits at uv (0.59, 0.6)
const ENV_RY = 0.035;
const onEnv = (u, v, off = [0, 0, 0]) => {
  const e = DOOR_AT(MAIL.env), x = (u - 0.5) * 0.165 + off[0], z = (v - 0.5) * 0.092 + off[2], c = Math.cos(ENV_RY), s = Math.sin(ENV_RY);
  return [e[0] + 0.006 + x * c + z * s, e[1] + 0.0024 + off[1], e[2] - x * s + z * c];
};
// the $1,500 check at rest on the door (Mail: centre DOOR_AT(MAIL.c1500[1]) − 4 mm in x, turned −0.025): a point on its face (u, v from the
// top-left of its printing; the top of the print is toward the hinge), off = a camera offset in the check's own frame
const C15_RY = -0.025;
const onCheck = (u, v, off = [0, 0, 0]) => {
  const e = DOOR_AT(MAIL.c1500[1]), x = (u - 0.5) * CHECK.w + off[0], z = (v - 0.5) * CHECK.h + off[2], c = Math.cos(C15_RY), s = Math.sin(C15_RY);
  return [e[0] - 0.004 + x * c + z * s, e[1] + 0.0006 + off[1], e[2] - x * s + z * c];
};
const CLOSE = [0, 0.235, 0.11];
// ★ kit.makeCam adds a slow idle drift (±6 cm) to every pose — at 0.26 m off the paper that turned the typed lines 10–15°. A close-up
//   pose subtracts the drift the camera will have at the frame it is meant to be exact on (CLAUDE.md: "undrift … the kit's clock")
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];
const undrift = (p, f) => { const d = DRIFT(f); return [p[0] - d[0], p[1] - d[1], p[2] - d[2]]; };   // the close-up either side of the match cut: 0.26 m off the paper, looking down 65° (the typed lines the same size)
const shots = () => {
  const t = T();
  const mid = DOOR_AT(0.165);
  return [
    // the glide on from house's push into the garage, onto the page on the bench (the date line upper-middle, on "Eleven days in")
    { a: t.start - 12, b: t.eleven + 44, pos: undrift(onPage(0.56, 0.36, [0, 0.82, 0.55]), t.eleven + 40), target: onPage(0.56, 0.36), fov: 34 },
    // the creep in until "… RONALD G. WAYNE hereby withdraws as a partner …" fills the frame (on "quit.")
    { a: t.eleven + 34, b: t.cut, pos: undrift(onPage(0.47, 0.49, CLOSE), t.cut), target: onPage(0.47, 0.49), fov: 34 },
    // MATCH CUT to the envelope's typed name on the open mailbox door: the same framing, the same typed size, paper → paper
    { a: t.cut, b: t.cut, cut: true, pos: undrift(onEnv(0.59, 0.6, CLOSE), t.cut + 1), target: onEnv(0.59, 0.6), fov: 34 },
    // one slow pull back and up: the envelope, the open door, the mailbox; the $800 check slides out on "$800."
    { a: t.cut, b: t.d800 + 34, pos: undrift([mid[0] + 0.04, mid[1] + 0.33, mid[2] + 0.55], t.d800 + 30), target: [mid[0], mid[1] + 0.005, mid[2] - 0.01], fov: 32 },
    // a gentle widening drift as the $1,500 check settles beyond it: the open door with both checks, the mailbox, the detailed shrubs in
    // their mulch bed either side of the post, the sidewalk and the lawn behind (REV2 "the bush … more detailed on second 47")
    { a: t.d800 + 20, b: t.d1500 + 30, pos: [mid[0] + 0.1, mid[1] + 0.7, mid[2] + 1.22], target: [mid[0] - 0.01, mid[1] - 0.1, mid[2] - 0.14], fov: 38 },
    // REV2 EXIT (boundary exit → cost; Timur: "don't go up to the sky again … do the transition straight away from the mailbox"): on
    // "give up any claim." one slow push down into the $1,500 check until its pale printed face (DATE 1977, the $1,500.00 box, DOLLARS,
    // the signature line) fills the frame at the window's end — E lands on a matching pale newspaper page
    { a: t.d1500 - 10, b: t.end, pos: undrift(onCheck(0.865, 0.5, [0, 0.142, 0.046]), t.end), target: onCheck(0.865, 0.5), fov: 22.5 },
    // a last tiny creep on the paper through end + 8 (never still)
    { a: t.end - 2, b: t.end + 14, pos: undrift(onCheck(0.865, 0.49, [0, 0.132, 0.043]), t.end + 8), target: onCheck(0.865, 0.49), fov: 22.5 },
  ].map((sh) => ({ ...sh, pos: A(sh.pos), target: A(sh.target) }));
};
const Scene = ({ f }) => {
  if (f < W0().start) return null;   // house draws the set until this station's window opens
  const t = T();
  const open = f >= t.cut ? 1 : 0;   // the door is already open where the cut lands (the camera is inside the garage before)
  const mail = { door: open, c800: ease(f, t.slide800[0], t.slide800[1]), c1500: ease(f, t.slide1500[0], t.slide1500[1]) };
  return (
    <group>
      <Sky zenith="#020E22" mid="#0A2A56" horizon="#4F7DBA" glowAt={0.5} />
      <HouseSet f={f} mail={mail} />
    </group>
  );
};
const Overlay = () => null;
// subtle, synced, on the visible actions only: each check sliding out across the door (paper on metal), vol ≈ 0.2–0.3
// subtle, synced, on the visible action only: the $1,500 check laid down on the door (paper settling on metal), vol ≈ 0.22
const sfx = () => {
  const t = T();
  return [cueAt("ov_paper_flutter", t.slide1500[0], t.slide1500[1] - t.slide1500[0], 0.22)];
};
export const ST = { id: "exit", origin: HOUSE_O, from: W0().start - 8, to: W0().end + 8, light: HOUSE_LIGHT, shots, Scene, Overlay, sfx };
