// @ts-nocheck
// ★ V47 builder R — DOORMAT (1444–1519): a FRONT HALL at night seen from inside, origin RQ.doormat. A white six-panel front door with a
//   brass letter plate (its inner flap hinged at the top), brass knob and deadbolt, a frosted sidelight showing the blue night, painted
//   plaster walls with skirting, oak floorboards, a coir doormat, an umbrella stand with a furled umbrella, a console table with a warm lamp
//   and a bowl. On "sent" the notice pushes through the slot (the flap swings up), tips and falls fluttering onto the mat, slides a little
//   and settles face up: its address window reads CLAIM ID with the digits blurred.
//   Local coords: the door's inner face at z = 0.045 (the hall +z, outside −z), the floor y 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { B, Cyl, Blob, Sheet, T, TN, S, holeWall, planeG, mergeBoxes } from "./req_kit";
import { claimEnvTex, ENV6 } from "./req_print";
import { canvasTex, ease, easeOut, clamp01, lerp, rnd } from "./kit";
import { bevelBox } from "./mx";

export const SLOT = { y: 0.86, w: 0.3, h: 0.04 };          // the slot's centre height and opening
export const DOOR = { w: 0.92, h: 2.04, t: 0.045 };
export const MAT = { x: 0, z: 0.36, w: 0.78, d: 0.48, t: 0.016 };
export const ENV_REST = [0.035, MAT.t + 0.0012, 0.4];       // where the notice comes to rest on the mat (centre), and its yaw
export const ENV_YAW = 0.09;

const M = () => ({
  wall: T("painted_plaster_wall", 1.4, { color: "#C7D2DF" }),
  door: TN("painted_plaster_wall", 1.2, "#EEF0EE", { rough: 0.5, ns: 0.35 }),
  floor: T("plank_flooring_04", 1.6, { color: "#D3B999", rough: 0.75 }),
  oak: T("grey_oak_veneer_01", 0.8, { color: "#B88E62", rough: 0.6 }),
  brass: S("#C9A45C", 0.28, 0.9),
  trim: TN("painted_plaster_wall", 1, "#F3F4F2", { rough: 0.5, ns: 0.3 }),
  black: S("#1A1D22", 0.45, 0.5),
  steel: TN("Metal009", 0.4, "#596270", { rough: 0.4, metal: 0.8 }),
});

// coir: dense brown bristle (a canvas of fibre strokes) with the fabric normal, a black rubber border
const coirTex = () => canvasTex("req_coir_v1", 1024, 640, (c, w, h) => {
  c.fillStyle = "#8A6A43"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) {
    const x = rnd(i * 3 + 1) * w, y = rnd(i * 7 + 2) * h, l = 3 + 6 * rnd(i * 11 + 3), a = rnd(i * 13) * Math.PI;
    const v = rnd(i * 17), col = v > 0.66 ? "#A9865A" : v > 0.33 ? "#7A5B37" : "#5F4429";
    c.strokeStyle = col; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
  }
  c.strokeStyle = "#1E1A17"; c.lineWidth = 34; c.strokeRect(17, 17, w - 34, h - 34);
});

// the notice's path: pushed through the slot (flat), released, tips nose-down and falls fluttering, lands, slides, settles
export const envPose = (f, t0) => {
  const push = easeOut(f, t0, t0 + 9);                    // 0 → 1 : through the slot
  const fallT = clamp01((f - (t0 + 9)) / 14);             // the fall (14 f ≈ 0.47 s — paper with air drag)
  const slide = easeOut(f, t0 + 23, t0 + 31);
  const zIn = lerp(-0.13, DOOR.t + ENV6.l / 2 - 0.02, push);
  if (f < t0 + 9) return { p: [ENV_REST[0] * 0.2, SLOT.y + 0.002, zIn], rx: 0, ry: 0, rz: 0, vis: f >= t0 - 1 };
  const y = lerp(SLOT.y + 0.002, ENV_REST[1], Math.pow(fallT, 1.7));
  const z = lerp(zIn, ENV_REST[2] - 0.03, Math.sin(fallT * Math.PI / 2)) + 0.03 * slide;
  const x = lerp(ENV_REST[0] * 0.2, ENV_REST[0], fallT);
  // nose-down tip early in the fall, flattening (with a small flutter) by landing
  const rx = (0.62 * Math.sin(Math.min(1, fallT * 1.6) * Math.PI) * (1 - fallT) + 0.05 * Math.sin(fallT * 14) * (1 - fallT));
  const rz = 0.08 * Math.sin(fallT * 9) * (1 - fallT);
  const ry = ENV_YAW * (fallT * 0.8 + 0.2 * slide);
  return { p: [x, y, z], rx, ry, rz, vis: true };
};
// the inner flap: swings up into the hall while the notice passes, drops back with a small rebound
export const flapAngle = (f, t0) => {
  const up = ease(f, t0 - 3, t0 + 2), down = ease(f, t0 + 9, t0 + 15);
  const reb = f > t0 + 15 ? 0.12 * Math.exp(-(f - t0 - 15) / 3) * Math.sin((f - t0 - 15) * 0.9) : 0;
  return 1.0 * up * (1 - down) + reb;
};

const SixPanel = ({ m }) => {
  const panels = [[-0.19, 1.62, 0.3, 0.55], [0.19, 1.62, 0.3, 0.55], [-0.19, 1.05, 0.3, 0.26], [0.19, 1.05, 0.3, 0.26], [-0.19, 0.42, 0.3, 0.62], [0.19, 0.42, 0.3, 0.62]];
  return panels.map(([x, y, w, h], i) => (
    <group key={i} position={[x, y, DOOR.t]}>
      <mesh position={[0, 0, 0.006]} geometry={bevelBox(w, h, 0.012, 0.005, 3)} material={m.door} />
      <B p={[0, 0, 0.004]} s={[w + 0.04, h + 0.04, 0.008]} m={m.door} />
    </group>
  ));
};

export const HallSet = ({ f, env, flap }) => {
  const m = useMemo(M, []);
  const coir = coirTex(), envTex = claimEnvTex();
  const coirM = useMemo(() => new THREE.MeshStandardMaterial({ map: coir, roughness: 0.95, normalMap: T("Fabric030", 0.1).normalMap, normalScale: new THREE.Vector2(1.6, 1.6) }), [coir]);
  const doorG = useMemo(() => holeWall(-DOOR.w / 2, DOOR.w / 2, 0, DOOR.h, DOOR.t, DOOR.t, [{ x0: -SLOT.w / 2, x1: SLOT.w / 2, y0: SLOT.y - SLOT.h / 2, y1: SLOT.y + SLOT.h / 2 }]), []);
  const wallG = useMemo(() => holeWall(-2.2, 2.2, 0, 2.8, -0.02, 0.15, [{ x0: -DOOR.w / 2 - 0.02, x1: DOOR.w / 2 + 0.02, y0: 0, y1: DOOR.h + 0.02 }, { x0: -0.9, x1: -0.6, y0: 0.15, y1: DOOR.h - 0.05 }]), []);
  const frost = useMemo(() => canvasTex("req_frost_v1", 256, 1024, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2B4C78"); g.addColorStop(1, "#16304F"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(200,220,245,${0.05 + 0.08 * rnd(i)})`; c.fillRect(rnd(i * 3) * w, rnd(i * 5) * h, 2, 2); }
  }), []);
  return (
    <group>
      {/* floor, walls, skirting */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.0]} geometry={planeG(4.4, 4.2)} material={m.floor} />
      <mesh geometry={wallG} material={m.wall} userData={{ noShadow: true }} />
      <mesh geometry={useMemo(() => mergeBoxes([[-1.55, 1.4, 2.0, 0.1, 2.8, 4.2], [1.55, 1.4, 2.0, 0.1, 2.8, 4.2]]), [])} material={m.wall} userData={{ noShadow: true }} />
      <mesh geometry={useMemo(() => mergeBoxes([[-1.3, 0.06, 0.0, 1.66 - 0.9 + 0.2, 0.12, 0.02], [1.3, 0.06, 0.0, 0.66, 0.12, 0.02], [-1.49, 0.06, 2.0, 0.02, 0.12, 4.0], [1.49, 0.06, 2.0, 0.02, 0.12, 4.0]]), [])} material={m.trim} />
      {/* the door: slab with the slot cut, panels, casing, hinges, knob, deadbolt, kick plate */}
      <mesh geometry={doorG} material={m.door} />
      <SixPanel m={m} />
      {[-1, 1].map((s) => <B key={s} p={[s * (DOOR.w / 2 + 0.06), DOOR.h / 2 + 0.03, 0.035]} s={[0.1, DOOR.h + 0.06, 0.03]} m={m.trim} />)}
      <B p={[0, DOOR.h + 0.08, 0.035]} s={[DOOR.w + 0.32, 0.1, 0.035]} m={m.trim} />
      {[0.25, 1.0, 1.8].map((y, i) => <B key={i} p={[-DOOR.w / 2 + 0.005, y, DOOR.t + 0.004]} s={[0.012, 0.09, 0.008]} m={m.brass} />)}
      <mesh position={[0.37, 0.98, DOOR.t + 0.045]} geometry={useMemo(() => new THREE.SphereGeometry(0.03, 32, 16), [])} material={m.brass} />
      <Cyl p={[0.37, 0.98, DOOR.t + 0.02]} r0={0.009} h={0.045} m={m.brass} rot={[Math.PI / 2, 0, 0]} seg={16} />
      <Cyl p={[0.37, 0.98, DOOR.t + 0.004]} r0={0.032} h={0.008} m={m.brass} rot={[Math.PI / 2, 0, 0]} seg={32} />
      <Cyl p={[0.37, 1.16, DOOR.t + 0.012]} r0={0.026} h={0.024} m={m.brass} rot={[Math.PI / 2, 0, 0]} seg={32} />
      <B p={[0.37, 1.16, DOOR.t + 0.03]} s={[0.012, 0.045, 0.012]} m={m.brass} />
      <B p={[0, 0.12, DOOR.t + 0.003]} s={[0.82, 0.2, 0.004]} m={m.brass} />
      {/* the letter plate (inner side): a brass frame around the slot and the hinged flap */}
      <group position={[0, SLOT.y, DOOR.t]}>
        <mesh position={[0, 0, 0.004]} geometry={useMemo(() => holeWall(-0.19, 0.19, -0.05, 0.05, 0.004, 0.004, [{ x0: -SLOT.w / 2, x1: SLOT.w / 2, y0: -SLOT.h / 2, y1: SLOT.h / 2 }]), [])} material={m.brass} />
        <group position={[0, SLOT.h / 2 + 0.006, 0.01]} rotation={[-flap * 1.25, 0, 0]}>
          <B p={[0, -0.026, 0.002]} s={[SLOT.w + 0.02, 0.05, 0.003]} m={m.brass} />
          <Cyl p={[0, 0, 0]} r0={0.004} h={SLOT.w + 0.03} m={m.brass} rot={[0, 0, Math.PI / 2]} seg={16} />
        </group>
      </group>
      {/* the night beyond the slot */}
      <mesh position={[0, SLOT.y, -0.25]} geometry={planeG(0.8, 0.4)} userData={{ noShadow: true }}><meshBasicMaterial color="#0C2244" /></mesh>
      {/* the frosted sidelight */}
      <mesh position={[-0.75, DOOR.h / 2 + 0.05, -0.08]} geometry={planeG(0.32, DOOR.h - 0.2)} userData={{ noShadow: true }}><meshBasicMaterial map={frost} toneMapped={false} /></mesh>
      <B p={[-0.75, DOOR.h / 2 + 0.05, 0.03]} s={[0.3, 0.03, 0.03]} m={m.trim} />
      {/* the coir mat */}
      <mesh position={[MAT.x, MAT.t / 2, MAT.z]} geometry={bevelBox(MAT.w, MAT.t, MAT.d, 0.006, 3)} material={[coirM][0]} />
      <Blob p={[MAT.x, 0.002, MAT.z]} w={MAT.w + 0.1} d={MAT.d + 0.1} k={0.3} />
      {/* the notice */}
      {env.vis && <group position={env.p} rotation={[env.rx, env.ry, env.rz]}><Sheet tex={envTex} w={ENV6.w} l={ENV6.l} p={[0, 0, 0]} th={0.0012} rough={0.8} /></group>}
      {/* umbrella stand with a furled umbrella (left of the door) */}
      <group position={[-1.12, 0, 0.32]}>
        <Cyl p={[0, 0.25, 0]} r0={0.11} r1={0.1} h={0.5} m={m.steel} />
        <Cyl p={[0.02, 0.62, 0]} r0={0.012} h={0.5} m={m.black} rot={[0, 0, -0.08]} seg={16} />
        <mesh position={[0.0, 0.5, 0]} rotation={[0, 0, -0.08]} geometry={useMemo(() => new THREE.ConeGeometry(0.045, 0.62, 24), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#1B3354", roughness: 0.7 }), [])} />
        <mesh position={[0.045, 0.92, 0]} geometry={useMemo(() => new THREE.TorusGeometry(0.04, 0.009, 12, 32, Math.PI), [])} material={m.black} />
        <Blob p={[0, 0.002, 0]} w={0.4} d={0.4} k={0.4} />
      </group>
      {/* console table against the right wall, with a lamp and a bowl */}
      <group position={[1.3, 0, 0.9]}>
        <B p={[0, 0.8, 0]} s={[0.34, 0.035, 0.9]} m={m.oak} />
        <B p={[0, 0.72, 0]} s={[0.3, 0.12, 0.84]} m={m.oak} />
        {[[-0.14, -0.4], [0.14, -0.4], [-0.14, 0.4], [0.14, 0.4]].map(([x, z], i) => <B key={i} p={[x, 0.39, z]} s={[0.04, 0.78, 0.04]} m={m.oak} />)}
        <Cyl p={[0, 0.83, -0.2]} r0={0.07} r1={0.08} h={0.025} m={m.brass} />
        <Cyl p={[0, 1.04, -0.2]} r0={0.012} h={0.42} m={m.brass} seg={16} />
        <mesh position={[0, 1.33, -0.2]} geometry={useMemo(() => new THREE.CylinderGeometry(0.11, 0.17, 0.24, 48, 1, true), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#F4E6CC", roughness: 0.9, side: THREE.DoubleSide, emissive: "#FFD9A0", emissiveIntensity: 0.6 }), [])} userData={{ noShadow: true }} />
        <mesh position={[0, 0.86, 0.18]} geometry={useMemo(() => new THREE.SphereGeometry(0.11, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), [])} material={useMemo(() => new THREE.MeshStandardMaterial({ color: "#2B4C78", roughness: 0.3, side: THREE.DoubleSide }), [])} />
      </group>
    </group>
  );
};
