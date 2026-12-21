// @ts-nocheck
// V46 S3 — FILING (sentence 3, "Berkshire Hathaway's filing for September 30 shows where the pile sits."). Timur, 2026-12-21 night:
// "For form 10Q, it doesn't have to be on a 3D stand." A FLAT page card (paper, real cover text and real small print, a soft shadow and
// a slight float from bc_flow's IDLE): the thread arrives from the calendar and becomes the page's rule under the SEC header; the period
// line lights on "September 30"; on "pile" the $100 straps land course by course beside it — a stack on its own, no base under it.
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, rInOut, rOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { FY, Ground, Straps, colCorners, rigOf, sen, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";
import { FlatCard, INKB, settle, txt } from "./bc_flow";
import { SHOUT } from "./fonts";

const R = rigOf({ eye: 760, yaw: 8 });
// the page (stage-local px); its rule sits at yT = 700, the calendar's thread height
export const PAGE = (() => {
  const w = 560, h = 770, x = 352, ruleY = 124, yT = 700;
  return { w, h, x, y: yT - ruleY, left: x - w / 2, ruleY, yT };
})();
const CX = 760, COURSES = 18;  // (integrator) page + stack centred as a pair; the stack whole inside the frame
const T = (() => {
  const s = sen("filing", 0), sep = wf("filing", "September", 0), pile = wf("filing", "pile", 0), filing = wf("filing", "filing", 0);
  return { s: s.at, sep, pile, filing, land: { a: pile - 8, b: pile + 16 } };
})();
export const filT = T;
const COL = { key: "fc", x: CX, z: -10, base: FY, courses: COURSES, seed: 471, h: 130, fly: 4,
  land: (i) => T.land.a + ((T.land.b - T.land.a) * (Math.floor(i / 2) + (i % 2) * 0.4)) / COURSES };
export const filingCamWindows = () => [];
export const filingSfx = () => [
  { job: "label", a: T.sep - 2, b: T.sep + 8, vol: 0.35 },
  { job: "process", a: T.land.a - 6, b: T.land.b, k: "io", vol: 0.5 },
  { job: "land", a: T.land.b - 6, b: T.land.b + 1, vol: 0.4 }
];
const NAVY = "#00244D", MID = "#28497A", FINE = "#4A5F7E";
const SMALL = (size = 12.5, col = FINE, o = {}) => ({ position: "absolute", fontFamily: txt(1, col).fontFamily, fontSize: size, lineHeight: 1.32, color: col, fontWeight: o.weight ?? 500, letterSpacing: o.track ?? 0.1, textAlign: o.align ?? "center", fontStyle: o.italic ? "italic" : undefined });
export const BcFiling: React.FC<any> = ({ at, end, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const P = PAGE, W = P.w;
  const list = colStraps(COL, f);
  const lit = rOut(f, T.sep - 4, T.sep + 8);
  const wipe = rInOut(f, T.sep - 4, T.sep + 10);
  const c = (top, el) => <div style={{ position: "absolute", left: 0, width: W, top, textAlign: "center" }}>{el}</div>;
  return (
    <PlaceRoot>
      <Ground rig={R} casters={[{ corners: colCorners(list), k: 0.8 }]} pool={{ x: 600, w: 1100 }} stage={stage} />
      <div data-probe-object="the FORM 10-Q page" style={{ position: "absolute", inset: 0 }}>
        <FlatCard x={P.x} y={P.y} w={W} h={P.h} r={10} bg="linear-gradient(180deg, #FBFCFE 0%, #EEF2F7 100%)">
          {c(40, <span style={txt(17, MID, { weight: 700, track: 3.5, extra: { position: "static" } })}>UNITED STATES</span>)}
          {c(64, <span style={txt(17, MID, { weight: 700, track: 1.6, extra: { position: "static" } })}>SECURITIES AND EXCHANGE COMMISSION</span>)}
          {c(90, <span style={txt(14, FINE, { weight: 500, track: 0.4, extra: { position: "static" } })}>Washington, D.C. 20549</span>)}
          {/* (the rule under the header is the thread, drawn by the stage's thread layer at yT) */}
          {c(148, <span style={{ fontFamily: SHOUT, fontSize: 96, lineHeight: 1, color: NAVY, letterSpacing: 0 }}>FORM 10-Q</span>)}
          <div style={{ ...SMALL(12.5, FINE, { weight: 600 }), left: 54, width: W - 108, top: 262 }}>
            ☒ QUARTERLY REPORT PURSUANT TO SECTION 13 OR 15(d) OF THE SECURITIES EXCHANGE ACT OF 1934
          </div>
          {c(306, <span style={txt(17, MID, { weight: 700, track: 3, extra: { position: "static" } })}>QUARTERLY REPORT FOR THE PERIOD ENDED</span>)}
          {/* the period line: a logo-blue band wipes in under it on "September 30" */}
          <div style={{ position: "absolute", left: 46, width: (W - 92) * wipe, top: 334, height: 74, borderRadius: 6, background: INKB, opacity: wipe > 1e-3 ? 1 : 0 }} />
          {c(343, <span style={{ fontFamily: SHOUT, fontSize: 58, lineHeight: 1, letterSpacing: 1, color: lit > 0.5 ? "#F4F8FD" : NAVY, transition: "none" }}>SEPTEMBER 30, 2026</span>)}
          <div style={{ ...SMALL(12.5, FINE, { weight: 600 }), left: 54, width: W - 108, top: 426 }}>
            ☐ TRANSITION REPORT PURSUANT TO SECTION 13 OR 15(d) OF THE SECURITIES EXCHANGE ACT OF 1934
          </div>
          <div style={{ position: "absolute", left: 60, right: 60, top: 476, height: 1.5, background: MID, opacity: 0.4 }} />
          {c(496, <span style={{ fontFamily: SHOUT, fontSize: 40, lineHeight: 1, letterSpacing: 1.5, color: NAVY }}>BERKSHIRE HATHAWAY INC.</span>)}
          <div style={{ ...SMALL(12, FINE, { italic: true }), left: 40, width: W - 80, top: 546 }}>(Exact name of registrant as specified in its charter)</div>
          <div style={{ ...SMALL(14, MID, { weight: 600 }), left: 40, width: W - 80, top: 582 }}>Omaha, Nebraska</div>
          <div style={{ ...SMALL(12, FINE, { italic: true }), left: 40, width: W - 80, top: 604 }}>(Address of principal executive offices)</div>
          <div style={{ ...SMALL(11.5, FINE, { align: "left" }), left: 48, width: W - 96, top: 642 }}>
            Indicate by check mark whether the registrant (1) has filed all reports required to be filed by Section 13 or 15(d) of the Securities
            Exchange Act of 1934 during the preceding 12 months, and (2) has been subject to such filing requirements for the past 90 days.
            <span style={{ fontWeight: 700 }}>  Yes ☒  No ☐</span>
          </div>
          <div style={{ ...SMALL(11, FINE), left: 0, width: W, top: 736 }}>1</div>
        </FlatCard>
      </div>
      <Straps id="fl" rig={R} cols={[{ ...COL, list }]} probe="the pile's straps" />
    </PlaceRoot>
  );
};
