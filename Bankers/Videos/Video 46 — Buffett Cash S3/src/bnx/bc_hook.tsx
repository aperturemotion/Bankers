// @ts-nocheck
// V46 CLEAN 3-D STORY — HOOK (frames 0 → the calendar). "Warren Buffett built a $352 billion pile of cash. The US government pays it
// about $42 million a day." (builder CRATE, 2026-12-21 late night; the reference's 0–9 s rack, Resources/ref-clean3d/f_3.jpg)
//  · frame 0: the steel shelf rack of ten crates, every crate already holding banded $100 straps; on "built" the straps keep landing
//    in the crates, bay by bay, until every crate is full on "cash"; a glint runs along the glass shelf's light line;
//  · "$352 billion": $352B lights on the rack's top beam; CASH on "pile", SEP 30, 2026 on "cash";
//  · "pays": a closed crate glides up the floor rails toward the rack's bottom bay; $42M lights on its front on "$42 million",
//    A DAY on "day". The camera eases back a little to take in the rails, settled by ~f205 (BOOK's blur-out from ~f241).
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, Mesh, OnFace, at3, pose, rigOf, sen, wf } from "./bc";
import { SoftContact } from "./bc_money";
import { Lit, NC, PaintParts, RK, Rack, anton, crateParts, rackCorners, railParts } from "./bc_crate";

const R = rigOf({ eye: 720, yaw: 12, pitch: 2 });
const RX = 560, RZ = -60; // the rack's floor centre
const RAILX = RX + RK.BX[0]; // the rails run out of the bottom-left bay toward the camera
export const hookTimes = () => {
  const s0 = sen("hook", 0), s1 = sen("hook", 1);
  const built = wf("hook", "built", 0), k352 = wf("hook", "$352", 0), pile = wf("hook", "pile", 0), cash = wf("hook", "cash", 0);
  const pays = wf("hook", "pays", 1), k42 = wf("hook", "$42", 1), day = wf("hook", "day", 1);
  return { s0: s0.at, s1: s1.at, built, k352, pile, cash, pays, k42, day, ride: { a: pays - 6, b: k42 + 12 } };
};
const T = hookTimes();
// each crate's straps: frame 0 already 3–4 courses high, the rest landing one strap after another from "built" to "cash"
const START = [5, 4, 5, 4, 4, 5, 4, 5, 5, 4];
const landFn = (i) => {
  const a = T.built - 4 + ((i * 7) % 10) * 5, b = T.cash - 6 - ((i * 3) % 4) * 4, st = START[i], n = NC - st;
  return (k) => { const c = Math.floor(k / 2); return c < st ? -1e4 : a + ((b - a) * (c - st + (k % 2) * 0.45)) / n; };
};
const LANDS = Array.from({ length: 10 }, (_, i) => landFn(i));
const crates = (g) => Array.from({ length: 10 }, (_, i) => ({ n: RK.NMAX, land: LANDS[i], tag: "$100 STRAPS" }));
// the incoming crate on the rails: from the front of the frame to just before the rack's bottom bay
const CZ0 = 470, CZ1 = RZ + RK.D / 2 + 170;
const inZ = (g) => CZ0 + (CZ1 - CZ0) * rInOut(g, T.ride.a, T.ride.b);
const shots = () => [
  // frame 0: the rack a little close, the sign in the top of the frame
  { a: -9999, z: 0.86, push: 0.03, at: () => at3(R, [RX, FY - 700, RZ]) },
  // on "pays": ease back and down a little, the rails and the arriving crate join the frame (settled well before the blur-out)
  { a: T.s1, dur: 56, z: 0.82, push: 0, at: () => at3(R, [RX - 10, FY - 560, RZ + 120]) }
];
export const hookCamWindows = () => actionCamWindows(shots());
export const hookSfx = () => [
  { job: "process", a: T.built - 4, b: T.cash - 6, k: "io", vol: 0.45 },
  { job: "label", a: T.k352 - 8, b: T.k352 + 4, vol: 0.5 },
  { job: "obj", a: T.ride.a, b: T.ride.b, k: "io", vol: 0.55 },
  { job: "land", a: T.ride.b - 6, b: T.ride.b + 1, vol: 0.35 },
  { job: "label", a: T.k42 - 6, b: T.k42 + 4, vol: 0.4 }
];
const Sign: React.FC<any> = ({ f }) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Lit on={rOut(f, T.k352 - 6, T.k352 + 4)} style={{ position: "absolute", left: 120, top: 28, ...anton(118, "#F4F8FD", 0) }}>$352B</Lit>
    <Lit on={rOut(f, T.pile - 6, T.pile + 4)} style={{ position: "absolute", left: 470, top: 40, ...anton(46, "#BFD8F5", 2) }}>CASH</Lit>
    <Lit on={rOut(f, T.cash - 6, T.cash + 4)} style={{ position: "absolute", left: 470, top: 98, ...anton(40, "#BFD8F5", 2) }}>SEP 30, 2026</Lit>
  </div>
);
export const BcHook: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const rxf = pose(RAILX, FY, RZ + RK.D / 2 - 10);
  const cz = inZ(f), cxf = pose(RAILX, FY - 16, cz);
  const inOn = rOut(f, T.ride.a - 2, T.ride.a + 12);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, hookCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-2} to={2} amp={0.5}>
            <Ground rig={R} casters={[{ corners: rackCorners(RX, RZ), k: 0.7 }]} pool={{ x: RX, w: 1300 }} stage={stage} />
            <SoftContact id="hkr" rig={R} x0={RX - RK.W / 2} x1={RX + RK.W / 2} z0={RZ - RK.D / 2} z1={RZ + RK.D / 2} k={0.9} />
            <Mesh rig={R} probe="the floor rails" parts={railParts({ xf: rxf, len: 1400, gauge: 300 })} />
            <Rack rig={R} x={RX} z={RZ} crates={crates(f)} glass={2} sweep={rInOut(f, 4, 90)} sign={<Sign f={f} />} />
            {inOn > 1e-3 && (
              <div style={{ position: "absolute", inset: 0, opacity: inOn }}>
                <SoftContact id="hkc" rig={R} x0={RAILX - 190} x1={RAILX + 190} z0={cz - 130} z1={cz + 130} y={FY - 2} k={0.8} />
                <PaintParts rig={R} probe="the $42M crate on the rails" parts={crateParts({ xf: cxf, n: RK.NMAX, base: 0, fh: RK.CH, near: 1, tab: false, skey: "rail" })} />
                <OnFace rig={R} xf={cxf} u={-RK.CW / 2} v={-RK.CH} w={RK.CD / 2 + 2.6} width={RK.CW} height={RK.CH} probe="$42M A DAY on the crate">
                  <Lit on={rOut(f, T.k42 - 6, T.k42 + 4)} style={{ position: "absolute", left: 0, top: 18, width: RK.CW, textAlign: "center", ...anton(84, "#F4F8FD", 0) }}>$42M</Lit>
                  <Lit on={rOut(f, T.day - 6, T.day + 4)} style={{ position: "absolute", left: 0, top: 104, width: RK.CW, textAlign: "center", ...anton(38, "#BFD8F5", 3) }}>A DAY</Lit>
                </OnFace>
              </div>
            )}
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
