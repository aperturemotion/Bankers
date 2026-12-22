// @ts-nocheck
// V46 S3 — SPLIT (sentence 4, "About nine of every ten dollars are in Treasury bills."), the film's ONE white-stage place.
// Front-on on the plain light field: ten $100 straps-stacks in two rows land one after another on "nine of every ten dollars";
// on "Treasury bills" the tenth (front right) steps forward and greys, the nine carry the label. Dark ink on the white stage.
import React from "react";
import { cashLandings } from "./cash_sfx";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut } from "./anim";
import { BehindText } from "./bc_behind";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Fig, Ground, Lab, Straps, at3, colCorners, rigOf, sen, stackTop, wf } from "./bc";
import { calmStraps as colStraps } from "./bc_money";

// ★ Timur, 2026-12-22: "it's a little bit to an angle. I want it to be more front facing … the treasury bills at the bottom you can remove"
// ★ second note: "a little bit higher up … the stacks of cash should be equal and correct symmetry … make sure it's all even and centered":
// two rows of five, every stack the same height, both rows centred on x 540 (the back row straight behind the front, seen over it)
const R = rigOf({ eye: 1250, yaw: 0.01, pitch: 12 });
const COURSES = 6, SP = 188;
const T = (() => {
  const s = sen("split", 0), nine = wf("split", "9", 0), tre = wf("split", "Treasury", 0), bills = wf("split", "bills", 0);
  return { s: s.at, nine, tre, bills, fig: { a: nine - 6, b: nine + 4 }, out: { a: tre - 4, b: tre + 10 } };
})();
const ORDER = [5, 6, 7, 8, 0, 1, 2, 3, 4, 9]; // the back row first, left to right … the tenth last
const colOf = (k) => {
  const back = k < 5, slot = back ? k : k - 5;
  const n = ORDER.indexOf(k), t0 = T.nine - 2 + 5.6 * n; // one strap after another: ~3 moving at any frame
  return { key: `s${k}`, x: 540 + (slot - 2) * SP, z: 0, back, yaw: 90, base: FY, courses: COURSES, per: 1, seed: 480 + k, h: 20, fly: 3,
    land: (i) => t0 + 0.9 * i };
};
const BACK_LIFT = 92;
const COLS = Array.from({ length: 10 }, (_, k) => colOf(k));
const top = stackTop(FY, COURSES);
const shots = () => [
  // aimed at the stacks' middle so the group sits a little above the frame's centre, clear of the caption
  { a: -9999, z: 0.8, push: 0.02, at: () => at3(R, [540, top - 60, 0]) },
  // settle a touch closer on the nine as "Treasury bills" is said (centred, no sideways ride)
  { a: T.tre - 10, dur: 24, z: 0.84, push: 0.01, at: () => at3(R, [540, top - 60, 0]) }
];
export const splitCamWindows = () => actionCamWindows(shots());
export const splitSfx = () => [
  ...cashLandings(ORDER.map((_, n) => T.nine - 2 + 5.6 * n + 0.9 * (COURSES - 1)), 0.75),   // one per stack, as it completes
  { job: "label", a: T.fig.a, b: T.fig.b + 6, vol: 0.4 },
  { job: "label", a: T.tre - 2, b: T.tre + 8, vol: 0.35 }
];
export const BcSplit: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const out = rInOut(f, T.out.a, T.out.b);
  const cols = COLS.map((c) => {
    const cc = c.key === "s9" ? { ...c, dim: 1.2 * out, shade: 0.3 * out } : c;   // the tenth greys where it stands
    return { ...cc, list: colStraps(cc, f) };
  });
  const camAt = actionCam(shots());
  const fade = 1 - rInOut(f, span.end - 20, span.end - 10);
  return (
    <PlaceRoot>
      <BehindText f={f} cam={camAt(f)} ref0={camAt(T.nine + 30)} base={{ x: 540, y: 880 }} size={330} text="9 OF 10" a={T.fig.a} out={fade}
        color={stage > 0.5 ? "#C7D9F0" : "#C9DBF2"} sub="DOLLARS" subColor={stage > 0.5 ? "#8FB0DA" : "#9DBBE3"} probe="nine of ten, behind the stacks" />
      <CamFn at={camAt}>
        <div data-probe-leaving={travelling(f, splitCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <div style={{ position: "absolute", inset: 0 }}>
            <Ground rig={R} casters={cols.filter((c) => !c.back).map((c) => ({ corners: colCorners(c.list), k: 0.8 }))} pool={{ x: 540, w: 1000 }} stage={stage} />
            {/* two rows of five, layered by hand (the back row first, raised and a touch smaller), so the near row always covers the far one */}
            <div style={{ position: "absolute", inset: 0, transformOrigin: `540px ${FY}px`, transform: `translate3d(0px, ${-BACK_LIFT}px, 0px) scale(0.94)` }}>
              <Straps id="spb" rig={R} cols={cols.filter((c) => c.back)} probe="the back row of five stacks of $100 straps" />
            </div>
            <Straps id="spf" rig={R} cols={cols.filter((c) => !c.back)} probe="the front row of five stacks of $100 straps" />
          </div>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
