// @ts-nocheck
// V46 S3 — FILING (sentence 3, "Berkshire Hathaway's filing for September 30 shows where the pile sits."). Timur, 2026-12-22: "instead
// of this visual of the form and then the money, I want it to be more like an arrow showing … Berkshire Hathaway, the company, take a
// reference from the Anthropic … minimalism for Berkshire Hathaway at the top, and then a line … going down, and then in the middle
// showing a … filing … don't use exactly this filing. Use some sort of visual that makes sense to the context, and then the line going
// down, and at the end showing a pile of cash, and then again that animation moving out with the new camera animations."
// ONE tall column on the white ground, built in place, the CAMERA travelling down it (the assets never move):
//   COMPANY / BERKSHIRE HATHAWAY (the reference's minimal card: a small label, a thin rule drawn by a dot, the name in clean caps)
//   → a line drawn down by the dot on "filing" → QUARTERLY FILING: a small stack of report pages with real cover text, SEPTEMBER 30, 2026
//   → a line drawn down on "where" → THE PILE: $352B over a stack of $100 straps landing course by course on "pile".
import React from "react";
import { cashRun } from "./cash_sfx";
import { useCurrentFrame } from "remotion";
import { clamp01, rGlide, rInOut, rOut } from "./anim";
import { BRK_WORDMARK, Q10_COVER } from "./filing_assets.gen";
import { PlaceRoot, useOwn } from "./shot";
import { FY, Ground, Straps, colCorners, rigOf, sen, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";
import { settle } from "./bc_flow";
import { SHOUT, VOICE } from "./fonts";

// kept for the (switched-off) thread code in Composition
export const PAGE = { w: 560, h: 770, x: 352, y: 576, left: 72, ruleY: 124, yT: 700 };

const T = (() => {
  const s = sen("filing", 0), filing = wf("filing", "filing", 0), sep = wf("filing", "September", 0), where = wf("filing", "where", 0), pile = wf("filing", "pile", 0);
  return { s: s.at, filing, sep, where, pile,
    // ★ second note: "a very smooth fly through … the little dot moving down should also be smoother, going down into the form": the dot and
    // the camera share ONE glide, so the camera tracks the dot down the line instead of jumping after it
    // ★ 5th note: the scene fades in from 316 (the headstone holds until then), so its opening beats start later
    rule1: { a: s.at + 11, b: s.at + 29 }, down1: { a: filing + 15, b: filing + 51 }, cam1: { a: filing + 15, b: filing + 51 },
    rule2: { a: filing + 26, b: filing + 42 }, down2: { a: where - 2, b: where + 30 }, cam2: { a: where - 2, b: where + 30 },
    land: { a: pile - 4, b: pile + 12 } };
})();
export const filT = T;
const INK = "#0A1E3C", GREY = "#7A8696", RULE = "#B7C0CC", BLUE = "#005DC8";
const CX = 540;
// the column (stage-local y; the frame's centre is at y ≈ 850)
const Y = { lab1: 590, rule1: 640, name: 672, sub: 760, l1a: 830, l1b: 1560, lab2: 1600, rule2: 1640, doc: 1680, date: 2280, l2a: 2380, l2b: 2900, fig: 2940, floor: 3440 };
// ★ 3rd note: "It can't start from the bottom. It needs to start from the top, more towards the top, and then smoothly move down to the
// quarterly filing, and then to the pile": the column opens with the wordmark in the upper part of the frame (no rise from below: the
// white bubble out of the stone brings the page in), then the camera glides down with the dot
const FOCUS = [1060, 1960, 3200];
const camY = (f) => {
  let y = FOCUS[0];
  y += (FOCUS[1] - FOCUS[0]) * rGlide(f, T.cam1.a, T.cam1.b);
  y += (FOCUS[2] - FOCUS[1]) * rGlide(f, T.cam2.a, T.cam2.b);
  return 850 - y;
};
export const filingCamWindows = () => [{ a: T.cam1.a, b: T.cam1.a + 18 }, { a: T.cam2.a, b: T.cam2.a + 18 }];
export const filingSfx = () => [
  { job: "label", a: T.rule1.a, b: T.rule1.b, vol: 0.3 },
  { job: "label", a: T.sep - 2, b: T.sep + 8, vol: 0.3 },
  ...cashRun(T.land.a, T.land.b + 3, 5, 0.9)
];

// the pile at the end of the line: three columns of straps, front-on, standing on their own
const R = rigOf({ eye: 760, yaw: 4, pitch: 3 });
const COURSES = [9, 14, 9];
const COLS = [380, 540, 700].map((x, k) => ({ key: `fp${k}`, x, z: -10, base: FY, courses: COURSES[k], seed: 471 + k, h: 90, fly: 3,
  land: (i) => T.land.a + k * 2 + ((T.land.b - T.land.a) * i) / (COURSES[k] * 2) }));

const Dot = ({ x, y, op }) => op <= 1e-3 ? null : (
  <g opacity={clamp01(op)}>
    <circle cx={x} cy={y} r={15} fill={BLUE} fillOpacity={0.14} />
    <circle cx={x} cy={y} r={6.5} fill={BLUE} />
  </g>
);
const Label = ({ y, text, at, f }) => (
  <div style={{ position: "absolute", left: 0, width: 1080, top: y, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 22, letterSpacing: 4,
    color: GREY, lineHeight: 1, ...settle(f, at, 10, 0) }}>{text}</div>
);
// ★ the REAL Form 10-Q cover (Timur: "try to get a real image of a form like that instead of generating one"): page 1 of Berkshire's Q3 2026
// report, two plain sheets under it for the report's thickness
const ReportStack = ({ x, y, f, at }) => {
  const W = 470, H = Math.round(W * 1855 / 1581);
  const pg = (dx, dy, k) => (
    <div key={k} style={{ position: "absolute", left: x - W / 2 + dx, top: y + dy, width: W, height: H, background: "#F3F5F8", borderRadius: 3,
      border: "1.5px solid #D5DBE3", boxShadow: "0 10px 24px rgba(10,30,60,0.10)" }} />
  );
  return (
    <div style={{ position: "absolute", inset: 0, ...settle(f, at, 12, 0) }}>
      {pg(14, 12, 2)}{pg(7, 6, 1)}
      <img src={Q10_COVER} style={{ position: "absolute", left: x - W / 2, top: y, width: W, height: H, borderRadius: 3, border: "1.5px solid #CBD3DD",
        boxShadow: "0 16px 34px rgba(10,30,60,0.18)", background: "#FFFFFF" }} />
    </div>
  );
};

export const BcFiling: React.FC<any> = ({ at, end, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const cy = camY(f);
  const r1 = rGlide(f, T.rule1.a, T.rule1.b), d1 = rGlide(f, T.down1.a, T.down1.b), r2 = rGlide(f, T.rule2.a, T.rule2.b), d2 = rGlide(f, T.down2.a, T.down2.b);
  const cols = COLS.map((c) => ({ ...c, list: colStraps(c, f) }));
  // which dot is travelling
  let dot = null;
  if (f < T.down1.a) dot = { x: 190 + 700 * r1, y: Y.rule1, op: rOut(f, T.rule1.a - 4, T.rule1.a + 2) * (1 - rInOut(f, T.rule1.b, T.rule1.b + 8)) };
  else if (f < T.down1.b + 4) dot = { x: CX, y: Y.l1a + (Y.l1b - Y.l1a) * d1, op: 1 - rInOut(f, T.down1.b - 4, T.down1.b + 3) };
  else if (f < T.down2.a) dot = { x: 290 + 500 * r2, y: Y.rule2, op: rOut(f, T.rule2.a - 4, T.rule2.a + 2) * (1 - rInOut(f, T.rule2.b, T.rule2.b + 8)) };
  else dot = { x: CX, y: Y.l2a + (Y.l2b - Y.l2a) * d2, op: 1 - rInOut(f, T.down2.b, T.down2.b + 8) };
  const FLOOR_SHIFT = Y.floor - FY;
  return (
    <PlaceRoot>
      {/* the column fades out under the caption band (frame y < ~330), so a line never runs through the caption */}
      <div style={{ position: "absolute", inset: 0, WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)",
        maskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)" }}>
      <div data-probe-object="Berkshire Hathaway → the filing → the pile" style={{ position: "absolute", inset: 0, transform: `translate3d(0px, ${cy.toFixed(2)}px, 0px)` }}>
        {/* ── the company ── */}
        {/* ★ no "COMPANY" label; the real wordmark, text only (Timur: "a high quality real logo of Berkshire Hathaway. Just the text") */}
        <img src={BRK_WORDMARK} style={{ position: "absolute", left: 540 - 440, top: Y.name, width: 880, height: Math.round(880 * 17.079 / 223.938), ...settle(f, T.s + 9, 12, 0) }} />
        <div style={{ position: "absolute", left: 0, width: 1080, top: Y.sub, textAlign: "center", fontFamily: VOICE, fontWeight: 600, fontSize: 24, lineHeight: 1,
          letterSpacing: 6, color: GREY, ...settle(f, T.s + 13, 12, 0) }}>OMAHA, NEBRASKA</div>
        {/* ── the filing ── */}
        <Label y={Y.lab2} text="QUARTERLY FILING" at={T.rule2.a - 2} f={f} />
        <ReportStack x={CX} y={Y.doc} f={f} at={T.filing + 8} />
        <div style={{ position: "absolute", left: 0, width: 1080, top: Y.date, textAlign: "center", fontFamily: VOICE, fontWeight: 300, fontSize: 64, lineHeight: 1,
          letterSpacing: 1, color: INK, ...settle(f, T.sep - 3, 10, 0) }}>September 30, <span style={{ fontWeight: 700 }}>2026</span></div>
        {/* ── the pile ── */}
        <Label y={Y.fig - 4} text="THE PILE" at={T.down2.b - 6} f={f} />
        <div style={{ position: "absolute", left: 0, width: 1080, top: Y.fig + 36, textAlign: "center", fontFamily: VOICE, fontWeight: 300, fontSize: 96, lineHeight: 1,
          letterSpacing: -1, color: INK, ...settle(f, T.pile - 6, 10, 0) }}>$352B</div>
        <div style={{ position: "absolute", inset: 0, transform: `translate3d(0px, ${FLOOR_SHIFT}px, 0px)` }}>
          <Ground rig={R} casters={cols.map((c) => ({ corners: colCorners(c.list), k: 0.6 }))} pool={{ x: 540, w: 800 }} stage={stage} />
          <Straps id="fp" rig={R} cols={cols} probe="the pile's straps" />
        </div>
        {/* the rules and the lines, drawn by the travelling dot */}
        <svg width={1080} height={3600} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <line x1={190} x2={190 + 700 * r1} y1={Y.rule1} y2={Y.rule1} stroke={RULE} strokeWidth={2} opacity={r1 > 0 ? 1 : 0} />
          <line x1={CX} x2={CX} y1={Y.l1a} y2={Y.l1a + (Y.l1b - Y.l1a) * d1} stroke={INK} strokeWidth={2.5} opacity={d1 > 0 ? 1 : 0} />
          <line x1={290} x2={290 + 500 * r2} y1={Y.rule2} y2={Y.rule2} stroke={RULE} strokeWidth={2} opacity={r2 > 0 ? 1 : 0} />
          <line x1={CX} x2={CX} y1={Y.l2a} y2={Y.l2a + (Y.l2b - Y.l2a) * d2} stroke={INK} strokeWidth={2.5} opacity={d2 > 0 ? 1 : 0} />
          {d1 >= 1 && <path d={`M ${CX - 9} ${Y.l1b - 12} L ${CX} ${Y.l1b} L ${CX + 9} ${Y.l1b - 12}`} fill="none" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
          {d2 >= 1 && <path d={`M ${CX - 9} ${Y.l2b - 12} L ${CX} ${Y.l2b} L ${CX + 9} ${Y.l2b - 12}`} fill="none" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />}
          {dot && <Dot {...dot} />}
        </svg>
      </div>
      </div>
    </PlaceRoot>
  );
};
