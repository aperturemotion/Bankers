// @ts-nocheck
// V46 S3 — HOOK (frames 0 → the calendar cut). "Warren Buffett built a $352 billion pile of cash. The US government pays it about
// $42 million a day." Frame 0 is already in motion: the first stacks of real $100 straps are falling onto what becomes a stepped pile, standing on the plain ground (rev 2026-12-21
// night: no display base — "it can just be a stack of money"; a soft contact shadow holds it down). $352B lands ON
// "$352 billion"; on "$42 million" fresh straps drop onto the front column, one course at a time, through "a day".
import React from "react";
import { cashLandings } from "./cash_sfx";
import { useCurrentFrame } from "remotion";
import { rOut, rInOut, rFeather, clamp01 } from "./anim";
import { SHOUT } from "./fonts";
import { PlaceRoot, useOwn } from "./shot";
import { CamFn } from "./s3";
import { travelling } from "./common";
import { Turn } from "./kit";
import { actionCam, actionCamWindows } from "./actioncam";
import { FY, Ground, CB, CB_SLOT, bundlesOf, cashFace, at3, colCorners, rigOf, sen, wf, Straps } from "./bc";
import { cashXf } from "./sales_cash";
import { SoftContact } from "./bc_money";

const R = rigOf({ eye: 1100, yaw: 10 });
const BW = 940, BD = 600;
const TOP = FY; // the pile stands on the ground itself (no base)
const COLS = [
  { key: "bl", x: 250, z: -132, courses: 13, seed: 461 },
  { key: "bm", x: 540, z: -132, courses: 19, seed: 462 },
  { key: "br", x: 830, z: -132, courses: 13, seed: 463 },
  { key: "fl", x: 250, z: 132, courses: 6, seed: 464 },
  { key: "fm", x: 540, z: 132, courses: 9, seed: 465 },
  { key: "fr", x: 830, z: 132, courses: 6, seed: 466 }
].map((c) => ({ ...c, base: TOP }));
const ADD = 4; // courses that drop onto the front column on "$42 million … a day"
export const hookTimes = () => {
  const s0 = sen("hook", 0), s1 = sen("hook", 1);
  const k352 = wf("hook", "$352", 0), k42 = wf("hook", "$42", 1), day = wf("hook", "day", 1);
  const t = {
    s0: s0.at, s1: s1.at, k352, k42, day,
    fig: { a: k352 - 8, b: k352 + 2 },
    sub: { a: wf("hook", "pile", 0) - 6, b: wf("hook", "pile", 0) + 4 },
    figOut: { a: s1.at + 8, b: s1.at + 20 },
    drop: { a: k42 - 2, b: day + 4 },
    k42f: { a: k42 - 6, b: k42 + 4 },
    dayf: { a: day - 8, b: day + 2 }
  };
  return t;
};
const T = hookTimes();
// ── ★ THE PILE FALLS IN (Timur, 2026-12-22, fifth note: "instead of the pile of cash just being there when the video starts, it should
// all land in stacks … a few at a time together. And the physics should be realistic … then it should stop for a small period of time
// before … the other small stacks of cash land on top"). Every stack is a free fall: constant acceleration, a slow constant turn that ends
// flat on the pile, one small dead rebound. Stacks of 3–5 courses in waves of two or three; the last lands on "pile", then the pile
// stands still until the four small ones of "$42 million a day" (they enter at ≈ 163, as before).
const G = 5, FLY = 26, REST = 0.07;          // px/f², frames in the air (from above the frame), restitution
const DROPS = {                              // per column: [courses, landing frame] bottom to top
  bl: [[4, 5], [4, 36], [5, 63]],
  bm: [[4, 9], [4, 33], [4, 60], [4, 77], [3, 93]],
  br: [[4, 12], [4, 39], [5, 66]],
  fl: [[3, 22], [3, 50]],
  fm: [[3, 47], [3, 73], [3, 87]],
  fr: [[3, 25], [3, 53]]
};
const ADDS = Array.from({ length: ADD }, (_, c) => [1, T.drop.a + ((T.drop.b - T.drop.a) * c) / ADD]);
const PLAN = Object.fromEntries(COLS.map((c) => {
  const rows = [];
  [...DROPS[c.key], ...(c.key === "bm" ? ADDS : [])].forEach(([n, at], d) => { for (let k = 0; k < n; k++) rows.push({ at, k, d, n }); });
  return [c.key, rows];
}));
export const PILE_DONE = Math.max(...Object.values(DROPS).flat().map((d) => d[1]));
const bundles = Object.fromEntries(COLS.map((c) => [c.key, bundlesOf(400, c.seed)]));
const fallStraps = (c, g) => {
  const out = [], rows = PLAN[c.key];
  rows.forEach((r, course) => {
    for (const side of [0, 1]) {
      const i = course * 2 + side, b = bundles[c.key][i];
      const L = r.at + r.k * 0.1 + side * (r.n === 1 ? 0.25 : 0.1);   // a stack closes up as it lands: its upper straps a touch later
      const t = L - g;                                               // frames left in the air
      if (t > FLY) continue;
      const rest = c.base - (course + 0.5) * CB.H, landed = t <= 0;
      let lift = 0, turn = 0, tilt = 0;
      if (!landed) { const h = FLY - t; lift = (G / 2) * (FLY * FLY - h * h); turn = 0.22 * t; tilt = 0.09 * t; }
      else { const v = REST * G * FLY, u = -t; lift = Math.max(0, v * u - (G / 2) * u * u) * ((r.k + 1) / r.n); }
      const sg = (r.d + c.seed) % 2 ? 1 : -1;
      out.push({ key: `${c.key}_${i}`, i, course, x: cashXf([c.x + b.dx, rest - lift, c.z + (side ? CB_SLOT : -CB_SLOT) + b.dz], b.yaw + sg * turn, 1, sg * tilt, -sg * tilt * 0.6),
        landed, op: 1, b, kh: 1, L, rest });
    }
  });
  for (const s of out) {
    const up = out.find((q) => q.i === s.i + 2 && q.landed && g - q.L >= 6);
    const un = out.find((q) => q.i === s.i - 2);
    s.face = !up;
    s.under = un && un.landed ? un.x : undefined;
    if (!s.landed && un && un.landed) { const top = cashFace(un.x, true); s.surf = { y: Math.min(...top.map((q) => q[1])), clip: top }; }
  }
  return out;
};
const colsAt = (g) => COLS.map((c) => ({ ...c, list: fallStraps(c, g) }));
// the camera's aim: the finished column's top, rising smoothly as the small stacks land
const topOf = (g) => TOP - (19 + ADD * rInOut(g, T.drop.a - 6, T.drop.b)) * CB.H;
const shots = () => [
  // frame 0: in close on the pile's flank, the bands and the note faces
  { a: -9999, z: 0.84, push: 0.07, at: () => at3(R, [540, TOP - 190, 0]) },
  // up the pile as $352B lands over it (the whole pile and the figure)
  { a: T.k352 - 16, dur: 40, z: 0.9, push: 0.02, ride: { a: T.k352 - 10, b: T.k352 + 40 }, at: (g) => at3(R, [540, TOP - 250 - 40 * rInOut(g, T.k352 - 10, T.k352 + 40), 0]) },
  // down onto the front column, RIDING its top up as the new straps land
  { a: T.s1 + 4, dur: 34, z: 0.9, push: 0, ride: { a: T.drop.a, b: T.drop.b + 6 }, at: (g) => at3(R, [540, topOf(g) - 110, -132]) }
];
export const hookCamWindows = () => actionCamWindows(shots());
export const hookSfx = () => [
  { job: "label", a: T.fig.a, b: T.fig.b + 6, vol: 0.5 },
  // each wave lands with a real wad-of-notes landing; nothing sounds while the pile stands still
  ...cashLandings(Object.values(DROPS).flat().map((d) => d[1]).sort((a, b) => a - b), 0.9),
  ...cashLandings(ADDS.map(([, a]) => a), 0.8),
  { job: "label", a: T.k42 - 9, b: T.k42 + 12, vol: 0.4 }   // the roll from $352B into $42M
];
// ── ★ THE FIGURE BEHIND THE PILE (Timur, 2026-12-22: "put the 352B behind the stack of cash, just like … West Virginia … this 3D
// layer, parallax effect … like it's really behind the money"; then "the 352 billion moving … not blur, like a smooth animation into
// 42 million. Behind"). Huge pale Anton on its own deeper layer, drawn BEFORE the pile so the pile's top hides its foot; it follows the
// camera at PAR of the pile's travel and does not take the pile's slow turn, so it reads as a plane far behind. Placed by solving for
// where it must stand so that, at the reference frame (the settled shot on "$352 billion"), its baseline sits at BASE_SCR on screen.
const PAR = 0.5, FSIZE = 360, BASE_SCR = { x: 540, y: 815 };
const ORIGIN = { x: 540, y: 883.2 };   // CamFn's transform origin (50% 46% of the 1920 frame)
const Roll = ({ text, f, a, dir, H }) => (
  // one string, its letters rolling through the band one after another (dir -1: out upward, +1: in from below)
  <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "center" }}>
    {text.split("").map((ch, i) => {
      const t0 = a + 2.2 * i;
      const e = dir < 0 ? rInOut(f, t0, t0 + 9) : rFeather(f, t0, t0 + 20);
      const y = dir < 0 ? -H * 1.05 * e : H * 1.05 * (1 - e);
      const op = dir < 0 ? 1 - e : clamp01(e * 1.4);
      return <span key={i} style={{ display: "inline-block", transform: `translate3d(0px, ${y.toFixed(2)}px, 0px)`, opacity: op }}>{ch}</span>;
    })}
  </div>
);
const BehindFigure = ({ f, cam, ref0 }) => {
  const zk = (c) => 1 + (c.z - 1) * PAR;
  const z0 = zk(ref0);
  const X = (BASE_SCR.x - ORIGIN.x) / z0 + ORIGIN.x - PAR * ref0.x;
  const Y = (BASE_SCR.y - ORIGIN.y) / z0 + ORIGIN.y - PAR * ref0.y;
  const on = rFeather(f, T.k352 - 8, T.k352 + 16);
  if (on <= 1e-3) return null;
  const m0 = T.k42 - 7;                       // the roll from $352B into $42M, landing on "$42"
  const H = FSIZE * 1.0;
  const W = 1400;
  return (
    <div data-probe-label="the pile's figure, behind it" style={{ position: "absolute", inset: 0, transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
      transform: `scale(${zk(cam).toFixed(5)}) translate(${(PAR * cam.x).toFixed(2)}px, ${(PAR * cam.y).toFixed(2)}px)` }}>
      <div style={{ position: "absolute", left: X - W / 2, top: Y - H * 0.93, width: W, height: H * 1.12, overflow: "hidden", opacity: on,
        fontFamily: SHOUT, fontSize: FSIZE, lineHeight: `${H}px`, letterSpacing: 6, whiteSpace: "nowrap",
        color: "#C9DBF2", WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.78) 70%, rgba(0,0,0,0.6) 100%)",
        textShadow: "0 0 60px rgba(120,170,235,0.18)" }}>
        {f < m0 + 30 && <Roll text="$352B" f={f} a={m0} dir={-1} H={H} />}
        {f >= m0 + 2 && <Roll text="$42M" f={f} a={m0 + 3} dir={1} H={H} />}
      </div>
    </div>
  );
};
export const BcHook: React.FC<any> = ({ at, end, span, stage }) => {
  const f = useCurrentFrame();
  const own = useOwn();
  if (own.ownEnter && f < at) return null;
  if (own.ownExit && f >= end) return null;
  const cols = colsAt(f);
  const casters = [...cols.map((c) => ({ corners: colCorners(c.list), k: 0.8 }))];
  const camAt = actionCam(shots());
  return (
    <PlaceRoot>
      <BehindFigure f={f} cam={camAt(f)} ref0={camAt(T.k352 + 34)} />
      <CamFn at={camAt}>
        <div data-probe-leaving={travelling(f, hookCamWindows())} style={{ position: "absolute", inset: 0 }}>
          <Turn at={span.at} end={span.end} from={-6} to={4.5} amp={0.9}>
            <Ground rig={R} casters={casters} pool={{ x: 540, w: 1000 }} stage={stage} />
            <SoftContact id="hk" rig={R} x0={250 - 140} x1={830 + 140} z0={-230} z1={230} k={0.9} on={rInOut(f, 4, 14)} />
            <Straps id="hk" rig={R} cols={cols} probe="the pile of $100 straps" />
          </Turn>
        </div>
      </CamFn>
    </PlaceRoot>
  );
};
