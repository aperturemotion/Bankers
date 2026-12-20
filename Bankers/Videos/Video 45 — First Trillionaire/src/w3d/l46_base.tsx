// @ts-nocheck
// ★ V45 v5 builder L — STARBASE, BOCA CHICA, AT BLUE DUSK: the set for ROCKETCAR (REBUILD48 L). Only the real place, every surface a real
//   material: the Starship stack (l46_rocket, its skins in l46_tex) on the Orbital Launch Mount (six concrete-clad legs, the steel table and
//   its clamps, the water-cooled steel deflector), the launch tower (square steel lattice, X-braced bays, decks, the two chopstick arms as
//   trusses on their carriage, the ship quick-disconnect arm, the lightning mast, work lights in housings, red aviation lights), FOUR
//   FLOODLIGHT MASTS round the pad (tapered steel poles, service platforms, a 4 × 3 bank of LED floodlights each) whose spot lights are the
//   light on the stack; the stained pad concrete with its slab joints and scorch; the coastal grass flats (Poly Haven sparse_grass + real
//   blades near the camera), dune sand and beach (coast_sand_01 / withered_grass), the Gulf; the tank farm; the pad road (asphalt_02, its
//   painted lines and gravel shoulders, two LED road lights) with the Tesla parked on it.
//   Local coords: the stack's axis at x = z = 0, the camera side +z/−x, the tower at +x, the Gulf beyond z < −120.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { std, rnd, Glow, canvasTex } from "./kit";
import { Stack } from "./l46_rocket";
import { skyTex, padTex } from "./l46_tex";
import { useDuskEnv, PAD_Y } from "./l46_set";
import { lpbr, useL46Invalidate } from "./l46_pbr";
import { Tesla3 } from "./l46_tesla";
import { WIN } from "./windows";

export const ORIGIN = [2400, 0, 0];
export const L = (x, y, z) => [ORIGIN[0] + x, ORIGIN[1] + y, ORIGIN[2] + z];
const D2R = Math.PI / 180;
// ── the final framing and the car (derived from one camera place, so the car is always where the camera ends) ────────────────
export const AZ = -40 * D2R;                         // the camera's azimuth round the stack (the wordmark faces it)
export const CAM_END = { dist: 232, h: 1.2 };
export const FWD = [-Math.sin(AZ), -Math.cos(AZ)];  // from the final camera toward the stack (x, z)
export const RIGHT = [-FWD[1], FWD[0]];
export const CF = [Math.sin(AZ) * CAM_END.dist, CAM_END.h, Math.cos(AZ) * CAM_END.dist];
// the car: 9.0 m ahead of the final camera, 1.15 m right of its line, nose turned toward the camera's left (front three-quarter)
export const CAR_AT = [CF[0] + FWD[0] * 9.0 + RIGHT[0] * 1.15, 0, CF[2] + FWD[1] * 9.0 + RIGHT[1] * 1.15];
const nose = (() => { const c = Math.cos(29 * D2R), s = Math.sin(29 * D2R); const x = -FWD[0] * c - RIGHT[0] * s, z = -FWD[1] * c - RIGHT[1] * s; const n = Math.hypot(x, z); return [x / n, z / n]; })();
export const CAR_YAW = Math.atan2(-nose[1], nose[0]);   // rotation.y that turns the car's +x onto `nose`
// the road runs along the car's heading, its centre 1.95 m to the car's left (the car on its own lane)
const ROAD_W = 7.4;

export const L46_FOG = 0.0019;
const FogAt = ({ density, color }) => {
  const { scene } = useThree();
  useFrame(() => { if (scene.fog) { scene.fog.density = density; if (color) scene.fog.color.set(color); } }, -2);
  return null;
};
const SkyDome = () => {
  const { camera } = useThree();
  const tex = useMemo(() => skyTex("pad"), []);
  return (
    <group position={[camera.position.x - ORIGIN[0], camera.position.y - ORIGIN[1], camera.position.z - ORIGIN[2]]}>
      <mesh renderOrder={-5} userData={{ noShadow: true }}>
        <sphereGeometry args={[540, 64, 48]} />
        <meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
};

// ══ THE ORBITAL LAUNCH MOUNT ═════════════════════════════════════════════════════════════════════════════════════
// v6 (Timur: "around 43 s the rocket kind of breaks off … under the platform there should be also some parts of the rocket"): the table is
//   a 1.5 m steel ring-table (18.8 → 20.3 m) on its six legs, the launch ring collar and twenty hold-down clamps gripping the booster's base,
//   the booster's aft skirt sunk into the ring, and its 33 Raptor bells hanging through the opening BELOW the table, seen between the legs;
//   under them the water-cooled steel deflector plate on its concrete pedestal, the deluge ring under the table, the feed pipes.
const T_BOT = 18.8, T_TOP = 20.3;
const tableGeo = () => {
  const s = new THREE.Shape(); const h = 12;
  s.moveTo(-h, -h); s.lineTo(h, -h); s.lineTo(h, h); s.lineTo(-h, h); s.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, 5.3, 0, Math.PI * 2, true); s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: T_TOP - T_BOT - 0.24, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2, curveSegments: 64 });
  g.rotateX(-Math.PI / 2);
  return g;
};
const ringGeo = (ri, ro, y0, y1) => new THREE.LatheGeometry([[ri, y0], [ro, y0], [ro, y1], [ri, y1], [ri, y0]].map(([r, y]) => new THREE.Vector2(r, y)), 96);
const Mount = () => {
  const M = useMemo(() => ({
    steel: std("#7A7F87", 0.5, 0.6), dark: std("#3E4248", 0.6, 0.5), plate: std("#55595F", 0.38, 0.8), clamp: std("#34373C", 0.45, 0.65),
    pipe: std("#9AA0A7", 0.35, 0.75), leg: lpbr("concrete_floor_02", [1, 4], { color: "#C9CDD2", ns: 1.2 }),
    rib: std("#5B6067", 0.5, 0.6), under: std("#2C2F34", 0.7, 0.4), ped: lpbr("concrete_floor_02", [4, 0.4], { color: "#AEB2B8", ns: 1.2 }),
  }), []);
  const G = useMemo(() => ({ table: tableGeo(), collar: ringGeo(4.95, 5.9, T_TOP, T_TOP + 0.45), lip: ringGeo(5.3, 5.55, T_BOT - 0.5, T_BOT + 0.02),
    deluge: new THREE.TorusGeometry(6.2, 0.26, 12, 96).rotateX(Math.PI / 2) }), []);
  const legs = [30, 90, 150, 210, 270, 330].map((a) => [Math.sin(a * D2R) * 9.6, Math.cos(a * D2R) * 9.6, a]);
  const LH = T_BOT;
  return (
    <group>
      <mesh geometry={G.table} material={M.steel} position={[0, T_BOT + 0.12, 0]} />
      {/* the table's dark underside and the stiffened lip round the opening */}
      <mesh material={M.under} rotation={[Math.PI / 2, 0, 0]} position={[0, T_BOT - 0.01, 0]}>
        <ringGeometry args={[5.3, 11.9, 96, 1]} />
      </mesh>
      <mesh geometry={G.lip} material={M.dark} />
      <mesh geometry={G.deluge} material={M.pipe} position={[0, T_BOT - 0.55, 0]} />
      {/* under-table girders (radial) */}
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <mesh key={"g" + i} material={M.dark} position={[Math.sin(a) * 8.4, T_BOT - 0.35, Math.cos(a) * 8.4]} rotation={[0, a, 0]}><boxGeometry args={[0.5, 0.7, 6.0]} /></mesh>; })}
      {/* the table's stiffening ribs on its outer faces */}
      {[0, 1, 2, 3].map((k) => (
        <group key={k} rotation={[0, (k * Math.PI) / 2, 0]}>
          {Array.from({ length: 9 }, (_, i) => <mesh key={i} material={M.rib} position={[-9.6 + i * 2.4, (T_BOT + T_TOP) / 2, 12.2]}><boxGeometry args={[0.35, T_TOP - T_BOT, 0.3]} /></mesh>)}
          <mesh material={M.rib} position={[0, T_TOP - 0.4, 12.25]}><boxGeometry args={[24.2, 0.4, 0.4]} /></mesh>
        </group>
      ))}
      {legs.map(([x, z, a], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, -a * D2R, 0]}>
          <mesh material={M.leg} position={[0, LH / 2, 0]}><boxGeometry args={[2.6, LH, 3.4]} /></mesh>
          <mesh material={M.dark} position={[0, 0.5, 0]}><boxGeometry args={[4.0, 1.0, 4.8]} /></mesh>
          <mesh material={M.steel} position={[0, LH - 0.8, 0]}><boxGeometry args={[3.2, 1.6, 4.0]} /></mesh>
          {[[-1.32, -1.72], [1.32, -1.72], [-1.32, 1.72], [1.32, 1.72]].map(([ax, az], j) => <mesh key={j} material={M.rib} position={[ax, LH / 2, az]}><boxGeometry args={[0.16, LH - 0.2, 0.16]} /></mesh>)}
        </group>
      ))}
      {/* the launch ring collar on the table and the twenty hold-down clamps gripping the booster's base ring */}
      <mesh geometry={G.collar} material={M.steel} />
      {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return (
        <group key={i} rotation={[0, a, 0]}>
          <mesh material={M.clamp} position={[0, T_TOP + 0.45 + 0.6, 5.2]}><boxGeometry args={[0.8, 1.2, 0.7]} /></mesh>
          <mesh material={M.clamp} position={[0, T_TOP + 0.45 + 1.15, 4.82]} rotation={[0.35, 0, 0]}><boxGeometry args={[0.6, 0.32, 0.7]} /></mesh>
          <mesh material={M.pipe} position={[0.28, T_TOP + 0.45 + 0.4, 5.62]}><cylinderGeometry args={[0.09, 0.09, 0.8, 12]} /></mesh>
        </group>
      ); })}
      {/* the booster quick-disconnect on the tower side, its umbilical */}
      <mesh material={M.dark} position={[8.0, 22.0, 0]}><boxGeometry args={[4.4, 3.2, 3.6]} /></mesh>
      <mesh material={M.pipe} position={[8.0, 18.0, 2.6]}><cylinderGeometry args={[0.45, 0.45, 9, 24]} /></mesh>
      {/* propellant and deluge water lines from the tower side along the ground to the mount */}
      {[-1.2, 0, 1.2].map((o, i) => <mesh key={i} material={M.pipe} position={[16, 0.9 + i * 0.05, o + 3]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.38, 0.38, 14, 24]} /></mesh>)}
      {[0, 1].map((i) => <mesh key={"w" + i} material={M.pipe} position={[-4 - i * 1.6, 1.9, -13]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.55, 0.55, 8, 24]} /></mesh>)}
      {/* the deflector: a concrete pedestal and the water-cooled steel plate on it, its plate seams, the water feed ring */}
      <mesh material={M.ped} position={[0, 0.7, 0]}><cylinderGeometry args={[9.6, 10.2, 1.4, 64]} /></mesh>
      <mesh material={M.plate} position={[0, 1.58, 0]}><cylinderGeometry args={[8.8, 8.9, 0.36, 64]} /></mesh>
      {Array.from({ length: 8 }, (_, i) => <mesh key={"s" + i} material={M.dark} position={[0, 1.77, 0]} rotation={[0, (i * Math.PI) / 8, 0]}><boxGeometry args={[17.4, 0.03, 0.08]} /></mesh>)}
      <mesh material={M.pipe} position={[0, 1.6, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[9.05, 0.32, 12, 96]} /></mesh>
    </group>
  );
};

// ══ THE LAUNCH TOWER ═════════════════════════════════════════════════════════════════════════════════════════════
const TW = { x: 27, z: -5, w: 12, h: 146, n: 18 };
// a lattice of members as one InstancedMesh (each member p → q, thickness t)
const lattice = (members, mat) => {
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, members.length);
  members.forEach(([p, q, t], i) => {
    const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q), d = b.clone().sub(a), len = d.length();
    const m = new THREE.Matrix4(), quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    m.compose(a.clone().add(b).multiplyScalar(0.5), quat, new THREE.Vector3(t, len, t));
    im.setMatrixAt(i, m);
  });
  im.instanceMatrix.needsUpdate = true;
  return im;
};
// a straight box truss from p0 along +x, length l, height hh, depth dd (the chopstick arms)
const truss = (l, hh, dd, bays) => {
  const ms = [], c = [[0, -hh / 2, -dd / 2], [0, hh / 2, -dd / 2], [0, hh / 2, dd / 2], [0, -hh / 2, dd / 2]];
  for (const [, y, z] of c) ms.push([[0, y, z], [l, y, z], 0.42]);
  for (let i = 0; i <= bays; i++) {
    const x = (l * i) / bays;
    for (let k = 0; k < 4; k++) { const [, y0, z0] = c[k], [, y1, z1] = c[(k + 1) % 4]; ms.push([[x, y0, z0], [x, y1, z1], 0.26]); }
    if (i < bays) { const x1 = (l * (i + 1)) / bays; for (let k = 0; k < 4; k++) { const [, y0, z0] = c[k], [, y1, z1] = c[(k + 1) % 4]; ms.push([[x, y0, z0], [x1, y1, z1], 0.2]); } }
  }
  return ms;
};
const Tower = () => {
  const mat = useMemo(() => std("#5F646B", 0.55, 0.6), []);
  const M = useMemo(() => ({ arm: std("#6E737A", 0.5, 0.6), dark: std("#2F3237", 0.6, 0.5), pipe: std("#8C9197", 0.4, 0.7),
    deck: lpbr("concrete_floor_02", [3, 3], { color: "#6B7077", metal: 0.4, rough: 0.8 }), lampHouse: std("#3B3F45", 0.5, 0.6),
    clad: lpbr("concrete_floor_02", [0.3, 4], { color: "#9AA0A8", metal: 0.55, rough: 0.6 }), clad2: lpbr("concrete_floor_02", [0.3, 4], { color: "#8C929A", metal: 0.55, rough: 0.65 }),
    lens: new THREE.MeshStandardMaterial({ color: "#FFFFFF", emissive: "#EEF3FF", emissiveIntensity: 2.2, roughness: 0.3 }),
    red: new THREE.MeshStandardMaterial({ color: "#FF2A1A", emissive: "#FF2A1A", emissiveIntensity: 2.4 }) }), []);
  const hw = TW.w / 2, face = -hw;
  const mesh = useMemo(() => {
    const ms = [], sh = TW.h / TW.n;
    const C = [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]];
    for (const [x, z] of C) ms.push([[x, 0, z], [x, TW.h, z], 1.3]);
    // mid-face posts (the modules are 2 bays wide per face)
    for (let k = 0; k < 4; k++) { const [x0, z0] = C[k], [x1, z1] = C[(k + 1) % 4]; ms.push([[(x0 + x1) / 2, 0, (z0 + z1) / 2], [(x0 + x1) / 2, TW.h, (z0 + z1) / 2], 0.7]); }
    for (let s = 0; s < TW.n; s++) {
      const y0 = s * sh, y1 = y0 + sh;
      for (let k = 0; k < 4; k++) {
        const [x0, z0] = C[k], [x1, z1] = C[(k + 1) % 4], xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
        ms.push([[x0, y0 + 0.3, z0], [x1, y0 + 0.3, z1], 0.7]);
        ms.push([[x0, y0 + 0.4, z0], [xm, y1 - 0.4, zm], 0.42]); ms.push([[xm, y0 + 0.4, zm], [x0, y1 - 0.4, z0], 0.42]);
        ms.push([[xm, y0 + 0.4, zm], [x1, y1 - 0.4, z1], 0.42]); ms.push([[x1, y0 + 0.4, z1], [xm, y1 - 0.4, zm], 0.42]);
      }
    }
    for (let k = 0; k < 4; k++) { const [x0, z0] = C[k], [x1, z1] = C[(k + 1) % 4]; ms.push([[x0, TW.h, z0], [x1, TW.h, z1], 0.8]); }
    return lattice(ms, mat);
  }, [mat]);
  // the chopsticks: two box trusses (36 m) from the carriage, parked open
  const arms = useMemo(() => lattice(truss(36, 3.2, 2.4, 14), M.arm), [M]);
  const armY = 70;
  return (
    <group position={[TW.x, 0, TW.z]}>
      <primitive object={mesh} />
      {[3, 6, 9, 12, 15, 18].map((s) => <mesh key={s} material={M.deck} position={[0, (s * TW.h) / TW.n - 0.25, 0]}><boxGeometry args={[TW.w - 0.6, 0.4, TW.w - 0.6]} /></mesh>)}
      <mesh material={M.arm} position={[0, TW.h + 8, 0]}><cylinderGeometry args={[0.24, 0.6, 16, 16]} /></mesh>
      {/* the carriage on the stack-side face and its two arms */}
      <mesh material={M.dark} position={[face - 1.4, armY + 1, 0]}><boxGeometry args={[2.6, 10, 11]} /></mesh>
      {[1, -1].map((s) => (
        <group key={s} position={[face - 2.2, armY, s * 4.2]} rotation={[0, Math.PI + s * 62 * D2R, 0]}>
          <primitive object={s > 0 ? arms : arms.clone()} />
          <mesh material={M.dark} position={[35, -2.0, 0]}><boxGeometry args={[2.6, 1.0, 2.0]} /></mesh>
          {/* the rail along the arm's inner face */}
          <mesh material={M.pipe} position={[18, -1.4, s * 1.3]}><boxGeometry args={[34, 0.25, 0.25]} /></mesh>
        </group>
      ))}
      {/* the ship quick-disconnect arm, swung back against the tower */}
      <group position={[-4, 128, hw + 1.8]}><primitive object={useMemo(() => lattice(truss(18, 2.6, 2.2, 7), M.arm), [M])} /></group>
      {/* the base module's steel cladding (corrugated panels on three faces) and the pipe runs up the stack-side face */}
      {[[0, hw + 0.75, 0], [0, -hw - 0.75, Math.PI], [hw + 0.75, 0, Math.PI / 2]].map(([x, z, r], i) => (
        <group key={"clad" + i} position={[x, 0, z]} rotation={[0, r, 0]}>
          {Array.from({ length: 12 }, (_, k) => <mesh key={k} material={k % 2 ? M.clad : M.clad2} position={[-hw + 0.5 + k, 8.5, 0]}><boxGeometry args={[0.98, 16.4, 0.12]} /></mesh>)}
        </group>
      ))}
      {[-3.2, -2.2, 2.4, 3.4].map((z, i) => <mesh key={"pp" + i} material={M.pipe} position={[face - 1.1 - (i % 2) * 0.5, TW.h * 0.42, z]}><cylinderGeometry args={[0.28 + (i % 2) * 0.12, 0.28 + (i % 2) * 0.12, TW.h * 0.84, 16]} /></mesh>)}
      {Array.from({ length: 14 }, (_, k) => <mesh key={"pc" + k} material={M.dark} position={[face - 1.2, 6 + k * 8.5, 0]}><boxGeometry args={[1.2, 0.3, 8.2]} /></mesh>)}
      {/* a vertical propellant pipe run and the elevator shaft up the back */}
      <mesh material={M.pipe} position={[hw + 0.9, TW.h / 2, -hw + 1.2]}><cylinderGeometry args={[0.55, 0.55, TW.h, 16]} /></mesh>
      <mesh material={M.dark} position={[hw - 1.8, TW.h / 2, hw - 1.8]}><boxGeometry args={[2.6, TW.h, 2.6]} /></mesh>
      {/* work lights in their housings up the two stack-side corners (the light comes from these heads) */}
      {Array.from({ length: 8 }, (_, i) => [hw + 0.9, -hw - 0.9].map((z, j) => (
        <group key={i + "_" + j} position={[face - 1.0, 12 + i * 17.5 + j * 6, z]} rotation={[0, Math.PI / 2 + (j ? 0.4 : -0.4), 0]}>
          <mesh material={M.lampHouse}><boxGeometry args={[1.2, 0.8, 0.5]} /></mesh>
          <mesh material={M.lens} position={[0, 0, 0.26]}><boxGeometry args={[1.0, 0.6, 0.04]} /></mesh>
          <Glow position={[0, 0, 0.8]} size={2.6} color="#F2F6FF" opacity={0.6} />
        </group>
      )))}
      {[[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]].map(([x, z], i) => (
        <group key={"r" + i} position={[x * 1.06, TW.h + 0.9, z * 1.06]}>
          <mesh material={M.red}><sphereGeometry args={[0.35, 16, 12]} /></mesh>
          <Glow position={[0, 0, 0]} size={3.0} color="#FF3A2A" opacity={0.9} />
        </group>
      ))}
      <Glow position={[0, TW.h + 16.5, 0]} size={2.8} color="#FF3A2A" opacity={0.95} />
    </group>
  );
};

// ══ THE FLOODLIGHT MASTS (the light on the stack comes from these) ═══════════════════════════════════════════════════
const MASTS = [[-100, 58], [20, 56], [140, 60], [230, 58]].map(([a, r]) => [Math.sin(a * D2R) * r, Math.cos(a * D2R) * r]);
const MAST_H = 44;
const Mast = ({ x, z, M, tg }) => {
  const yaw = Math.atan2(-x, -z);   // the bank faces the stack
  const lamps = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) lamps.push([(c - 1.5) * 1.5, r * 1.15]);
  return (
    <group position={[x, 0, z]}>
      <mesh material={M.pole} position={[0, MAST_H / 2, 0]}><cylinderGeometry args={[0.32, 0.6, MAST_H, 24]} /></mesh>
      <mesh material={M.base} position={[0, 0.4, 0]}><cylinderGeometry args={[1.3, 1.5, 0.8, 32]} /></mesh>
      {/* the climbing ladder's cage */}
      <mesh material={M.frame} position={[0.62, MAST_H / 2, 0]}><boxGeometry args={[0.08, MAST_H - 4, 0.5]} /></mesh>
      <group position={[0, MAST_H, 0]} rotation={[0, yaw, 0]}>
        {/* the service platform with its rail */}
        <mesh material={M.frame} position={[0, -0.3, 0.6]}><boxGeometry args={[7.0, 0.18, 2.4]} /></mesh>
        <mesh material={M.frame} position={[0, 0.55, 1.75]}><boxGeometry args={[7.0, 0.06, 0.06]} /></mesh>
        {[-3.4, -1.7, 0, 1.7, 3.4].map((px) => <mesh key={px} material={M.frame} position={[px, 0.15, 1.75]}><boxGeometry args={[0.06, 0.9, 0.06]} /></mesh>)}
        {/* the bank: a steel frame and twelve LED floodlights, tilted down toward the stack's middle */}
        <group position={[0, 1.0, 0.2]} rotation={[-0.28, 0, 0]}>
          <mesh material={M.frame} position={[0, 1.15, -0.25]}><boxGeometry args={[6.6, 3.6, 0.16]} /></mesh>
          {lamps.map(([lx, ly], i) => (
            <group key={i} position={[lx, ly, 0]}>
              <mesh material={M.house}><boxGeometry args={[1.25, 0.95, 0.34]} /></mesh>
              {/* cooling fins on the back */}
              <mesh material={M.house} position={[0, 0, -0.22]}><boxGeometry args={[1.05, 0.75, 0.12]} /></mesh>
              <mesh material={M.lens} position={[0, 0, 0.18]}><boxGeometry args={[1.06, 0.76, 0.03]} /></mesh>
            </group>
          ))}
          <Glow position={[0, 1.15, 1.4]} size={11} color="#EAF0FF" opacity={0.55} />
        </group>
      </group>
      <spotLight position={[0, MAST_H + 2, 0]} target={tg} intensity={1.15} distance={0} decay={0} angle={0.42} penumbra={0.75} color="#E6EEFF" />
    </group>
  );
};
const Masts = () => {
  const M = useMemo(() => ({ pole: std("#8D939B", 0.45, 0.7), base: lpbr("concrete_floor_02", [1, 0.5], { color: "#B8BCC2" }), frame: std("#4A4F56", 0.5, 0.6),
    house: std("#2C2F34", 0.45, 0.55), lens: new THREE.MeshStandardMaterial({ color: "#FFFFFF", emissive: "#F2F6FF", emissiveIntensity: 2.6, roughness: 0.25 }) }), []);
  const tg = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 78, 0); return o; }, []);
  return <group><primitive object={tg} />{MASTS.map(([x, z], i) => <Mast key={i} x={x} z={z} M={M} tg={tg} />)}</group>;
};

// ══ THE TANK FARM ═════════════════════════════════════════════════════════════════════════════════════════════════
const TankFarm = () => {
  const M = useMemo(() => ({ tank: std("#C9CED4", 0.42, 0.45), dark: std("#3A3E44", 0.6, 0.4), ring: std("#8D939A", 0.4, 0.6) }), []);
  const v = [[-96, -58], [-108, -50], [-120, -60], [-104, -72], [-118, -76], [-132, -68]];
  const hz = [[-80, -82], [-80, -90], [-80, -98]];
  return (
    <group>
      {v.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh material={M.tank} position={[0, 13, 0]}><cylinderGeometry args={[4.2, 4.2, 26, 48]} /></mesh>
          <mesh material={M.tank} position={[0, 26, 0]} scale={[1, 0.35, 1]}><sphereGeometry args={[4.2, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
          {[4, 10, 16, 22].map((y) => <mesh key={y} material={M.ring} position={[0, y, 0]}><cylinderGeometry args={[4.26, 4.26, 0.22, 48]} /></mesh>)}
          <Glow position={[0, 28.2, 0]} size={1.6} color="#FF3A2A" opacity={0.8} />
        </group>
      ))}
      {hz.map(([x, z], i) => (
        <group key={"h" + i} position={[x, 0, z]}>
          <mesh material={M.tank} position={[0, 3.2, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[2.1, 2.1, 22, 48]} /></mesh>
          {[-8, 0, 8].map((o) => <mesh key={o} material={M.dark} position={[o, 0.6, 0]}><boxGeometry args={[0.8, 1.2, 3.6]} /></mesh>)}
        </group>
      ))}
      <Glow position={[-100, 7, -64]} size={6} color="#FFD9A8" opacity={0.55} />
    </group>
  );
};

// ══ THE GROUND ═══════════════════════════════════════════════════════════════════════════════════════════════════
// the pad's joints and scorch as a thin decal over the concrete (one alpha layer, 10 mm up)
const padDecal = () => canvasTex("l46_paddecal", 2048, 2048, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const ppm = w / 120;
  c.strokeStyle = "rgba(28,30,33,0.55)"; c.lineWidth = 2.2;
  for (let x = 0; x <= 120; x += 6) { c.beginPath(); c.moveTo(x * ppm, 0); c.lineTo(x * ppm, h); c.stroke(); c.beginPath(); c.moveTo(0, x * ppm); c.lineTo(w, x * ppm); c.stroke(); }
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, 34 * ppm);
  g.addColorStop(0, "rgba(22,20,19,0.85)"); g.addColorStop(0.45, "rgba(30,28,26,0.45)"); g.addColorStop(1, "rgba(30,28,26,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  // water and rust streaks
  for (let i = 0; i < 70; i++) {
    const x = rnd(i * 5 + 1) * w, y = rnd(i * 5 + 2) * h, r = (2 + rnd(i * 5 + 3) * 7) * ppm;
    const gg = c.createRadialGradient(x, y, 0, x, y, r); const rust = rnd(i * 7) > 0.7;
    gg.addColorStop(0, rust ? "rgba(96,62,40,0.28)" : "rgba(30,32,34,0.25)"); gg.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = gg; c.beginPath(); c.ellipse(x, y, r * 1.6, r, rnd(i) * 3, 0, Math.PI * 2); c.fill();
  }
});
const roadLines = () => canvasTex("l46_roadlines", 256, 4096, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const ppm = w / ROAD_W;
  c.fillStyle = "rgba(236,238,232,0.92)"; c.fillRect(0.25 * ppm, 0, 0.12 * ppm, h); c.fillRect(w - 0.37 * ppm, 0, 0.12 * ppm, h);
  // the double yellow centre line
  c.fillStyle = "rgba(230,180,40,0.92)"; c.fillRect(w / 2 - 0.2 * ppm, 0, 0.1 * ppm, h); c.fillRect(w / 2 + 0.1 * ppm, 0, 0.1 * ppm, h);
  // wear: knock the paint back in patches
  c.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${0.2 + rnd(i) * 0.5})`; c.fillRect(rnd(i * 3 + 1) * w, rnd(i * 3 + 2) * h, 2 + rnd(i * 3 + 3) * 5, 2 + rnd(i * 5) * 9); }
  c.globalCompositeOperation = "source-over";
});
const Ground = ({ env }) => {
  const M = useMemo(() => ({
    grass: lpbr("sparse_grass", [140, 140], { color: "#E2EAD2", ns: 1.5, env: 0.8 }),
    dune: lpbr("withered_grass", [70, 22], { color: "#C9C2AE" }),
    sand: lpbr("coast_sand_01", [110, 10], { color: "#D8D0BE" }),
    pad: lpbr("concrete_floor_02", [30, 30], { color: "#C4C7CB", ns: 1.1 }),
    road: lpbr("asphalt_02", [ROAD_W / 2.5, 600 / 2.5], { color: "#9EA2A8", ns: 1.2, env: 0.4 }),
    shoulder: lpbr("coast_sand_01", [1, 120], { color: "#9C978A" }),
    water: new THREE.MeshPhysicalMaterial({ color: "#0A1D36", roughness: 0.14, metalness: 0.1, envMap: env, envMapIntensity: 1.2, clearcoat: 0.6 }),
    decal: new THREE.MeshStandardMaterial({ map: padDecal(), transparent: true, depthWrite: false, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }),
    lines: new THREE.MeshStandardMaterial({ map: roadLines(), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 }),
  }), [env]);
  // the road's centre line: 1.9 m to the car's left (car's +z in its own frame → world (sin yaw, cos yaw)·…)
  const left = [Math.sin(CAR_YAW), Math.cos(CAR_YAW)];       // the car's local +z in world x/z
  const rc = [CAR_AT[0] + left[0] * 1.95, CAR_AT[2] + left[1] * 1.95];
  return (
    <group>
      {/* the grass flats (a disc, the Gulf beyond its far edge) */}
      <mesh material={M.grass} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 60]}><planeGeometry args={[840, 600]} /></mesh>
      {/* the dune line and the beach */}
      <mesh material={M.dune} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -255]}><planeGeometry args={[840, 90]} /></mesh>
      <mesh material={M.sand} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -320]}><planeGeometry args={[840, 60]} /></mesh>
      <mesh material={M.water} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, -520]}><planeGeometry args={[1000, 360]} /></mesh>
      {/* the pad */}
      <mesh material={M.pad} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}><planeGeometry args={[120, 120]} /></mesh>
      <mesh material={M.decal} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} userData={{ noShadow: true }}><planeGeometry args={[120, 120]} /></mesh>
      {/* the pad road: gravel shoulders, asphalt, its painted lines */}
      <group position={[rc[0], 0, rc[1]]} rotation={[0, CAR_YAW, 0]}>
        <mesh material={M.shoulder} rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.03, 0]}><planeGeometry args={[ROAD_W + 3.2, 600]} /></mesh>
        <mesh material={M.road} rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.06, 0]}><planeGeometry args={[ROAD_W, 600]} /></mesh>
        <mesh material={M.lines} rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.07, 0]} userData={{ noShadow: true }}><planeGeometry args={[ROAD_W, 600]} /></mesh>
      </group>
    </group>
  );
};
// ── the pad access road (from the pad road to the pad, along the camera's line, 7 m to its right) and concrete jersey barriers ─────
const jerseyGeo = () => {
  const sh = new THREE.Shape(); // the real F-shape profile: 0.61 m base, 0.15 m top, 0.81 m tall
  sh.moveTo(-0.305, 0); sh.lineTo(0.305, 0); sh.lineTo(0.305, 0.075); sh.lineTo(0.175, 0.33); sh.lineTo(0.08, 0.81); sh.lineTo(-0.08, 0.81); sh.lineTo(-0.175, 0.33); sh.lineTo(-0.305, 0.075); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: 3.75, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1 });
  g.translate(0, 0, -1.875); return g;
};
export const Access = () => {
  const M = useMemo(() => ({ road: lpbr("asphalt_02", [7 / 2.5, 200 / 2.5], { color: "#A4A8AE", ns: 1.2, env: 0.4 }), shoulder: lpbr("coast_sand_01", [1, 40], { color: "#9C978A" }),
    lines: new THREE.MeshStandardMaterial({ map: roadLines(), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 }),
    jersey: lpbr("concrete_floor_02", [1.2, 0.4], { color: "#D9DCDF", ns: 1.2 }) }), []);
  const G = useMemo(() => jerseyGeo(), []);
  const yaw = Math.atan2(FWD[0], FWD[1]);              // local +z along FWD
  const a = [CF[0] + RIGHT[0] * 7 + FWD[0] * 30, CF[2] + RIGHT[1] * 7 + FWD[1] * 30];   // starts past the pad road
  const len = 160, mid = [a[0] + FWD[0] * len / 2, a[1] + FWD[1] * len / 2];
  const bars = [];
  for (let k = 0; k < 30; k++) bars.push([a[0] + FWD[0] * (6 + k * 4.0) - RIGHT[0] * 4.4, a[1] + FWD[1] * (6 + k * 4.0) - RIGHT[1] * 4.4]);
  // a run along the pad's camera-side edge
  const pe = [];
  for (let k = 0; k < 14; k++) { const t = -26 + k * 4; pe.push([t * RIGHT[0] - FWD[0] * 62, t * RIGHT[1] - FWD[1] * 62]); }
  return (
    <group>
      <group position={[mid[0], 0, mid[1]]} rotation={[0, yaw, 0]}>
        <mesh material={M.shoulder} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}><planeGeometry args={[9.6, len]} /></mesh>
        <mesh material={M.road} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.065, 0]}><planeGeometry args={[7, len]} /></mesh>
        <mesh material={M.lines} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.075, 0]} userData={{ noShadow: true }}><planeGeometry args={[7, len]} /></mesh>
      </group>
      {[...bars, ...pe].map(([x, z], i) => <mesh key={i} geometry={G} material={M.jersey} position={[x, 0.0, z]} rotation={[0, i < bars.length ? yaw : yaw + Math.PI / 2, 0]} />)}
    </group>
  );
};
// ── real grass blades round the car's verge (instanced, opaque) ──────────────────────────────────────────────────────
const Blades = () => {
  const im = useMemo(() => {
    const g = new THREE.BufferGeometry();
    // a blade: 4 segments, tapering, bent forward
    const P = [], I = [];
    for (let s = 0; s <= 4; s++) { const t = s / 4, w = 0.012 * (1 - t * 0.9), y = t, z = 0.25 * t * t; P.push(-w, y, z, w, y, z); }
    for (let s = 0; s < 4; s++) { const a = s * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.85, side: THREE.DoubleSide });
    const N = 14000;
    const m = new THREE.InstancedMesh(g, mat, N);
    const left = [Math.sin(CAR_YAW), Math.cos(CAR_YAW)], fwd = [Math.cos(CAR_YAW), -Math.sin(CAR_YAW)];
    const rc = [CAR_AT[0] + left[0] * 1.95, CAR_AT[2] + left[1] * 1.95];
    const col = new THREE.Color(), mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    let k = 0;
    for (let i = 0; k < N && i < N * 4; i++) {
      // scattered round the final camera, both sides of the road, off the shoulders
      const along = (rnd(i * 3 + 1) - 0.5) * 70, across = (rnd(i * 3 + 2) - 0.5) * 44;
      if (Math.abs(across) < ROAD_W / 2 + 1.7) continue;
      const x = rc[0] + fwd[0] * along + left[0] * across, z = rc[1] + fwd[1] * along + left[1] * across;
      const dc = Math.hypot(x - CF[0], z - CF[2]);
      if (dc > 30 || rnd(i * 13) > 1.15 - dc / 30) continue;
      const hgt = 0.12 + rnd(i * 5) * 0.32;
      e.set((rnd(i * 7) - 0.5) * 0.5, rnd(i * 11) * Math.PI * 2, (rnd(i * 17) - 0.5) * 0.4);
      q.setFromEuler(e);
      mtx.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1 + rnd(i) * 0.6, hgt, hgt));
      m.setMatrixAt(k, mtx);
      const dry = rnd(i * 19);
      col.setRGB(0.05 + dry * 0.13, 0.08 + dry * 0.08, 0.03 + dry * 0.03);
      m.setColorAt(k, col);
      k++;
    }
    m.count = k;
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    return m;
  }, []);
  return <primitive object={im} />;
};
// ── two LED road lights by the car (a real pad-road pole each, the light from their heads) ─────────────────────────────
const RoadLights = () => {
  const M = useMemo(() => ({ pole: std("#9298A0", 0.4, 0.75), head: std("#2E3136", 0.45, 0.6),
    lens: new THREE.MeshStandardMaterial({ color: "#FFFFFF", emissive: "#FFE2B8", emissiveIntensity: 3.0 }), base: lpbr("concrete_floor_02", [0.5, 0.5]) }), []);
  const left = [Math.sin(CAR_YAW), Math.cos(CAR_YAW)], fwd = [Math.cos(CAR_YAW), -Math.sin(CAR_YAW)];
  const rc = [CAR_AT[0] + left[0] * 1.95, CAR_AT[2] + left[1] * 1.95];
  const P = [[-9, -(ROAD_W / 2 + 1.0)], [26, -(ROAD_W / 2 + 1.0)]].map(([a, c]) => [rc[0] + fwd[0] * a + left[0] * c, rc[1] + fwd[1] * a + left[1] * c]);
  return (
    <group>
      {P.map(([x, z], i) => {
        const tg = new THREE.Object3D(); tg.position.set(x + left[0] * 3.5, 0, z + left[1] * 3.5);
        return (
          <group key={i}>
            <primitive object={tg} />
            <group position={[x, 0, z]} rotation={[0, CAR_YAW, 0]}>
              <mesh material={M.base} position={[0, 0.25, 0]}><cylinderGeometry args={[0.32, 0.36, 0.5, 24]} /></mesh>
              <mesh material={M.pole} position={[0, 4.75, 0]}><cylinderGeometry args={[0.07, 0.11, 9.5, 20]} /></mesh>
              <mesh material={M.pole} position={[0, 9.45, 0.9]} rotation={[Math.PI / 2 - 0.12, 0, 0]}><cylinderGeometry args={[0.05, 0.06, 1.9, 16]} /></mesh>
              <mesh material={M.head} position={[0, 9.5, 1.9]}><boxGeometry args={[0.36, 0.12, 0.75]} /></mesh>
              <mesh material={M.lens} position={[0, 9.43, 1.9]}><boxGeometry args={[0.28, 0.02, 0.6]} /></mesh>
              <Glow position={[0, 9.3, 1.9]} size={1.6} color="#FFE2B8" opacity={0.8} />
            </group>
            <spotLight position={[x + left[0] * 1.9, 9.3, z + left[1] * 1.9]} target={tg} intensity={i === 0 ? 6.0 : 1.6} distance={40} decay={1.4} angle={0.95} penumbra={0.8} color="#FFDDB0" />
          </group>
        );
      })}
    </group>
  );
};
// a soft, neutral, low fill from the camera side, its cone just wide enough for the car (so the Pearl White reads white at dusk)
const CarFill = () => {
  const tg = useMemo(() => { const o = new THREE.Object3D(); o.position.set(CAR_AT[0], 0.65, CAR_AT[2]); return o; }, []);
  const p = [CF[0] + RIGHT[0] * 0.6, 0.9, CF[2] + RIGHT[1] * 0.6];
  return (<><primitive object={tg} /><spotLight position={p} target={tg} intensity={4.2} distance={16} decay={1} angle={0.3} penumbra={0.9} color="#F3F1EC" /></>);
};
// a soft contact shadow under the car (one alpha layer, 12 mm over the road)
const contactTex = () => canvasTex("l46_contact", 256, 128, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(0,0,0,0.85)"); g.addColorStop(0.6, "rgba(0,0,0,0.55)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.save(); c.scale(1, h / w * 2); c.fillStyle = g; c.fillRect(0, 0, w, w / 2 * 2); c.restore();
});

// two ground floodlights on the camera side aimed at the booster's aft end and its engines under the table (the pad is lit all night):
//   constant from the station's first frame, so the Raptors read between the mount's legs from the low road
const EngineFloods = () => {
  const tg = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 17.5, 0); return o; }, []);
  return (
    <>
      <primitive object={tg} />
      <spotLight position={[-30, 1.2, 40]} target={tg} intensity={2.4} distance={0} decay={0} angle={0.2} penumbra={0.6} color="#E6EEFF" />
      <spotLight position={[34, 1.2, 36]} target={tg} intensity={1.6} distance={0} decay={0} angle={0.2} penumbra={0.6} color="#E6EEFF" />
    </>
  );
};
// ★ v6 (Timur: "around 43 s a flash lights up the car and the rocket"): the NEXT station (open, at another origin) mounts 8 frames before its
//   window and its directional light is global, so for 1312–1320 it lit Starbase from the side. While this station's picture is on screen
//   (start + 1 … end) every light that is not part of THIS station's group is switched off here and switched back on after, so the
//   light on the pad never changes inside the scene. (Those other stations are not visible in these frames.)
const ForeignLights = ({ f }) => {
  const ref = useRef(null), off = useRef(new Set());
  const { scene } = useThree();
  const restore = () => { off.current.forEach((l) => (l.visible = true)); off.current.clear(); };
  useEffect(() => restore, []);
  useFrame(() => {
    const w = WIN().rocketcar, on = f >= w.start + 1 && f <= w.end;
    if (!on) { restore(); return; }
    let g = ref.current;
    while (g && !(g.position && Math.abs(g.position.x - ORIGIN[0]) < 1e-6 && Math.abs(g.position.y - ORIGIN[1]) < 1e-6 && Math.abs(g.position.z - ORIGIN[2]) < 1e-6)) g = g.parent;
    if (!g) return;
    const mine = new Set(); g.traverse((o) => { if (o.isLight) mine.add(o); });
    scene.traverse((o) => { if (o.isLight && !mine.has(o) && o.visible) { o.visible = false; off.current.add(o); } });
  }, -3);
  return <group ref={ref} />;
};

// ══ THE SET ═════════════════════════════════════════════════════════════════════════════════════════════════════
export const Starbase = ({ f }) => {
  useL46Invalidate();
  const env = useDuskEnv("pad");
  const cm = useMemo(() => new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, depthWrite: false, opacity: 0.8 }), []);
  return (
    <group>
      <FogAt density={L46_FOG} />
      <SkyDome />
      <Ground env={env} />
      <Blades />
      <Access />
      <Mount />
      <Tower />
      <Masts />
      <TankFarm />
      <Stack y={PAD_Y} env={env} aft />
      <RoadLights />
      <ForeignLights f={f} />
      <EngineFloods />
      <CarFill />
      <group position={[CAR_AT[0], 0.06, CAR_AT[2]]} rotation={[0, CAR_YAW, 0]}>
        <Tesla3 />
        <mesh material={cm} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]} userData={{ noShadow: true }}><planeGeometry args={[5.3, 2.35]} /></mesh>
      </group>
    </group>
  );
};
