// @ts-nocheck
// V46 S3 — ABEL (sentence 5, "Greg Abel, chief executive since January, decides what happens to it."). Timur, 2026-12-22: "for Greg
// Abel, let's get a real picture of Greg Abel, and let's … figure out a good way to make it look good … find a different image for that."
// A real, licensed photo (Wikimedia Commons "Greg Abel.jpg", by Tankforwin, CC BY-SA 4.0 — credited on screen and in SOURCES.md) in a
// clean portrait card, GREG ABEL in Anton under it, CHIEF EXECUTIVE, a rule drawn by a dot and SINCE JANUARY 2026 on "January".
// Camera-led: everything is built where it stands; on "decides" the CAMERA travels down (fast start, feather landing) to the pile below
// the card, whose $100 straps land course by course on "what happens to it".
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rFeather, rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { FY, Ground, Straps, colCorners, rigOf, sen, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";
import { settle, txt } from "./bc_flow";
import { SHOUT } from "./fonts";
import { ABEL_PHOTO } from "./photo_abel.gen";

const PH = { w: 470, h: Math.round((470 * 658) / 558), x: 540, y: 330 };   // the photo keeps its 558 × 658 shape
const NAME_Y = PH.y + PH.h + 56;
const RULE = { y: NAME_Y + 226, x0: 250, x1: 830 };
const FLOOR = 2330;
const COURSES = 20;
const T = (() => {
  const s = sen("abel", 0), jan = wf("abel", "January", 0), chief = wf("abel", "chief", 0), dec = wf("abel", "decides", 0), hap = wf("abel", "happens", 0);
  return { s: s.at, jan, chief, dec, hap, cam: { a: dec - 3, b: dec + 28 }, land: { a: dec + 4, b: hap + 14 }, draw: { a: chief - 2, b: chief + 16 } };
})();
const R = rigOf({ eye: 760, yaw: 0.01, pitch: 4 });
const COLS = [400, 540, 680].map((x, k) => ({ key: `ab${k}`, x, z: -10, base: FY, courses: COURSES - (k === 1 ? 0 : 6), seed: 491 + k, h: 110, fly: 3,
  land: (i) => T.land.a + k * 2 + ((T.land.b - T.land.a) * i) / ((COURSES - (k === 1 ? 0 : 6)) * 2) }));
// the camera's height: on the portrait, then down to the pile on "decides"
const camY = (f) => 850 - (840 + (1900 - 840) * rFeather(f, T.cam.a, T.cam.b));
export const abelCamWindows = () => [{ a: T.cam.a, b: T.cam.a + 18 }];
export const abelSfx = () => [
  { job: "label", a: T.jan - 2, b: T.jan + 8, vol: 0.35 },
  { job: "process", a: T.land.a - 4, b: T.land.b, k: "io", vol: 0.45 },
  { job: "land", a: T.land.b - 6, b: T.land.b + 1, vol: 0.35 }
];
export const BcAbel: React.FC<any> = ({ at, end, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const cols = COLS.map((c) => ({ ...c, list: colStraps(c, f) }));
  const u = rInOut(f, T.draw.a, T.draw.b);
  const dotOp = rOut(f, T.draw.a - 4, T.draw.a + 2) * (1 - rInOut(f, T.draw.b, T.draw.b + 10));
  return (
    <PlaceRoot>
      <div style={{ position: "absolute", inset: 0, WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)",
        maskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 235px, #000 340px, #000 100%)" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translate3d(0px, ${camY(f).toFixed(2)}px, 0px)` }}>
        {/* the portrait */}
        <div data-probe-object="Greg Abel's photo" style={{ position: "absolute", left: PH.x - PH.w / 2, top: PH.y, width: PH.w, height: PH.h, ...settle(f, T.s - 4, 12, 0) }}>
          <div style={{ position: "absolute", inset: -10, borderRadius: 34, background: "linear-gradient(160deg, #2C7BE0 0%, #0B4FA6 100%)",
            boxShadow: "0 34px 70px rgba(0,8,24,0.5), 0 6px 14px rgba(0,8,24,0.35)" }} />
          <div style={{ position: "absolute", inset: 0, borderRadius: 26, overflow: "hidden", background: "#0A1E3C" }}>
            <img src={ABEL_PHOTO} style={{ position: "absolute", left: 0, top: 0, width: PH.w, height: PH.h, objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,30,66,0) 70%, rgba(0,30,66,0.35) 100%)" }} />
          </div>
          <div style={{ ...txt(15, "rgba(214,228,246,0.72)", { weight: 500, track: 0.3, align: "right" }), right: 4, top: PH.h + 18 }}>Photo: Tankforwin, CC BY-SA 4.0</div>
        </div>
        <div style={{ position: "absolute", left: 0, width: 1080, top: NAME_Y, textAlign: "center", fontFamily: SHOUT, fontSize: 132, lineHeight: 1, letterSpacing: 4,
          color: "#F4F8FD", ...settle(f, T.s + 2, 12, 0) }}>GREG ABEL</div>
        <div style={{ ...txt(32, "#BCD6F5", { weight: 700, track: 7, align: "center" }), left: 0, width: 1080, top: NAME_Y + 160, ...settle(f, T.chief - 2, 10, 0) }}>CHIEF EXECUTIVE</div>
        <svg width={1080} height={2600} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {u > 0 && <line x1={RULE.x0} x2={RULE.x0 + (RULE.x1 - RULE.x0) * u} y1={RULE.y} y2={RULE.y} stroke="#7FB4F2" strokeWidth={2} opacity={0.7} />}
          {dotOp > 1e-3 && <circle cx={RULE.x0 + (RULE.x1 - RULE.x0) * u} cy={RULE.y} r={6.5} fill="#CFE2FA" opacity={clamp01(dotOp)} />}
        </svg>
        <div style={{ ...txt(30, "#D9E8FA", { weight: 700, track: 6, align: "center" }), left: 0, width: 1080, top: RULE.y + 28, ...settle(f, T.jan - 4, 12, 0) }}>
          SINCE <span style={{ color: "#7FB4F2" }}>JANUARY 2026</span>
        </div>
        {/* the pile below the card, reached by the camera on "decides" */}
        <div style={{ position: "absolute", inset: 0, transform: `translate3d(0px, ${FLOOR - FY}px, 0px)` }}>
          <Ground rig={R} casters={cols.map((c) => ({ corners: colCorners(c.list), k: 0.7 }))} pool={{ x: 540, w: 900 }} stage={stage} />
          <Straps id="ab" rig={R} cols={cols} probe="the pile's straps" />
        </div>
      </div>
      </div>
    </PlaceRoot>
  );
};
