// @ts-nocheck
// V46 S3 — RATE (sentences 11–12: "At the late-November bill rate, its pile earns about $15 billion a year before tax." / "That's the
// $42 million a day."). ONE place across both windows: a bank's steel rate board (3-MONTH BILL RATE 4.31%, NOVEMBER 30 2026) beside
// a column of $100 straps that climbs on "earns" to $15B A YEAR, BEFORE TAX; on "$42 million" its top course lifts off: A DAY.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { CB, FY, Fig, Ground, Lab, M, Mesh, Panel, Straps, at3, boxCorners, colCorners, colStraps, pose, pr, rigOf, sen, slab, stackTop, wf } from "./bc";

const R = rigOf({ eye: 900, yaw: 8 });
const BX = 310, BW = 500, BH = 560, BD = 46, LEG = 120;
const BXF = pose(BX, FY - LEG, 0);
const LEGS = [-1, 1].map((s) => slab(26, LEG + 10, 26, 2, 3, s * (BW / 2 - 60), -(LEG + 10) / 2, 0));
const FOOT = [-1, 1].map((s) => slab(40, 16, 170, 2, 4, s * (BW / 2 - 60), -8, 0));
const CX = 800, N = 24;
const T = (() => {
  const s = sen("rate", 0), d = sen("day", 0);
  const late = wf("rate", "late-November", 0), earns = wf("rate", "earns", 0), b15 = wf("rate", "$15", 0), year = wf("rate", "year", 0), before = wf("rate", "before", 0);
  const m42 = wf("day", "$42", 0), day = wf("day", "day", 0);
  return { s: s.at, d: d.at, late, earns, b15, year, before, m42, day, grow: { a: earns - 6, b: b15 + 12 }, lift: { a: m42 - 6, b: m42 + 10 } };
})();
const COL = { key: "rc", x: CX, z: 0, base: FY, courses: N - 1, seed: 511, h: 130,
  land: (i) => { const k = Math.floor(i / 2) - 3; return k < 0 ? -1e4 : T.grow.a + ((T.grow.b - T.grow.a) * (k + (i % 2) * 0.4)) / (N - 4); } };
const TOP = stackTop(FY, N);
const shots = () => [
  { a: -9999, z: 0.84, push: 0.05, at: () => at3(R, [480, FY - LEG - BH / 2 - 120, 0]) },
  // the board's rate as "late-November bill rate" is said
  { a: T.late - 2, dur: 30, z: 0.9, push: 0.02, ride: { a: T.late, b: T.late + 40 }, at: (g) => at3(R, [420 + 40 * rInOut(g, T.late, T.late + 40), FY - LEG - BH / 2 - 60, 0]) },
  // across to the column, riding up as it climbs
  { a: T.earns - 8, dur: 36, z: 0.8, push: 0.02, ride: { a: T.grow.a, b: T.grow.b + 10 }, at: (g) => at3(R, [560 + 60 * rInOut(g, T.grow.a, T.grow.b), FY - 300 - 160 * rInOut(g, T.grow.a, T.grow.b + 10), 0]) },
  // up to the lifted course on "$42 million"
  { a: T.m42 - 12, dur: 30, z: 0.86, push: 0.02, ride: { a: T.lift.a, b: T.day + 10 }, at: (g) => at3(R, [560, TOP + 120 - 40 * rInOut(g, T.lift.a, T.day + 10), 0]) }
];
export const rateCamWindows = () => actionCamWindows(shots());
export const rateSfx = () => [
  { job: "label", a: T.late - 2, b: T.late + 8, vol: 0.35 },
  { job: "process", a: T.grow.a - 4, b: T.grow.b, k: "io", vol: 0.5 },
  { job: "label", a: T.b15 - 6, b: T.b15 + 6, vol: 0.4 },
  { job: "process", a: T.lift.a, b: T.lift.b, k: "io", vol: 0.4 },
  { job: "label", a: T.m42 - 4, b: T.m42 + 8, vol: 0.4 }
];
export const BcRate: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const list = colStraps(COL, f);
  const grown = rInOut(f, T.grow.b - 2, T.grow.b + 4);
  const lift = 70 * rInOut(f, T.lift.a, T.lift.b);
  const topCol = { key: "rt", x: CX, z: 0, base: TOP + CB.H - lift, courses: 1, seed: 512, h: 130, land: (i) => T.grow.b + 0.4 * i };
  const tl = colStraps(topCol, f);
  const lit = rOut(f, T.late - 4, T.late + 8);
  const p15 = rOut(f, T.b15 - 8, T.b15 + 2) * (1 - rInOut(f, T.d - 6, T.d + 6));
  const sxf = pose(BX, FY, 0);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, rateCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={[{ corners: boxCorners(sxf, -BW / 2, BW / 2, -LEG - BH, 0, -85, 85), k: 0.7 }, { corners: colCorners(list), k: 0.8 }]} pool={{ x: 560, w: 1100 }} stage={stage} />
            <Mesh rig={R} probe="the rate board's stand" parts={[...LEGS.map((faces) => ({ xf: sxf, faces, ramp: M.steel, spec: 0.7 })), ...FOOT.map((faces) => ({ xf: sxf, faces, ramp: M.plate, spec: 0.6, layer: 1 }))]} />
            <Panel rig={R} xf={BXF} w={BW} h={BH} d={BD} ramp={M.body} r={10} bev={4} spec={0.6} probe="the bank's rate board">
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 10, background: "linear-gradient(180deg, #39424D 0%, #262C33 100%)" }} />
              <div data-print style={{ position: "absolute", left: 30, right: 30, top: 30, bottom: 30, borderRadius: 8, background: "linear-gradient(180deg, #071A33 0%, #0A2547 100%)", boxShadow: "inset 0 6px 18px rgba(0,0,0,0.6)" }} />
              <div data-print style={{ position: "absolute", left: 0, top: 70, width: BW, ...pr(26, "#9DC0EA", { track: 4 }) }}>U.S. TREASURY</div>
              <div data-print style={{ position: "absolute", left: 0, top: 112, width: BW, ...pr(36, "#DCE8F6", { track: 3 }) }}>3-MONTH BILL RATE</div>
              <div data-print style={{ position: "absolute", left: 0, top: 222, width: BW, ...pr(104, "#EEF4FB", { track: 0 }), opacity: 0.35 + 0.65 * lit }}>4.31%</div>
              <div data-print style={{ position: "absolute", left: 80, right: 80, top: 386, height: 2, background: "#9DC0EA", opacity: 0.4 }} />
              <div data-print style={{ position: "absolute", left: 0, top: 410, width: BW, ...pr(34, "#DCE8F6", { track: 4 }) }}>NOVEMBER 30</div>
              <div data-print style={{ position: "absolute", left: 0, top: 456, width: BW, ...pr(28, "#9DC0EA", { track: 6 }) }}>2026</div>
            </Panel>
            <Straps id="rt" rig={R} cols={[{ ...COL, list }, ...(f >= T.grow.b ? [{ ...topCol, list: tl }] : [])]} probe="the pile's year of interest" />
            <Fig rig={R} p={[CX, TOP - 40, 0]} on={p15} fig="$15B" size={96} sub="A YEAR" subOn={rOut(f, T.year - 6, T.year + 4) * (1 - rInOut(f, T.d - 6, T.d + 6))} probe="a year's interest" />
            <Lab rig={R} p={[CX, FY + 30, 140]} on={rOut(f, T.before - 4, T.before + 6) * (1 - rInOut(f, T.d - 6, T.d + 6))} text="BEFORE TAX" probe="before tax" />
            <Fig rig={R} p={[CX, TOP - 40 - lift, 0]} on={rOut(f, T.m42 - 6, T.m42 + 4) * (1 - rInOut(f, span.end - 20, span.end - 10))} fig="$42M" size={96} sub="A DAY" subOn={rOut(f, T.day - 6, T.day + 4) * (1 - rInOut(f, span.end - 20, span.end - 10))} probe="a day's interest" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
