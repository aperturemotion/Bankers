// @ts-nocheck
// V46 S3 — ABEL (sentence 5, "Greg Abel, chief executive since January, decides what happens to it."). No likeness. Timur's night note
// ("stop using so many 3D assets"): the desk plate on its stand → a FLAT name card, GREG ABEL / CHIEF EXECUTIVE, logo blue, no stand.
// Built in place: the card settles as the push lands, the thread's dot draws the rule under it, and SINCE JANUARY 2026 settles on the
// rule on "January". On "decides" the pile's $100 straps land behind the card, course by course — a stack on its own, no base.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, Straps, colCorners, rigOf, sen, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";
import { FlatCard, StageSvg, THREAD, ThreadDot, ThreadPath, cut, settle, txt } from "./bc_flow";
import { SHOUT } from "./fonts";

const R = rigOf({ eye: 820, yaw: 8 });
const CARD = { x: 540, y: 1000, w: 760, h: 236 };
const RULE = { y: 1306, x0: 120, x1: 960 };
const COURSES = 26;
const T = (() => {
  const s = sen("abel", 0), greg = wf("abel", "Greg", 0), jan = wf("abel", "January", 0), dec = wf("abel", "decides", 0), chief = wf("abel", "chief", 0);
  return { s: s.at, greg, jan, chief, dec, land: { a: dec - 4, b: dec + 28 }, draw: { a: s.at + 8, b: s.at + 30 } };
})();
const COL = { key: "ab", x: 540, z: -240, base: FY, courses: COURSES, seed: 491, h: 140, fly: 4,
  land: (i) => T.land.a + ((T.land.b - T.land.a) * (Math.floor(i / 2) + (i % 2) * 0.4)) / COURSES };
const shots = () => [
  { a: -9999, z: 0.98, push: 0.05, at: () => ({ x: 540, y: CARD.y + 60 }) },
  // back and up as the straps land behind the card on "decides"
  { a: T.dec - 10, dur: 36, z: 0.84, push: 0.02, ride: { a: T.land.a, b: T.land.b + 6 }, at: (g) => ({ x: 540, y: FY - 300 - 150 * rInOut(g, T.land.a, T.land.b + 6) }) }
];
export const abelCamWindows = () => actionCamWindows(shots());
export const abelSfx = () => [
  { job: "label", a: T.jan - 2, b: T.jan + 8, vol: 0.35 },
  { job: "process", a: T.land.a - 6, b: T.land.b, k: "io", vol: 0.5 },
  { job: "land", a: T.land.b - 6, b: T.land.b + 1, vol: 0.4 }
];
export const BcAbel: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const list = colStraps(COL, f);
  const u = rInOut(f, T.draw.a, T.draw.b);
  const line = cut([{ x: RULE.x0, y: RULE.y }, { x: RULE.x1, y: RULE.y }], u);
  const dotOn = rOut(f, T.draw.a - 4, T.draw.a + 2) * (1 - rInOut(f, T.jan + 6, T.jan + 24));
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, abelCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-4} to={3} amp={0.6}>
            <Ground rig={R} casters={[{ corners: colCorners(list), k: 0.8 }]} pool={{ x: 540, w: 1000 }} stage={stage} />
            <Straps id="ab" rig={R} cols={[{ ...COL, list }]} probe="the pile's straps" />
          </Turn>
          <div data-probe-object="the name card" style={{ position: "absolute", inset: 0, ...settle(f, T.s - 4, 12, 14) }}>
            <FlatCard x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} r={22} bg="linear-gradient(160deg, #1467D0 0%, #0A4FAA 48%, #073D86 100%)">
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(520px 200px at 30% 0%, rgba(255,255,255,0.16), rgba(255,255,255,0) 70%)" }} />
              <div style={{ position: "absolute", left: 0, width: CARD.w, top: 34, textAlign: "center", fontFamily: SHOUT, fontSize: 112, lineHeight: 1, letterSpacing: 4, color: "#F4F8FD" }}>GREG ABEL</div>
              <div style={{ ...txt(30, "#BCD6F5", { weight: 700, track: 7, align: "center" }), left: 0, width: CARD.w, top: 168 }}>CHIEF EXECUTIVE</div>
            </FlatCard>
          </div>
          <StageSvg>
            <ThreadPath pts={line} op={1} />
            <ThreadDot p={line[line.length - 1]} op={dotOn} />
          </StageSvg>
          <div style={{ ...txt(28, "#D9E8FA", { weight: 700, track: 6, align: "center" }), left: 0, width: 1080, top: RULE.y + 26, ...settle(f, T.jan - 4, 12, 10) }}>
            SINCE <span style={{ color: THREAD }}>JANUARY 2026</span>
          </div>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
