// @ts-nocheck
// ★ V47 rev 2 station DOORMAT (builder R2, 1444–1519) — "Eligible people were sent a notice with a claim ID."
//   1444 cut: the front hall at night from inside: the white six-panel door with its brass letter plate, the frosted sidelight, the oak
//   floor, the coir mat in its rubber tray, the console lamp; a slow push. "sent" (1469): the settlement postcard pushes in through the
//   slot (the flap swings up), tips and falls onto the mat (1475–1489), slides and settles face up (1497). From 1463 the camera tilts down
//   and pushes in to the card's boxed CLAIM ID: EQF-4K7Q-92MD (sample) + PIN, framed and sharp on "claim ID." (1497–1510), held to the end.
import React from "react";
import { ReqRedraw } from "./req_kit";
import { WIN, wAt } from "./windows";
import { RQ } from "./eq_street";
import { HallSet, envPose, flapAngle, ENV_REST } from "./req_hall";

const O = RQ.doormat;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const t0 = () => wAt("sent", 1460) - 3;

const shots = () => {
  const A = WIN().doormat.start, E = WIN().doormat.end, sent = wAt("sent", 1460), claim = wAt("claim", 1490);
  const tg = [ENV_REST[0] + 0.039, ENV_REST[1], ENV_REST[2] - 0.016];
  return [
    { a: A, b: A, cut: true, pos: w([0.45, 1.5, 2.7]), target: w([0.0, 0.75, 0.15]), fov: 38 },
    { a: A + 1, b: sent - 2, pos: w([0.28, 1.12, 1.85]), target: w([0.0, 0.55, 0.2]), fov: 38 },
    { a: sent - 6, b: claim + 12, pos: w([tg[0] + 0.01, 0.34, tg[2] + 0.14]), target: w(tg), fov: 34 },
    { a: claim + 12, b: E + 10, pos: w([tg[0] + 0.01, 0.325, tg[2] + 0.134]), target: w(tg), fov: 34 },
  ];
};

const Scene = ({ f }) => {
  const W = WIN().doormat, on = f >= W.start - 8 && f <= W.end + 8;
  return (
    <group>
      <ReqRedraw />
      <HallSet f={f} env={envPose(f, t0())} flap={flapAngle(f, t0())} />
      {on && <pointLight position={[1.3, 1.33, 0.73]} intensity={1.3} distance={4} decay={2} color="#FFD29A" />}
      {on && <pointLight position={[0.15, 2.6, 1.5]} intensity={1.1} distance={5} decay={2} color="#FFE2B8" />}
    </group>
  );
};

export const ST = {
  id: "doormat", origin: O,
  get from() { return WIN().doormat.start - 8; }, get to() { return WIN().doormat.end + 8; },
  light: { target: [0, 0.6, 0.6], shadowBox: 2.5, keyI: 1.0, fillI: 0.45, rimI: 0.6, key: [-3, 5, 4] },
  shots, Scene, sfx: () => [],
};
