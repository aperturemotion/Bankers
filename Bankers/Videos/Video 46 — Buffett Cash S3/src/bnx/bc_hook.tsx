// @ts-nocheck
// V46 S3 — HOOK (frames 0 → the calendar cut). "Warren Buffett built a $352 billion pile of cash. The US government pays it about
// $42 million a day." Frame 0 is already the hero: a stepped pile of real $100 straps standing on the plain ground (rev 2026-12-21
// night: no display base — "it can just be a stack of money"; a soft contact shadow holds it down). $352B lands ON
// "$352 billion"; on "$42 million" fresh straps drop onto the front column, one course at a time, through "a day".
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, CB, Fig, at3, colCorners, rigOf, sen, wf, Straps } from "./bc";
import { SoftContact, calmStraps as colStraps } from "./bc_money";

const R = rigOf({ eye: 1100, yaw: 10 });
const BW = 940, BD = 600;
const TOP = FY; // the pile stands on the ground itself (no base)
const COLS = [
  { key: "bl", x: 250, z: -132, courses: 13, seed: 461 },
  { key: "bm", x: 540, z: -132, courses: 19, seed: 462 },
  { key: "br", x: 830, z: -132, courses: 13, seed: 463 },
  { key: "fl", x: 250, z: 132, courses: 6, seed: 464 },
  { key: "fm", x: 540, z: 132, courses: 9, seed: 465 },
  { key: "fr", x: 830, z: 132, courses: 6, seed: 466 }
].map((c) => ({ ...c, base: TOP }));
const ADD = 4; // courses that drop onto the front column on "$42 million … a day"
export const hookTimes = () => {
  const s0 = sen("hook", 0), s1 = sen("hook", 1);
  const k352 = wf("hook", "$352", 0), k42 = wf("hook", "$42", 1), day = wf("hook", "day", 1);
  const t = {
    s0: s0.at, s1: s1.at, k352, k42, day,
    fig: { a: k352 - 8, b: k352 + 2 },
    sub: { a: wf("hook", "pile", 0) - 6, b: wf("hook", "pile", 0) + 4 },
    figOut: { a: s1.at + 8, b: s1.at + 20 },
    drop: { a: k42 - 2, b: day + 4 },
    k42f: { a: k42 - 6, b: k42 + 4 },
    dayf: { a: day - 8, b: day + 2 }
  };
  return t;
};
const T = hookTimes();
const landOf = (i) => {
  const c = Math.floor(i / 2) - 19;
  if (c < 0) return -1e4;
  return T.drop.a + ((T.drop.b - T.drop.a) * (c + (i % 2) * 0.35)) / ADD;
};
const colsAt = (g) =>
  COLS.map((c) => {
    const cc = c.key === "bm" ? { ...c, courses: c.courses + ADD, land: landOf, h: 150, fly: 12 } : c;
    return { ...cc, list: colStraps(cc, g) };
  });
const topOf = (key, g) => {
  const c = colsAt(g).find((q) => q.key === key);
  const landed = c.list.filter((s) => s.landed).length;
  return TOP - Math.ceil(landed / 2) * CB.H;
};
const shots = () => [
  // frame 0: in close on the pile's flank, the bands and the note faces
  { a: -9999, z: 0.84, push: 0.07, at: () => at3(R, [540, TOP - 190, 0]) },
  // up the pile as $352B lands over it (the whole pile and the figure)
  { a: T.k352 - 16, dur: 40, z: 0.9, push: 0.02, ride: { a: T.k352 - 10, b: T.k352 + 40 }, at: (g) => at3(R, [540, TOP - 250 - 40 * rInOut(g, T.k352 - 10, T.k352 + 40), 0]) },
  // down onto the front column, RIDING its top up as the new straps land
  { a: T.s1 + 4, dur: 34, z: 0.9, push: 0, ride: { a: T.drop.a, b: T.drop.b + 6 }, at: (g) => at3(R, [540, topOf("bm", g) - 110, -132]) }
];
export const hookCamWindows = () => actionCamWindows(shots());
export const hookSfx = () => [
  { job: "label", a: T.fig.a, b: T.fig.b + 6, vol: 0.5 },
  { job: "process", a: T.drop.a - 10, b: T.drop.b, k: "io", vol: 0.55 },
  { job: "land", a: T.drop.b - 6, b: T.drop.b + 1, vol: 0.4 },
  { job: "label", a: T.k42f.a, b: T.dayf.b + 6, vol: 0.4 }
];
export const BcHook: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const cols = colsAt(f);
  const casters = [...cols.map((c) => ({ corners: colCorners(c.list), k: 0.8 }))];
  const bmTop = topOf("bm", f);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, hookCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={casters} pool={{ x: 540, w: 1000 }} stage={stage} />
            <SoftContact id="hk" rig={R} x0={250 - 140} x1={830 + 140} z0={-230} z1={230} k={0.9} />
            <Straps id="hk" rig={R} cols={cols} probe="the pile of $100 straps" />
            <Fig rig={R} p={[540, TOP - 19 * CB.H - 30, -132]} on={rOut(f, T.fig.a, T.fig.b) * (1 - rInOut(f, T.figOut.a, T.figOut.b))} fig="$352B" size={96}
              sub="PILE OF CASH" subOn={rOut(f, T.sub.a, T.sub.b) * (1 - rInOut(f, T.figOut.a, T.figOut.b))} probe="the pile's figure" />
            <Fig rig={R} p={[540, TOP - (19 + ADD) * CB.H - 190, -132]} on={rOut(f, T.k42f.a, T.k42f.b)} fig="$42M" size={88} sub="A DAY" subOn={rOut(f, T.dayf.a, T.dayf.b)} probe="a day's interest" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
