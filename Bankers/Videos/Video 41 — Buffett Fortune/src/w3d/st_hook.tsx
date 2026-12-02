// @ts-nocheck
// ★ V41 station HOOK (0 → news's cut at 210, origin [0,0,0]; builder H, rev 1) — THE DOMINO LINE. (The calendar vault it replaces is kept,
//   unregistered, as st_hook_calendar_v1.tsx.)  "Warren Buffett's three children now have to give away about $53 million. Every day.
//   For 8 years."
//   · frame 0, already moving: a tight low glide on ONE heavy block of banded $100 notes standing on its end on polished black-and-navy
//     marble, its gold strap printed DEC 3 · 2026 / $53,000,000; it trembles and tips onto its front edge (anticipation);
//   · "give away" (65): it teeters over its balance point and falls into the next — first clack ≈ 77 — and the chain runs away from the
//     camera (h_chain.ts: a constrained-chain solver; every block pivots on its front edge, strikes, rebounds a hair and comes to rest
//     LEANING on the next, θ* 67.7°); "$53 million." (83): the near straps' $53,000,000 square to the lens;
//   · "Every day." (140): the camera rises and tracks over the accelerating chain — the fallen blocks show their straps to the lens,
//     DEC 4 · 2026, DEC 5 · 2026 … legible on the near ones;
//   · "For 8 years." (169): a slow rise and pull-back of the view reveals the line snaking away into the blue fog and the long rows of
//     standing blocks (2,951 in all: one a day to DEC 31 · 2034) — and at the line's end, beside the lane, the GOLD block on its plinth
//     under a small warm light; settled by ≈ 200 (the film hard-cuts to the newspaper at 210; rule 19: settled framing → settled framing).
import React from "react";
import { WIN, wAt } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { Hall } from "./h_hall";
import { Blocks, HKEY, goldCentre } from "./h_blocks";
import { hitFrame } from "./h_chain";

const T = () => ({ give: wAt("give"), d53: wAt("$53 million."), every: wAt("every"), day: wAt("day."), fr: wAt("for", 160), yrs: wAt("8 years."), end: WIN().hook.end });
const Scene = ({ f }) => (
  <group>
    <Hall />
    <Blocks f={f} lightsOn={f <= WIN().hook.end} />
  </group>
);
const shots = () => {
  const t = T(), g = goldCentre();
  return [
    // frame 0: low and close on block 0's back face (its strap square to the lens) from the right of the line — the hall's left wall,
    // its pilasters, arches and warm sconces behind — already gliding in
    { a: -10, b: -10, pos: [0.6, 0.36, 1.36], target: [-0.06, 0.31, -0.3], fov: 32 },
    { a: -10, b: t.d53 + 2, pos: [0.47, 0.39, 1.1], target: [-0.07, 0.3, -0.42], fov: 32 },
    // "… $53 million." (83) still close: block 0 tips away onto block 1 (first clack 77), its strap still square to the lens. Then the
    // camera rises up behind the line and looks along it as the chain runs away from it …
    { a: t.d53 + 1, b: t.every - 10, pos: [0.12, 1.4, -0.4], target: [-0.06, 0.28, -4.8], fov: 32 },
    // … and glides on out to the left, forward and up, onto a long lens ≈ 44° off the line (the angle at which no block hides the next
    // one's strap): "Every day." (140) — the standing blocks just ahead of the wave show their dated straps (DEC 24 · 2026, DEC 25 · 2026 …)
    // as the wave runs into them, the long rows of waiting blocks behind
    { a: t.every - 30, b: t.every + 22, pos: [-3.3, 1.3, -5.0], target: [0.0, 0.32, -8.4], fov: 26 },
    // "For 8 years." — one slow rise and pull-back, the final move: the view opens down the hall — the line snaking into the fog, the
    // rows, and the gold block at the line's end (DEC 31 · 2034, right of centre), settled by ≈ 198
    { a: t.fr - 12, b: t.end - 12, pos: [-0.6, 4.0, -1.2], target: [0.75, -0.2, -9.8], fov: 42 },
    // the last shot creeps on gently through the cut (end + 8)
    { a: t.end - 12, b: t.end + 40, pos: [-0.62, 4.05, -1.26], target: [0.75, -0.2, -9.86], fov: 42 },
  ];
};
// sound: a heavy, soft clack for each NEAR fall (block k striking k+1, on its solver frame), quieter as the wave runs away
const sfx = () => {
  const out = [];
  for (let k = 0; k < 9; k++) {
    const h = hitFrame(k); if (h === undefined) continue;
    out.push(cueAt("thud", Math.round(h), 8, Math.max(0.12, 0.42 * Math.pow(0.84, k))));
  }
  return out;
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: HKEY.target, shadowBox: HKEY.box, keyI: 2.7, fillI: 0.32, rimI: 1.7, key: HKEY.key, rim: [5, 4.5, -9] }, shots, Scene, sfx };
