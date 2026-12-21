// @ts-nocheck
// V46 S3 — THE BILL as THE PROCESS ROW (sentences 7–9, frames 721–1024: "A Treasury bill is a short loan to the US government." /
// "You pay about $9,894 for a three-month bill." / "Three months later, the government pays you $10,000."). Rev 2026-12-21 late night,
// the clean 3-D story reference (Resources/ref-clean3d 23–31 s, RAISE · BUY · IMPROVE · SELL): ONE long thin clay platform with its
// stations, labelled on its front edge YOU PAY / 3 MONTHS / YOU GET (the current one lit white, the others dim); the camera slides
// sideways along it with the voice.
//   721 open      the row settled: a stack of $100 straps (station 1) beside the columned U.S. TREASURY
//   "Treasury"    U.S. TREASURY lights on its frieze;  "loan" an arrow draws on the deck from the cash to the Treasury's steps
//   "You pay"     YOU PAY lights; "$9,894" lands over the stack; the stack glides along the deck into the Treasury (its door lights)
//   "three-month" the camera slides right along the row; 3 MONTHS lights; three month pads 1, 2, 3 light one by one through
//                 "Three months later"
//   "pays you"    YOU GET lights; the straps come back out of the Treasury and glide on into the open cash box; "$10,000." lands
//   ≥ 1005        settled (BOOK blurs the row out into the stacks)
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, mixHex, rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Fig, Ground, Straps, at3, rigOf, sen, stackTop, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";
import { BOX, CashBoxBack, CashBoxFront, DIM, DeckPrint, LIT, Mono, Platform, Treasury, anton, ws } from "./bc_rowkit";

export const ROW_RIG = rigOf({ eye: 760, yaw: -8, pitch: -20, lens: 3600 });
const R = ROW_RIG;
const SX = 290, TX = 820, BX = 1600, PADS = [1110, 1240, 1370], X0 = -300, X1 = 1880;
const T = (() => {
  const a = sen("tbill", 0), c = sen("counter", 0), c2 = sen("counter2", 0);
  const tre = wf("tbill", "Treasury", 0), loan = wf("tbill", "loan", 0), gov = wf("tbill", "government", 0);
  const you = wf("counter", "You", 0), pay = wf("counter", "$9,894", 0), three = wf("counter", "three-month", 0);
  const later = wf("counter2", "later,", 0), pays = wf("counter2", "pays", 0), ten = wf("counter2", "$10,000", 0);
  return { a: a.at, c: c.at, c2: c2.at, tre, loan, gov, you, pay, three, later, pays, ten,
    goIn: { a: pay + 14, b: pay + 62 }, slide: { a: three - 10, b: three + 32 }, pads: [three + 4, c2.at + 2, later + 6],
    out: { a: pays - 16, b: ten - 2 }, drop: { a: ten - 4, b: ten + 10 } };
})();
const FLOOR = FY - 330;
const shots = () => [
  // the first two stations, settled from 721 (the row has slid in from the right under the hero line)
  { a: -9999, z: 0.97, push: 0.015, at: () => at3(R, [(SX + TX) / 2 + 105, FLOOR, 0]) },
  // along the row on "three-month": the Treasury, the month pads, the cash box
  { a: T.slide.a, dur: T.slide.b - T.slide.a, z: 1.0, push: 0.01, at: () => at3(R, [1290, FLOOR, 0]) },
  // a last short glide onto the month pads and the box as the government pays (settled by 1005)
  { a: T.pays - 14, dur: 30, z: 1.06, push: 0, at: () => at3(R, [1440, FLOOR, 0]) }
];
export const billCamWindows = () => actionCamWindows(shots());
export const billSfx = () => [
  { job: "label", a: T.tre - 2, b: T.tre + 8, vol: 0.3 },
  { job: "label", a: T.loan - 2, b: T.loan + 8, vol: 0.35 },
  { job: "label", a: T.pay - 6, b: T.pay + 4, vol: 0.4 },
  { job: "obj", a: T.goIn.a, b: T.goIn.b, vol: 0.45 },
  { job: "label", a: T.three - 2, b: T.three + 8, vol: 0.35 },
  { job: "obj", a: T.out.a, b: T.out.b, vol: 0.45 },
  { job: "land", a: T.drop.a, b: T.drop.b, vol: 0.4 }
];
const lit = (f, a, b) => rOut(f, a - 4, a + 6) * (1 - rInOut(f, b - 4, b + 6));

/** the deck arrow on "loan": from the cash to the Treasury's steps */
const LoanArrow: React.FC<any> = ({ p, op }) => {
  if (p <= 1e-3 || op <= 1e-3) return null;
  const z = 196, xa = SX - 40, xb = TX - 250, xe = xa + (xb - xa) * p;
  const A = ws(R, [xa, FY - 1, z]), B = ws(R, [xe, FY - 1, z]);
  const h1 = ws(R, [xe - 26, FY - 1, z - 18]), h2 = ws(R, [xe - 26, FY - 1, z + 18]);
  return (
    <svg data-probe-object="the loan arrow on the deck" width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: op }}>
      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]}`} stroke="#CFE2FA" strokeWidth={5} strokeLinecap="round" fill="none" />
      {p > 0.6 && <path d={`M${h1[0]},${h1[1]} L${B[0]},${B[1]} L${h2[0]},${h2[1]}`} stroke="#CFE2FA" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={clamp01((p - 0.6) / 0.3)} />}
    </svg>
  );
};

export const BcBill: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  // the cash: station 1 → into the Treasury; later out of it → into the box
  const gin = rInOut(f, T.goIn.a, T.goIn.b);
  const inX = SX + (TX - 290 - SX) * gin, inOp = 1 - rInOut(f, T.goIn.a + 10, T.goIn.b - 4);
  const go = rInOut(f, T.out.a, T.out.b), drop = rInOut(f, T.drop.a, T.drop.b);
  const outX = TX + 330 + (BX - TX - 330) * go, outOp = rOut(f, T.out.a, T.out.a + 10);
  const lift = 96 * (1 - drop);
  const stackIn = gin < 1 ? colStraps({ key: "pi", x: inX, z: -8, base: FY, courses: 3, seed: 611 }, f) : [];
  const stackOut = f >= T.out.a ? colStraps({ key: "po", x: outX, z: -8, base: FY - BOX.t - lift, courses: 3, seed: 612 }, f) : [];
  const door = Math.max(rOut(f, T.goIn.a + 10, T.goIn.b) * (1 - rInOut(f, T.goIn.b + 4, T.goIn.b + 24)), rOut(f, T.out.a - 12, T.out.a) * (1 - rInOut(f, T.out.a + 8, T.out.a + 26)));
  const labels = [
    { x: SX, text: "YOU PAY", lit: lit(f, T.you, T.three) },
    { x: (PADS[0] + PADS[2]) / 2, text: "3 MONTHS", lit: lit(f, T.three, T.pays) },
    { x: BX, text: "YOU GET", lit: rOut(f, T.pays - 4, T.pays + 6) }
  ];
  const padOn = PADS.map((_, i) => rOut(f, T.pads[i] - 3, T.pads[i] + 8));
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, billCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Ground rig={R} casters={[]} pool={{ x: 900, w: 1500 }} stage={stage} />
          <Platform rig={R} x0={X0} x1={X1} labels={labels} probe="the Treasury bill's process row" />
          {PADS.map((x, i) => (
            <DeckPrint key={i} rig={R} x={x} z={-20} width={108} height={108}>
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 10, border: `3px solid ${mixHex(DIM, LIT, padOn[i])}`,
                background: `rgba(200,225,255,${(0.08 + 0.32 * padOn[i]).toFixed(3)})`, boxShadow: padOn[i] > 0.05 ? `0 0 ${(26 * padOn[i]).toFixed(1)}px rgba(170,210,255,${(0.5 * padOn[i]).toFixed(2)})` : undefined,
                display: "flex", alignItems: "center", justifyContent: "center", ...anton(70, mixHex(DIM, LIT, padOn[i]), 0) }}>{i + 1}</div>
            </DeckPrint>
          ))}
          <LoanArrow p={rInOut(f, T.loan - 2, T.loan + 20)} op={1 - rInOut(f, T.goIn.a, T.goIn.a + 14)} />
          <CashBoxBack rig={R} x={BX} />
          <Treasury rig={R} x={TX} lit={rOut(f, T.tre - 2, T.tre + 10)} door={door} />
          {stackIn.length > 0 && (
            <Mono op={inOp}>
              <Straps id="pi" rig={R} cols={[{ key: "pi", x: inX, z: -8, list: stackIn }]} probe="$9,894 in $100 straps" />
            </Mono>
          )}
          {stackOut.length > 0 && (
            <Mono op={outOp}>
              <Straps id="po" rig={R} cols={[{ key: "po", x: outX, z: -8, list: stackOut }]} probe="$10,000 in $100 straps" />
            </Mono>
          )}
          <CashBoxFront rig={R} x={BX} />
          <Fig rig={R} p={[inX, stackTop(FY, 3) - 70, -8]} on={rOut(f, T.pay - 6, T.pay + 4) * inOp} fig="$9,894" size={86} probe="you pay $9,894" />
          <Fig rig={R} p={[BX, FY - 230, -8]} on={rOut(f, T.ten - 4, T.ten + 6)} fig="$10,000" size={86} probe="you get $10,000" />
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
