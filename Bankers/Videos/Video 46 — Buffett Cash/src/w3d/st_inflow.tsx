// @ts-nocheck
// ★ V46 v2 (2026-12-21), builder V — INFLOW (131–253): "The US government pays it about $42 million a day."
//   No cut: the hook's push carries on, slowly, straight down the aisle (z only). $352 BILLION fades as the sentence starts; from "pays" (156)
//   cash blocks drop one by one onto a pallet in the aisle and tumble to rest, and the floating figure (clean46 FigureFloat, the same as the
//   perday station's) counts $0M → $42M on "$42 million" (176), PER DAY under it. No flip board (Timur, 2026-12-21).
import React from "react";
import { WIN } from "./windows";
import { VScene } from "./v49_world";
import { straightMove } from "./v49_cam";
import { O_VAULT, LIGHT_OPEN, AXIS, HOOK_END_Z } from "./st_hook";
const w0 = WIN().inflow, CUT = WIN().dec1.start;
const shots = () => straightMove(134, CUT - 2, [0, AXIS.y, HOOK_END_Z], [0, AXIS.y, -3.0], AXIS.aim, 32, { k: 3, step: 8, bLast: CUT + 8 });
const Scene = ({ f }) => (f >= 140 && f <= CUT ? <VScene f={f} mode="inflow" /> : null);
// the dec1 station (same origin) overlaps 245–261: this one's light carries alone until the cut, then hands over
const lightGain = (f) => (f <= CUT ? (f >= WIN().dec1.start - 8 ? 2 : 1) : 0);
export const ST = { id: "inflow", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT_OPEN, lightGain, shots, Scene, sfx: () => [] };
