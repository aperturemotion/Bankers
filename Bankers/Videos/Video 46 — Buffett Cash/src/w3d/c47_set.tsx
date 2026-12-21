// @ts-nocheck
// ★ V46 builder C — THE VAULT'S LOADING BAY (stations conveyor, fill, perday share it; origin [2400, 0, 0]).
//   ★ v2 (2026-12-21, clean style — CLAUDE.md "CLEAN MINIMAL STYLE", scratchpad/REBUILD49.md builder C): the scene Timur liked, kept, made
//   quieter: a polished-concrete floor, ONE plain brushed-steel vault wall with a plain steel portal (the BERKSHIRE HATHAWAY plate over it),
//   two roller lines carrying cash bundles out of the vault, round the curve and along the bay to the U.S. TREASURY front at its far end; the
//   return line bringing them back up a cleated incline into the cash silo, where they TUMBLE in physically. The figure $42M / PER DAY is the
//   shared clean46 FigureFloat (the same as the inflow's) beside the silo's top. Neutral light, a pale neutral haze, no blue.
//   Removed for v2: the concrete-block wall (its "little dots"), the round vault door, the H-columns, the pendant lamps, the floor stripes,
//   the split-flap counter and its gantry, the brass sign, every seal.
import React from "react";
import { wAt, WIN } from "./windows";
import { rnd } from "./kit";
import { useC47Invalidate } from "./c47_pbr";
import { TREAS, SILO, INC, LINE_A, LINE_B, LINE_R, INC_START_S, R_Z } from "./c47_path";
import { RollerLine, BeltIncline, Stream } from "./c47_conv";
import { Silo, SL } from "./c47_silo";
import { Treasury } from "./c47_treas";
import { PortalWall, BayFloor, NeutralLook49 } from "./c49_bay";
import { FigureFloat } from "./clean46";

export const O_C = [2400, 0, 0];
// ── the timeline (frames as the station is handed them, all from the words) ───────────────────────────────────────────────────────
export const TL = () => {
  const W = WIN();
  const hundreds = wAt("hundreds", 1040), billions = wAt("billions.", hundreds);
  const late = wAt("late-November", 1105), earns = wAt("earns", late), b15 = wAt("$15 billion", earns), before = wAt("before", b15), tax = wAt("tax.", before);
  const m42 = wAt("$42 million", 1280), day = wAt("day.", m42);
  return { conv: W.conveyor, fill: W.fill, perday: W.perday, hundreds, billions, late, earns, b15, before, tax, m42, day,
    F0: late, F1: late + 87 };   // the fill: course by course from "late-November", full by ≈ 1205
};
// the camera's two heights on the silo (fill rises from LOW to TOP on one axis; perday slides across at TOP) and its distance
export const CAMY = { low: 5.2, top: 10.75 }, CAMD = 11;
// the floating figure for "That's the $42 million a day." — beside the silo's top, in the plane of the silo's axis
export const FIG = { x: SILO.x + 4.3, y: CAMY.top, z: SILO.z, size: 0.55 };   // the same size on screen as the inflow's (v49_world FIG42: 0.4 at 8 m, fov 32)

// the return stream leaves the incline's head drum on a ballistic arc (the belt's velocity, gravity) and tumbles end over end into the
// hopper; hidden once it is below the hopper's rim (inside the silo)
const G = 0.0109;
const rDrop = (v) => {
  const L = LINE_R.len, t = LINE_R.at(L).t, vx = v * t[0], vy = v * t[1];
  return (s, id) => {
    if (s <= L) return null;
    const tt = (s - L) / v, dy = vy * tt - 0.5 * G * tt * tt;
    const w = 0.07 + 0.08 * rnd(id * 12.9 + 5);   // its spin, rad/f (deterministic per bundle)
    return { dx: vx * tt, dy, rz: -w * tt, hide: dy < -(INC.y1 - (SL.h + 0.42)) };   // below the hopper's rim
  };
};
export const LoadingBay = ({ f }) => {
  useC47Invalidate();
  const t = TL();
  const vOut = 0.06, vRet = 0.05;
  const mine = f >= t.conv.start && f < t.perday.end;   // our look only while one of our stations is the picture
  return (
    <group>
      <NeutralLook49 on={mine} />
      <BayFloor />
      <PortalWall plate={f < t.fill.start} />   {/* the plate would peek in at the silo shots' edge (after a hard cut) */}
      {/* outbound lines A and B: rollers and their cash streams (they start inside the vault, behind the portal) */}
      <RollerLine path={LINE_A} s0={0} s1={LINE_A.len} />
      <RollerLine path={LINE_B} s0={0} s1={LINE_B.len} />
      <Stream path={LINE_A} f={f} v={vOut} sMin={0.4} sMax={LINE_A.len - 0.6} seed={1} />
      <Stream path={LINE_B} f={f} v={vOut} sMin={0.4} sMax={LINE_B.len - 0.6} seed={2} phase={0.2} />
      {/* the return line R: rollers from the Treasury to the incline, the cleated incline belt, its stream (two lanes) */}
      <RollerLine path={LINE_R} s0={0} s1={INC_START_S} />
      <BeltIncline path={LINE_R} s0={INC_START_S} s1={LINE_R.len} f={f} v={vRet} />
      <Stream path={LINE_R} f={f} v={vRet} pitch={0.45} lanes={[-0.13, 0.13]} sMin={0.4} sMax={LINE_R.len + 1.6} loop={1.8} seed={3} drop={rDrop(vRet)} />
      <group position={[TREAS.x, 0, 2 * 7.0 + 0.6]} rotation={[0, Math.PI, 0]}><Treasury doors={[[6.1, 9.1], [14.6 - R_Z - 0.9, 14.6 - R_Z + 0.9]]} /></group>
      <group position={[SILO.x, 0, SILO.z]}>
        <Silo f={f} F0={t.F0} F1={t.F1} at1={t.b15} at2={t.before} />
      </group>
      {/* perday: the shared floating figure, counting $0M → $42M and landing on "$42 million" */}
      <FigureFloat f={f} f0={t.perday.start} f1={t.m42 + 2} to={42} size={FIG.size} position={[FIG.x, FIG.y + FIG.size * 0.1, FIG.z]} />
    </group>
  );
};
