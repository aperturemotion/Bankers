// @ts-nocheck
// V46 S3 — SPLIT (sentence 4, "About nine of every ten dollars are in Treasury bills."), the film's ONE white-stage place.
// Front-on on the plain light field: ten $100 straps-stacks in two rows land one after another on "nine of every ten dollars";
// on "Treasury bills" the tenth (front right) steps forward and greys, the nine carry the label. Dark ink on the white stage.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Fig, Ground, Lab, Straps, at3, colCorners, rigOf, sen, stackTop, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";

// ★ Timur, 2026-12-22: "it's a little bit to an angle. I want it to be more front facing … the treasury bills at the bottom you can remove"
const R = rigOf({ eye: 1250, yaw: 0.01, pitch: 7 });
const COURSES = 6, SP = 168;
const T = (() => {
  const s = sen("split", 0), nine = wf("split", "9", 0), tre = wf("split", "Treasury", 0), bills = wf("split", "bills", 0);
  return { s: s.at, nine, tre, bills, fig: { a: nine - 6, b: nine + 4 }, out: { a: tre - 4, b: tre + 10 } };
})();
const ORDER = [5, 6, 7, 8, 0, 1, 2, 3, 4, 9]; // the back row first, left to right … the tenth last
const colOf = (k) => {
  const back = k < 5, slot = back ? k : k - 5;
  const n = ORDER.indexOf(k), t0 = T.nine - 2 + 5.6 * n; // one strap after another: ~3 moving at any frame
  return { key: `s${k}`, x: 540 + (slot - 2) * SP + (back ? SP / 2 : 0) - SP / 4, z: back ? -190 : 190, yaw: 90, base: FY, courses: COURSES, per: 1, seed: 480 + k, h: 20, fly: 3,
    land: (i) => t0 + 0.9 * i };
};
const COLS = Array.from({ length: 10 }, (_, k) => colOf(k));
const top = stackTop(FY, COURSES);
const shots = () => [
  { a: -9999, z: 0.9, push: 0.04, at: () => at3(R, [540, top - 120, 0]) },
  // the rows fill: ride across them left to right as they land
  { a: T.nine + 6, dur: 40, z: 0.94, push: 0.02, ride: { a: T.nine + 6, b: T.nine + 44 }, at: (g) => at3(R, [520 + 40 * rInOut(g, T.nine + 6, T.nine + 44), top - 140, 0]) },
  // settle on the nine and the label as "Treasury bills" is said
  { a: T.tre - 10, dur: 30, z: 0.98, push: 0.02, at: () => at3(R, [540, top - 110, 0]) }
];
export const splitCamWindows = () => actionCamWindows(shots());
export const splitSfx = () => [
  { job: "process", a: T.nine - 4, b: T.nine + 38, k: "io", vol: 0.45 },
  { job: "label", a: T.fig.a, b: T.fig.b + 6, vol: 0.4 },
  { job: "label", a: T.tre - 2, b: T.tre + 8, vol: 0.35 }
];
export const BcSplit: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const out = rInOut(f, T.out.a, T.out.b);
  const cols = COLS.map((c) => {
    const cc = c.key === "s9" ? { ...c, dim: 1.2 * out, shade: 0.3 * out } : c;   // the tenth greys where it stands
    return { ...cc, list: colStraps(cc, f) };
  });
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, splitCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <div style={{ position: "absolute", inset: 0 }}>
            <Ground rig={R} casters={cols.map((c) => ({ corners: colCorners(c.list), k: 0.8 }))} pool={{ x: 540, w: 1000 }} stage={stage} />
            <Straps id="sp" rig={R} cols={cols} probe="ten stacks of $100 straps" />
            <Fig rig={R} p={[540, top - 60, -190]} on={rOut(f, T.fig.a, T.fig.b) * (1 - rInOut(f, span.end - 20, span.end - 10))} fig="9 OF 10" size={96} sub="DOLLARS" subOn={rOut(f, T.fig.a + 6, T.fig.b + 8) * (1 - rInOut(f, span.end - 20, span.end - 10))} dark={stage} probe="nine of ten" />
          </div>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
