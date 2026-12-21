// @ts-nocheck
// ★ V47 station DOORMAT (builder R, 1444–1519) — "Eligible people were sent a notice with a claim ID."
//   1444 cut: the front hall at night from inside, the white six-panel door, the brass letter plate, the coir mat, the warm console lamp;
//   a slow push. "sent" (1469): the notice pushes in through the slot (the flap swings up), tips and falls fluttering onto the mat
//   (1475–1489), slides and settles face up (1497). From 1470 the camera tilts down and pushes in to the notice's address window:
//   CLAIM ID with the digits blurred, framed on "claim ID." (1497–1510) and held to the end.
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
  const tg = [ENV_REST[0] + 0.002, 0.017, ENV_REST[2] + 0.035];
  return [
    { a: A, b: A, cut: true, pos: w([0.4, 1.45, 2.6]), target: w([0.0, 0.62, 0.15]), fov: 36 },
    // settle on the door's lower half: the brass letter plate and the mat both in frame for "sent" (1469)
    { a: A + 1, b: sent - 2, pos: w([0.25, 1.02, 1.75]), target: w([0.0, 0.5, 0.2]), fov: 36 },
    // as the envelope lands: one long dive (geometric zoom) down onto its window — CLAIM ID legible ~1500, settled 1511
    { a: sent - 6, b: claim + 14, pos: w([tg[0], 0.263, tg[2] + 0.114]), target: w(tg), fov: 34 },
    { a: claim + 14, b: E + 10, pos: w([tg[0], 0.252, tg[2] + 0.109]), target: w(tg), fov: 34 },
  ];
};

const Scene = ({ f }) => {
  const W = WIN().doormat, on = f >= W.start - 8 && f <= W.end + 8;
  return (
    <group>
      <ReqRedraw />
      <HallSet f={f} env={envPose(f, t0())} flap={flapAngle(f, t0())} />
      {on && <pointLight position={[1.3, 1.33, 0.7]} intensity={1.3} distance={4} decay={2} color="#FFD29A" />}
      {on && <pointLight position={[0.15, 2.6, 1.5]} intensity={1.1} distance={5} decay={2} color="#FFE2B8" />}
    </group>
  );
};

export const ST = {
  id: "doormat", origin: O,
  get from() { return WIN().doormat.start - 8; }, get to() { return WIN().doormat.end + 8; },
  light: { target: [0, 0.6, 0.6], shadowBox: 2.5, keyI: 1.1, fillI: 0.5, rimI: 0.6, key: [-3, 5, 4] },
  shots, Scene, sfx: () => [],
};
