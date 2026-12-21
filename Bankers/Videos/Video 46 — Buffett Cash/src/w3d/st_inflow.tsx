// @ts-nocheck
// ★ V46 BuffettCash, builder V — INFLOW (131–253): "The US government pays it about $42 million a day."
//   No cut: the hook's flight into the vault settles over the aisle; the T-bill stream (banded bricks with Treasury-seal paper straps)
//   rides the roller conveyor in through the door behind the camera and away down the aisle, under the split-flap counter on the
//   conveyor's gantry (faces the door), which runs
//   $0M → $42M from "pays" (156) to "$42 million" (176), PER DAY under it; settled and readable 190 → the cut at 253.
import React from "react";
import { WIN } from "./windows";
import { VScene } from "./v47_scene";
import { O_VAULT, LIGHT_OPEN } from "./st_hook";
const w0 = WIN().inflow, CUT = WIN().dec1.start;
const shots = () => [
  { a: 136, b: 190, pos: [-1.0, 3.9, -3.3], target: [-1.0, 1.75, -14], fov: 36 },
  { a: 190, b: 300, pos: [-1.0, 3.82, -4.3], target: [-1.0, 1.78, -14], fov: 36 },
];
const Scene = ({ f }) => (f >= 140 && f <= CUT ? <VScene f={f} mode="inflow" /> : null);
// the dec1 station (same origin, its own low light) overlaps 245–261: this one's light carries alone until the cut, then hands over
const lightGain = (f) => (f <= CUT ? (f >= WIN().dec1.start - 8 ? 2 : 1) : 0);
export const ST = { id: "inflow", origin: O_VAULT, from: w0.start - 8, to: w0.end + 8, light: LIGHT_OPEN, lightGain, shots, Scene, sfx: () => [] };
