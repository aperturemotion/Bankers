// @ts-nocheck
// V46 S3 — RATE (sentences 11–12: "At the late-November bill rate, its pile earns about $15 billion a year before tax." / "That's the
// $42 million a day."). Timur's night note: the steel easel rate board → a FLAT rate card, no legs. Built in place: U.S. TREASURY,
// 3-MONTH BILL RATE, the figure counting 0.00% → 4.31% on "late-November bill rate" (the reference's $0B → $45B), NOVEMBER 30, 2026.
// The thread is the timeline under it: its dot draws it in from the left as the card arrives and comes to rest under the column of
// $100 straps, which stands on it (on "earns" it climbs to $15B A YEAR, BEFORE TAX; on "$42 million" its top course lifts: A DAY —
// those straps and figures are MONEY's, unchanged apart from the calm landings). At the hand-over the dot runs on into BNSF.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { CB, FY, Fig, Ground, Lab, Straps, colCorners, rigOf, sen, stackTop, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";
import { FlatCard, INKB, StageSvg, ThreadDot, ThreadPath, cut, settle, txt } from "./bc_flow";

const R = rigOf({ eye: 900, yaw: 8 });
const CARD = { x: 318, y: 640, w: 500, h: 560 };
const CX = 800, N = 24;
export const RATE_LINE = { y: 1325, x0: -140, x1: 1080, rest: 640 };
const T = (() => {
  const s = sen("rate", 0), d = sen("day", 0);
  const late = wf("rate", "late-November", 0), rate = wf("rate", "rate", 0), earns = wf("rate", "earns", 0), b15 = wf("rate", "$15", 0), year = wf("rate", "year", 0), before = wf("rate", "before", 0);
  const m42 = wf("day", "$42", 0), day = wf("day", "day", 0);
  return { s: s.at, d: d.at, late, rate, earns, b15, year, before, m42, day, grow: { a: earns - 6, b: b15 + 12 }, lift: { a: m42 - 6, b: m42 + 10 },
    draw: { a: s.at + 10, b: s.at + 40 } };
})();
export const rateT = T;
const COL = { key: "rc", x: CX, z: 0, base: FY, courses: N - 1, seed: 511, h: 130, fly: 4,
  land: (i) => { const k = Math.floor(i / 2) - 3; return k < 0 ? -1e4 : T.grow.a + ((T.grow.b - T.grow.a) * (k + (i % 2) * 0.4)) / (N - 4); } };
const TOP = stackTop(FY, N);
// a calm camera: the whole card and column, a slow push; a small drift toward the column for "$42 million"
const shots = () => [
  { a: -9999, z: 0.9, push: 0.04, at: () => ({ x: 545, y: 1000 }) },
  { a: T.m42 - 14, dur: 34, z: 0.94, push: 0.02, at: () => ({ x: 600, y: 960 }) }
];
export const rateCam = actionCam(shots());
export const rateCamWindows = () => actionCamWindows(shots());
export const rateSfx = () => [
  { job: "label", a: T.late - 2, b: T.late + 8, vol: 0.35 },
  { job: "process", a: T.grow.a - 4, b: T.grow.b, k: "io", vol: 0.5 },
  { job: "label", a: T.b15 - 6, b: T.b15 + 6, vol: 0.4 },
  { job: "process", a: T.lift.a, b: T.lift.b, k: "io", vol: 0.4 },
  { job: "label", a: T.m42 - 4, b: T.m42 + 8, vol: 0.4 }
];
// the dot along the timeline: drawn in from the left edge, at rest under the column, then off to the right at the hand-over (exitAt)
export const rateDot = (f, exitAt) => {
  const L = RATE_LINE;
  const x = f < exitAt ? L.x0 + (L.rest - L.x0) * rInOut(f, T.draw.a, T.draw.b) : L.rest + (L.x1 - L.rest) * rInOut(f, exitAt, exitAt + 10);
  return { x, y: L.y };
};
export const BcRate: React.FC<any> = ({ at, end, span, stage, exitAt = Infinity }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const list = colStraps(COL, f);
  const lift = 70 * rInOut(f, T.lift.a, T.lift.b);
  const topCol = { key: "rt", x: CX, z: 0, base: TOP + CB.H - lift, courses: 1, seed: 512, h: 130, fly: 4, land: (i) => T.grow.b + 0.4 * i };
  const tl = colStraps(topCol, f);
  const p15 = rOut(f, T.b15 - 8, T.b15 + 2) * (1 - rInOut(f, T.d - 6, T.d + 6));
  const count = rOut(f, T.late + 2, T.rate + 4);
  const L = RATE_LINE, dot = rateDot(f, exitAt);
  const line = [{ x: L.x0, y: L.y }, { x: Math.max(L.x0 + 1, dot.x), y: L.y }];
  const dotOn = rOut(f, T.draw.a - 4, T.draw.a + 2) * (1 - rInOut(f, exitAt + 8, exitAt + 11));
  const ticks = [60, 320, 580, 840, 1020];
  return (
    <PlaceRoot>
      <CamFn at={rateCam}>
        <div data-probe-leaving={travelling(f, rateCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-3} to={2.5} amp={0.5}>
            <Ground rig={R} casters={[{ corners: colCorners(list), k: 0.8 }]} pool={{ x: 600, w: 1100 }} stage={stage} />
          </Turn>
          <StageSvg>
            <ThreadPath pts={line} />
            {ticks.map((x, i) => {
              const o = clamp01((dot.x - x) / 30);
              return o > 0 ? <line key={i} x1={x} x2={x} y1={L.y} y2={L.y + 14} stroke="#7FB4F2" strokeOpacity={0.7 * o} strokeWidth={2} /> : null;
            })}
          </StageSvg>
          <div data-probe-object="the rate card" style={{ position: "absolute", inset: 0 }}>
            <FlatCard x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} r={28} bg="linear-gradient(180deg, #FFFFFF 0%, #F1F5FB 100%)">
              <div style={{ ...txt(22, "#6F819B", { weight: 700, track: 5, align: "center" }), left: 0, width: CARD.w, top: 62, ...settle(f, T.s + 2, 10, 8) }}>U.S. TREASURY</div>
              <div style={{ ...txt(36, "#00244D", { weight: 800, track: 1.5, align: "center" }), left: 0, width: CARD.w, top: 100, ...settle(f, T.late - 4, 10, 8) }}>3-MONTH BILL RATE</div>
              <div style={{ position: "absolute", left: 60, right: 60, top: 170, height: 2, background: "#DCE5F0" }} />
              <div style={{ ...txt(150, INKB, { weight: 300, track: -4, align: "center", extra: { fontVariantNumeric: "tabular-nums" } }), left: 0, width: CARD.w, top: 214, ...settle(f, T.late, 6, 6) }}>
                {(4.31 * count).toFixed(2)}<span style={{ fontSize: 96, fontWeight: 300 }}>%</span>
              </div>
              <div style={{ position: "absolute", left: 60, right: 60, top: 420, height: 2, background: "#DCE5F0" }} />
              <div style={{ ...txt(30, "#28497A", { weight: 700, track: 4, align: "center" }), left: 0, width: CARD.w, top: 456, ...settle(f, T.late + 6, 10, 8) }}>NOVEMBER 30, 2026</div>
            </FlatCard>
          </div>
          <StageSvg>
            <ThreadDot p={dot} op={dotOn} />
          </StageSvg>
          <Turn at={span.at} end={span.end} from={-3} to={2.5} amp={0.5}>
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
