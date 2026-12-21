// @ts-nocheck
// V46 S3 — ABEL (sentence 5, "Greg Abel, chief executive since January, decides what happens to it."). No likeness. Rebuilt 2026-12-21
// late night in the CLEAN 3-D STORY look (the private-equity reference's "product on show, a tag under it", 12–17 s): ONE crate of the
// pile — the same blue-steel crate of $100 straps as the hook's rack (CRATE's bc_crate) — stands on the navy, and the flat GREG ABEL /
// CHIEF EXECUTIVE card hangs under it as its tag. The card and the crate arrive together with the pull-pan from the split's rack;
// a dot draws the rule under the card and SINCE JANUARY 2026 settles on it on "January". On "decides" the crate lights (the lit steel,
// its white tab) and its straps fill to the brim, one strap at a time — "what happens to it". A slow push the whole scene.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { actionCam, actionCamWindows } from "./actioncam";
import { Mesh, OnFace, pose, rigOf, sen, wf } from "./bc";
import { SoftContact } from "./bc_money";
import { RK, crateParts, PaintParts } from "./bc_crate";
import { FlatCard, StageSvg, THREAD, ThreadDot, ThreadPath, cut, settle, txt } from "./bc_flow";
import { SHOUT } from "./fonts";

const CY = 850;                                    // the crate's floor (its bottom) in world/stage y
const R = rigOf({ eye: 760, yaw: 6, pitch: 2 });
const R2 = { ...R, cy: CY - 520 };                 // the rig seen from above the crate (its open top shows its straps)
const K = 1.55;                                    // the crate drawn at 1.55× (a hero object, one idea)
const CARD = { x: 540, y: 950, w: 760, h: 236 };
const RULE = { y: 1240, x0: 120, x1: 960 };
const T = (() => {
  const s = sen("abel", 0), jan = wf("abel", "January", 0), dec = wf("abel", "decides", 0);
  return { s: s.at, jan, dec, fill: { a: dec - 2, b: dec + 30 }, draw: { a: s.at + 8, b: s.at + 30 } };
})();
const shots = () => [
  { a: -9999, z: 0.97, push: 0.06, at: () => ({ x: 540, y: 960 }) }
];
export const abelCamWindows = () => actionCamWindows(shots());
export const abelSfx = () => [
  { job: "label", a: T.jan - 2, b: T.jan + 8, vol: 0.35 },
  { job: "process", a: T.fill.a - 4, b: T.fill.b, k: "io", vol: 0.45 },
  { job: "land", a: T.fill.b - 6, b: T.fill.b + 1, vol: 0.35 }
];
export const BcAbel: React.FC<any> = ({ at, end }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const u = rInOut(f, T.draw.a, T.draw.b);
  const line = cut([{ x: RULE.x0, y: RULE.y }, { x: RULE.x1, y: RULE.y }], u);
  const dotOn = rOut(f, T.draw.a - 4, T.draw.a + 2) * (1 - rInOut(f, T.jan + 6, T.jan + 24));
  const lit = rOut(f, T.dec - 3, T.dec + 3);
  const n = 6 + (RK.NMAX - 6) * rInOut(f, T.fill.a, T.fill.b);
  const xf = pose(540, CY, 0, -14, 0, 0, K);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, abelCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <SoftContact id="abc" rig={R2} x0={540 - 300} x1={540 + 300} z0={-190} z1={190} y={CY - 2} k={0.85} />
          <PaintParts rig={R2} probe="the crate of $100 straps (the pile)" parts={crateParts({ xf, n, base: 0, lit: lit > 0.5 ? 1 : 0, dim: 0.25 * (1 - lit), near: 1, skey: "abel" })} />
          <OnFace rig={R2} xf={xf} u={-60} v={-RK.FH + 10} w={RK.CD / 2 + 1.2} width={120} height={34} probe="the crate's tab">
            <div style={{ position: "absolute", left: 0, top: 7, width: 120, textAlign: "center", fontFamily: SHOUT, fontSize: 19, letterSpacing: 1, color: "#123866", lineHeight: 1 }}>$100 STRAPS</div>
          </OnFace>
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
