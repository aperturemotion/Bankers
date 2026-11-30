// @ts-nocheck
// ★ V40 station LINE (auction's cut → the end, origin [0,0,0]; builder A) — "THE BALANCE SCALE" (Timur, 2026-11-30):
//   "He doesn't regret the $500 billion. He regrets the $500."  (+ the BANKER$ close from ~2227, the integrator's outro pulling back.)
//   A big antique brass beam balance on a dark stone plinth in the blue fog (a_scale.tsx). Left pan: a block of real banded $100 bundles,
//   its band printed $500 BILLION. Right pan: five $100 bills fanned, held by a paper band printed $500.
//   · ARRIVAL (← E's auction, which ends pushing into the contract paper in its case): a cut onto the $500 PAPER BAND (paper → paper, the
//     band's printed face filling ~85 % of the frame's width), then ONE continuous pull-back that reveals the whole scale by ~2150;
//   · "He doesn't regret the $500 billion." — the money side sits DOWN (the heavier pan);
//   · "He regrets the $500." — the beam slowly tips the other way (a damped spring: one small overshoot, then it settles), the pointer moves
//     across its arc, the pans swing on their chains (pendulums driven by the beam's motion) — the $500 pan goes down;
//   · then a gentle drift back (the integrator's outro continues it).
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Sky, clamp01 } from "./kit";
import { HOOK_SHIFT } from "./shift";
import { undrift } from "./st_hook";
import { Scale, scaleState, BAND500_LOCAL, SC } from "./a_scale";
import { Ground } from "./a_tree";

const TH0 = 0.21, TH1 = -0.21;
const TIP = () => wAt("He", 2150) - 4;                      // the tip starts just as "He regrets" begins
// the beam angle: a damped spring from TH0 to TH1 (zero speed at the start, ~8 % overshoot, settled in ~2.5 s)
export const thetaAt = (f) => {
  const t = f - TIP(); if (t <= 0) return TH0;
  const tau = 18, w = (2 * Math.PI) / 90, s = 1 - Math.exp(-t / tau) * (Math.cos(w * t) + Math.sin(w * t) / (w * tau));
  return TH0 + (TH1 - TH0) * s;
};
// the pans swing as pendulums (length SC.hang) driven by their hooks' sideways acceleration; integrated once, frame by frame
let SW = null;
const swings = () => {
  if (SW) return SW;
  const g = 9.81 / 900, L = SC.hang, f0 = WIN().line.start - 20, f1 = WIN().line.end + 20, out = {};
  let sl = 0.012, vl = 0, sr = -0.01, vr = 0, prev = null, prev2 = null;
  for (let f = f0; f <= f1; f++) {
    const st = scaleState(thetaAt(f));
    if (prev && prev2) {
      const axL = st.hookL[0] - 2 * prev.hookL[0] + prev2.hookL[0], axR = st.hookR[0] - 2 * prev.hookR[0] + prev2.hookR[0];
      vl += (-(g / L) * Math.sin(sl) - (axL / L) * Math.cos(sl)) - 0.035 * vl; sl += vl;
      vr += (-(g / L) * Math.sin(sr) - (axR / L) * Math.cos(sr)) - 0.035 * vr; sr += vr;
    }
    out[f] = [sl, sr]; prev2 = prev; prev = st;
  }
  SW = out; return SW;
};
export const stateAt = (f) => { const s = swings()[Math.round(f)] ?? [0, 0]; return scaleState(thetaAt(f), s[0], s[1]); };
const Scene = ({ f }) => (
  <group>
    <Sky />
    <Ground holes={[[-0.6, 0.6, -0.45, 0.45]]} />
    <Scale st={stateAt(f)} theta={thetaAt(f)} />
  </group>
);
const shots = () => {
  const s = WIN().line.start, b500 = wAt("$500 billion.", 2090);
  const st = stateAt(s), band = [st.panR[0] + BAND500_LOCAL[0], st.panR[1] + BAND500_LOCAL[1], st.panR[2] + BAND500_LOCAL[2]];
  return [
    // the match: close over the $500 band, square-ish (60° down), upright — its printed face ≈ 85 % of the frame's width
    { a: s, b: s, cut: true, pos: undrift([band[0], band[1] + 0.13 * Math.sin(1.05), band[2] + 0.13 * Math.cos(1.05)], s + HOOK_SHIFT), target: band, fov: 34 },
    // ONE continuous pull-back (geometric zoom, eased) to the whole balance on its plinth — revealed by ~2150
    { a: s + 1, b: b500 + 26, raw: true, pos: [0.3, 2.2, 3.4], target: [0, 1.45, 0], fov: 44 },
    // a gentle drift back while the beam tips (the outro continues the same way)
    { a: b500 + 16, b: WIN().line.end, pos: [0.35, 2.3, 3.85], target: [0, 1.46, 0], fov: 44 },
  ];
};
// a soft metallic creak/rattle of the chains as the beam tips (the length of the main swing)
const sfx = () => [{ ...cueAt("chainshort", TIP() + 2, 30, 0.12), fade: 10 }];
export const ST = { id: "line", origin: [0, 0, 0], get from() { return WIN().line.start - 8; }, get to() { return WIN().line.end + 8; },
  light: { target: [0, 1.3, 0], shadowBox: 2.6, keyI: 2.0, fillI: 0.45, rimI: 1.8, key: [-6, 11, 8] }, shots, Scene, sfx };
