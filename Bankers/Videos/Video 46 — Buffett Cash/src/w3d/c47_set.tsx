// @ts-nocheck
// ★ V46 builder C — THE VAULT'S LOADING BAY (stations conveyor, fill, perday share it; origin [2400, 0, 0]).
//   A concrete-floored bay in front of the vault wall: the round vault door open, two roller conveyors carrying Treasury-sealed bricks
//   OUT of the vault, round a curve and along the bay into the blue fog to the US TREASURY front; the return line bringing them BACK and
//   up a cleated incline into the cash silo; the split-flap cash counter beside the silo. Painted steel columns, pendant lamps.
import React, { useMemo } from "react";
import * as THREE from "three";
import { wAt, WIN } from "./windows";
import { Glow, ease } from "./kit";
import { bevelBox } from "./mx";
import { cpbr, useC47Invalidate } from "./c47_pbr";
import { WALL, DOOR, TREAS, SILO, LINE_A, LINE_B, LINE_R, INC_START_S, R_Z } from "./c47_path";
import { RollerLine, BeltIncline, FeedHood, Stream, convMats } from "./c47_conv";
import { Silo, SL } from "./c47_silo";
import { VaultWall } from "./c47_vault";
import { Treasury } from "./c47_treas";
import { Figure42 } from "./clean46";
import { PbrSync } from "./v47_pbr";

export const O_C = [2400, 0, 0];
// ── the timeline (film frames, all from the words) ────────────────────────────────────────────────────────────────────────────────
export const TL = () => {
  const W = WIN();
  const hundreds = wAt("hundreds", 1040), billions = wAt("billions.", hundreds);
  const late = wAt("late-November", 1105), earns = wAt("earns", late), b15 = wAt("$15 billion", earns), before = wAt("before", b15), tax = wAt("tax.", before);
  const m42 = wAt("$42 million", 1280), day = wAt("day.", m42);
  return { conv: W.conveyor, fill: W.fill, perday: W.perday, hundreds, billions, late, earns, b15, before, tax, m42, day,
    F0: late, F1: late + 87 };   // the fill: course by course from "late-November", full by ≈ 1205
};
export const COUNTER_AT = { x: SILO.x + 2.6, z: SILO.z + 1.3, ry: -0.04, y: 7.4 };   // V's split-flap counter on a tall steel gantry beside the silo, level with its full glass
// the counter's flips: $00M → $11M → $22M → $32M → $42M, the last flap landing on "$42 million"
// the counter's reading (integer millions): it runs up from $0M as the camera glides over and lands $42M on "$42 million"
export const counterV = (f) => { const t = TL(); return Math.round(42 * ease(f, t.perday.start - 10, t.m42)); };
const fade = (f, a) => ease(f, a - 4, a + 2);   // fully landed 2 f after its word

let HM = null;
const hallMats = () => {
  if (HM) return HM;
  HM = {
    floor: cpbr("concrete_floor_02", [30, 22], { color: "#7E8897", rough: 1, env: 0.4 }),
    wall: cpbr("concrete_block_wall", [12, 4], { color: "#7F8DA2", rough: 1, env: 0.3 }),
    col: cpbr("painted_metal_shutter", [0.4, 3], { color: "#28477A", metal: 0.4, rough: 0.75, env: 0.6 }),
    lamp: cpbr("painted_metal_shutter", [0.3, 0.3], { color: "#1F2E44", metal: 0.5, rough: 0.6, env: 0.6 }),
    stripe: cpbr("concrete_floor_02", [12, 0.2], { color: "#C9A43A", rough: 0.9, env: 0.3 }),
  };
  return HM;
};
// an H-section steel column (flanges + web), base plate, painted
const Column = ({ x, z, h = 13 }) => {
  const K = hallMats();
  return (
    <group position={[x, 0, z]}>
      {[-1, 1].map((k) => <mesh key={k} material={K.col} position={[0, h / 2, k * 0.17]} geometry={bevelBox(0.36, h, 0.025, 0.006, 2)} />)}
      <mesh material={K.col} position={[0, h / 2, 0]} geometry={bevelBox(0.02, h, 0.32, 0.004, 2)} />
      <mesh material={K.col} position={[0, 0.015, 0]} geometry={bevelBox(0.6, 0.03, 0.6, 0.006, 2)} />
    </group>
  );
};
// an industrial pendant: cord, enamel shade, a warm bulb glow, and its spot light
const Pendant = ({ p, aim, i = 0, light = true }) => {
  const K = hallMats();
  const tgt = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...aim); return o; }, [aim[0], aim[1], aim[2]]);
  return (
    <group>
      <mesh material={K.lamp} position={[p[0], p[1] + 3, p[2]]}><cylinderGeometry args={[0.008, 0.008, 6, 8]} /></mesh>
      <mesh material={K.lamp} position={[p[0], p[1] + 0.12, p[2]]}><cylinderGeometry args={[0.07, 0.42, 0.34, 48, 1, true]} /></mesh>
      <Glow position={[p[0], p[1] - 0.05, p[2]]} size={1.1} color="#FFC97A" opacity={0.75} />
      {light && <>
        <primitive object={tgt} />
        <spotLight position={p} target={tgt} color="#FFD3A0" intensity={55} angle={0.62} penumbra={0.85} decay={1.6} distance={26} />
      </>}
    </group>
  );
};

const Hall = () => {
  const K = hallMats();
  return (
    <group>
      <mesh material={K.floor} rotation={[-Math.PI / 2, 0, 0]} position={[-20, 0, WALL.z - DOOR.wt + 44]}><planeGeometry args={[120, 88]} /></mesh>
      {/* the bay's left wall (the vault wall is the back) */}
      <mesh material={K.wall} position={[16, 7.5, WALL.z + 25]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[50, 15]} /></mesh>
      {/* painted safety lines along the outbound run */}
      {[5.55, 8.45].map((z) => <mesh key={z} material={K.stripe} rotation={[-Math.PI / 2, 0, 0]} position={[-22, 0.006, z]}><planeGeometry args={[30, 0.1]} /></mesh>)}
      {[-4, -12, -20, -28, -36].map((x) => <Column key={"a" + x} x={x} z={9.45} />)}
      {[-2, -10, -20].map((x) => <Column key={"b" + x} x={x} z={16.5} />)}
      <Pendant p={[4.6, 7.8, 2.6]} aim={[0.8, 0, 3.0]} />
      <Pendant p={[-10.0, 7.4, 7.0]} aim={[-10, 0, 7]} />
      <Pendant p={[-19.0, 7.4, 7.0]} aim={[-19, 0, 7]} />
      <Pendant p={[-28.0, 7.4, 7.0]} aim={[-28, 0, 7]} light={false} />
    </group>
  );
};

// no legs inside the vault wall (the line crosses the bore on its own span)
const inWall = (p) => p[2] > WALL.z - DOOR.wt - 0.3 && p[2] < WALL.z + 0.3;
// V's counter hangs on a steel gantry: two 0.14 m posts 2.5 m apart and a top bar (here tall, beside the silo's top)
const Gantry = ({ h }) => {
  const K = hallMats();
  const top = h + 0.63 + 0.3;
  return (
    <group>
      {[-1.25, 1.25].map((x) => <group key={x}>
        <mesh material={K.col} position={[x, top / 2, -0.05]} geometry={bevelBox(0.14, top, 0.14, 0.012, 2)} />
        <mesh material={K.col} position={[x, 0.015, -0.05]} geometry={bevelBox(0.42, 0.03, 0.42, 0.006, 2)} />
      </group>)}
      <mesh material={K.col} position={[0, top + 0.07, -0.05]} geometry={bevelBox(2.78, 0.14, 0.14, 0.012, 2)} />
      {[-0.7, 0.7].map((x) => <mesh key={x} material={K.lamp} position={[x, h + 0.63 + 0.13, -0.05]}><cylinderGeometry args={[0.012, 0.012, 0.32, 8]} /></mesh>)}
      {/* a cross-tie low down */}
      <mesh material={K.col} position={[0, 1.2, -0.05]} geometry={bevelBox(2.5, 0.1, 0.1, 0.01, 2)} />
    </group>
  );
};
// the return stream: bricks leave the head drum and drop into the hopper (hidden once below its rim)
const G = 0.0109;
const rDrop = (v) => (s, id) => {
  const L = LINE_R.len;
  if (s <= L) return null;
  const tt = (s - L) / v, dy = 0.06 * tt - 0.5 * G * tt * tt;
  return { dx: 0.35 * (s - L) / 0.5, dy, rz: -Math.min(1.2, tt * 0.12), hide: dy < -0.42 };
};
export const LoadingBay = ({ f }) => {
  useC47Invalidate();
  const t = TL();
  const vOut = 0.06, vRet = 0.05;
  return (
    <group>
      <Hall />
      <VaultWall />
      {/* outbound lines A and B: rollers, the feed hoods inside the vault, the streams */}
      <PbrSync />
      <RollerLine path={LINE_A} s0={0} s1={LINE_A.len} noLeg={inWall} />
      <RollerLine path={LINE_B} s0={0} s1={LINE_B.len} noLeg={inWall} />
      <FeedHood path={LINE_A} s={1.3} />
      <FeedHood path={LINE_B} s={1.3} />
      <Stream path={LINE_A} f={f} v={vOut} sMin={0.4} sMax={LINE_A.len - 0.6} seed={1} />
      <Stream path={LINE_B} f={f} v={vOut} sMin={0.4} sMax={LINE_B.len - 0.6} seed={2} phase={0.2} />
      {/* the return line R: rollers from the Treasury to the incline, the cleated incline belt, its stream (two lanes) */}
      <RollerLine path={LINE_R} s0={0} s1={INC_START_S} />
      <BeltIncline path={LINE_R} s0={INC_START_S} s1={LINE_R.len} f={f} v={vRet} />
      <Stream path={LINE_R} f={f} v={vRet} pitch={0.45} lanes={[-0.13, 0.13]} sMin={0.4} sMax={LINE_R.len + 0.9} seed={3} drop={rDrop(vRet)} />
      <group position={[TREAS.x, 0, 2 * 7.0 + 0.6]} rotation={[0, Math.PI, 0]}><Treasury doors={[[6.1, 9.1], [14.6 - R_Z - 0.9, 14.6 - R_Z + 0.9]]} /></group>
      <group position={[SILO.x, 0, SILO.z]}>
        <Silo f={f} F0={t.F0} F1={t.F1} a1={fade(f, t.b15)} a2={fade(f, t.before)} />
      </group>
      <group position={[COUNTER_AT.x, 0, COUNTER_AT.z]} rotation={[0, COUNTER_AT.ry, 0]}>
        {/* ★ v3: no split-flap board or gantry — the clean floating $42M / PER DAY figure counts up in its place */}
        <group position={[0, COUNTER_AT.y, 0]}><Figure42 v={counterV(f)} /></group>
      </group>
    </group>
  );
};
