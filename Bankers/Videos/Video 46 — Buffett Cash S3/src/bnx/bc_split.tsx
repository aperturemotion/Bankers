// @ts-nocheck
// V46 CLEAN 3-D STORY — SPLIT ("About 9 of every 10 dollars are in Treasury bills.") (builder CRATE, 2026-12-21 late night).
// The SAME steel rack as the hook, read as ten crates, front-on on the navy ground (BOOK's web lands its ten nodes on the ten crate
// fronts: SPLIT_NODES). The rack builds in where the web's nodes land (~f436–452); on "9 of every 10 dollars" nine crates light one
// after another (lighter steel, white tabs, their straps brighter) and 9 OF 10 / DOLLARS light on the top beam; the tenth (top right)
// stays dark. On "Treasury bills" TREASURY BILLS lights on the beam, T-BILLS prints on the nine tabs and a glint runs along the glass
// shelf. One slow push 452–512; settled from ~515 for BOOK's pull-pan.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, at3, rigOf, sen, wf } from "./bc";
import { SoftContact } from "./bc_money";
import { Lit, RK, Rack, anton, crateFront, rackCorners, rackPt } from "./bc_crate";
import { worldScr } from "./tk_rig";

const R = rigOf({ eye: 700, yaw: 5, pitch: 2 });
const RX = 540, RZ = -60;
const T = (() => {
  const s = sen("split", 0), nine = wf("split", "9", 0), tre = wf("split", "Treasury", 0), bills = wf("split", "bills", 0), are = wf("split", "are", 0);
  return { s: s.at, nine, are, tre, bills, build: { a: s.at - 6, b: s.at + 12 } };
})();
const TENTH = 9; // the top-right crate stays dark
const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8]; // the nine light from the floor up, left then right
const litAt = (i) => T.nine + 2 + 4.6 * ORDER.indexOf(i);
const shots = () => [
  { a: -9999, z: 0.8, push: 0, at: () => at3(R, [RX, FY - 640, RZ]) },
  { a: T.nine + 8, dur: 60, z: 0.84, push: 0, at: () => at3(R, [RX, FY - 650, RZ]) }
];
export const splitCamWindows = () => actionCamWindows(shots());
export const splitSfx = () => [
  { job: "obj", a: T.build.a, b: T.build.b, k: "io", vol: 0.4 },
  { job: "label", a: T.nine - 4, b: T.nine + 6, vol: 0.4 },
  { job: "process", a: T.nine, b: litAt(8) + 6, k: "io", vol: 0.35 },
  { job: "label", a: T.tre - 4, b: T.tre + 8, vol: 0.4 }
];
const bIn = (i, g) => rInOut(g, T.build.a + 1.2 * i, T.build.a + 1.2 * i + 9);
const crates = (g) =>
  Array.from({ length: 10 }, (_, i) => {
    const on = bIn(i, g), lit = i === TENTH ? 0 : rOut(g, litAt(i) - 3, litAt(i) + 3);
    return { n: RK.NMAX, on, dz: 60 * (1 - on), lit: lit > 0.5 ? 1 : 0, dim: i === TENTH ? 0.3 + 0.45 * rInOut(g, T.nine + 30, T.nine + 46) : 0.3 * (1 - lit),
      tag: i === TENTH ? undefined : "T-BILLS", tagOn: rOut(g, T.tre - 6 + 0.4 * i, T.tre + 2 + 0.4 * i) };
  });
/** the ten crate-front centres in STAGE-LOCAL px at P.split.at (439), the nine Treasury crates first, the tenth last (for BOOK's web) */
export const SPLIT_NODES = (() => {
  const cam = actionCam(shots())(T.s);
  const O = { x: 540, y: 1920 * 0.46 };
  const ids = [...ORDER, TENTH];
  return ids.map((i) => {
    const s = worldScr(R, rackPt(RX, RZ, 0, crateFront(i)));
    return { x: O.x + cam.z * (s[0] + cam.x - O.x), y: O.y + cam.z * (s[1] + cam.y - O.y) };
  });
})();
const Sign: React.FC<any> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Lit on={rOut(f, T.nine - 4, T.nine + 6)} style={{ position: "absolute", left: 60, top: 30, ...anton(112, "#F4F8FD", 0) }}>9 OF 10</Lit>
    <Lit on={rOut(f, T.nine + 4, T.nine + 14)} style={{ position: "absolute", left: 470, top: 40, ...anton(44, "#BFD8F5", 2) }}>DOLLARS</Lit>
    <Lit on={rOut(f, T.tre - 6, T.tre + 4)} style={{ position: "absolute", left: 470, top: 96, ...anton(44, "#F4F8FD", 2) }}>TREASURY BILLS</Lit>
  </div>
);
export const BcSplit: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at - 8) return null;
  if (own.ownExit && f >= end) return null;
  const frame = rInOut(f, T.build.a - 4, T.build.a + 10);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, splitCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Ground rig={R} casters={[{ corners: rackCorners(RX, RZ), k: 0.7 * frame }]} pool={{ x: RX, w: 1300 }} stage={0} on={frame} />
          <SoftContact id="spr" rig={R} x0={RX - RK.W / 2} x1={RX + RK.W / 2} z0={RZ - RK.D / 2} z1={RZ + RK.D / 2} k={0.9} on={frame} />
          <Rack rig={R} x={RX} z={RZ} crates={crates(f)} glass={2} sweep={rInOut(f, T.tre - 2, T.bills + 20)} glassOn={frame} op={frame < 0.999 ? frame : undefined} sign={<Sign f={f} />} probe="the rack of ten crates, nine Treasury bills" />
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
