// @ts-nocheck
// V46 S3 — THE BILL (sentences 7–9: "A Treasury bill is a short loan to the US government." / "You pay about $9,894 for a three-month
// bill." / "Three months later, the government pays you $10,000."). ONE object across the three windows (one Turn span): a $10,000
// Treasury bill held in the clamp of the house price plinth (V35's drum counter, its window sized for five figures). The drums
// set on $9,894 (YOU PAY) as it is said; on "$10,000." they carry to $10,000 (YOU GET) and the 1 lights.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { xfApply } from "./tk_rig";
import { BcPlinth, ClampBack, ClampFront, PL_TOP, PL_WIN_C, W_GLYPH, plinthCorners, plinthTicketY } from "./bc_plinth";
import { FY, Ground, Lab, M, Panel, at3, atXf, boxCorners, pose, pr, rigOf, sen, wf } from "./bc";

const R = rigOf({ eye: 820, yaw: 8 });
const PP = pose(540, FY, 0);
const CW = 600, CH = 400, CD = 6;
const CP = pose(540, FY + plinthTicketY, 0);
const TK = { w: CW, d: CD };
const T = (() => {
  const a = sen("tbill", 0), c = sen("counter", 0), c2 = sen("counter2", 0);
  const loan = wf("tbill", "loan", 0), pay = wf("counter", "$9,894", 0), three = wf("counter", "three-month", 0);
  const pays = wf("counter2", "pays", 0), ten = wf("counter2", "$10,000", 0);
  return { a: a.at, c: c.at, c2: c2.at, loan, pay, three, pays, ten,
    set: { a: pay - 10, b: pay + 14 }, carry: { a: ten - 12, b: ten + 6 } };
})();
const CENTER = FY + plinthTicketY - CH / 2;
const WIN = () => atXf(R, PP, PL_WIN_C);
const shots = () => [
  { a: -9999, z: 0.9, push: 0.05, at: () => at3(R, [540, (CENTER + FY) / 2 - 60, 0]) },
  // up to the bill's face on "loan"
  { a: T.loan - 12, dur: 32, z: 0.98, push: 0.02, ride: { a: T.loan - 6, b: T.loan + 40 }, at: (g) => at3(R, [540, CENTER + 60 + 40 * rInOut(g, T.loan - 6, T.loan + 40), 0]) },
  // down onto the drums as they set on $9,894, riding across them
  { a: T.pay - 16, dur: 34, z: 1.04, push: 0.02, ride: { a: T.set.a, b: T.set.b + 10 }, at: (g) => { const w = WIN(); return { x: w.x - 40 + 80 * rInOut(g, T.set.a, T.set.b + 10), y: w.y - 230 }; } },
  // back to the whole bill and plinth on "three-month"
  { a: T.three - 14, dur: 32, z: 0.9, push: 0.02, at: () => at3(R, [540, (CENTER + FY) / 2 - 70, 0]) },
  // in again for the carry to $10,000
  { a: T.pays - 18, dur: 32, z: 1.0, push: 0.02, ride: { a: T.carry.a, b: T.carry.b + 10 }, at: (g) => { const w = WIN(); return { x: w.x + 30 - 60 * rInOut(g, T.carry.a, T.carry.b + 10), y: w.y - 260 }; } }
];
export const billCamWindows = () => actionCamWindows(shots());
export const billSfx = () => [
  { job: "label", a: T.loan - 2, b: T.loan + 8, vol: 0.35 },
  { job: "process", a: T.set.a, b: T.set.b, k: "io", vol: 0.5 },
  { job: "label", a: T.three - 2, b: T.three + 8, vol: 0.35 },
  { job: "process", a: T.carry.a, b: T.carry.b, k: "io", vol: 0.5 },
  { job: "land", a: T.carry.b - 5, b: T.carry.b + 1, vol: 0.4 }
];
/** each drum rolls on its own (a slot-reel set, staggered), then the four carry to 10 together with the 1 lighting */
const roll = (g, from, to, a, b) => from + (to - from) * rInOut(g, a, b);
const slotsAt = (g) => {
  const S = T.set, C = T.carry, n = (k) => [S.a + 4 * k, S.a + 4 * k + (S.b - S.a - 12)];
  const d = [9, 8, 9, 4].map((v, k) => roll(g, 0, v, ...n(k)));
  const c = d.map((v, k) => v + roll(g, 0, 10 - [9, 8, 9, 4][k], C.a + 2 * (3 - k), C.b - 2 * k));
  const one = rOut(g, C.b - 6, C.b + 2);
  return [
    { k: "glyph", ch: "$", w: W_GLYPH.dollar, on: 1 },
    { k: "glyph", ch: "1", w: W_GLYPH.digit, on: one, ghost: 0 },
    { k: "drum", pos: c[0] },
    { k: "glyph", ch: ",", w: W_GLYPH.dot, on: 1 },
    { k: "drum", pos: c[1] },
    { k: "drum", pos: c[2] },
    { k: "drum", pos: c[3] }
  ];
};
export const BcBill: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const pmap = (q) => xfApply(PP, q);
  const get = rOut(f, T.c2 - 2, T.c2 + 8);
  const word = f < T.c2 ? "YOU PAY" : "YOU GET";
  const wordOn = f < T.c2 ? rOut(f, T.pay - 4, T.pay + 6) : rOut(f, T.ten - 4, T.ten + 6);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, billCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={[{ corners: plinthCorners(PP) }, { corners: boxCorners(CP, -CW / 2, CW / 2, -CH, 0, -3, 3), k: 0.7 }]} pool={{ x: 540, w: 1000 }} stage={stage} />
            <BcPlinth id="bp" rig={R} pose={PP} slots={slotsAt(f)} lit={0.12 + 0.88 * rInOut(f, T.set.a - 6, T.set.a + 8)} word={word} wordOn={wordOn} tk={TK} sheen={60 * rInOut(f, at - 30, at + 40)} />
            <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><ClampBack rig={R} map={pmap} top={PL_TOP} tk={TK} /></svg>
            <Panel rig={R} xf={CP} w={CW} h={CH} d={CD} ramp={M.paper} r={3} bev={1} probe="the $10,000 Treasury bill">
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 3, background: "radial-gradient(ellipse at 50% 40%, #FBFCFE 0%, #EDF2F8 60%, #DCE5EF 100%)" }} />
              <div data-print style={{ position: "absolute", inset: 16, borderRadius: 4, border: "6px double #2B5A93" }} />
              <div data-print style={{ position: "absolute", inset: 34, borderRadius: 2, border: "1.5px solid rgba(43,90,147,0.55)" }} />
              <div data-print style={{ position: "absolute", left: 0, top: 58, width: CW, ...pr(24, "#2B5A93", { track: 4 }) }}>THE UNITED STATES OF AMERICA</div>
              <div data-print style={{ position: "absolute", left: 0, top: 100, width: CW, ...pr(64, "#0B2E5C", { track: 2 }) }}>TREASURY BILL</div>
              <div data-print style={{ position: "absolute", left: 0, top: 182, width: CW, ...pr(104, "#0B4FA6", { track: 0 }) }}>$10,000</div>
              <div data-print style={{ position: "absolute", left: 0, top: 302, width: CW, ...pr(22, "#2B5A93", { track: 4 }) }}>13-WEEK BILL</div>
              <div data-print style={{ position: "absolute", left: 0, top: 332, width: CW, ...pr(18, "#2B5A93", { track: 4 }) }}>PAYABLE AT MATURITY</div>
            </Panel>
            <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><ClampFront id="bc" rig={R} map={pmap} top={PL_TOP} tk={TK} /></svg>
            <Lab rig={R} p={[540, FY + 34, 170]} on={rOut(f, T.loan - 4, T.loan + 6) * (1 - rInOut(f, T.c - 6, T.c + 4))} text="A SHORT LOAN TO THE GOVERNMENT" probe="a loan" />
            <Lab rig={R} p={[540, FY + 34, 170]} on={rOut(f, T.three - 4, T.three + 6) * (1 - get)} text="3 MONTHS" probe="three months" />
            <Lab rig={R} p={[540, FY + 34, 170]} on={rOut(f, T.c2 + 2, T.c2 + 12)} text="3 MONTHS LATER" probe="three months later" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
