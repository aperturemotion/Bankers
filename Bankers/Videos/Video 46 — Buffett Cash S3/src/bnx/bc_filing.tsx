// @ts-nocheck
// V46 S3 — FILING (sentence 3, "Berkshire Hathaway's filing for September thirtieth shows where the pile sits."). Front-on on the
// plain blue field: the real quarterly report, a bound FORM 10-Q booklet on a steel document stand; its period line lights on
// "September thirtieth"; on "pile" the $100 straps land course by course beside it.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, INK, M, Mesh, Panel, Straps, at3, boxCorners, colCorners, colStraps, pose, pr, rigOf, sen, slab, stackTop, wf } from "./bc";

const R = rigOf({ eye: 760, yaw: 8 });
const BX = 380, W = 500, H = 700, D = 24;
const XF = pose(BX, FY - 34, 0, 0, -4);
const STAND = { foot: slab(W + 60, 34, 200, 4, 8, 0, -17, -20), lip: slab(W + 60, 46, 22, 3, 4, 0, -34 - 23, 24) };
const CX = 840, COURSES = 18;
const T = (() => {
  const s = sen("filing", 0), sep = wf("filing", "September", 0), pile = wf("filing", "pile", 0);
  return { s: s.at, sep, pile, land: { a: pile - 8, b: pile + 16 } };
})();
const COL = { key: "fc", x: CX, z: -10, base: FY, courses: COURSES, seed: 471, h: 130,
  land: (i) => T.land.a + ((T.land.b - T.land.a) * (Math.floor(i / 2) + (i % 2) * 0.4)) / COURSES };
const mid = FY - 34 - H / 2;
const shots = () => [
  { a: -9999, z: 0.9, push: 0.05, at: () => at3(R, [BX, mid - 90, 0]) },
  // in on the period line as "September thirtieth" is said
  { a: T.sep - 12, dur: 36, z: 1.0, push: 0.02, ride: { a: T.sep - 6, b: T.sep + 30 }, at: (g) => at3(R, [BX, mid - 20 + 30 * rInOut(g, T.sep - 6, T.sep + 30), 0]) },
  // out to the booklet and the pile, riding up with the straps as they land
  { a: T.pile - 18, dur: 34, z: 0.8, push: 0.02, ride: { a: T.land.a, b: T.land.b + 8 }, at: (g) => at3(R, [610, mid - 120 - 40 * rInOut(g, T.land.a, T.land.b + 8), 0]) }
];
export const filingCamWindows = () => actionCamWindows(shots());
export const filingSfx = () => [
  { job: "label", a: T.sep - 2, b: T.sep + 8, vol: 0.35 },
  { job: "process", a: T.land.a - 6, b: T.land.b, k: "io", vol: 0.5 },
  { job: "land", a: T.land.b - 6, b: T.land.b + 1, vol: 0.4 }
];
export const BcFiling: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const sxf = pose(BX, FY, 0);
  const list = colStraps(COL, f);
  const lit = rOut(f, T.sep - 4, T.sep + 6);
  const line = (top, size, text, col = INK.navy, track = 1) => (
    <div data-print style={{ position: "absolute", left: 0, top, width: W, ...pr(size, col, { track }) }}>{text}</div>
  );
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, filingCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={[{ corners: boxCorners(sxf, -W / 2 - 30, W / 2 + 30, -H - 34, 0, -110, 40) }, { corners: colCorners(list), k: 0.8 }]} pool={{ x: 600, w: 1100 }} stage={stage} />
            <Mesh rig={R} probe="the document stand" parts={[{ xf: sxf, faces: STAND.foot, ramp: M.plate, spec: 0.6 }]} />
            <Panel rig={R} xf={XF} w={W} h={H} d={D} ramp={M.paper} r={4} probe="the FORM 10-Q booklet">
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 4, background: "linear-gradient(180deg, #F6F8FB 0%, #E7ECF2 100%)" }} />
              <div data-print style={{ position: "absolute", left: 0, top: 0, width: 26, bottom: 0, background: "linear-gradient(90deg, #0A3F86, #0D56B0)" }} />
              {line(70, 24, "UNITED STATES", "#28497A", 3)}
              {line(102, 24, "SECURITIES AND EXCHANGE COMMISSION", "#28497A", 1.5)}
              <div data-print style={{ position: "absolute", left: 90, right: 64, top: 160, height: 3, background: "#28497A", opacity: 0.6 }} />
              {line(200, 104, "FORM 10-Q", INK.navy, 0)}
              {line(350, 24, "QUARTERLY REPORT", "#28497A", 3)}
              {line(386, 24, "FOR THE PERIOD ENDED", "#28497A", 3)}
              <div data-print style={{ position: "absolute", left: 60, right: 34, top: 428, height: 82, borderRadius: 6, background: "#0B4FA6", opacity: lit }} />
              <div data-print style={{ position: "absolute", left: 13, top: 440, width: W, ...pr(62, INK.navy, { track: 1 }), opacity: 1 - lit }}>SEPTEMBER 30</div>
              <div data-print style={{ position: "absolute", left: 13, top: 440, width: W, ...pr(62, "#F4F7FB", { track: 1 }), opacity: lit }}>SEPTEMBER 30</div>
              {line(522, 36, "2026", "#28497A", 6)}
              <div data-print style={{ position: "absolute", left: 90, right: 64, top: 572, height: 2, background: "#28497A", opacity: 0.45 }} />
              {line(590, 30, "BERKSHIRE HATHAWAY INC.", INK.navy, 2)}
            </Panel>
            <Mesh rig={R} parts={[{ xf: sxf, faces: STAND.lip, ramp: M.steel, spec: 0.7 }]} />
            <Straps id="fl" rig={R} cols={[{ ...COL, list }]} probe="the pile's straps" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
