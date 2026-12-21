// @ts-nocheck
// V46 CLEAN 3-D STORY — STACKS ("Berkshire does that with hundreds of billions.") (builder CRATE, 2026-12-21 late night).
// The rack of crates again, now one of a ROW of racks standing side by side and running back into the navy fog. Settled on the near
// rack at the scene's start (BOOK's blur-out/fade-in from ROW's row); on "with" the camera pulls back and travels sideways along the
// row, the further racks emerging from the fog; HUNDREDS OF lights on the near rack's top beam on "hundreds", BILLIONS on "billions".
// Settled again from ~1092 for BOOK's slide-out to the right.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, at3, rigOf, sen, wf } from "./bc";
import { SoftContact } from "./bc_money";
import { Lit, RK, Rack, anton, rackCorners } from "./bc_crate";
import { worldView } from "./tk_rig";

const R = rigOf({ eye: 760, yaw: 10, pitch: 2 });
const GAP = 760, ZG = -900, X0 = 420, Z0 = 0, NR = 7;
const T = (() => {
  const s = sen("stacks", 0), withW = wf("stacks", "with", 0), h = wf("stacks", "hundreds", 0), b = wf("stacks", "billions", 0);
  return { s: s.at, withW, h, b, travel: { a: withW - 10, b: b + 12 } };
})();
const RACKS = Array.from({ length: NR }, (_, i) => ({ i, x: X0 + i * GAP, z: Z0 + i * ZG }));
const depth = (r) => worldView(R, [r.x, FY - 600, r.z])[2];
const fogOf = (r) => Math.max(0, Math.min(0.9, (-depth(r) - 200) / 4200));
const full = Array.from({ length: 10 }, () => ({ n: RK.NMAX, tag: "$100 STRAPS" }));
const shots = () => [
  { a: -9999, z: 0.86, push: 0, at: () => at3(R, [X0 + 60, FY - 650, Z0]) },
  { a: T.travel.a, dur: T.travel.b - T.travel.a, z: 0.63, push: 0, at: () => at3(R, [X0 + 470, FY - 570, Z0 - 600]) }
];
export const stacksCamWindows = () => actionCamWindows(shots());
export const stacksSfx = () => [
  { job: "move", a: T.travel.a, b: T.travel.b },
  { job: "label", a: T.h - 6, b: T.h + 4, vol: 0.4 },
  { job: "label", a: T.b - 6, b: T.b + 4, vol: 0.45 }
];
const Sign: React.FC<any> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Lit on={rOut(f, T.h - 6, T.h + 4)} style={{ position: "absolute", left: 0, top: 14, width: RK.W + 16, textAlign: "center", ...anton(44, "#BFD8F5", 4) }}>HUNDREDS OF</Lit>
    <Lit on={rOut(f, T.b - 6, T.b + 4)} style={{ position: "absolute", left: 0, top: 62, width: RK.W + 16, textAlign: "center", ...anton(96, "#F4F8FD", 2) }}>BILLIONS</Lit>
  </div>
);
export const BcStacks: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const order = [...RACKS].sort((a, b) => depth(a) - depth(b));
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, stacksCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Ground rig={R} casters={RACKS.map((r) => ({ corners: rackCorners(r.x, r.z), k: 0.7 * (1 - fogOf(r)) }))} pool={{ x: X0 + 1200, w: 2600 }} stage={stage} />
          {order.map((r) => (
            <React.Fragment key={r.i}>
              <SoftContact id={`skr${r.i}`} rig={R} x0={r.x - RK.W / 2} x1={r.x + RK.W / 2} z0={r.z - RK.D / 2} z1={r.z + RK.D / 2} k={0.9 * (1 - fogOf(r))} />
              <Rack rig={R} x={r.x} z={r.z} crates={full} fog={fogOf(r)} glass={r.i === 0 ? 2 : -1} sweep={rInOut(f, T.h - 4, T.b + 10)}
                sign={r.i === 0 ? <Sign f={f} /> : null} probe={r.i === 0 ? "the near rack: hundreds of billions" : "a rack further along the row"} />
            </React.Fragment>
          ))}
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
