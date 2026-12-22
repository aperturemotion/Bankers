// @ts-nocheck
// V46 S3 — STACKS (sentence 10, "Berkshire does that with hundreds of billions."). Front-on on the plain blue field: five columns of
// $100 straps, three in front and two behind, already knee-high; on "hundreds" they climb course by course, one after another, and
// the camera rides up with their tops to HUNDREDS OF / BILLIONS.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Fig, Ground, Straps, at3, colCorners, rigOf, sen, stackTop, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";

const R = rigOf({ eye: 1000, yaw: 8 });
const ADD = 5; // courses each column adds; the columns top up one after another (2–4 straps moving at any frame)
const T = (() => {
  const s = sen("stacks", 0), h = wf("stacks", "hundreds", 0), b = wf("stacks", "billions", 0);
  return { s: s.at, h, b, rise: { a: h - 4, b: b + 6 } };
})();
const DEF = [
  { key: "k1", x: 380, z: -150, courses: 30, seed: 501, d: 2 },
  { key: "k2", x: 680, z: -150, courses: 34, seed: 502, d: 4 },
  { key: "k3", x: 230, z: 150, courses: 22, seed: 503, d: 0 },
  { key: "k4", x: 530, z: 150, courses: 26, seed: 504, d: 1 },
  { key: "k5", x: 830, z: 150, courses: 24, seed: 505, d: 3 }
];
const COLS = DEF.map((c) => {
  const pre = c.courses - ADD, a = T.rise.a + 6 * c.d, b = a + 8;
  return { ...c, base: FY, h: 18, fly: 3, land: (i) => { const k = Math.floor(i / 2) - pre; return k < 0 ? -1e4 : a + ((b - a) * (k + (i % 2) * 0.5)) / ADD; } };
});
const TOP = stackTop(FY, 34);
const topNow = (g) => FY - Math.max(...COLS.map((c) => Math.ceil(colStraps(c, g).filter((s) => s.landed).length / 2) * 21.6));
const shots = () => [
  { a: -9999, z: 0.72, push: 0.05, at: () => at3(R, [570, FY - 320, 0]) },
  // up with the climbing tops
  { a: T.rise.a, dur: 40, z: 0.78, push: 0.02, ride: { a: T.rise.a, b: T.rise.b + 16 }, at: (g) => at3(R, [520, Math.min(FY - 300, topNow(g) + 60), 0]) }
];
export const stacksCamWindows = () => actionCamWindows(shots());
export const stacksSfx = () => [
  { job: "process", a: T.rise.a - 4, b: T.rise.b + 6, k: "io", vol: 0.55 },
  { job: "land", a: T.rise.b + 2, b: T.rise.b + 10, vol: 0.4 },
  { job: "label", a: T.b - 8, b: T.b + 6, vol: 0.4 }
];
export const BcStacks: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const cols = COLS.map((c) => ({ ...c, list: colStraps(c, f) }));
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, stacksCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={cols.map((c) => ({ corners: colCorners(c.list), k: 0.8 }))} pool={{ x: 540, w: 1100 }} stage={stage} />
            <Straps id="sk" rig={R} cols={cols} probe="five climbing columns of $100 straps" />
            <Fig rig={R} p={[530, TOP - 50, -150]} on={rOut(f, T.b - 8, T.b + 2) * (1 - rInOut(f, span.end - 20, span.end - 10))} fig="BILLIONS" size={96} sub="HUNDREDS OF" subOn={rOut(f, T.h - 4, T.h + 6) * (1 - rInOut(f, span.end - 20, span.end - 10))} probe="hundreds of billions" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
