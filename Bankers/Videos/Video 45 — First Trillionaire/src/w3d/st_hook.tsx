// @ts-nocheck
// ★ V45 station HOOK (0 → 180, origin [0,0,0]; builder A) — THE TRILLION LINE.
//   "In June, Elon Musk became the first trillionaire in history. Six months later, he isn't one."
//   · frame 0, already moving: a white rocket on the brass rack-and-pinion carriage of a great gauge tower, engine burning, climbing
//     toward a glowing glass line under the engraved plaque $1,000,000,000,000 — one metre to go, the pinions rolling up the racks, the
//     pawl riding the ratchet, the climb SLOWING as it nears the line (the wait);
//   · "first" (62): the surge — the nose goes through the line on frame ≈ 66; the line flares, the headline prism above the plaque
//     springs a third of a turn to FIRST TRILLIONAIRE / JUNE 12, 2026 (its letters light), paper slips burst from the two posts;
//   · the carriage overshoots, sags, HANGS at $1,100 BILLION; "Six months later," (127): the engine dies, the month drum on the
//     cross-head steps JUN → DEC, six detents;
//   · "he" (158): the pawl lifts (the wind-up) and the carriage DROPS under gravity, pinions spinning back down the racks — caught on
//     "one." (169) at $946 BILLION, 27 cm under the line, with a damped bounce; the prism has turned back to ONE TRILLION DOLLARS.
//   Camera: one glide — from low on the left, looking up the tower at the line, round to square-on and centred by ≈ 112, then a creep.
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { DustMotes } from "./mx";
import { Room45 } from "./a45_room";
import { Tower45, Carriage45, Caliper45, Confetti45 } from "./a45_tower";
import { T45, hookNose, hookFlame, hookGlow, hookPrism, hookPlate, hookMonth, hookPawl, hookCross, hookCatch } from "./a45_geo";

const Scene = ({ f }) => {
  const g = hookGlow(f), pb = hookPlate(f);
  return (
    <group>
      <Room45 />
      <Tower45 glow={g} plaque={0.62 * g} prism={hookPrism(f)} faces={{ a: 0.4 * (1 - pb), b: 1.05 * pb }} />
      <Carriage45 f={f} nose={hookNose(f)} flame={hookFlame(f)} shutter={0} month={hookMonth(f)} pawl={hookPawl(f)} />
      <Caliper45 />
      <Confetti45 f={f} t0={hookCross() + 1} />
      <DustMotes f={f} position={[0, 5.4, 0.9]} box={[2.8, 3.8, 1.8]} n={140} size={0.014} opacity={0.42} seed={3} />
    </group>
  );
};
const shots = () => {
  const t = T45(), e = t.hook.end;
  return [
    // frame 0: low on the left, looking up past the climbing rocket at the glowing line
    { a: -10, b: -10, pos: [-1.25, 4.0, 4.3], target: [0, 4.78, 0.15], fov: 46 },
    // the climb: rising with the carriage and swinging toward the front as the nose nears the line
    { a: -10, b: t.first, pos: [-0.7, 5.6, 5.3], target: [0, 5.85, 0], fov: 38 },
    // "…the first trillionaire in history." — square on and centred, a little above: the line, the plaque and the prism in the upper half
    { a: t.first - 14, b: t.tril + 16, pos: [0, 6.12, 5.9], target: [0, 5.76, 0], fov: 34 },
    // a creep in through the hang, the drop and the cut
    { a: t.tril + 16, b: e + 40, pos: [0, 6.1, 5.66], target: [0, 5.74, 0], fov: 34 },
  ];
};
const sfx = () => {
  const t = T45(), c = hookCross(), k = Math.round(hookCatch());
  return [
    // the engine: a low rumble from frame 0, cross-faded to cover the burn, out as the flame dies on "Six"
    { ...cueAt("a45_rumble", 0, 84, 0.2), fade: 22 },
    { ...cueAt("a45_rumble", 62, t.six + 9 - 62, 0.2), fadeIn: 22, fade: 12, skip: 12 },
    cueAt("sub", c, 20, 0.3),                                   // the nose through the line
    cueAt("thud", c + 5, 8, 0.2),                               // the prism landing on FIRST TRILLIONAIRE
    cueAt("ov_paper_flutter", c + 3, 24, 0.2),                  // the paper slips
    { ...cueAt("a45_whirr", t.he - 5, k - (t.he - 5), 0.3), fadeIn: 5, fade: 3 },   // the pinions spinning down the racks
    cueAt("thud", k, 10, 0.42),                                 // the catch
  ];
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [0, 5.6, 0.2], shadowBox: 2.5, keyI: 2.8, fillI: 0.5, rimI: 1.6 }, shots, Scene, sfx };
