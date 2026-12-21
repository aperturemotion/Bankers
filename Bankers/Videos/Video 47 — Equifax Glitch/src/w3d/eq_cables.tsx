// @ts-nocheck
// ★ V47 rev 2 — CABLES (328–454): "a coding issue at Equifax sent lenders some wrong credit scores."
//   BEFORE t.branch (402) — builder D1, the server room (one place with dates, no cut):
//   · 328–352: the glide down cold aisle 1 arrives at the crash cart: the laptop on its rubber mat shows the Score Services Monitor;
//   · "coding" (337) → "issue" (345): a NOTIFICATION slides in at the top right — "Coding issue detected", the scoring-api body text,
//     "now", Dismiss / View details; the dashboard's Open alerts card and the scoring-api row turn to the alert; readable 346–362;
//   · "at Equifax" (355–375): the camera leaves the laptop, over the caution A-frame, and drops through the lifted tile's opening;
//   · "sent lenders" (376–397): in the plenum, along the wire-basket tray under row B (fibre trunks with light pulses, copper bundles
//     with velcro ties and tags, pedestals, stringers, the perforated tiles' light overhead); the BLUE cable peels off and climbs;
//   · 392–401: the camera follows the blue cable up into the dark round brush grommet under rack B17 — the frame is dark at 400–401.
//   FROM t.branch (402) — builder B: out of the matching dark cable hole in the lender's branch.
import React from "react";
import { WIN } from "./windows";
import { ServerRoomSet, ServerRoomLights } from "./d1eq_dc";
import { camPath, glidePath } from "./d1eq_cam";
import { BranchSet, BranchLights, BR_Z } from "./deq_branch";
import { PATH_T } from "./deq_path";
import { O_D } from "./eq_dates";
import { ease } from "./kit";   // ★ B rev2
const DRIFT = (f) => [0.06 * Math.sin(f / 97), 0.04 * Math.sin(f / 131 + 1), 0.05 * Math.sin(f / 113 + 2)];   // ★ B rev2: = makeCam's idle drift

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
      {room && <ServerRoomLights />}
      {room && <ServerRoomSet f={f} t={t} />}
      {branch && (
        <group position={[0, 0, BR_Z]}>
          <BranchLights />
          {/* ★ B rev2: the wrong score arrives on screen as the camera clears the desk — over 14 f from "scores." + 4 (12 screen states) */}
          <BranchSet f={f} red={Math.round(ease(f, t.scores + 4, t.scores + 18) * 12) / 12} pulseCol={f >= t.wrong ? "#FF5A66" : "#9FD2FF"} />
        </group>
      )}
    </group>
  );
};
const shots = () => {
  const t = PATH_T();
  return [
    // (D1) the glide (a dates shot) lands on the laptop at 350; a gentle push toward the notification while it is read
    // (D1) the glide (begun in dates) carries on and lands on the notification framing at issue + 9; a held framing while it is read
    ...glidePath(t).filter((k) => k.f >= t.c0).map((k) => ({ a: k.f - 1, b: k.f, pos: W(k.p), target: W(k.a), fov: k.fov, zoom: false })),
    // then a plain push in onto the notification (≈ 0.42 m off the screen), landing as "at Equifax" begins
    { a: t.issue - 2, b: t.dive, pos: W([-0.29, 1.24, -5.063]), target: W([-0.29, 1.096, -5.458]), fov: 40 },
    // (D1) the dive: one designed raw path, frame by frame — off the laptop, down through the lifted tile, along the tray, up the blue
    // cable into the dark grommet (d1eq_cam.ts); ends inside the black collar at t.branch − 1
    ...camPath(t).map((k) => ({ a: k.f - 1, b: k.f, pos: W(k.pos), target: W(k.target), fov: k.fov, raw: true, zoom: false })),
    // ★ B rev2 (owner: builder B, from t.branch on) ─────────────────────────────────────────────────────────────────────────
    // CUT at t.branch: down INTO the dark grommet hole (looking 35° off vertical, toward the screen) (matches D1's push into the dark cable hole); the BLUE cable in it
    // (the pose cancels makeCam's idle drift at t.branch + 1 — 5 cm matters 8 cm above a 4-cm hole)
    { a: t.branch, b: t.branch, cut: true, pos: B([0.30 - DRIFT(t.branch + 1)[0], 0.815 - DRIFT(t.branch + 1)[1], 0.02 - DRIFT(t.branch + 1)[2]]), target: B([0.30, 0.68, -0.075]), fov: 40 },
    // pull OUT of the hole and up: the blue cable rising out of the grommet, then back to the screen — ONE eased move (its apparent zoom
    // eased geometrically by makeCam: 0.13 m → 1.5 m from the aim; a 0.2-m arc keeps it above the desk), so the macro start never jerks
    { a: t.branch + 1, b: t.branch + 50, pos: B([0.04, 1.13, 1.14]), target: B([0.02, 1.02, -0.19]), fov: 40, raw: true, arc: 0.2 },
    // (lands at t.branch + 50; makeCam's slow idle drift carries it on to the cut at the window end)
    // ★ end B rev2 ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  ];
};
export const LIGHT_C = { target: [0.0, 1.0, -8], shadowBox: 12, keyI: 0.55, fillI: 0.34, rimI: 0.3, key: [-1.5, 9, 2] };
export const ST = { id: "cables", origin: O_D, from: w0.start - 8, to: w0.end + 8, light: LIGHT_C, shots, Scene, sfx: () => [] };
