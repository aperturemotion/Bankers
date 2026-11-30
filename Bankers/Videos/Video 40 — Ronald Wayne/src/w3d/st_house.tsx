// @ts-nocheck
// ★ V40 station HOUSE (builder D): "Wayne had a house, and had already lost a slot machine company."
//   Wayne's 1970s California ranch house at blue hour (d_house.tsx, origin [1500, 0, 0]); exit (st_exit.tsx) is the same set.
//   start (cut, boundary 7: C cranes up out of the garage into the night sky) — the frame is navy sky over the roofline's palms.
//   start → "house,"  one crane DOWN out of the sky, tilting onto the house: the long low roof, the lit picture window, the carport with
//                     the mid-70s sedan, the garage, its door up and its work light on.
//   "and had already lost …" → "company."  one slow push up the drive to the open garage: the dusty slot machine under the cage lamp
//                     (on "slot machine"), the workbench beside it — and on into exit (continuous: no cut at the station boundary).
import React from "react";
import { Sky } from "./kit";
import { WIN, wAt } from "./windows";
import { HouseSet, HOUSE_O, HOUSE_KEY, SLOT_AT } from "./d_house";

const A = (p) => [p[0] + HOUSE_O[0], p[1] + HOUSE_O[1], p[2] + HOUSE_O[2]];
const W0 = () => WIN().house;
const T = () => { const w = W0(); return { start: w.start, end: w.end, house: wAt("house,", w.start), slot: wAt("slot", w.start), company: wAt("company.", w.start) }; };
// the set's ONE light (exit uses the same, so the two stations' lights sum to exactly one while both are mounted)
export const HOUSE_LIGHT = { target: [3, 0, 2], key: HOUSE_KEY, keyColor: "#C4D8F6", shadowBox: 16, keyI: 2.0, fillI: 0.34, rimI: 1.1 };
// the machine's face (the aim of the push)
export const SLOT_AIM = [SLOT_AT[0], 1.05, SLOT_AT[2]];

const shots = () => {
  const t = T();
  return [
    // the match from C's night sky: navy sky over the roofline, the fan palms' crowns low in the frame
    { a: t.start, b: t.start, cut: true, pos: [3.4, 7.6, 25], target: [2.6, 16.6, -2], fov: 48 },
    // one crane down out of the sky onto the house: the house is in frame on "house,"
    { a: t.start, b: t.house + 10, pos: [3.0, 2.35, 21.5], target: [3.9, 1.8, 2.0], fov: 46 },
    // a slow drift on toward the house while "and had already lost …" begins
    { a: t.house + 2, b: t.slot - 10, pos: [4.6, 2.1, 18.0], target: [5.6, 1.6, 1.5], fov: 44 },
    // one slow push up the drive to the open garage: the slot machine under its work light, on "slot machine"
    { a: t.slot - 20, b: t.end + 12, pos: [7.3, 1.5, 4.7], target: [SLOT_AIM[0] + 0.25, SLOT_AIM[1] - 0.05, SLOT_AIM[2]], fov: 38 },
  ].map((sh) => ({ ...sh, pos: A(sh.pos), target: A(sh.target) }));
};
// the set is drawn by ONE station at a time (house until exit starts, exit from then on) — two copies would z-fight
const Scene = ({ f }) => (f < WIN().exit.start ? (
  <group>
    <Sky zenith="#020E22" mid="#0A2A56" horizon="#4F7DBA" glowAt={0.5} />
    <HouseSet f={f} />
  </group>
) : null);
const Overlay = () => null;
// nothing visibly acts here (the house holds, the machine is dead): no sound (rules 14–18)
const sfx = () => [];
export const ST = { id: "house", origin: HOUSE_O, from: W0().start - 8, to: W0().end + 8, light: HOUSE_LIGHT, shots, Scene, Overlay, sfx };
