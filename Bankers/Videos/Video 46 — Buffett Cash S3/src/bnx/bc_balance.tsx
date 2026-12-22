// @ts-nocheck
// V46 S3 — BALANCE (sentences 15–16, "Supporters call the cash dry powder, ready for a giant deal." / "Critics say it's too much money
// earning bill rates instead of owning businesses."). The honest part, both sides, ONE object across both windows: a steel beam
// balance front-on on the plain blue field. On "cash" the $100 straps land in the left pan and it dips (DRY POWDER); on "owning
// businesses" a stack of stock certificates lands in the right pan and the beam comes back level. No side wins.
// Rev 2026-12-21 night ("fewer 3-D"): the balance is drawn in thin lines like the reference's diagrams — a slim foot, a post, a
// light-blue beam on a pivot ring, hangers and two shallow pans — no stepped 3-D base. The beam tips and levels with a calm ease
// (no overshoot); the cash glides into the left pan, the certificates settle into the right one.
import React from "react";
import { cashLandings } from "./cash_sfx";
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
import { Img } from "remotion";
import { CERT, CERT_AR } from "./story_assets.gen";

const R = rigOf({ eye: 900, yaw: 6 });
const PX = 540, PY = FY - 760, ARM = 330, DROP = 300, PAN_R = 165;
const PARTS = {
  certs: slab(250, 54, 190, 2, 3, 0, -27)
};
const BOWL = 30, SEAT = 18;
const CW = 300;   // the certificate's width on the pan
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
  ...cashLandings([0, 1, 2].map((c) => T.cashIn.a + ((T.cashIn.b - T.cashIn.a) * c) / 3), 0.9),
  { job: "label", a: T.dry - 4, b: T.dry + 8, vol: 0.4 },
  { job: "cashland", s: "cashland2", a: T.certIn.b - 3, vol: 0.7 },   // the certificates touch the pan
  { job: "label", a: T.bus - 4, b: T.bus + 8, vol: 0.4 }
];
/** the balance as one solid, flat steel object (Dec 22, notes without references): a weighted foot, a thick post, a solid beam
 *  on a pivot boss, slim hangers and filled pans — clean 2-D shapes with a soft steel gradient, no wire drawing, no 3-D plinth */
const STEEL = "url(#balSteel)", STEEL_D = "#5F7EA6", EDGE = "rgba(255,255,255,0.35)";
const Frame: React.FC<any> = ({ q }) => {
  const P = (x, y) => worldScr(R, [x, y, 0]);
  const bar = (a, b, k, w, fill = STEEL) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w / 2, ny = (dx / l) * w / 2;
    return <path key={k} d={`M ${a[0] + nx} ${a[1] + ny} L ${b[0] + nx} ${b[1] + ny} L ${b[0] - nx} ${b[1] - ny} L ${a[0] - nx} ${a[1] - ny} Z`} fill={fill} stroke={EDGE} strokeWidth={1.2} strokeLinejoin="round" />;
  };
  const ln = (a, b, k, c, w) => <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const piv = P(PX, PY), top = P(PX, FY - 60);
  const f0 = P(PX - 150, FY), f1 = P(PX + 150, FY), f2 = P(PX + 95, FY - 34), f3 = P(PX - 95, FY - 34);
  const L = P(q.L[0], q.L[1]), Rr = P(q.Rr[0], q.Rr[1]);
  const hang = (c, s) => [-1, 0, 1].map((k) => ln(P(c[0], c[1] + 4), P(c[0] + k * (PAN_R - 14), c[1] + DROP), `${s}${k}`, k ? "#B4C8E0" : "rgba(180,200,224,0.55)", k ? 2.6 : 1.8));
  return (
    <Svg>
      <defs>
        <linearGradient id="balSteel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9DAEE" /><stop offset="0.45" stopColor="#8FA9C8" /><stop offset="1" stopColor="#5F7EA6" />
        </linearGradient>
        <linearGradient id="balPost" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E6EEF8" /><stop offset="0.22" stopColor="#B7CAE2" /><stop offset="0.6" stopColor="#7F9BC0" /><stop offset="1" stopColor="#4D6A93" />
        </linearGradient>
      </defs>
      {/* a weighted round foot in two turned steps */}
      <ellipse cx={(f0[0] + f1[0]) / 2} cy={f0[1] + 2} rx={(f1[0] - f0[0]) / 2 + 30} ry={20} fill="rgba(0,8,30,0.35)" />
      <path d={`M ${f0[0]} ${f0[1]} L ${f1[0]} ${f1[1]} L ${f2[0]} ${f2[1]} L ${f3[0]} ${f3[1]} Z`} fill="url(#balPost)" stroke={EDGE} strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={f3[0] + 30} y={f3[1] - 22} width={f2[0] - f3[0] - 60} height={22} rx={6} fill="url(#balPost)" stroke={EDGE} strokeWidth={1} />
      {/* the post: a turned column, lit from the left, with two collars */}
      <rect x={top[0] - 12} y={piv[1]} width={24} height={top[1] - piv[1]} fill="url(#balPost)" />
      <rect x={top[0] - 12} y={piv[1]} width={5} height={top[1] - piv[1]} fill="rgba(255,255,255,0.35)" />
      {[0.32, 0.86].map((k) => <rect key={k} x={top[0] - 19} y={piv[1] + (top[1] - piv[1]) * k} width={38} height={12} rx={4} fill="url(#balPost)" stroke={EDGE} strokeWidth={1} />)}
      {hang(q.L, "l")}{hang(q.Rr, "r")}
      {bar(L, Rr, "beam", 15)}
      {ln([L[0], L[1] - 4], [Rr[0], Rr[1] - 4], "beamHi", "rgba(255,255,255,0.55)", 2)}
      {[L, Rr].map((e, k) => <g key={k}><circle cx={e[0]} cy={e[1]} r={12} fill="url(#balPost)" stroke={EDGE} strokeWidth={1.2} /><circle cx={e[0]} cy={e[1]} r={4} fill="#EAF2FB" /></g>)}
      <circle cx={piv[0]} cy={piv[1]} r={25} fill="url(#balPost)" stroke={EDGE} strokeWidth={1.5} />
      <circle cx={piv[0]} cy={piv[1]} r={14} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
      <circle cx={piv[0]} cy={piv[1]} r={6} fill="#EEF4FB" />
      {/* the crown: a pointer over the pivot */}
      <path d={`M ${piv[0] - 9} ${piv[1] - 24} L ${piv[0]} ${piv[1] - 64} L ${piv[0] + 9} ${piv[1] - 24} Z`} fill="url(#balPost)" stroke={EDGE} strokeWidth={1} />
      <circle cx={piv[0]} cy={piv[1] - 68} r={7} fill="url(#balPost)" stroke={EDGE} strokeWidth={1} />
    </Svg>
  );
};
/** the front of a pan: a solid shallow dish drawn over its load's foot */
const Bowl: React.FC<any> = ({ pc }) => {
  const a = worldScr(R, [pc[0] - PAN_R, pc[1], 0]), b = worldScr(R, [pc[0] + PAN_R, pc[1], 0]), m = worldScr(R, [pc[0], pc[1] + 2 * BOWL, 0]);
  return (
    <Svg>
      <defs><linearGradient id="panG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D5E2F2" /><stop offset="0.5" stopColor="#8FA9C8" /><stop offset="1" stopColor="#4D6A93" /></linearGradient></defs>
      <path d={`M ${a[0] - 4} ${a[1]} L ${b[0] + 4} ${b[1]} Q ${m[0]} ${m[1] + 6} ${a[0] - 4} ${a[1]} Z`} fill="url(#panG)" stroke="rgba(255,255,255,0.45)" strokeWidth={1.2} />
      <line x1={a[0] - 6} y1={a[1]} x2={b[0] + 6} y2={b[1]} stroke="#EEF4FB" strokeWidth={3} strokeLinecap="round" />
    </Svg>
  );
};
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
            <div data-probe-object="the beam balance, drawn in thin lines" style={{ position: "absolute", inset: 0 }}><Frame q={q} /></div>
            <Straps id="bl" rig={R} cols={[{ ...cash, list }]} probe="the cash in the left pan" />
            <Bowl pc={q.panL} />
            <div style={{ position: "absolute", inset: 0, opacity: certOn }}>
              <Mesh rig={R} probe="the stack of stock certificates" parts={[{ xf: cxf, faces: PARTS.certs, ramp: M.paper, spec: 0.3 }]} />
              {/* ★ 3rd note: "use a real image of a stock certificate": a real engraved certificate (public domain), standing on the stack */}
              <Panel rig={R} xf={pose(q.panR[0], q.panR[1] + SEAT - 54 - lift - (CW / CERT_AR - 170) / 2, -40)} w={CW} h={Math.round(CW / CERT_AR)} d={4} ramp={M.paper} r={2} bev={1} probe="the top stock certificate">
                {CERT ? <Img data-print src={CERT} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 2 }} /> : null}
              </Panel>
            </div>
            <Bowl pc={q.panR} />
            <Fig rig={R} p={[q.panL[0], q.panL[1] + SEAT - 3 * 21.6 - 40, 0]} on={rOut(f, T.dry - 6, T.dry + 4) * (1 - rInOut(f, T.c - 8, T.c + 2))} fig="DRY POWDER" size={72} sub="CASH" subOn={rOut(f, T.cash - 2, T.cash + 8) * (1 - rInOut(f, T.c - 8, T.c + 2))} probe="dry powder" />
            {/* ★ 4th note (Timur: "The bottom text should be there the whole time. Then the cash goes on, then the cash dry powder, then only the
                cash dry powder gets animated out and the bottom stays the same … the same for the right side"): each pan's bottom label is up from
                the start of the scene and never leaves with the big label; the left one turns from the supporters' word to the critics' in place */}
            <Lab rig={R} p={[q.panL[0], q.panL[1] + 2 * BOWL + 24, 0]} on={rOut(f, T.p, T.p + 10) * (1 - rInOut(f, T.bill - 6, T.bill + 2))} text="READY FOR A GIANT DEAL" probe="ready for a deal" />
            <Lab rig={R} p={[q.panL[0], q.panL[1] + 2 * BOWL + 24, 0]} on={rInOut(f, T.bill - 2, T.bill + 6)} text="EARNING BILL RATES" probe="bill rates" />
            <Lab rig={R} p={[q.panR[0], q.panR[1] + 2 * BOWL + 24, 0]} on={rOut(f, T.p + 4, T.p + 14)} text="STOCK CERTIFICATES" probe="stock certificates" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
