// @ts-nocheck
// ★ V45 v5 builder H — THE ARMORED TRUCK AT THE BANK'S LOADING DOCK: the shared scene of the hook and the ending (lineT).
//   One place, three states, all a pure function of the frame:
//   · JUNE NIGHT (hook, f < the cut on "Six"): rain-wet asphalt with puddles, the doors shut, the seal tag $1,000,000,000,000 on the
//     handle keeper;
//   · DECEMBER NIGHT (hook, from "Six"): snow on the roof, the dock, the ground, flakes falling; no seal; the lock rods turn, the doors
//     swing open (heavy, ≤ 2°/f, caught by their hold-backs), the interior lights come on — the box is EMPTY;
//   · DECEMBER DAWN (lineT): the same, doors open, the LED quote board across the street lit: SPCX $152.41 DEC 17 CLOSE → MARKET OPEN.
import React from "react";
import { wAt } from "./windows";
import { ease, Sky } from "./kit";
import { ArmoredTruck } from "./h46_truck";
import { DockSet } from "./h46_set";
import { useH46Invalidate } from "./h46_tex";
import { useThree } from "@react-three/fiber";

const D2R = Math.PI / 180;
// the heavy door: velocity ramps up over `up` frames to vmax (°/f), then falls linearly to vEnd over T frames; there the hold-back
// catches it (a small damped recoil, ≤ 1°); returns degrees
export const doorDeg = (f, a, { up = 10, vmax = 1.95, T = 90, vEnd = 0.3, rec = 0.9 } = {}) => {
  const t = f - a;
  if (t <= 0) return 0;
  const sm = (x) => x * x * (3 - 2 * x);
  if (t <= up) { // ∫ vmax · smoothstep(τ/up) dτ, numerically exact enough at frame steps
    let s = 0; const n = 24; for (let i = 0; i < n; i++) s += sm(((i + 0.5) / n) * (t / up)); return vmax * (s / n) * t;
  }
  const A0 = vmax * up * 0.5;   // ∫0^up smoothstep = up / 2
  const u = Math.min(t - up, T);
  const ang = A0 + vmax * u - ((vmax - vEnd) * u * u) / (2 * T);
  if (t - up <= T) return ang;
  const k = t - up - T;   // the catch: a short recoil, damped
  return ang - rec * Math.sin((k / 9) * Math.PI) * Math.exp(-k / 7) * (k < 30 ? 1 : 0);
};
export const H46 = () => {
  const six = wAt("six", 100), isnt = wAt("isn't", 140);
  return {
    six,                                   // the June → December cut
    tri: wAt("trillionaire", 50),          // the tag framing lands
    handleR: [isnt - 21, isnt - 5],        // the right rod turns, its cams leave the keepers
    handleL: [isnt - 13, isnt + 1],
    doorR: isnt - 2,                       // the right leaf starts to swing (its catch at doorR + up + T)
    doorL: isnt + 6,
    lightOn: [isnt + 3, isnt + 7],         // the interior lights (the door switch)
  };
};
export const T_R = { up: 10, vmax: 1.95, T: 75, vEnd: 0.3, rec: 0.7 }, T_L = { up: 10, vmax: 1.9, T: 67, vEnd: 0.3, rec: 0.7 };
export const catchAt = (a, p) => a + p.up + p.T;

export const TruckScene = ({ f, mode }) => {
  // mode: "hook" | "lineT"
  useH46Invalidate();
  const h = H46();
  // ★ v6 (Timur): the snow (falling, on the ground, on the truck) is there from frame 0 and constant through the whole hook, and the
  //   SECURITY SEAL stays on the right leaf's keeper through the cut (and later, the same truck): one December picture throughout;
  //   the cut on "Six" stays a cut in the camera (Main: SAME_ORIGIN_CUTS 118)
  const open = mode === "lineT";
  const dR = doorDeg(open ? 999 : f, h.doorR, T_R), dL = doorDeg(open ? 999 : f, h.doorL, T_L);
  const hR = open ? 1.45 : 1.45 * ease(f, h.handleR[0], h.handleR[1]), hL = open ? 1.45 : 1.45 * ease(f, h.handleL[0], h.handleL[1]);
  const light = open ? 1 : ease(f, h.lightOn[0], h.lightOn[1]);
  let board = "off";
  if (open) {
    const m = wAt("market", 2300), k = f - (m - 5);   // the rows roll on "market", MARKET OPEN whole by its first frame + 2
    board = k < 1 ? "close" : k > 6 ? "open" : "roll:" + k;
  }
  return (
    <group>
      <Sky zenith={open ? "#0A2650" : "#020A1A"} mid={open ? "#24548F" : "#06213F"} horizon={open ? "#7E9CCB" : "#2E5C96"} />
      <DockSet f={f} season="dec" board={board} dawn={open ? 1 : 0} />
      <ArmoredTruck snow tag doorR={dR * D2R} doorL={dL * D2R} handleR={hR} handleL={hL} light={light} />
    </group>
  );
};
