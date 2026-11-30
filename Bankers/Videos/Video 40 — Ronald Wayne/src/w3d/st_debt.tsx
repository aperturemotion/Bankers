// @ts-nocheck
// ★ V40 station DEBT (builder C, rev 2): "In a partnership, every partner owes every debt. The Steves had little to lose." (996–1144)
//   Back in the garage (the `start` set, c_garage mode "debt"); the new visual lies on the bench under the corkboard (c_debt.tsx):
//   three partner's copies of the parts supplier's statement — STEVEN P. JOBS, STEPHEN G. WOZNIAK, RONALD G. WAYNE — each owing the
//   full $15,000.00; a rubber stamp; in front of each copy what that partner could lose.
//   · ARRIVAL (cut at start, kept): order ends top-down on the $15,000 ELECTRONIC PARTS slip filling the frame; we land top-down on the
//     SAME slip lying at the back of the bench, at the same size and yaw (rev 2: no longer pinned upright, so no 45° tilt down after).
//   · "In a partnership, every partner owes every debt." — ONE slow rise off the invoice: the row of three copies under it;
//     the stamp lifts off its ink pad and stamps EACH PARTNER LIABLE / FOR THE FULL DEBT on each copy (on "owes", +12 f, "debt.").
//   · "The Steves had little to lose." — ONE slow glide in and across to Wayne's side: the Steves' open, empty wallets and loose coins
//     pass, the frame settles on Wayne's copy with his house key (tag HOUSE), car key and checkbook — still drifting slowly at the
//     HARD CUT at 1144 (builder D's house is on screen from its first frame). No sky, no glow.
import React from "react";
import { WIN } from "./windows";
import { GarageSet, KEY } from "./c_garage";
import { GARAGE_O } from "./st_start";
import { toW, undrift, orb } from "./c_cam";
import { ROWC, WAYNEC, DEBT_T, onInv } from "./c_debt";
import { cueAt } from "../bnx/SfxLayer";

const O = GARAGE_O, Wp = toW(O);
export const T = () => { const w = WIN().debt; return { start: w.start, end: w.end }; };
const Scene = ({ f }) => <GarageSet mode="debt" origin={O} f={f} />;
export const SLIP_D = 0.3;
export const SLIP_V = 0.7;    // … aimed at this height down the slip (v from its top): AMOUNT DUE $15,000.00 sits mid-frame, clear of the captions   // the camera's distance to the slip at the match cut (the same as order's last frame)
const shots = () => {
  const t = T(), sl = onInv(0.5, SLIP_V);
  // the order station's last pose relative to its slip (c_byteshop / st_order slipPose), here over the same slip lying on the bench
  const pose = (D, f) => undrift([sl[0], sl[1] + D * 0.995, sl[2] + D * 0.1], f);
  return [
    // the match: top-down on the $15,000 invoice at order's distance, the same yaw (the idle drift it receives on the landing frame subtracted)
    { a: t.start, b: t.start, cut: true, pos: Wp(pose(SLIP_D, t.start + 1)), target: Wp(sl), fov: 40 },
    // "every partner owes every debt." — ONE slow rise off the invoice: the three partner's copies come into view in a row under it,
    // and the stamp works along them
    // (its first part tips off the vertical: a top-down camera turns the picture with every cm of the kit's idle drift)
    { a: t.start + 1, b: t.start + 28, pos: Wp(undrift(orb(sl, 0, 72, 0.42), t.start + 28)), target: Wp(sl), fov: 40 },
    { a: t.start + 12, b: t.start + 80, pos: Wp(undrift(orb(ROWC, 0, 74, 1.4), t.start + 80)), target: Wp(ROWC), fov: 42 },
    // "The Steves had little to lose." — ONE slow glide in and across to Wayne's side; still drifting at the hard cut
    // (both near-top-down poses subtract makeCam's idle drift: uncancelled, its few cm turned the picture 14–18°)
    { a: t.start + 82, b: t.end + 8, pos: Wp(undrift(orb(WAYNEC, 0, 70, 0.7), t.end)), target: Wp(WAYNEC), fov: 40 },
  ];
};
const sfx = () => DEBT_T().strikes.map((F) => ({ ...cueAt("thud", F, 6, 0.2), fade: 2 }));   // the stamp striking each copy

export const ST = { id: "debt", origin: O, from: WIN().debt.start - 8, to: WIN().debt.end + 8,
  light: { target: [0.95, 0.9, -3.0], key: KEY, keyColor: "#C8DAF6", shadowBox: 2.6, keyI: 1.7, fillI: 0.35, rimI: 0.9 }, shots, Scene, sfx };
