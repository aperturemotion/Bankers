// @ts-nocheck
// V46 S3 — BALANCE (sentences 15–16, "Supporters call the cash dry powder, ready for a giant deal." / "Critics say it's too much money
// earning bill rates instead of owning businesses."). The honest part, both sides, ONE object across both windows: a steel beam
// balance front-on on the plain blue field. On "cash" the $100 straps land in the left pan and it dips (DRY POWDER); on "owning
// businesses" a stack of stock certificates lands in the right pan and the beam comes back level. No side wins.
// Rev 2026-12-21 night ("fewer 3-D"): the balance is drawn in thin lines like the reference's diagrams — a slim foot, a post, a
// light-blue beam on a pivot ring, hangers and two shallow pans — no stepped 3-D base. The beam tips and levels with a calm ease
// (no overshoot); the cash glides into the left pan, the certificates settle into the right one.
// Rev 2026-12-21 late night (the clean 3-D story reference): the balance is ONE clay object again (bc_rowkit: foot, post, hub, beam,
// two shallow disc pans on thin rods), the camera a little above (pitch -12), the straps toned into the same blue-steel family.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { worldScr, xfApply } from "./tk_rig";
import { FY, Fig, Ground, Lab, M, Mesh, Panel, Straps, Svg, at3, pose, pr, rigOf, sen, slab, wf } from "./bc";
import { BLUE, calmStraps as colStraps } from "./bc_money";
import { Clay, Mono, cp } from "./bc_rowkit";
import { cylV, cylZ } from "./bc";

const R = rigOf({ eye: 900, yaw: 6, pitch: -12 });
const PX = 540, PY = FY - 760, ARM = 330, DROP = 300, PAN_R = 165;
const PARTS = {
  certs: slab(250, 54, 190, 2, 3, 0, -27)
};
const BOWL = 30, SEAT = 18;
const T = (() => {
  const p = sen("powder", 0), c = sen("critics", 0);
  const cash = wf("powder", "cash", 0), dry = wf("powder", "dry", 0), giant = wf("powder", "giant", 0);
  const bill = wf("critics", "bill", 0), owning = wf("critics", "owning", 0), bus = wf("critics", "businesses", 0);
  return { p: p.at, c: c.at, cash, dry, giant, bill, owning, bus, cashIn: { a: cash - 4, b: cash + 12 }, certIn: { a: owning - 14, b: owning - 2 } };
})();
const TILT = 11;
/** the beam's angle: dips left with the cash, back to level with the certificates — eased, no overshoot */
const tilt = (g) => TILT * rInOut(g, T.cashIn.b - 8, T.cashIn.b + 16) - TILT * rInOut(g, T.certIn.b - 4, T.certIn.b + 22);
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
/** the balance as ONE clay object (the clean 3-D story look): a foot, a round post, the pivot hub, the beam; thin hanger rods */
const BAL = { foot: slab(380, 28, 220, 4, 10, 0, -14), post: cylV(0, 0, -(FY - PY) + 10, -28, 15, 24), hub: cylZ(0, PY - FY, 26, -26, 26, 32),
  beam: slab(2 * ARM + 36, 20, 34, 4, 8, 0, 0), ends: [-1, 1].map((k) => cylZ(k * ARM, 0, 11, -22, 22, 20)) };
const panFaces = cylV(0, 0, -12, 0, PAN_R, 48);
const Frame: React.FC<any> = ({ q }) => {
  const P = (x, y) => worldScr(R, [x, y, 0]);
  const fx = pose(PX, FY, 0);
  const ln = (a, b, k) => <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#8FB2E0" strokeWidth={2.5} strokeLinecap="round" />;
  const hang = (c, s) => [-1, 1].map((k) => ln(P(c[0], c[1] + 4), P(c[0] + k * (PAN_R - 12), c[1] + DROP + SEAT - 12), `${s}${k}`));
  return (
    <>
      <Clay rig={R} parts={[cp(fx, BAL.foot, { k: -0.1 }), cp(fx, BAL.post, { k: 0.1, layer: 1 })]} />
      <Clay rig={R} parts={[cp(q.bx, BAL.beam, { k: 0.1 }), ...BAL.ends.map((e) => cp(q.bx, e, { k: 0.2, layer: 1 })), cp(fx, BAL.hub, { k: 0.25, layer: 2 })]} />
      <Svg>{hang(q.L, "l")}{hang(q.Rr, "r")}</Svg>
    </>
  );
};
/** a pan: a shallow clay disc the load sits on */
const Pan: React.FC<any> = ({ pc }) => <Clay rig={R} parts={[cp(pose(pc[0], pc[1] + SEAT, 0), panFaces, { k: -0.05 })]} />;
export const BcBalance: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const q = geo(f);
  const cash = { key: "bl", x: q.panL[0], z: 0, base: q.panL[1] + SEAT, courses: 3, seed: 531, h: 40, fly: 5,
    land: (i) => T.cashIn.a + ((T.cashIn.b - T.cashIn.a) * (Math.floor(i / 2) + (i % 2) * 0.4)) / 3 };
  const list = colStraps(cash, f);
  const settle = 1 - rInOut(f, T.certIn.a - 6, T.certIn.b);
  const lift = 46 * settle;
  const cxf = pose(q.panR[0], q.panR[1] + SEAT - lift, 0);
  const certOn = rOut(f, T.certIn.a - 6, T.certIn.a + 4);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, balanceCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-4} to={3} amp={0.6}>
            <Ground rig={R} casters={[]} pool={{ x: 540, w: 1000 }} stage={stage} />
            <div data-probe-object="the beam balance" style={{ position: "absolute", inset: 0 }}><Frame q={q} /></div>
            <Pan pc={q.panL} />
            <Pan pc={q.panR} />
            <Mono><Straps id="bl" rig={R} cols={[{ ...cash, list }]} probe="the cash in the left pan" /></Mono>
            <div style={{ position: "absolute", inset: 0, opacity: certOn }}>
              <Mesh rig={R} probe="the stack of stock certificates" parts={[cp(cxf, PARTS.certs, { k: 0.45 })]} />
              <Panel rig={R} xf={pose(q.panR[0], q.panR[1] + SEAT - 54 - lift, -40)} w={250} h={170} d={6} ramp={M.paper} r={3} bev={1} probe="the top stock certificate">
                <div data-print style={{ position: "absolute", inset: 0, borderRadius: 3, background: "radial-gradient(ellipse at 50% 40%, #FBFCFE 0%, #E9EFF6 100%)" }} />
                <div data-print style={{ position: "absolute", inset: 8, borderRadius: 3, border: "4px double #2B5A93" }} />
                <div data-print style={{ position: "absolute", left: 0, top: 40, width: 250, ...pr(36, "#0B2E5C", { track: 2 }) }}>STOCK</div>
                <div data-print style={{ position: "absolute", left: 0, top: 84, width: 250, ...pr(20, "#2B5A93", { track: 3 }) }}>CERTIFICATE</div>
                <div data-print style={{ position: "absolute", left: 0, top: 118, width: 250, ...pr(16, "#2B5A93", { track: 3 }) }}>SHARES</div>
              </Panel>
            </div>
            <Fig rig={R} p={[q.panL[0], q.panL[1] + SEAT - 3 * 21.6 - 40, 0]} on={rOut(f, T.dry - 6, T.dry + 4) * (1 - rInOut(f, T.c - 8, T.c + 2))} fig="DRY POWDER" size={72} sub="CASH" subOn={rOut(f, T.cash - 2, T.cash + 8) * (1 - rInOut(f, T.c - 8, T.c + 2))} probe="dry powder" />
            <Lab rig={R} p={[q.panL[0], q.panL[1] + 2 * BOWL + 24, 0]} on={rOut(f, T.giant - 4, T.giant + 6) * (1 - rInOut(f, T.c - 8, T.c + 2))} text="READY FOR A GIANT DEAL" probe="ready for a deal" />
            <Lab rig={R} p={[q.panL[0], q.panL[1] + 2 * BOWL + 24, 0]} on={rOut(f, T.bill - 4, T.bill + 6)} text="EARNING BILL RATES" probe="bill rates" />
            <Fig rig={R} p={[q.panR[0], q.panR[1] + SEAT - 230, 0]} on={rOut(f, T.owning - 2, T.owning + 8)} fig="BUSINESSES" size={72} sub="OWNING" subOn={rOut(f, T.owning - 6, T.owning + 4)} probe="owning businesses" />
            <Lab rig={R} p={[q.panR[0], q.panR[1] + 2 * BOWL + 24, 0]} on={rOut(f, T.bus - 4, T.bus + 8)} text="STOCK CERTIFICATES" probe="stock certificates" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
