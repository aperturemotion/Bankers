// @ts-nocheck
// V46 S3 — RATE (sentences 11–12, frames 1114–1336: "At the late-November bill rate, its pile earns about $15 billion a year before
// tax." / "That's the $42 million a day."). Rev 2026-12-21 late night, the clean 3-D story reference (31–35 s, the cash register):
// ONE clay CASH REGISTER, slid in from the left (BOOK's slide), settled from 1114.
//   "late-November" its display counts 0.00% → 4.31% (3-MONTH BILL RATE over it, NOV 30, 2026 under it), done on "rate"
//   "earns"         the drawer slides open, full of $100 straps
//   "$15 billion"   the receipt prints; $15B lands over the printer; "a year" A YEAR; "before tax" BEFORE TAX
//   "$42 million"   the figure turns to $42M; "a day" A DAY (the receipt prints its second line)
//   ≥ 1318          settled for BOOK's pull-pan right into BNSF
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, OnFace, Straps, at3, pose, rigOf, sen, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";
import { Clay, KB, Mono, REG, anton, cp, drawerParts, regParts, ws } from "./bc_rowkit";
import { VOICE } from "./fonts";

const R = rigOf({ eye: 760, yaw: -12, pitch: -20, lens: 3600 });
const RX = 540;
const T = (() => {
  const s = sen("rate", 0), d = sen("day", 0);
  const late = wf("rate", "late-November", 0), rate = wf("rate", "rate", 0), earns = wf("rate", "earns", 0), b15 = wf("rate", "$15", 0), year = wf("rate", "year", 0), before = wf("rate", "before", 0);
  const m42 = wf("day", "$42", 0), day = wf("day", "day", 0);
  return { s: s.at, d: d.at, late, rate, earns, b15, year, before, m42, day, open: { a: earns - 6, b: earns + 18 }, print: { a: b15 - 6, b: b15 + 26 }, print2: { a: m42 - 4, b: m42 + 16 } };
})();
export const rateT = T;
const shots = () => [
  { a: -9999, z: 0.95, push: 0.03, at: () => at3(R, [RX + 60, FY - 400, 60]) },
  // a little down toward the drawer as it opens, back up for the figure
  { a: T.earns - 8, dur: 30, z: 0.98, push: 0.01, at: () => at3(R, [RX + 60, FY - 370, 120]) },
  { a: T.b15 + 10, dur: 40, z: 0.95, push: 0.01, at: () => at3(R, [RX + 50, FY - 420, 60]) }
];
export const rateCam = actionCam(shots());
export const rateCamWindows = () => actionCamWindows(shots());
export const rateSfx = () => [
  { job: "label", a: T.late - 2, b: T.late + 8, vol: 0.35 },
  { job: "obj", a: T.open.a, b: T.open.b, vol: 0.5 },
  { job: "label", a: T.b15 - 6, b: T.b15 + 6, vol: 0.4 },
  { job: "label", a: T.m42 - 4, b: T.m42 + 8, vol: 0.4 }
];
// kept for compatibility (BOOK removed the thread chain that read them)
export const RATE_LINE = { y: 1325, x0: -140, x1: 1080, rest: 640 };
export const rateDot = (f, exitAt) => ({ x: RATE_LINE.rest, y: RATE_LINE.y });

const KEY = { background: "linear-gradient(180deg, #DCE7F6 0%, #AFC4E2 100%)", borderRadius: 7, boxShadow: "0 3px 0 #33598F", display: "flex", alignItems: "center", justifyContent: "center" };
const Keys: React.FC<any> = ({ w, h }) => {
  const fn = ["CLR", "QTY", "X", "VOID", "RF", "SUB"];
  const num = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", "00", "."];
  const k = (x, y, kw, kh, t, size = 22, key) => (
    <div key={key} data-print style={{ position: "absolute", left: x, top: y, width: kw, height: kh, ...KEY, fontFamily: VOICE, fontWeight: 800, fontSize: size, color: "#1B3D6E" }}>{t}</div>
  );
  const kw = 56, kh = 40, g = 12, top = 26;
  return (
    <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "linear-gradient(180deg, #355F9E 0%, #2B5290 100%)", boxShadow: "inset 0 0 0 3px rgba(150,190,240,0.25)" }}>
      {fn.map((t, i) => k(22 + (i % 2) * (kw + g), top + Math.floor(i / 2) * (kh + g), kw, kh, t, 15, `f${i}`))}
      {num.map((t, i) => k(168 + (i % 3) * (kw + g), top + Math.floor(i / 3) * (kh + g) - 10, kw, kh, t, 24, `n${i}`))}
      {Array.from({ length: 6 }, (_, i) => k(384 + (i % 2) * (kw + g), top + Math.floor(i / 2) * (kh + g), kw, kh, String(i + 1), 20, `d${i}`))}
      {k(w - 88, top, 66, 2 * kh + g + kh + g, "TOTAL", 15, "tot")}
    </div>
  );
};

export const BcRate: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const P = regParts(), xf = pose(RX, FY, 0);
  const open = 210 * rInOut(f, T.open.a, T.open.b);
  const dr = drawerParts(open);
  const rate = 4.31 * rOut(f, T.late + 2, T.rate + 2);
  const sc = (v, w) => [RX, FY + v, w];
  // the keyboard plate on the slope
  const kxf = pose(RX, FY + (REG.slope.v0 + REG.slope.v1) / 2 - 7, (REG.slope.w0 + REG.slope.w1) / 2 + 4, 0, KB.pitch);
  const KW = REG.W - 90, KH = KB.len - 26;
  // the receipt: grows up out of the printer's slot
  const rh = 150 * rInOut(f, T.print.a, T.print.b) + 60 * rInOut(f, T.print2.a, T.print2.b);
  const cashOn = open > 40;
  const cash = cashOn ? [-150, 150].map((dx, i) => ({ key: `rg${i}`, x: RX + dx, z: REG.D / 2 + 100, base: FY - 34, courses: 3, per: 1, seed: 640 + i })) : [];
  const fig15 = rOut(f, T.b15 - 4, T.b15 + 6) * (1 - rInOut(f, T.m42 - 8, T.m42));
  const fig42 = rOut(f, T.m42 - 2, T.m42 + 8);
  const figP = ws(R, [RX - 210, FY - REG.backH - 54 - 230, -120]);
  const lineA = fig15 * rOut(f, T.year - 4, T.year + 6), lineB = fig15 * rOut(f, T.before - 4, T.before + 6), lineC = fig42 * rOut(f, T.day - 4, T.day + 6);
  return (
    <PlaceRoot>
      <CamFn at={rateCam}>
        <div data-probe-leaving={travelling(f, rateCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Ground rig={R} casters={[]} pool={{ x: RX, w: 1100 }} stage={stage} />
          <div data-probe-object="the cash register" style={{ position: "absolute", inset: 0 }}>
            <Clay rig={R} parts={[cp(xf, P.base, { k: -0.1 }), cp(xf, P.upper, { k: 0, layer: 1 }), cp(xf, P.post, { k: 0, layer: 2 }), cp(xf, P.printer, { k: 0.05, layer: 2 })]} />
            <Clay rig={R} parts={[cp(kxf, P.kb, { k: -0.2 })]} />
            <OnFace rig={R} xf={kxf} u={-KW / 2} v={-KH / 2} w={8.6} width={KW} height={KH}><Keys w={KW} h={KH} /></OnFace>
            {/* the drawer's front seam on the housing */}
            <OnFace rig={R} xf={xf} u={-REG.W / 2 + 30} v={-REG.baseH + 18} w={REG.D / 2 + 0.6} width={REG.W - 60} height={REG.baseH - 30}>
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 8, border: "3px solid rgba(12,32,66,0.55)" }} />
              <div data-print style={{ position: "absolute", left: (REG.W - 60) / 2 - 70, width: 140, top: 46, height: 14, borderRadius: 7, background: "#163663" }} />
            </OnFace>
            {/* the receipt */}
            {rh > 1 && (
              <OnFace rig={R} xf={xf} u={-210 - 75} v={-REG.backH - 54 - rh} w={-120 + 30} width={150} height={rh}>
                <div data-print style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #F4F8FD 0%, #DCE6F3 100%)", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, fontFamily: VOICE, fontWeight: 700, color: "#1B3D6E" }}>
                    <div style={{ fontSize: 11, letterSpacing: 0.5, whiteSpace: "nowrap" }}>U.S. TREASURY BILLS</div>
                    <div style={{ fontSize: 11, letterSpacing: 0.5, whiteSpace: "nowrap" }}>RATE 4.31%</div>
                    <div style={{ width: 120, borderTop: "1.5px dashed #6A86AE" }} />
                    <div style={{ fontSize: 10, letterSpacing: 0.5, whiteSpace: "nowrap" }}>A YEAR, BEFORE TAX</div>
                    <div style={{ ...anton(40, "#0B2E5C", 1) }}>$15B</div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: f >= T.print2.a ? 1 : 0 }}>
                      <div style={{ width: 120, borderTop: "1.5px dashed #6A86AE" }} />
                      <div style={{ fontSize: 10, letterSpacing: 0.5, whiteSpace: "nowrap" }}>A DAY</div>
                      <div style={{ ...anton(40, "#0B2E5C", 1) }}>$42M</div>
                    </div>
                  </div>
                </div>
              </OnFace>
            )}
            <Clay rig={R} parts={[cp(xf, P.disp, { k: 0.05 })]} />
            <OnFace rig={R} xf={xf} u={200 - 150} v={-REG.backH - 90 - 140} w={-140 + 35.6} width={300} height={130}>
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 8, background: "linear-gradient(180deg, #0D2346 0%, #12305C 100%)", boxShadow: "inset 0 0 0 3px rgba(150,190,240,0.3)" }}>
                <div style={{ position: "absolute", left: 0, right: 0, top: 12, ...anton(17, "#9DC0EA", 3) }}>3-MONTH BILL RATE</div>
                <div style={{ position: "absolute", left: 0, right: 0, top: 36, ...anton(62, "#FFFFFF", 2), textShadow: "0 0 12px rgba(180,215,255,0.6)" }}>{rate.toFixed(2)}%</div>
                <div style={{ position: "absolute", left: 0, right: 0, top: 104, ...anton(15, "#9DC0EA", 3), opacity: rOut(f, T.late + 4, T.late + 14) }}>NOV 30, 2026</div>
              </div>
            </OnFace>
            {/* the drawer: tray, straps, front */}
            {open > 2 && <Clay rig={R} parts={[cp(xf, dr.bottom, { k: -0.45 }), cp(xf, dr.left, { k: -0.1, layer: 1 }), cp(xf, dr.right, { k: -0.1, layer: 1 })]} />}
            {cashOn && (
              <Mono>
                <Straps id="rg" rig={R} cols={cash.map((c) => ({ ...c, list: colStraps(c, f) }))} probe="the drawer's $100 straps" />
              </Mono>
            )}
            <Clay rig={R} parts={[cp(xf, dr.front, { k: 0.05 })]} />
            <OnFace rig={R} xf={xf} u={-80} v={-22 - 70} w={REG.D / 2 + open + 18.6} width={160} height={20}>
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 10, background: "#163663", boxShadow: "inset 0 2px 0 rgba(0,0,0,0.3)" }} />
            </OnFace>
          </div>
          {/* the figure over the printer */}
          {(fig15 > 3e-3 || fig42 > 3e-3) && (
            <div data-probe-label="the pile's interest" style={{ position: "absolute", left: figP[0] - 320, top: figP[1] - 180, width: 640, height: 230 }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 12 * (1 - fig15), opacity: fig15, ...anton(120, "#FFFFFF", 0) }}>$15B</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 130, opacity: lineA, ...anton(30, "#9DC0EA", 3) }}>A YEAR</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 168, opacity: lineB, ...anton(30, "#9DC0EA", 3) }}>BEFORE TAX</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 12 * (1 - fig42), opacity: fig42, ...anton(120, "#FFFFFF", 0) }}>$42M</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 130, opacity: lineC, ...anton(30, "#9DC0EA", 3) }}>A DAY</div>
            </div>
          )}
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
