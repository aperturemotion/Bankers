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
import { glide } from "./cameq_glide";
import { HallSet, envPose, flapAngle, ENV_REST } from "./req_hall";

const O = RQ.doormat;
const w = (p) => [p[0] + O[0], p[1] + O[1], p[2] + O[2]];
const t0 = () => wAt("sent", 1460) - 3;

// ★ rev 3 (CAM, Timur: "one smooth movement … not too fast"): ONE glide (cameq_glide) from the hall down onto the card on the mat — the
//   old legs stopped by "sent" and then dived at 97 px/f; now one swell that lands on the boxed CLAIM ID on "claim", then a slow push.
const shots = () => {
  const A = WIN().doormat.start, E = WIN().doormat.end, claim = wAt("claim", 1490);
  const tg = [ENV_REST[0] + 0.039, ENV_REST[1], ENV_REST[2] - 0.016];
  // ★ rev 3b (coordinator): the card coming through the slot IS the beat — the opening holds the slot AND the mat in one portrait frame
  //   (the slot in the top quarter, the mat low), a slow push/descend keeps the card in view for its whole trip (through the slot,
  //   falling, landing), then the same glide carries on down onto its boxed CLAIM ID (≈ 1510)
  const P = (t, d, pd, yd) => { const p = (pd * Math.PI) / 180, y = (yd * Math.PI) / 180; return [t[0] + d * Math.cos(p) * Math.sin(y), t[1] + d * Math.sin(p), t[2] + d * Math.cos(p) * Math.cos(y)]; };
  return glide([
    { pos: w([0.25, 1.3, 2.25]), target: w([0.07, 0.56, 0.36]), fov: 42 },
    { pos: w([0.2, 1.1, 2.02]), target: w([0.07, 0.4, 0.38]), fov: 41 },
    { pos: w(P(tg, 1.0, 40, 6)), target: w(tg), fov: 38 },
    { pos: w(P(tg, 0.975, 40.5, 5.5)), target: w(tg), fov: 38 },
  ], { a: A, e: E, settle: { k: 2, f: claim + 16 }, v0: 0.5, ramp: [0.62, 0.36] });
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
