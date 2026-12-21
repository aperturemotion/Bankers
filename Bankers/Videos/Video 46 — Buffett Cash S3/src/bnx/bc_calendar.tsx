// @ts-nocheck
// V46 S3 — CALENDAR (sentence 2, "Buffett died on December first."). One real object, front-on on the plain blue field: a steel
// desk calendar stand holding a tear-off day pad, DECEMBER / 1 / 2026 printed on its page. Still and respectful: no figure
// flies in; the camera only settles in on the date as "December" is said.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, INK, M, Mesh, Panel, at3, boxCorners, pose, pr, rigOf, sen, slab, wf } from "./bc";

const R = rigOf({ eye: 760, yaw: 8 });
const W = 560, H = 660, D = 90;
const XF = pose(540, FY - 40, 0);
const STAND = { foot: slab(W + 80, 40, D + 120, 4, 8, 0, -20), back: slab(W + 40, H - 40, 26, 3, 6, 0, -40 - (H - 40) / 2, -D / 2 - 14), ring: slab(W - 80, 22, D + 16, 3, 10, 0, -H - 36) };
const T = (() => {
  const s = sen("calendar", 0), dec = wf("calendar", "December", 0);
  return { s: s.at, dec, page: { a: s.at - 6, b: s.at + 4 } };
})();
const mid = FY - 40 - H / 2;
const shots = () => [
  { a: -9999, z: 0.84, push: 0.05, at: () => at3(R, [540, mid - 110, 0]) },
  // in on the date, riding the push as "December first" is said
  { a: T.dec - 10, dur: 34, z: 0.96, push: 0.03, ride: { a: T.dec - 4, b: T.dec + 40 }, at: (g) => at3(R, [540, mid - 80 + 20 * rInOut(g, T.dec - 4, T.dec + 40), 0]) }
];
export const calendarCamWindows = () => actionCamWindows(shots());
export const calendarSfx = () => [{ job: "label", a: T.dec - 2, b: T.dec + 8, vol: 0.35 }];
export const BcCalendar: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const sxf = pose(540, FY, 0);
  const lit = rOut(f, T.dec - 4, T.dec + 6);
  return (
    <PlaceRoot>
      <CamFn at={actionCam(shots())}>
        <div data-probe-leaving={travelling(f, calendarCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={[{ corners: boxCorners(sxf, -W / 2 - 40, W / 2 + 40, -H - 20, 0, -D / 2 - 60, D / 2 + 60) }]} pool={{ x: 540, w: 900 }} stage={stage} />
            <Mesh rig={R} probe="the calendar stand" parts={[
              { xf: sxf, faces: STAND.back, ramp: M.steel, spec: 0.6 },
              { xf: sxf, faces: STAND.foot, ramp: M.plate, spec: 0.6, layer: 1 }
            ]} />
            <Panel rig={R} xf={XF} w={W} h={H} d={D} ramp={M.paper} r={8} probe="the tear-off day pad">
              <div data-print style={{ position: "absolute", inset: 0, borderRadius: 8, background: "linear-gradient(180deg, #F4F7FB 0%, #E6ECF3 100%)" }} />
              <div data-print style={{ position: "absolute", left: 0, top: 0, width: W, height: 150, borderRadius: "8px 8px 0 0", background: "linear-gradient(180deg, #0B4FA6 0%, #083E86 100%)" }} />
              <div data-print style={{ position: "absolute", left: 0, top: 54, width: W, ...pr(70, "#F4F7FB", { track: 3 }) }}>DECEMBER</div>
              <div data-print style={{ /* C4-object: the day numeral printed on a real tear-off calendar page IS the object */ position: "absolute", left: 0, top: 196, width: W, ...pr(330, INK.navy, { track: -2 }), opacity: 0.25 + 0.75 * lit }}>1</div>
              <div data-print style={{ position: "absolute", left: 0, top: 560, width: W, ...pr(40, "#28497A", { track: 6 }) }}>2026</div>
            </Panel>
            <Mesh rig={R} parts={[{ xf: sxf, faces: STAND.ring, ramp: M.steel, spec: 0.7 }]} />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
