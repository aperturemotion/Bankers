// @ts-nocheck
// ★ V47 builder D — CABLES (328–454): "a coding issue at Equifax sent lenders some wrong credit scores."
//   · 328 (cut, inside the open server-room door — the corridor push carried through): the cold aisle between two rows of racks; the
//     camera glides to the KVM console pulled out of a rack;
//   · "coding issue" (337): an alert comes up on the console — CODING ISSUE (fades/scales in over 6 f), readable 343–372;
//   · "sent" (373): a same-place CUT to a steep view down over the lifted tile (it leans on the rack), then straight down through the opening;
//   · "sent lenders" (372–400): DOWN through the opening into the plenum; the camera follows the light pulses running along the fibre
//     trunks in the cable tray;
//   · "some" (400, a motivated cut on the cable): the same light rising out of a desk grommet — a bank branch's loan-officer desk; the
//     camera rises over the empty chair (the officer's jacket on it) to the monitor: EQUIFAX / CREDIT SCORE;
//   · "wrong" (407–413): the score box turns red (digits blurred, never legible); "credit scores." the slow push holds to 462.
import React from "react";
import { WIN } from "./windows";
import { DataPathSet, DataPathLights } from "./deq_corridor";
import { BranchSet, BranchLights, BR_Z } from "./deq_branch";
import { PATH_T } from "./deq_path";
import { O_D } from "./eq_dates";

const W = (p) => [p[0] + O_D[0], p[1] + O_D[1], p[2] + O_D[2]];
const B = (p) => W([p[0], p[1], p[2] + BR_Z]);
const w0 = WIN().cables;
const Scene = ({ f }) => {
  const t = PATH_T();
  const datesTo = WIN().dates.end + 8;
  const room = f > datesTo && f < t.branch + 2;       // the dates station draws the shared set until its own `to`
  const branch = f >= t.branch - 2;
  return (
    <group>
      {room && <DataPathLights zone="server" />}
      {room && <DataPathSet f={f} t={t} kvmQ={t.kvmQ(f)} trayRed={t.trayRed} />}
      {branch && (
        <group position={[0, 0, BR_Z]}>
          <BranchLights />
          <BranchSet f={f} red={t.red(f)} pulseCol={f >= t.wrong ? "#FF4A5A" : "#BFE6FF"} />
        </group>
      )}
    </group>
  );
};
const shots = () => {
  const t = PATH_T();
  return [
    // just inside the door, looking diagonally down the cold aisle at the console pulled out of a rack on the right
    { a: t.c0, b: t.c0, cut: true, pos: W([-0.45, 1.55, -17.65]), target: W([0.82, 1.2, -19.35]), fov: 42 },
    // a slow push toward it ("coding issue"), held until the alert has been up a full second
    { a: t.c0 + 1, b: t.look, pos: W([-0.09, 1.4, -19.08]), target: W([0.86, 1.22, -19.3]), fov: 42 },
    // CUT (same place) on "sent": steeply down over the lifted tile, the cables in the plenum below
    { a: t.look, b: t.look, cut: true, pos: W([0.0, 1.25, -19.55]), target: W([0.0, -0.5, -21.0]), fov: 48 },
    // straight DOWN through the opening (a straight line through the 0.6-m hole) while the view levels out along the tray
    { a: t.look + 1, b: t.under + 10, pos: W([0.0, -0.3, -20.6]), target: W([0.0, -0.6, -23.6]), fov: 52, raw: true, zoom: false },
    // follow the pulses along the trunk
    { a: t.under + 2, b: t.branch + 6, pos: W([0.0, -0.24, -23.0]), target: W([0.0, -0.44, -28.5]), fov: 52, zoom: false },
    // CUT on the cable: the grommet in the branch desk, the pulse rising out of it
    { a: t.branch, b: t.branch, cut: true, pos: B([0.66, 0.93, 0.08]), target: B([0.44, 0.8, -0.24]), fov: 44 },
    // rise over the empty chair to the monitor (EQUIFAX / CREDIT SCORE)
    { a: t.branch + 1, b: t.wrong + 32, pos: B([0.12, 1.5, 1.45]), target: B([-0.08, 1.12, -0.2]), fov: 40, zoom: false },
    // "credit scores.": a slow push toward the screen through end + 8
    { a: t.wrong + 24, b: w0.end + 8, pos: B([0.03, 1.4, 1.12]), target: B([-0.1, 1.12, -0.2]), fov: 40 },
  ];
};
export const LIGHT_C = { target: [0, 1.0, -21], shadowBox: 9, keyI: 0.7, fillI: 0.3, rimI: 0.35, key: [-3, 9, 4] };
export const ST = { id: "cables", origin: O_D, from: w0.start - 8, to: w0.end + 8, light: LIGHT_C, shots, Scene, sfx: () => [] };
