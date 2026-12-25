// @ts-nocheck
// ★ V47 rev 3 (builder DC) — CABLES (328–454): "a coding issue at Equifax sent lenders some wrong credit scores."
//   ONE continuous eased camera move (dc_campath.ts, carried on from dates — no cut anywhere from 235 to 454), rev 3b timing:
//   · 328–344: settling on the crash cart's laptop; "coding" (337): the notification slides in (lands 343) and is read while the
//     camera eases down;
//   · 346–370: the camera sinks in front of the cart, down through the lifted tile's opening at its feet (the A-frame beside it);
//   · 370–411 ("at Equifax sent lenders some wrong"): a long slow glide under the floor riding the LENDER TRUNK — fibre trunks with
//     running light pulses, copper bundles in velcro ties, real-text tags, the yellow LENDER TRUNK T4 flag, pedestals, stringers, the
//     perforated tiles' light overhead; the BLUE cable on top; the pulses turn red on "wrong" (407); the camera tilts up after the
//     blue cable as it peels up into a floor box;
//   · 405–418: up through the floor box (1.5 m out in front of the desk, so the room opens at once) with the cable, out into the lender's branch, looking up at the desk, the monitor and the
//     windows (the branch stands over the same plenum: the room above swaps out at t.swap while the camera is under the floor, unseen);
//   · 418–454 ("credit scores."): levelling and settling on the loan officer's monitor; the wrong score arrives on it (431–445).
import React from "react";
import { WIN } from "./windows";
import { ServerRoomSet, ServerRoomLights, PlenumLights, BR_O } from "./dc_dc";
import { BranchSet, BranchLights } from "./deq_branch";
import { PATH_T } from "./deq_path";
import { O_D, pathShot } from "./eq_dates";
import { DC_PATH } from "./dc_campath";
import { ease } from "./kit";

const w0 = WIN().cables;
const Scene = ({ f }) => {
  const t = PATH_T();
  const datesTo = WIN().dates.end + 8;
  const room = f > datesTo;                          // the dates station draws the shared set until its own `to`
  const above = f < t.swap;                          // the server room over the floor (the camera is under the floor from 382)
  const branch = f >= t.swap;                        // the lender's branch over the same plenum
  const kx = ease(f, t.swap, t.swap + 18);           // the lights cross over while only the plenum is seen
  return (
    <group>
      {room && kx < 1 && <ServerRoomLights k={1 - kx} />}
      {room && <PlenumLights b={kx} />}
      {room && <ServerRoomSet f={f} t={t} above={above} plenum />}
      {branch && (
        <group position={BR_O}>
          <BranchLights k={kx} />
          {/* the wrong score arrives on screen as the camera settles — over 14 f from "scores." + 4 (12 screen states) */}
          <BranchSet f={f} red={Math.round(ease(f, t.scores + 4, t.scores + 18) * 12) / 12} pulseCol={f >= t.wrong ? "#FF5A66" : "#9FD2FF"} />
        </group>
      )}
    </group>
  );
};
const shots = () => DC_PATH.filter((k) => k[0] >= w0.start).map((k) => pathShot(k));
export const LIGHT_C = { target: [0.0, 1.0, -8], shadowBox: 12, keyI: 0.55, fillI: 0.34, rimI: 0.3, key: [-1.5, 9, 2] };
export const ST = { id: "cables", origin: O_D, from: w0.start - 8, to: w0.end + 8, light: LIGHT_C, shots, Scene, sfx: () => [] };
