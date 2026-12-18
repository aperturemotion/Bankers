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
import { Tower45, Carriage45, Caliper45, Confetti45, Haze45, Sparks45, BeamDust45 } from "./a45_tower";
import { T45, D, Y946, hookNose, hookFlame, hookGlow, hookSegs, segAvg, hookWheels, hookWarm, hookSconce, hookPrism, hookPlate, hookMonth, hookPawl, hookCross, hookCatch } from "./a45_geo";

const Scene = ({ f }) => {
  const sg = hookSegs(f), g = segAvg(sg), pb = hookPlate(f), t = T45(), k = Math.round(hookCatch()), fl = hookFlame(f);
  return (
    <group>
      <Room45 sconce={hookSconce(f)} />
      <Tower45 segs={sg} plaque={0.34 + 0.4 * Math.min(2.9, g)} prism={hookPrism(f)} faces={{ a: 0.4 * (1 - pb), b: 1.05 * pb }} />
      {/* upgrade: the FORTUNE counter is open and lit from frame 0 and reads the pointer's own value; the engine's warm practical; the tremor of the burn */}
      <Carriage45 f={f} nose={hookNose(f)} flame={fl} shutter={1} wheels={hookWheels(f)} fig={1} month={hookMonth(f)} pawl={hookPawl(f)} warm={hookWarm(f)} shake={fl} />
      <Caliper45 />
      <Haze45 f={f} noseAt={hookNose} flameAt={hookFlame} />
      <Confetti45 f={f} t0={hookCross() + 1} />
      {/* the surge: a few sparks where the pinions bite the racks; the catch: sparks at the pawl, dust shaken off the beam */}
      {[-1, 1].map((sd) => <Sparks45 key={sd} f={f} t0={t.first} origin={[sd * 1.0, hookNose(t.first + 2) + D.crossDY, 0.06]} dir={-sd} n={16} />)}
      <Sparks45 f={f} t0={k} origin={[-D.pinX + 0.05, Y946 + D.crossDY + 0.114, 0.07]} dir={1} n={26} />
      <BeamDust45 f={f} t0={k} />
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
    { a: -10, b: t.first, pos: [-0.7, 5.3, 5.3], target: [0, 5.48, 0], fov: 38 },   // integrator: aimed 0.37 m lower, so the climbing carriage (counter, BILLION plate, month drum) stays above the caption
    // "…the first trillionaire in history." — square on and centred: the prism and the plaque (both ≥ 5 % caps now) in the upper half,
    // the counter and the month drum above the caption
    { a: t.first - 14, b: t.tril + 16, pos: [0, 6.18, 5.8], target: [0, 5.85, 0], fov: 34 },
    // the hang: a slow ease back (the same direction as the move that follows — no in-and-out)
    { a: t.tril + 16, b: t.he - 4, pos: [0, 6.13, 6.02], target: [0, 5.81, 0], fov: 34 },
    // the drop: back and down with the carriage, so the counter's 946 lands above the caption with the dark line and the prism over it
    { a: t.he - 8, b: t.one + 8, pos: [0, 5.79, 7.2], target: [0, 5.51, 0], fov: 34 },
    { a: t.one + 8, b: e + 40, pos: [0, 5.78, 7.34], target: [0, 5.5, 0], fov: 34 },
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
    cueAt("thud", k, 10, 0.32),                                 // the catch
  ];
};
const W0 = () => WIN().hook;
export const ST = { id: "hook", origin: [0, 0, 0], get from() { return 0; }, get to() { return W0().end + 8; },
  light: { target: [0, 5.6, 0.2], shadowBox: 2.5, keyI: 2.8, fillI: 0.5, rimI: 1.6 }, shots, Scene, sfx };
