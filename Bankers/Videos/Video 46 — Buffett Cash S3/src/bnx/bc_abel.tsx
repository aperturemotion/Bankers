// @ts-nocheck
// V46 S3 — ABEL (sentence 5, "Greg Abel, chief executive since January, decides what happens to it."). No likeness: the real
// thing that names him, a brushed blue-steel desk name plate, GREG ABEL / CHIEF EXECUTIVE, front-on on the plain blue field;
// SINCE JANUARY 2026 under it on "January"; on "decides" the pile's straps land behind the plate, course by course.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, Lab, M, Mesh, Panel, Straps, at3, boxCorners, colCorners, colStraps, pose, pr, rigOf, sen, slab, stackTop, wf } from "./bc";

const R = rigOf({ eye: 820, yaw: 8 });
const W = 720, H = 200, D = 34, LIFT = 40;
const XF = pose(540, FY - LIFT, 60, 0, -10);
const FOOT = slab(W + 40, LIFT, 150, 4, 8, 0, -LIFT / 2, 40);
const COURSES = 26;
const T = (() => {
  const s = sen("abel", 0), greg = wf("abel", "Greg", 0), jan = wf("abel", "January", 0), dec = wf("abel", "decides", 0);
  return { s: s.at, greg, jan, dec, land: { a: dec - 4, b: dec + 28 } };
})();
const COL = { key: "ab", x: 540, z: -240, base: FY, courses: COURSES, seed: 491, h: 140,
  land: (i) => T.land.a + ((T.land.b - T.land.a) * (Math.floor(i / 2) + (i % 2) * 0.4)) / COURSES };
const top = stackTop(FY, COURSES);
const shots = () => [
  { a: -9999, z: 1.0, push: 0.05, at: () => at3(R, [540, FY - LIFT - H / 2 - 150, 60]) },
  // across the plate to the title as "chief executive since January" is said
  { a: wf("abel", "chief", 0) - 6, dur: 30, z: 0.94, push: 0.02, ride: { a: wf("abel", "chief", 0), b: T.jan + 16 }, at: (g) => at3(R, [520 + 40 * rInOut(g, wf("abel", "chief", 0), T.jan + 16), FY - LIFT - H / 2 - 130, 60]) },
  // back and up as the straps land behind it on "decides"
  { a: T.dec - 10, dur: 36, z: 0.82, push: 0.02, ride: { a: T.land.a, b: T.land.b + 6 }, at: (g) => at3(R, [540, FY - 330 - 170 * rInOut(g, T.land.a, T.land.b + 6), 0]) }
];
export const abelCamWindows = () => actionCamWindows(shots());
export const abelSfx = () => [
  { job: "label", a: T.jan - 2, b: T.jan + 8, vol: 0.35 },
  { job: "process", a: T.land.a - 6, b: T.land.b, k: "io", vol: 0.5 },
  { job: "land", a: T.land.b - 6, b: T.land.b + 1, vol: 0.4 }
];
export const BcAbel: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const fxf = pose(540, FY, 0);
  const list = colStraps(COL, f);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, abelCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={[{ corners: colCorners(list), k: 0.8 }, { corners: boxCorners(fxf, -W / 2 - 20, W / 2 + 20, -LIFT - H, 0, -35, 115) }]} pool={{ x: 540, w: 1000 }} stage={stage} />
            <Straps id="ab" rig={R} cols={[{ ...COL, list }]} probe="the pile's straps" />
            <Mesh rig={R} probe="the name plate's foot" parts={[{ xf: fxf, faces: FOOT, ramp: M.plate, spec: 0.6 }]} />
            <Panel rig={R} xf={XF} w={W} h={H} d={D} ramp={M.blue} r={6} bev={4} spec={0.6} probe="the desk name plate">
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 6, background: "linear-gradient(180deg, #2A5F9E 0%, #163D6E 46%, #0F2C52 100%)" }} />
              <div data-print style={{ position: "absolute", left: 14, right: 14, top: 12, bottom: 12, borderRadius: 4, border: "2px solid rgba(220,232,246,0.35)" }} />
              <div data-print style={{ position: "absolute", left: 0, top: 32, width: W, ...pr(96, "#EEF4FB", { track: 4 }) }}>GREG ABEL</div>
              <div data-print style={{ position: "absolute", left: 0, top: 142, width: W, ...pr(30, "#A9C6E8", { track: 6 }) }}>CHIEF EXECUTIVE</div>
            </Panel>
            <Lab rig={R} p={[540, FY + 34, 120]} on={rOut(f, T.jan - 4, T.jan + 6)} text="SINCE JANUARY 2026" probe="since January" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
