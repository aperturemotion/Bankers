// @ts-nocheck
// V46 S3 — THE BILL (sentences 7–9: "A Treasury bill is a short loan to the US government." / "You pay about $9,894 for a three-month
// bill." / "Three months later, the government pays you $10,000."). ONE flat card across the three windows (one Turn span), built in
// place like the reference's 23 s card (rev 2026-12-21 night: the drum-counter plinth is gone — no made-up machine, no 3-D stand):
//   the $10,000 TREASURY BILL certificate, flat and sharp, front-on on the plain blue ground;
//   "loan"            A SHORT LOAN TO THE GOVERNMENT settles under it (small caps);
//   "You pay"         a dot travels and draws a light-blue rule; YOU PAY settles on it;
//   "$9,894"          the figure counts $0 → $9,894;
//   "three-month"     3 MONTHS: a thin track draws and its bar starts to fill, on through "Three months later" (3 MONTHS LATER);
//   "pays you"        a second rule draws; YOU GET settles; on "$10,000." the figure counts on to $10,000, the bar completes, a tick.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { Ground, rigOf, sen, wf } from "./bc";
import { SHOUT, VOICE } from "./fonts";
import { BLUE, DrawRule, Settle, Tick, bigFig, capsLabel, money } from "./bc_money";

const R = rigOf({ eye: 820, yaw: 8 });
const T = (() => {
  const a = sen("tbill", 0), c = sen("counter", 0), c2 = sen("counter2", 0);
  const loan = wf("tbill", "loan", 0), you = wf("counter", "You", 0), payW = wf("counter", "pay", 0), pay = wf("counter", "$9,894", 0), three = wf("counter", "three-month", 0);
  const later = wf("counter2", "later,", 0), pays = wf("counter2", "pays", 0), youG = wf("counter2", "you", 0), ten = wf("counter2", "$10,000", 0);
  return { a: a.at, c: c.at, c2: c2.at, loan, you, payW, pay, three, later, pays, youG, ten,
    rule1: { a: you - 4, b: you + 14 }, count1: { a: pay - 6, b: pay + 14 },
    bar: { a: three + 2, b: ten - 2 }, rule2: { a: pays - 6, b: pays + 10 }, count2: { a: ten - 4, b: ten + 8 }, tick: { a: ten - 2, b: ten + 10 } };
})();
// ── the layout (screen px, before the camera): the card, then the flow rows under it, all on one left edge ──
const X0 = 170, X1 = 910, CW = X1 - X0, CARD_T = 330, CARD_H = 470;
const LOAN_Y = CARD_T + CARD_H + 34;
const R1 = CARD_T + CARD_H + 120; // rule 1
const BAR_Y = R1 + 222;          // progress track
const R2 = BAR_Y + 110;          // rule 2
const shots = () => [
  // the certificate, whole and centred
  { a: -9999, z: 1.0, push: 0.03, at: () => ({ x: 540, y: CARD_T + CARD_H / 2 + 40 }) },
  // the flow builds under it: drift down so card and rows share the frame
  { a: T.you - 14, dur: 44, z: 0.97, push: 0.02, at: () => ({ x: 540, y: (CARD_T + R1 + 150) / 2 + 20 }) },
  // the bar and the second row: drift on down, the card's lower half still in frame
  { a: T.three - 10, dur: 60, z: 0.95, push: 0.02, at: () => ({ x: 540, y: (CARD_T + R2 + 150) / 2 + 30 }) }
];
export const billCamWindows = () => actionCamWindows(shots());
export const billSfx = () => [
  { job: "label", a: T.loan - 2, b: T.loan + 8, vol: 0.35 },
  { job: "process", a: T.count1.a, b: T.count1.b, k: "io", vol: 0.45 },
  { job: "label", a: T.three - 2, b: T.three + 8, vol: 0.35 },
  { job: "process", a: T.count2.a, b: T.count2.b, k: "io", vol: 0.45 },
  { job: "land", a: T.tick.a, b: T.tick.a + 6, vol: 0.35 }
];

/** the $10,000 Treasury bill certificate: flat, printed, sharp */
const Certificate: React.FC<any> = () => {
  const ink = "#123E73", deep = "#0B2E5C", blue = "#0B4FA6";
  const W = CW + 20;
  const guil = "repeating-radial-gradient(circle at 50% 50%, rgba(43,90,147,0.07) 0px, rgba(43,90,147,0.07) 1px, transparent 1.5px, transparent 7px)";
  const corner = (pos) => (
    <div style={{ position: "absolute", ...pos, width: 74, height: 44, display: "flex", alignItems: "center", justifyContent: "center",
      border: "1.5px solid rgba(43,90,147,0.55)", borderRadius: 4, background: "rgba(255,255,255,0.6)", fontFamily: SHOUT, fontSize: 21, color: ink, letterSpacing: 0.5 }}>10,000</div>
  );
  return (
    <div data-probe-object="the $10,000 Treasury bill certificate" style={{ position: "absolute", left: X0 - 10, top: CARD_T, width: W, height: CARD_H, borderRadius: 6,
      background: `${guil}, linear-gradient(170deg, #FDFEFF 0%, #F1F5FA 55%, #E4ECF5 100%)`,
      boxShadow: "0 30px 60px rgba(0,6,20,0.55), 0 6px 14px rgba(0,6,20,0.35), inset 0 0 0 1px rgba(255,255,255,0.7)" }}>
      <div style={{ position: "absolute", inset: 16, borderRadius: 4, border: `6px double ${ink}` }} />
      <div style={{ position: "absolute", inset: 34, borderRadius: 2, border: "1.5px solid rgba(43,90,147,0.5)" }} />
      <svg width={W} height={CARD_H} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 18 }, (_, i) => (
          <ellipse key={i} cx={W / 2} cy={262} rx={250} ry={78} fill="none" stroke="rgba(11,79,166,0.10)" strokeWidth={1.2} transform={`rotate(${i * 10} ${W / 2} 262)`} />
        ))}
      </svg>
      {corner({ left: 48, top: 48 })}
      {corner({ right: 48, top: 48 })}
      {corner({ left: 48, bottom: 48 })}
      {corner({ right: 48, bottom: 48 })}
      <div style={{ position: "absolute", left: 0, top: 70, width: W, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 19, letterSpacing: 4, color: ink }}>THE UNITED STATES OF AMERICA</div>
      <div style={{ position: "absolute", left: 0, top: 118, width: W, textAlign: "center", fontFamily: SHOUT, fontSize: 74, letterSpacing: 3, color: deep, lineHeight: 1 }}>TREASURY BILL</div>
      <div style={{ position: "absolute", left: 0, top: 204, width: W, textAlign: "center", fontFamily: SHOUT, fontSize: 128, letterSpacing: 1, color: blue, lineHeight: 1 }}>$10,000</div>
      <div style={{ position: "absolute", left: 200, right: 200, top: 352, height: 1.5, background: "rgba(43,90,147,0.45)" }} />
      <div style={{ position: "absolute", left: 0, top: 366, width: W, textAlign: "center", fontFamily: VOICE, fontWeight: 700, fontSize: 21, letterSpacing: 5, color: ink }}>13-WEEK BILL</div>
      <div style={{ position: "absolute", left: 0, top: 398, width: W, textAlign: "center", fontFamily: VOICE, fontWeight: 600, fontSize: 16, letterSpacing: 4, color: ink, opacity: 0.85 }}>PAYABLE AT MATURITY</div>
    </div>
  );
};

export const BcBill: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const loanOn = rOut(f, T.loan - 4, T.loan + 8) * (1 - rInOut(f, T.c - 8, T.c + 4));
  const r1 = rInOut(f, T.rule1.a, T.rule1.b);
  const pay1 = rOut(f, T.payW - 4, T.payW + 8);
  const figOn = rOut(f, T.count1.a - 4, T.count1.a + 4);
  const v1 = 9894 * rOut(f, T.count1.a, T.count1.b);
  const track = rInOut(f, T.three - 4, T.three + 14);
  const fill = rInOut(f, T.bar.a, T.bar.b);
  const m3 = rOut(f, T.three - 2, T.three + 10) * (1 - rInOut(f, T.later - 4, T.later + 4));
  const m3l = rOut(f, T.later - 2, T.later + 8);
  const r2 = rInOut(f, T.rule2.a, T.rule2.b);
  const get = rOut(f, T.youG - 4, T.youG + 8);
  const fig2On = rOut(f, T.count2.a - 6, T.count2.a + 2);
  const v2 = 9894 + 106 * rInOut(f, T.count2.a, T.count2.b);
  const tick = rInOut(f, T.tick.a, T.tick.b);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, billCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Ground rig={R} casters={[]} pool={{ x: 540, w: 1000 }} stage={stage} />
          <Turn at={span.at} end={span.end} from={-3} to={2.5} amp={0.5}>
            <Certificate />
            <Settle x={540} y={LOAN_Y} on={loanOn} align="center" style={capsLabel(22, BLUE.light)}>A SHORT LOAN TO THE GOVERNMENT</Settle>
            <Settle x={X0} y={R1 - 40} on={pay1} style={capsLabel(22, BLUE.light)}>YOU PAY</Settle>
            <DrawRule x0={X0} x1={X1} y={R1} p={r1} />
            <Settle x={X0} y={R1 + 26} on={figOn} style={bigFig(120, BLUE.ink)}>{money(v1)}</Settle>
            <Settle x={X0} y={BAR_Y - 40} on={m3} style={capsLabel(22, BLUE.light)}>3 MONTHS</Settle>
            <Settle x={X0} y={BAR_Y - 40} on={m3l} style={capsLabel(22, BLUE.light)}>3 MONTHS LATER</Settle>
            {track > 1e-3 && (
              <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                <rect x={X0} y={BAR_Y - 5} width={(CW - 70) * track} height={10} rx={5} fill={BLUE.track} />
                {fill > 1e-3 && <rect x={X0} y={BAR_Y - 5} width={Math.max(10, (CW - 70) * fill * track)} height={10} rx={5} fill={BLUE.light} />}
              </svg>
            )}
            <Tick cx={X1 - 22} cy={BAR_Y} p={tick} />
            <Settle x={X0} y={R2 - 40} on={get} style={capsLabel(22, BLUE.light)}>YOU GET</Settle>
            <DrawRule x0={X0} x1={X1} y={R2} p={r2} />
            <Settle x={X0} y={R2 + 26} on={fig2On} style={bigFig(120, "#FFFFFF")}>{money(v2)}</Settle>
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
