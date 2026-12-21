// @ts-nocheck
// V46 S3 — BALANCE (sentences 15–16, "Supporters call the cash dry powder, ready for a giant deal." / "Critics say it's too much money
// earning bill rates instead of owning businesses."). The honest part, both sides, ONE object across both windows: a steel beam
// balance front-on on the plain blue field. On "cash" the $100 straps land in the left pan and it dips (DRY POWDER); on "owning
// businesses" a stack of stock certificates lands in the right pan and the beam comes back level. No side wins.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { worldScr, xfApply } from "./tk_rig";
import { FY, Fig, Ground, Lab, M, Mesh, Panel, Straps, Svg, at3, boxCorners, colCorners, colStraps, cylV, pose, pr, rigOf, sen, slab, wf } from "./bc";

const R = rigOf({ eye: 900, yaw: 6 });
const PX = 540, PY = FY - 760, ARM = 330, DROP = 300, PAN_R = 165;
const PARTS = {
  foot: slab(380, 34, 230, 4, 10, 0, -17),
  step: slab(250, 30, 160, 3, 8, 0, -34 - 15),
  post: cylV(0, 0, -64, -760, 17, 28),
  cap: slab(70, 56, 70, 4, 8, 0, -760),
  beam: slab(2 * ARM + 40, 24, 36, 4, 10, 0, 0),
  hub: slab(60, 60, 50, 4, 20, 0, 0, 0),
  pan: cylV(0, 0, -10, 0, PAN_R, 36),
  lip: cylV(0, 0, -16, -10, PAN_R + 6, 36),
  certs: slab(250, 54, 190, 2, 3, 0, -27),
  cert: slab(250, 170, 6, 1, 3, 0, -85)
};
const T = (() => {
  const p = sen("powder", 0), c = sen("critics", 0);
  const cash = wf("powder", "cash", 0), dry = wf("powder", "dry", 0), giant = wf("powder", "giant", 0);
  const bill = wf("critics", "bill", 0), owning = wf("critics", "owning", 0), bus = wf("critics", "businesses", 0);
  return { p: p.at, c: c.at, cash, dry, giant, bill, owning, bus, cashIn: { a: cash - 4, b: cash + 12 }, certIn: { a: owning - 14, b: owning - 2 } };
})();
const TILT = 11;
/** the beam's angle: dips left with the cash (an overshoot and settle), back to level with the certificates */
const tilt = (g) => {
  const ring = (t0) => { const u = g - t0; return u <= 0 ? 0 : Math.exp(-u / 9) * Math.sin(u / 4.2); };
  return TILT * rInOut(g, T.cashIn.b - 6, T.cashIn.b + 10) + 2.2 * ring(T.cashIn.b + 6) - TILT * rInOut(g, T.certIn.b - 2, T.certIn.b + 16) - 2 * ring(T.certIn.b + 12);
};
const geo = (g) => {
  const th = tilt(g), bx = pose(PX, PY, 0, 0, 0, -th);
  const end = (s) => xfApply(bx, [s * ARM, 0, 0]);
  const L = end(-1), Rr = end(1);
  return { th, bx, L, Rr, panL: [L[0], L[1] + DROP, 0], panR: [Rr[0], Rr[1] + DROP, 0] };
};
const shots = () => [
  { a: -9999, z: 0.84, push: 0.04, at: () => at3(R, [PX, PY + 300, 0]) },
  // in on the left pan as the cash lands and it dips
  { a: T.cash - 10, dur: 32, z: 0.92, push: 0.02, ride: { a: T.cashIn.a, b: T.giant + 20 }, at: (g) => { const q = geo(g); return at3(R, [PX - 110 + 60 * rInOut(g, T.dry, T.giant + 20), q.panL[1] - 120, 0]); } },
  // back to the whole balance as the critics' side lands and it levels
  { a: T.c - 4, dur: 36, z: 0.84, push: 0.02, ride: { a: T.certIn.a, b: T.bus + 20 }, at: (g) => at3(R, [PX, PY + 300 - 20 * rInOut(g, T.certIn.a, T.bus + 20), 0]) }
];
export const balanceCamWindows = () => actionCamWindows(shots());
export const balanceSfx = () => [
  { job: "process", a: T.cashIn.a - 4, b: T.cashIn.b, k: "io", vol: 0.5 },
  { job: "land", a: T.cashIn.b - 5, b: T.cashIn.b + 1, vol: 0.45 },
  { job: "label", a: T.dry - 4, b: T.dry + 8, vol: 0.4 },
  { job: "land", a: T.certIn.b - 5, b: T.certIn.b + 1, vol: 0.4 },
  { job: "label", a: T.bus - 4, b: T.bus + 8, vol: 0.4 }
];
const PANT = 16;
export const BcBalance: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const q = geo(f);
  const pxL = pose(q.panL[0], q.panL[1], 0), pxR = pose(q.panR[0], q.panR[1], 0);
  const cash = { key: "bl", x: q.panL[0], z: 0, base: q.panL[1] - PANT, courses: 3, seed: 531, h: 160, fly: 12,
    land: (i) => T.cashIn.a + ((T.cashIn.b - T.cashIn.a) * (Math.floor(i / 2) + (i % 2) * 0.4)) / 3 };
  const list = colStraps(cash, f);
  const drop = 1 - rInOut(f, T.certIn.a, T.certIn.b);
  const cxf = pose(q.panR[0], q.panR[1] - PANT - 260 * drop * drop, 0);
  const sx = pose(PX, FY, 0);
  const chain = (c, s) => {
    const top = worldScr(R, [c[0], c[1] + 12, 0]);
    return [-1, 1].map((k) => { const b = worldScr(R, [c[0] + k * (PAN_R - 8), c[1] + DROP - 14, 0]); return <line key={`${s}${k}`} x1={top[0]} y1={top[1]} x2={b[0]} y2={b[1]} stroke="#8E98A4" strokeWidth={3} strokeLinecap="round" />; });
  };
  const certOn = rOut(f, T.certIn.a - 4, T.certIn.a + 2);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, balanceCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={[{ corners: boxCorners(sx, -190, 190, -64, 0, -115, 115) }, { corners: boxCorners(sx, -30, 30, -760, -64, -20, 20), k: 0.6 }]} pool={{ x: 540, w: 1000 }} stage={stage} />
            <Mesh rig={R} probe="the balance's foot and column" parts={[
              { xf: sx, faces: PARTS.foot, ramp: M.plate, spec: 0.6 },
              { xf: sx, faces: PARTS.step, ramp: M.plate, spec: 0.6, layer: 1 },
              { xf: sx, faces: PARTS.post, ramp: M.steel, spec: 0.8, layer: 2 },
              { xf: sx, faces: PARTS.cap, ramp: M.steel, spec: 0.7, layer: 3 }
            ]} />
            <Svg>{chain(q.L, "l")}{chain(q.Rr, "r")}</Svg>
            <Mesh rig={R} probe="the beam" parts={[{ xf: q.bx, faces: PARTS.beam, ramp: M.blue, spec: 0.7 }, { xf: pose(PX, PY, 30), faces: PARTS.hub, ramp: M.steel, spec: 0.8, layer: 1 }]} />
            <Mesh rig={R} probe="the two pans" parts={[
              { xf: pxL, faces: PARTS.lip, ramp: M.steel, spec: 0.8 }, { xf: pxL, faces: PARTS.pan, ramp: M.steel, spec: 0.8, layer: 1 },
              { xf: pxR, faces: PARTS.lip, ramp: M.steel, spec: 0.8 }, { xf: pxR, faces: PARTS.pan, ramp: M.steel, spec: 0.8, layer: 1 }
            ]} />
            <Straps id="bl" rig={R} cols={[{ ...cash, list }]} probe="the cash in the left pan" />
            <div style={{ position: "absolute", inset: 0, opacity: certOn }}>
              <Mesh rig={R} probe="the stack of stock certificates" parts={[{ xf: cxf, faces: PARTS.certs, ramp: M.paper, spec: 0.3 }]} />
              <Panel rig={R} xf={pose(q.panR[0], q.panR[1] - PANT - 54 - 260 * drop * drop, -40)} w={250} h={170} d={6} ramp={M.paper} r={3} bev={1} probe="the top stock certificate">
                <div data-print style={{ position: "absolute", inset: 0, borderRadius: 3, background: "radial-gradient(ellipse at 50% 40%, #FBFCFE 0%, #E9EFF6 100%)" }} />
                <div data-print style={{ position: "absolute", inset: 8, borderRadius: 3, border: "4px double #2B5A93" }} />
                <div data-print style={{ position: "absolute", left: 0, top: 40, width: 250, ...pr(36, "#0B2E5C", { track: 2 }) }}>STOCK</div>
                <div data-print style={{ position: "absolute", left: 0, top: 84, width: 250, ...pr(20, "#2B5A93", { track: 3 }) }}>CERTIFICATE</div>
                <div data-print style={{ position: "absolute", left: 0, top: 118, width: 250, ...pr(16, "#2B5A93", { track: 3 }) }}>SHARES</div>
              </Panel>
            </div>
            <Fig rig={R} p={[q.panL[0], q.panL[1] - PANT - 3 * 21.6 - 40, 0]} on={rOut(f, T.dry - 6, T.dry + 4) * (1 - rInOut(f, T.c - 8, T.c + 2))} fig="DRY POWDER" size={72} sub="CASH" subOn={rOut(f, T.cash - 2, T.cash + 8) * (1 - rInOut(f, T.c - 8, T.c + 2))} probe="dry powder" />
            <Lab rig={R} p={[q.panL[0], q.panL[1] + 30, 0]} on={rOut(f, T.giant - 4, T.giant + 6) * (1 - rInOut(f, T.c - 8, T.c + 2))} text="READY FOR A GIANT DEAL" probe="ready for a deal" />
            <Lab rig={R} p={[q.panL[0], q.panL[1] + 30, 0]} on={rOut(f, T.bill - 4, T.bill + 6)} text="EARNING BILL RATES" probe="bill rates" />
            <Fig rig={R} p={[q.panR[0], q.panR[1] - PANT - 230, 0]} on={rOut(f, T.owning - 2, T.owning + 8)} fig="BUSINESSES" size={72} sub="OWNING" subOn={rOut(f, T.owning - 6, T.owning + 4)} probe="owning businesses" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
