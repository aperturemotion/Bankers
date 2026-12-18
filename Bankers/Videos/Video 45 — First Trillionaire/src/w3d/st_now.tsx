// @ts-nocheck
// ★ V45 station NOW (1202 → 1414, origin [0,0,0]; builder A) — THE TRILLION LINE, measured.
//   "On December 17, Bloomberg had him at about $946 billion. About $54 billion short."
//   · the cut lands square on the tower: the carriage hangs where the hook left it, 27 cm under the glowing line, the engine cold;
//   · "December 17," (1211): the headline prism springs a third of a turn the other way to DECEMBER 17, 2026, its letters lighting;
//     "Bloomberg" (1253): the plate under it, BLOOMBERG BILLIONAIRES INDEX, lights;
//   · "had him at" (1258): the FORTUNE counter's roll-top shutter slides up into its drum and the three enamel number wheels spin and
//     land one after another — 9 … 4 … 6 on "$946 billion." (1282), each with a small detent wobble; "$" and BILLION light;
//   · "About" (1357): the brass caliper parked outboard on the right column swings in through 180°, seats its upper finger under the
//     tube, and its lower jaw runs down onto the pointer — landing ON "$54 billion" (1363) with a small rebound; the plate it carries,
//     $54 / BILLION / SHORT, lights.
//   Camera: a hard cut in, then one very slow push.
import React from "react";
import { WIN } from "./windows";
import { cueAt } from "../bnx/SfxLayer";
import { ease } from "./kit";
import { DustMotes } from "./mx";
import { Room45 } from "./a45_room";
import { Tower45, Carriage45, Caliper45 } from "./a45_tower";
import { T45, Y946, nowPrism, nowDate, nowBloom, nowShutter, nowWheels, nowFig, nowCal } from "./a45_geo";

const Scene = ({ f }) => {
  const t = T45(), c = nowCal(f);
  return (
    <group>
      <Room45 />
      <Tower45 glow={0.4} plaque={0.62} prism={nowPrism(f)} faces={{ a: 0.4 * (1 - ease(f, t.dec17 - 2, t.dec17 + 4)), date: 1.05 * nowDate(f), bloom: 1.0 * nowBloom(f) }} />
      <Carriage45 f={f} nose={Y946} flame={0} shutter={nowShutter(f)} wheels={nowWheels(f)} month={6} pawl={0} fig={nowFig(f)} />
      <Caliper45 swing={c.swing} seat={c.seat} jaw={c.jaw} glow={c.glow} floorY={Y946} />
      <DustMotes f={f} position={[0, 5.4, 0.9]} box={[2.8, 3.8, 1.8]} n={140} size={0.014} opacity={0.42} seed={5} />
    </group>
  );
};
const shots = () => {
  const t = T45(), s = t.now.start, e = t.now.end;
  return [
    // "On December 17, Bloomberg…" — high: the date face, the plaque, the line, the nose under it
    // ★ final sweep: at fov 34 the carriage (BILLION plate, month drum) sat behind "On December 17," for 50 frames → a wider, lower
    //   framing: the date face still whole at the top, the carriage's plates above the caption band
    { a: s, b: s, cut: true, pos: [0, 5.81, 5.95], target: [0, 5.45, 0], fov: 40 },
    { a: s, b: t.bloom + 2, pos: [0, 5.79, 5.9], target: [0, 5.43, 0], fov: 40 },
    // "…had him at about $946 billion." — one slow glide down to the counter: the plaque at the top, the wheels and the caliper big
    { a: t.bloom - 10, b: t.d946 - 10, pos: [0, 5.59, 5.95], target: [0, 5.23, 0], fov: 34 },
    { a: t.d946 - 18, b: e + 8, pos: [0, 5.6, 5.85], target: [0, 5.24, 0], fov: 34 },
  ];
};
const sfx = () => {
  const t = T45(), c0 = t.about2 - 21;
  return [
    cueAt("thud", t.dec17 + 3, 8, 0.3),                                         // the prism landing on the date
    cueAt("ov_drawer", t.had - 2, 14, 0.34),                                     // the shutter sliding up
    { ...cueAt("a45_whirr", t.had - 2, t.d946 - t.had + 2, 0.24), fade: 6 },    // the number wheels
    cueAt("thud", t.d946, 8, 0.24),                                             // the last wheel's detent
    { ...cueAt("a45_whirr", c0 + 2, 18, 0.2), fade: 6 },                        // the caliper swinging in
    cueAt("thud", t.d54, 8, 0.3),                                               // the jaw landing on the pointer
  ];
};
const W0 = () => WIN().now;
export const ST = { id: "now", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 5.6, 0.2], shadowBox: 2.5, keyI: 2.8, fillI: 0.5, rimI: 1.6 }, shots, Scene, sfx };
