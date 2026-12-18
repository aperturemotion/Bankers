// @ts-nocheck
// ★ V41 builder H: the ORIGINAL calendar-vault hook, kept for reference and UNREGISTERED (Timur picked the domino line, 2026-12-02 — see st_hook.tsx).
// ★ V41 station HOOK (0 → news's cut, origin [0,0,0]; builder A) — THE CALENDAR VAULT.
//   "Warren Buffett's three children now have to give away about $53 million. Every day. For 8 years."
//   · frame 0, already moving: a foundation's marble vault at night — the steel dock door (cool blue beyond), the big tear-off day calendar
//     on the wall above it (WEDNESDAY · DECEMBER 2 · 2026, the brass YEAR flip-plate at 2026), and before the door, on its roller track, a
//     pallet of 53 bricks of $100 notes; one slow glide toward the pallet;
//   · "$53 million." (83): the load's paper band reads $53,000,000, square in the frame;
//   · "Every day." (140): the pallet rolls out through the door on its rollers; the camera cranes up the wall as the top page peels and
//     tears off (rip on "day.") and floats down to the floor — THURSDAY · DECEMBER 3 · 2026 is the new top page;
//   · "For 8 years." (169): the door's draught riffles the pages (they fall back flat) while the YEAR plate flips 2027 … 2034, landing on
//     2034 before the cut; the camera settles square on the calendar (the page ≈ 60 % of the frame) — B lands on the newspaper page.
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease } from "./kit";
import { Vault, TRACK, TRACK_TOP } from "./a_vault";
import { Calendar, tornPose, riffleTh, CAL, PAD } from "./a_calendar";
import { Pallet53 } from "./a_pallet";
import { MovingBlob } from "./a_shade";

const T = () => {
  const every = wAt("every"), fr = wAt("for", 160);
  return { d53: wAt("$53 million."), every, day: wAt("day."), fr, yrs: wAt("8 years.") };
};
export const PAL_Z0 = 1.25;
// the pallet rolls out on "Every" at a believable pace (≈ 1 m/s at most), through the door by the cut
export const palletZ = (f) => { const t = T(); return PAL_Z0 - 2.0 * ease(f, t.every + 1, t.every + 112); };
export const tearT = () => { const t = T(); return { t0: t.every + 3, t1: t.day - 1, tl: t.day + 46 }; };
export const riffleT = () => { const t = T(); return { a: t.fr + 4, b: t.yrs + 20 }; };
export const FLIPS = () => { const t = T(); return Array.from({ length: 8 }, (_, i) => t.fr + 6 + i * 3.3); };
export const yearState = (f) => {
  const F = FLIPS(); let i = 0; while (i < F.length && F[i] <= f) i++;
  if (i > 0 && f < F[i - 1] + 3) return { from: 2026 + i - 1, to: 2026 + i, k: (f - F[i - 1]) / 3 };
  return { from: 2026 + i, to: 2026 + i, k: 0 };
};
const Scene = ({ f }) => {
  const tt = tearT(), rf = riffleT();
  const tp = tornPose(f, tt.t0, tt.t1, tt.tl);
  const rth = riffleTh(f, rf.a, rf.b, 5);
  const pages = [];
  if (tp.attached) pages.push({ d: 2, th: tp.th, p: 2.2 });
  [3, 4, 5, 6, 7].forEach((d, k) => pages.push({ d, th: rth[k], p: 2.3 }));
  const pz = palletZ(f), roll = (PAL_Z0 - pz) / TRACK.rollR;
  return (
    <group>
      <Vault roll={roll} />
      <Calendar pages={pages} torn={tp.attached ? null : { ...tp, d: 2 }} yr={yearState(f)} />
      <group position={[0, TRACK_TOP + 0.001, pz]}><Pallet53 /></group>
      {/* the load's soft contact dark on the floor and rollers under it (leaning away from the key: back and right) */}
      <MovingBlob p={[0.06, 0.0035, pz - 0.05]} w={1.5} d={1.3} k={0.62} kind="rect" />
      <MovingBlob p={[0.04, TRACK_TOP + 0.0015, pz - 0.03]} w={1.32} d={1.12} k={0.35} kind="rect" />
    </group>
  );
};
export const CAL_CY = () => (CAL.y + PAD.top - PAD.h) / 2 + 0.25;   // the framing's centre: between the page's middle and the header
const shots = () => {
  const t = T(), end = WIN().hook.end, cy = CAL_CY();
  return [
    // frame 0: wide and already gliding — the door, the calendar over it, the pallet on its track
    { a: -6, b: -6, pos: [-1.9, 1.6, 7.6], target: [0.0, 1.9, 0.6], fov: 42 },
    // "… about $53 million." — one slow glide down and in to the load: the band square and legible by 83
    { a: -6, b: t.d53 + 10, pos: [-0.9, 1.2, 5.5], target: [0.0, 0.62, 1.3], fov: 36 },
    // "Every day." — a slow crane up the wall: the whole calendar over the door, the pallet rolling out below it, the page tearing
    { a: t.d53 + 20, b: t.day + 6, pos: [-0.6, 2.0, 5.4], target: [0.0, 2.2, 0.5], fov: 44 },
    // "For 8 years." — one eased push to the calendar, square on (≈ 60 % of the frame), settled for the cut
    { a: t.day - 4, b: end - 6, pos: [0.05, cy, 2.78], target: [0.0, cy, 0.05], fov: 34 },
    // the last shot keeps creeping gently through end + 8
    { a: end - 6, b: end + 30, pos: [0.04, cy, 2.55], target: [0.0, cy, 0.05], fov: 34 },
  ];
};
const sfx = () => {
  const t = T(), tt = tearT(), out = [];
  out.push({ ...cueAt("ov_drawer", t.every + 1, 66, 0.22), fade: 14 });               // the pallet's rollers
  out.push(cueAt("ee_paper_paper_tear_01", tt.t1 - 8, 12, 0.32));                     // the page tears off
  out.push({ ...cueAt("ov_paper_flutter", riffleT().a, 26, 0.26), fade: 8 });          // the pages riffle
  FLIPS().forEach((x) => out.push(cueAt("flick", Math.round(x), 3, 0.16)));             // the year plate's flaps
  return out;
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [0, 1.9, 0.7], shadowBox: 2.4, keyI: 2.3, fillI: 0.38, rimI: 1.3, key: [-7, 8, 3.6] }, shots, Scene, sfx };
