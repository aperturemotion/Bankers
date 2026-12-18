// @ts-nocheck
// ★ V45 station LINE (1875 → the end, origin [0,0,0]; builder A) — THE TRILLION LINE, the payoff.
//   "He didn't lose a trillion dollars. He lost the price that made him one."  (+ the BANKER$ close)
//   · the cut lands on the hook's own framing, everything as NOW left it: the carriage 27 cm under the line, the counter open on
//     $ 946 BILLION, the caliper still holding $54 BILLION SHORT; "a trillion dollars." (1904): the plaque's $1,000,000,000,000 swells;
//   · the camera pulls back and down in one glide: under the carriage a big manila swing tag hangs on its string, EDGE-ON, breathing;
//     "lost" (1939): it winds a hair the wrong way, then twists to the lens — TODAY'S PRICE — square on "price" (1952), and swings out
//     on its string, damped;
//   · the pull-back carries on through the close: the whole tower, the compass floor, the hall.
import React from "react";
import { WIN } from "./windows";
import { ease } from "./kit";
import { cueAt } from "../bnx/SfxLayer";
import { DustMotes } from "./mx";
import { Room45 } from "./a45_room";
import { Tower45, Carriage45, Caliper45, Tag45 } from "./a45_tower";
import { T45, Y946, linePlaque, lineTag } from "./a45_geo";

const Scene = ({ f }) => {
  const tg = lineTag(f);
  return (
    <group>
      <Room45 />
      <Tower45 glow={1} plaque={0.62 + linePlaque(f)} prism={0} faces={{ a: 0.4 }} />
      <Carriage45 f={f} nose={Y946} flame={0} shutter={1} wheels={[9, 4, 6]} month={6} pawl={0} fig={0.55} monthDim={1 - ease(f, T45().dollars, T45().price)} />
      <Caliper45 swing={0} seat={1} jaw={1} glow={0.5} floorY={Y946} />
      <Tag45 nose={Y946} twist={tg.twist} swing={tg.swing} />
      <DustMotes f={f} position={[0, 5.2, 1.0]} box={[3.6, 8.6, 2.2]} n={230} size={0.016} opacity={0.42} seed={7} />
    </group>
  );
};
const shots = () => {
  const t = T45(), s = t.line.start;
  return [
    { a: s, b: s, cut: true, pos: [0, 5.56, 5.85], target: [0, 5.2, 0], fov: 34 },
    // "He didn't lose a trillion dollars." — a slow ease back, the plaque still large
    { a: s, b: t.dollars + 2, pos: [0, 5.6, 6.5], target: [0, 5.24, 0], fov: 34 },
    // "He lost the price…" — back and down: the tag under the carriage comes into the lower half, the line still at the top
    { a: t.dollars - 10, b: t.price - 2, pos: [0, 5.4, 9.2], target: [0, 4.75, 0], fov: 34 },
    // the long pull-back through the close: the whole tower
    { a: t.price + 6, b: s + 300, pos: [0, 5.6, 19], target: [0, 4.5, 0], fov: 34 },
  ];
};
const sfx = () => { const t = T45(); return [cueAt("ov_paper_flutter", t.lost + 4, 14, 0.18)]; };   // the tag turning on its string
const W0 = () => WIN().line;
export const ST = { id: "line", origin: [0, 0, 0], get from() { return W0().start - 8; }, get to() { return W0().end + 8; },
  light: { target: [0, 4.8, 0.2], shadowBox: 5.8, keyI: 2.8, fillI: 0.5, rimI: 1.6, key: [-6, 14, 7] }, shots, Scene, sfx };
