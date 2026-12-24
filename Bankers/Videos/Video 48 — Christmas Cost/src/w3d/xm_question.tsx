// @ts-nocheck
// ★ V48 builder F — QUESTION: "So be honest. Are you flying, driving or staying home for Christmas? Tell us below."
//   Cut in on the hall lamp (the runway light's place in the frame), the door's panes and the snow beside it; one glide comes down to the console: a plane ticket
//   drops on "flying," (FLYING), car keys land in their tray on "driving" (DRIVING), and the move eases back to the cocoa mug (HOME) and the slippers under it on
//   "staying home"; then a slow push carries on under the BANKER$ close to the film's last frame.
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { glide } from "./cameq_glide";
import { Hall, Ticket, Keys, LAMP, TICKET, KEYS } from "./f48_hall";
import { Falling } from "./f48_gifts";
const O = [5000, 0, 400];
const w = (p) => [p[0] + O[0], p[1], p[2] + O[2]];
const W = () => WIN().question, FL = () => wAt("flying", W().start), DR = () => wAt("driving", W().start), HO = () => wAt("home", W().start);
const shots = () => glide([
  { pos: w([0.5, 1.5, 1.75]), target: w([-0.36, 1.27, -0.25]), fov: 43 },
  { pos: w([0.288, 1.74, 0.82]), target: w([0.212, 0.86, -0.13]), fov: 41 },
  { pos: w([0.3, 1.84, 1.02]), target: w([0.27, 0.515, -0.1]), fov: 41 },
  { pos: w([0.285, 1.79, 0.97]), target: w([0.272, 0.53, -0.105]), fov: 41 },
], { a: W().start, e: W().end + 8, settle: { k: 2, f: HO() + 12 }, v0: 0.5, ramp: [0.35, 0.65] });
const Scene = ({ f }) => (<Hall f={f} f0={W().start + 60}>
  <Falling f={f} land={FL()} p={[TICKET[0], TICKET[1] + 0.0008, TICKET[2]]} ry={0.1} foot={[0.3, 0.138]} spin={[0.9, 0.7, -0.6]} opt={{ vx: 0.012, vz: 0.05, vy: 0.07 }}><Ticket /></Falling>
  <Falling f={f} land={DR()} p={[KEYS[0], KEYS[1] + 0.0056, KEYS[2]]} ry={0.1} spin={[2.6, 2.2, 1.4]} opt={{ vx: 0.02, vz: 0.05 }}><Keys /></Falling>
</Hall>);
export const ST = { id: "question", origin: O, get from() { return W().start - 8; }, get to() { return W().end + 8; },
  light: { target: [0.25, 0.8, -0.05], shadowBox: 1.5, keyI: 1.25, keyColor: "#DDE6F6", fillI: 0.34, rimI: 0.5, key: [-1.15, 1.75, 1.7] }, shots, Scene,
  sfx: () => [cueAt("ov_paper_flutter", FL() - 6, 16, 0.12), cueAt("f45_set", DR(), 15, 0.3)] };
