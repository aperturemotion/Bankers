// @ts-nocheck
// V46 S3 — RAIL (sentence 13, "After tax, it's more than Berkshire earns from its own railroad, BNSF."). Front-on on the plain blue
// field: the pile's after-tax quarter, a column of $100 straps ($3.0B, A QUARTER) climbing on "After tax"; on "railroad" a blue-steel
// BNSF locomotive rolls up its rails head-on between the columns; on "BNSF" the railroad's own quarter lands beside it, lower ($1.7B).
// Rev 2026-12-21 night (Timur: a big 3-D asset needs "some meaning, like the text West Virginia in the background"): the railroad's
// name BNSF RAILWAY is written huge and faint, outlined, on the ground behind the locomotive as it rolls in, and a small tag pinned to
// the cab carries the railroad's figure ($1.7B, EACH QUARTER). The two strap stacks stand on the plain ground (no base).
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Fig, Ground, Lab, M, Mesh, OnFace, Straps, at3, boxCorners, colCorners, outline, pose, pr, rigOf, sen, slab, stackTop, wf } from "./bc";
import { worldScr, xfApply } from "./tk_rig";
import { SHOUT, VOICE } from "./fonts";
import { BLUE, calmStraps as colStraps } from "./bc_money";

const R = rigOf({ eye: 900, yaw: 8 });
const AX = 220, BX = 860, LX = 540, LZ = -420, NA = 28, NB = 16;
const T = (() => {
  const s = sen("bnsf", 0), after = wf("bnsf", "After", 0), more = wf("bnsf", "more", 0), earns = wf("bnsf", "earns", 0), rail = wf("bnsf", "railroad", 0), bnsf = wf("bnsf", "BNSF", 0);
  return { s: s.at, after, more, earns, rail, bnsf, a: { a: after - 2, b: more + 6 }, roll: { a: rail - 14, b: rail + 22 }, b: { a: bnsf - 20, b: bnsf + 10 } };
})();
const landOf = (w, pre, n) => (i) => { const k = Math.floor(i / 2) - pre; return k < 0 ? -1e4 : w.a + ((w.b - w.a) * (k + (i % 2) * 0.4)) / (n - pre); };
const COLA = { key: "ra", x: AX, z: 40, base: FY, courses: NA, seed: 521, h: 16, fly: 3, land: landOf(T.a, 6, NA) };
const COLB = { key: "rb", x: BX, z: 40, base: FY, courses: NB, seed: 522, h: 16, fly: 3, land: landOf(T.b, 0, NB) };
// ── the locomotive, head-on (local: rail top at v = 0, the pilot's face toward +w) ──
const L = (() => {
  const W = 430;
  return {
    body: slab(W, 330, 520, 4, 10, 0, -95 - 165, -300),
    nose: slab(W - 40, 150, 120, 4, 14, 0, -110 - 75, 0),
    cab: slab(W - 10, 200, 90, 4, 12, 0, -260 - 100, -10),
    roof: slab(W - 30, 24, 120, 3, 10, 0, -460 - 12, -20),
    pilot: outline([[-W / 2 - 10, -112], [W / 2 + 10, -112], [W / 2 - 20, -24], [-W / 2 + 20, -24]], 40, 3, 80),
    coupler: slab(70, 34, 60, 3, 6, 0, -60, 110),
    rails: [-1, 1].map((s) => slab(20, 22, 1800, 2, 3, s * 98, -11, -500)),
    ties: Array.from({ length: 9 }, (_, i) => slab(320, 14, 46, 2, 3, 0, 5, 300 - i * 190)),
    W
  };
})();
const shots = () => [
  { a: -9999, z: 0.9, push: 0.04, at: () => at3(R, [AX + 160, FY - 300, 0]) },
  // up the after-tax column as it climbs
  { a: T.after, dur: 34, z: 0.86, push: 0.02, ride: { a: T.a.a, b: T.a.b + 10 }, at: (g) => at3(R, [AX + 200, FY - 300 - 140 * rInOut(g, T.a.a, T.a.b + 10), 0]) },
  // out to the rails as the locomotive rolls up between the columns
  { a: T.rail - 16, dur: 36, z: 0.72, push: 0.02, ride: { a: T.roll.a, b: T.b.b + 8 }, at: (g) => at3(R, [LX, FY - 470 + 40 * rInOut(g, T.roll.a, T.b.b + 8), 0]) }
];
export const railCamWindows = () => actionCamWindows(shots());
export const railSfx = () => [
  { job: "process", a: T.a.a - 4, b: T.a.b, k: "io", vol: 0.5 },
  { job: "label", a: T.after - 2, b: T.after + 8, vol: 0.35 },
  { job: "process", a: T.roll.a, b: T.roll.b, k: "io", vol: 0.5 },
  { job: "land", a: T.b.b - 5, b: T.b.b + 1, vol: 0.4 },
  { job: "label", a: T.bnsf - 4, b: T.bnsf + 8, vol: 0.4 }
];
/** BNSF RAILWAY, huge and faint, outlined, written on the ground plane far behind the locomotive (the reference's WEST VIRGINIA) */
const RailWord: React.FC<any> = ({ rig, p }) => {
  if (p <= 1e-3) return null;
  // centred on the locomotive, standing above its roof where it comes to rest: BNSF huge, RAILWAY under it
  const c = worldScr(rig, [LX, FY - 472, LZ]);
  const W = 1500;
  const stroke = { color: "transparent", WebkitTextStroke: `2.5px rgba(127,180,242,0.42)`, fontFamily: SHOUT, lineHeight: 0.9, whiteSpace: "nowrap", textAlign: "center", width: W };
  return (
    <div data-probe-label="the railroad's name behind the locomotive" style={{ position: "absolute", left: c[0] - W / 2, top: c[1] - 760, width: W, clipPath: `inset(-20px ${(100 * (1 - p)).toFixed(2)}% -20px 0)` }}>
      <div style={{ ...stroke, fontSize: 400, letterSpacing: 30, background: "linear-gradient(180deg, rgba(127,180,242,0.10), rgba(127,180,242,0.02))", WebkitBackgroundClip: "text" }}>BNSF</div>
      <div style={{ ...stroke, fontSize: 150, letterSpacing: 52, marginTop: 10 }}>RAILWAY</div>
    </div>
  );
};
/** a small tag pinned to the cab roof by a thin stem: the railroad's quarter */
const RailTag: React.FC<any> = ({ rig, xf, on }) => {
  if (on <= 1e-3) return null;
  const pin = worldScr(rig, xfApply(xf, [L.W / 2 - 70, -472, 10]));
  const tx = pin[0] + 90, ty = pin[1] - 190 + 10 * (1 - on);
  return (
    <div data-probe-label="the railroad's quarter, pinned to the cab" style={{ position: "absolute", inset: 0, opacity: on }}>
      <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={pin[0]} y1={pin[1]} x2={tx - 40} y2={ty + 112} stroke={BLUE.light} strokeWidth={2} />
        <circle cx={pin[0]} cy={pin[1]} r={6} fill="#FFFFFF" stroke={BLUE.logo} strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: tx - 150, top: ty, width: 300, height: 112, borderRadius: 8, background: "#F4F8FD", boxShadow: "0 10px 24px rgba(0,6,20,0.45)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
        <div style={{ fontFamily: VOICE, fontWeight: 700, fontSize: 21, letterSpacing: 4, color: "#0B4FA6" }}>BNSF, A QUARTER</div>
        <div style={{ fontFamily: SHOUT, fontSize: 60, color: "#0B2E5C", lineHeight: 1 }}>$1.7B</div>
      </div>
    </div>
  );
};
export const BcRail: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const la = colStraps(COLA, f), lb = colStraps(COLB, f);
  const rollT = rInOut(f, T.roll.a, T.roll.b);
  const lz = LZ - 1500 * (1 - rollT);
  const lxf = pose(LX, FY, lz), rxf = pose(LX, FY, LZ);
  const on = rOut(f, T.roll.a - 2, T.roll.a + 10);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, railCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={[{ corners: colCorners(la), k: 0.8 }, { corners: colCorners(lb), k: 0.8 }, { corners: boxCorners(lxf, -L.W / 2, L.W / 2, -470, 0, -560, 120), k: 0.7 * on }]} pool={{ x: 540, w: 1100 }} stage={stage} />
            <RailWord rig={R} p={rInOut(f, T.roll.a + 4, T.bnsf + 6)} />
            <div style={{ position: "absolute", inset: 0, opacity: on }}>
              <Mesh rig={R} probe="the rails" parts={[...L.ties.map((faces) => ({ xf: rxf, faces, ramp: M.wood, spec: 0.2 })), ...L.rails.map((faces) => ({ xf: rxf, faces, ramp: M.steel, spec: 0.8, layer: 1 }))]} />
              <Mesh rig={R} probe="the BNSF locomotive" parts={[
                { xf: lxf, faces: L.body, ramp: M.blue, spec: 0.6 },
                { xf: lxf, faces: L.roof, ramp: M.steel, spec: 0.6 },
                { xf: lxf, faces: L.cab, ramp: M.blue, spec: 0.6, layer: 1 },
                { xf: lxf, faces: L.nose, ramp: M.blue, spec: 0.6, layer: 2 },
                { xf: lxf, faces: L.pilot, ramp: M.steel, spec: 0.7, layer: 3 },
                { xf: lxf, faces: L.coupler, ramp: M.body, spec: 0.5, layer: 4 }
              ]} />
              <OnFace rig={R} xf={lxf} u={-L.W / 2 + 5} v={-460} w={35.4} width={L.W - 10} height={200} probe="the cab's windshields and number lights">
                <div data-print style={{ position: "absolute", left: 40, top: 28, width: 150, height: 92, borderRadius: 8, background: "linear-gradient(160deg, #3D5C82 0%, #0C1A2C 60%)" }} />
                <div data-print style={{ position: "absolute", right: 40, top: 28, width: 150, height: 92, borderRadius: 8, background: "linear-gradient(160deg, #3D5C82 0%, #0C1A2C 60%)" }} />
                <div data-print style={{ position: "absolute", left: 0, top: 140, width: L.W - 10, ...pr(30, "#E6EEF8", { track: 4 }) }}>BNSF</div>
              </OnFace>
              <OnFace rig={R} xf={lxf} u={-L.W / 2 + 20} v={-260} w={60.4} width={L.W - 40} height={150} probe="the nose's BNSF lettering and headlights">
                <div data-print style={{ position: "absolute", left: 0, top: 26, width: L.W - 40, ...pr(84, "#F2F6FB", { track: 4 }) }}>BNSF</div>
                {[60, L.W - 100].map((x) => <div key={x} data-print style={{ position: "absolute", left: x - 16, top: 118, width: 32, height: 22, borderRadius: 11, background: "radial-gradient(circle, #FFFFFF 0%, #DDEBFA 45%, #7FA6D6 100%)" }} />)}
              </OnFace>
            </div>
            <Straps id="rl" rig={R} cols={[{ ...COLA, list: la }, { ...COLB, list: lb }]} probe="two quarters of earnings in $100 straps" />
            <Fig rig={R} p={[AX, stackTop(FY, NA) - 40, 40]} on={rOut(f, T.a.b - 2, T.a.b + 8)} fig="$3.0B" size={88} sub="CASH AFTER TAX" subOn={rOut(f, T.a.b + 2, T.a.b + 12)} probe="the pile after tax" />
            <RailTag rig={R} xf={lxf} on={rOut(f, T.bnsf - 4, T.bnsf + 10) * on} />
            <Lab rig={R} p={[540, FY + 40, 260]} on={rOut(f, T.earns - 4, T.earns + 6)} text="EACH QUARTER" probe="per quarter" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
