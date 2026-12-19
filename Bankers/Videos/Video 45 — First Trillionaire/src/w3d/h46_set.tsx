// @ts-nocheck
// ★ V45 v5 builder H — THE BANK'S REAR LOADING DOCK at night (and at a snowy blue dawn), around the armored truck.
//   Local frame = the truck's (rear face z = 0, nose to −z). Left: the bank — a concrete dock platform (1.2 m, worn yellow edge
//   paint on a steel nosing, rubber dock bumpers), the brick wall (Poly Haven red_brick_03, real brick + mortar maps at ~1.1 m a
//   tile) with a steel roller shutter (painted_metal_shutter) in guide channels under its hood, a steel personnel door, three caged
//   bulkhead lamps, a security camera, a downpipe. Right: the neighbouring building's brick wall, a wall-pack lamp. Ground: asphalt
//   (asphalt_02, wet in June: dark, low roughness, puddles with the lamps' reflections; asphalt_snow in December), a cast-iron drain.
//   Beyond the yard: the street (asphalt, a dashed lane line), the kerb and the sidewalk (concrete), and across it a stone office
//   building whose LED quote board (h46_print.boardTex) is dark at night and lit at dawn. Street lamps. December: snow on the
//   ground, the dock, the ledges; flakes falling.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { std, canvasTex, rnd, Glow } from "./kit";
import { h46Tex, pbrMat } from "./h46_tex";
import { uvBox, uvPlane, slab } from "./h46_geo";
import { yellowTex, facadeTex, facadeEmis, boardTex } from "./h46_print";

export const SET = { dockX: -1.9, dockTop: 1.2, wallX: -3.4, rightX: 4.6, streetZ0: -10, streetZ1: -17, farZ: -18.6, board: { x: 0.6, y: 12.2, z: -20.55, w: 5.6, h: 3.2 } };
const MC = new Map();
const M = (k, mk) => { if (!MC.has(k)) MC.set(k, mk()); return MC.get(k); };
const mats = () => ({
  brick: M("brick", () => pbrMat("red_brick_03", [1, 1], { color: "#B9A79C", normalScale: 1.4 }, "brick")),
  brickDark: M("brickD", () => pbrMat("red_brick_03", [1, 1], { color: "#7E7480", normalScale: 1.4 }, "brickD")),
  concrete: M("conc", () => pbrMat("concrete_floor_worn_001", [1, 1], { color: "#B7B5B0", normalScale: 1.2 }, "conc")),
  shutter: M("shut", () => pbrMat("painted_metal_shutter", [1, 1], { color: "#9AA6B0", metalness: 0.35, normalScale: 1.3 }, "shut")),
  asphaltWet: M("aw", () => { const m = pbrMat("asphalt_02", [1, 1], { color: "#5E636A", roughness: 0.42, metalness: 0.0, envMapIntensity: 1.6, normalScale: 1.1 }, "aw"); return m; }),
  asphaltStreetWet: M("asw", () => pbrMat("asphalt_02", [1, 1], { color: "#474B52", roughness: 0.38, envMapIntensity: 1.6, normalScale: 1.0, off: [0.37, 0.21] }, "asw")),
  asphaltSnow: M("as", () => pbrMat("asphalt_snow", [1, 1], { color: "#D6DEEA", normalScale: 1.2 }, "as")),
  snow: M("snow", () => pbrMat("snow_02", [1, 1], { color: "#EEF3FB", normalScale: 0.9 }, "snowS")),
  steel: M("steel", () => std("#8E979F", 0.4, 0.9)),
  dsteel: M("dsteel", () => std("#4B5259", 0.5, 0.8)),
  black: M("black", () => pbrMat("rusty_painted_metal", [1, 1], { color: "#25282C", noMap: true, metalness: 0.35, normalScale: 0.5 }, "blackS")),
  doorPaint: M("dp", () => pbrMat("rusty_painted_metal", [1, 1], { color: "#566A7C", noMap: true, metalness: 0.3, normalScale: 0.6 }, "doorP")),
  rubber: M("rub", () => std("#121212", 0.9, 0)),
  yellow: M("yel", () => new THREE.MeshStandardMaterial({ map: yellowTex(), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 })),
  facade: M("fac", () => { const m = new THREE.MeshStandardMaterial({ map: facadeTex(true), normalMap: h46Tex("concrete_floor_worn_001", "nor_gl", [4, 4]), roughnessMap: h46Tex("concrete_floor_worn_001", "rough", [4, 4]), roughness: 0.9, color: "#A9A39C", emissive: "#ffffff", emissiveMap: facadeEmis(), emissiveIntensity: 1.6 }); m.normalScale = new THREE.Vector2(0.8, 0.8); return m; }),
  stone: M("stone", () => pbrMat("concrete_floor_worn_001", [1, 1], { color: "#9C968E", normalScale: 1.0 }, "stone")),
  glass: M("gl", () => new THREE.MeshPhysicalMaterial({ color: "#0C1520", roughness: 0.05, clearcoat: 1, envMapIntensity: 1.4 })),
  iron: M("iron", () => std("#1E2124", 0.6, 0.7)),
});

// ── a caged bulkhead lamp on a wall (facing +x unless rot) ────────────────────────────────────────────────────────────
const CageLamp = ({ p, rot = 0, m, warm = "#FFC06A", I = 14 }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <mesh geometry={slab(0.22, 0.3, 0.05, 0.012)} material={m.dsteel} position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
    <mesh material={m.dsteel} position={[0.07, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.09, 0.1, 0.06, 32]} /></mesh>
    <mesh position={[0.12, 0, 0]}><sphereGeometry args={[0.075, 32, 20]} /><meshStandardMaterial color="#FFE2B0" emissive={warm} emissiveIntensity={3.2} roughness={0.2} /></mesh>
    {[0, 1, 2, 3].map((k) => <mesh key={k} material={m.dsteel} position={[0.1, 0, 0]} rotation={[(k * Math.PI) / 4, 0, Math.PI / 2]}><torusGeometry args={[0.095, 0.006, 6, 36, Math.PI]} /></mesh>)}
    <mesh material={m.dsteel} position={[0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.095, 0.007, 6, 36]} /></mesh>
    <pointLight position={[0.35, -0.05, 0]} intensity={I} distance={16} decay={2} color={warm} />
    <Glow position={[0.16, 0, 0]} size={0.9} color={warm} opacity={0.55} />
  </group>
);

// ── the street lamp (cobra head on a steel pole) ──────────────────────────────────────────────────────────────────────
const StreetLamp = ({ x, z, m, dir = 1, I = 26 }) => (
  <group position={[x, 0, z]}>
    <mesh material={m.dsteel} position={[0, 3.6, 0]}><cylinderGeometry args={[0.07, 0.11, 7.2, 24]} /></mesh>
    <mesh material={m.dsteel} position={[0, 7.1, dir * 0.75]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.04, 0.05, 1.5, 12]} /></mesh>
    <mesh geometry={slab(0.32, 0.12, 0.6, 0.04)} material={m.dsteel} position={[0, 7.1, dir * 1.55]} />
    <mesh position={[0, 7.035, dir * 1.55]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[0.24, 0.5]} /><meshStandardMaterial color="#FFD39A" emissive="#FFB560" emissiveIntensity={3} side={THREE.DoubleSide} /></mesh>
    <pointLight position={[0, 6.8, dir * 1.55]} intensity={I} distance={22} decay={2} color="#FFB867" />
    <Glow position={[0, 6.95, dir * 1.55]} size={1.6} color="#FFB867" opacity={0.6} />
  </group>
);

// ── puddles (June): irregular dark mirror patches; a soft reflection streak of each lamp lies across them ─────────────────
const puddleTex = (i) => canvasTex("h46_puddle" + i, 256, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.fillStyle = "#fff";
  for (let k = 0; k < 9; k++) { const a = rnd(i * 31 + k) * 6.28, r = 40 + rnd(i * 17 + k) * 60; c.globalAlpha = 0.5; c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * 45, h / 2 + Math.sin(a) * 30, r, r * 0.6, a, 0, 6.3); c.fill(); }
  c.globalAlpha = 1; c.filter = "blur(6px)"; c.drawImage(c.canvas, 0, 0); c.filter = "none";
});
const streakTex = () => canvasTex("h46_streak", 64, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,0.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "destination-in"; const r = c.createLinearGradient(0, 0, w, 0); r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(0.5, "rgba(0,0,0,1)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, w, h);
});
const PUDDLES = [[0.95, 2.4, 2.2, 1.3, 0.3], [-0.85, 4.3, 1.8, 1.1, 1.2], [1.6, 6.4, 2.6, 1.4, 2.1], [-0.4, 7.9, 1.6, 0.9, 0.7], [0.3, -0.5, 1.4, 0.7, 2.6], [-1.3, 1.3, 1.1, 0.8, 1.9]];
const Puddles = () => {
  const ms = useMemo(() => PUDDLES.map((_, i) => new THREE.MeshPhysicalMaterial({ color: "#2A3038", map: h46Tex("asphalt_02", "diff", [0.6, 0.4]), roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.9, alphaMap: puddleTex(i), transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })), []);
  return <>{PUDDLES.map(([x, z, w, d, r], i) => <mesh key={i} material={ms[i]} position={[x, 0.004, z]} rotation={[-Math.PI / 2, 0, r]} userData={{ noShadow: true }}><planeGeometry args={[w, d]} /></mesh>)}</>;
};
// streaks: (x, z0..z1 on the ground toward the camera, colour)
const Streak = ({ x, z, len, w, color, o }) => {
  const t = useMemo(streakTex, []);
  return <mesh position={[x, 0.008, z]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: true }} renderOrder={3}><planeGeometry args={[w, len]} /><meshBasicMaterial map={t} color={color} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>;
};

// ── falling snow (a pure function of f: base point, steady fall, sway, wrap) ──────────────────────────────────────────────
const flake = () => canvasTex("h46_flake", 64, 64, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(255,255,255,0.7)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
export const SnowFall = ({ f, n = 7000, box = { c: [0.5, 6, 3], s: [12, 12, 22] }, size = 0.075, opacity = 0.85, speed = 1 }) => {
  const pts = useMemo(() => {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const m = new THREE.PointsMaterial({ map: flake(), size, sizeAttenuation: true, color: "#E6EEFA", transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
    const o = new THREE.Points(g, m); o.frustumCulled = false; o.userData.noShadow = true; o.renderOrder = 5; return o;
  }, []);
  const { camera } = useThree();
  const P = pts.geometry.attributes.position.array, [cx, cy, cz] = box.c, [sx, sy, sz] = box.s;
  // the camera in this group's local frame (the station group sits at its origin; the parent passes nothing — use world minus origin)
  const C = camera.position, O = pts.parent ? pts.parent.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const v = (0.018 + 0.016 * rnd(i * 3 + 1)) * speed;
    const y = (((rnd(i * 3 + 2) * sy - v * f) % sy) + sy) % sy;
    const sw = 0.25 + 0.35 * rnd(i * 7 + 5), ph = rnd(i * 5 + 3) * 6.283, fr = 0.018 + 0.02 * rnd(i * 11 + 9);
    const x = cx - sx / 2 + rnd(i * 3) * sx + sw * Math.sin(f * fr + ph), yy = cy - sy / 2 + y, z = cz - sz / 2 + rnd(i * 3 + 7) * sz + sw * 0.6 * Math.cos(f * fr * 0.8 + ph);
    P[i * 3] = x; P[i * 3 + 1] = yy; P[i * 3 + 2] = z;
    if (Math.hypot(x + O.x - C.x, yy + O.y - C.y, z + O.z - C.z) < 0.9) P[i * 3 + 1] = -500;
    if (Math.abs(x) < 1.3 && yy < 3.4 && z < 0.15 && z > -7.6) P[i * 3 + 1] = -500;   // never inside the truck's box or cab
  }
  pts.geometry.attributes.position.needsUpdate = true;
  return <primitive object={pts} />;
};

// ── the far building's ground floor: a lit lobby behind glass, its granite base and canopy ─────────────────────────────
const ShopFront = ({ m }) => (
  <group position={[0.5, 0, SET.farZ]}>
    <mesh geometry={uvBox(30, 0.6, 0.3, 1.5)} material={m.concrete} position={[0, 0.3, 0.15]} />
    {Array.from({ length: 6 }, (_, i) => (
      <group key={i} position={[-12.5 + i * 5, 2.0, 0.06]}>
        <mesh position={[0, 0, 0]}><planeGeometry args={[4.2, 2.6]} /><meshStandardMaterial color="#2A2218" emissive="#E8B070" emissiveIntensity={i % 3 === 1 ? 0.25 : 0.9} roughness={0.15} /></mesh>
        {[-2.15, 2.15].map((x) => <mesh key={x} material={m.dsteel} position={[x, 0, 0.06]}><boxGeometry args={[0.12, 2.8, 0.12]} /></mesh>)}
        <mesh material={m.dsteel} position={[0, 1.36, 0.06]}><boxGeometry args={[4.4, 0.12, 0.12]} /></mesh>
      </group>
    ))}
    <mesh geometry={slab(30, 1.2, 0.18, 0.04)} material={m.dsteel} position={[0, 3.7, 0.65]} rotation={[-Math.PI / 2, 0, 0]} />
  </group>
);
// ── the far building's windows: a grid of real window openings (glass, a stone sill, some lit warm), clear of the board ─────
const FarWindows = () => {
  const objs = useMemo(() => {
    const B = SET.board, cells = [];
    for (let c = -7; c <= 7; c++) for (let r = 0; r < 6; r++) {
      const x = 0.5 + c * 2.4, y = 5.2 + r * 3.0;
      if (Math.abs(x - B.x) < B.w / 2 + 0.9 && Math.abs(y - B.y) < B.h / 2 + 1.1) continue;
      cells.push([x, y, rnd(c * 13 + r * 7 + 3) > 0.72]);
    }
    const mk = (geo, mat, list, dz, dy = 0) => { const m = new THREE.InstancedMesh(geo, mat, list.length); const M4 = new THREE.Matrix4(); list.forEach((p, i) => m.setMatrixAt(i, M4.clone().makeTranslation(p[0], p[1] + dy, SET.farZ + dz))); m.instanceMatrix.needsUpdate = true; return m; };
    const lit = cells.filter((q) => q[2]), dark = cells.filter((q) => !q[2]);
    return [
      mk(new THREE.PlaneGeometry(1.4, 1.9), new THREE.MeshStandardMaterial({ color: "#3A2A18", emissive: "#E9A04A", emissiveIntensity: 0.8, roughness: 0.2 }), lit, 0.012),
      mk(new THREE.PlaneGeometry(1.4, 1.9), new THREE.MeshPhysicalMaterial({ color: "#05090F", roughness: 0.08, clearcoat: 1, envMapIntensity: 0.5 }), dark, 0.012),
      mk(new THREE.BoxGeometry(1.62, 0.12, 0.16), std("#8C877F", 0.8, 0), cells, 0.08, -1.0),
      mk(new THREE.BoxGeometry(0.08, 1.9, 0.05), std("#3A3836", 0.6, 0.3), cells, 0.035),
    ];
  }, []);
  return <>{objs.map((o, i) => <primitive key={i} object={o} />)}</>;
};
// ── the LED board's screen material, per state ───────────────────────────────────────────────────────────────────────
const boardMats = new Map();
const boardMat = (state) => {
  if (!boardMats.has(state)) boardMats.set(state, new THREE.MeshBasicMaterial({ map: boardTex(state), toneMapped: false, fog: false, color: state === "off" ? "#ffffff" : "#ffffff" }));
  return boardMats.get(state);
};

export const DockSet = ({ f, season = "jun", board = "off", dawn = 0 }) => {
  const m = mats();
  const dec = season !== "jun";
  const B = SET.board;
  const ground = dec ? m.asphaltSnow : m.asphaltWet;
  return (
    <group>
      {/* ── ground: the yard and the street (asphalt; ≈ 3 m a tile), the kerb, the sidewalk ── */}
      <mesh geometry={uvPlane(30, 30, 3)} material={ground} position={[0.5, 0, 5]} rotation={[-Math.PI / 2, 0, 0]} />
      <mesh geometry={uvPlane(44, 7.2, 3, 0.3, 0.5)} material={dec ? m.asphaltSnow : m.asphaltStreetWet} position={[0.5, 0.003, -13.6]} rotation={[-Math.PI / 2, 0, 0]} />
      {!dec && Array.from({ length: 9 }, (_, i) => <mesh key={"ln" + i} position={[-16 + i * 4.2, 0.008, -13.5]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.2, 0.12]} /><meshStandardMaterial color="#C9B87A" roughness={0.6} transparent opacity={0.75} depthWrite={false} /></mesh>)}
      <mesh geometry={uvBox(44, 0.15, 0.3, 1.5)} material={m.concrete} position={[0.5, 0.075, -17.15]} />
      <mesh geometry={uvBox(44, 0.14, 1.3, 1.5)} material={dec ? m.snow : m.concrete} position={[0.5, 0.07, -17.95]} />
      {/* ── the dock platform: concrete, its steel nosing with the worn yellow paint, the yellow band, rubber bumpers ── */}
      <mesh geometry={uvBox(1.5, 1.2, 20, 2)} material={m.concrete} position={[(SET.wallX + SET.dockX) / 2, 0.6, 0.0]} />
      <mesh geometry={uvBox(0.09, 0.09, 20, 1)} material={m.steel} position={[SET.dockX - 0.04, 1.165, 0]} />
      <mesh material={m.yellow} geometry={uvPlane(20, 0.09, 1.5)} position={[SET.dockX + 0.012, 1.165, 0]} rotation={[0, Math.PI / 2, 0]} />
      <mesh material={m.yellow} geometry={uvPlane(0.2, 20, 1.5)} position={[SET.dockX - 0.2, 1.2055, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2 * 0]} />
      {[-7.5, -3.0, 1.5, 6.0].map((z) => <group key={z} position={[SET.dockX + 0.06, 0.78, z]}><mesh geometry={slab(0.12, 0.5, 0.26, 0.02)} material={m.rubber} />{[-0.17, 0.17].map((dy) => <mesh key={dy} material={m.steel} position={[0.061, dy, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.018, 0.018, 0.01, 12]} /></mesh>)}</group>)}
      {dec && <mesh geometry={slab(1.15, 20, 0.06, 0.025)} material={m.snow} position={[SET.wallX + 0.6, 1.215, 0]} rotation={[-Math.PI / 2, 0, 0]} />}
      {dec && <mesh geometry={slab(0.5, 20, 0.12, 0.05)} material={m.snow} position={[SET.dockX + 0.2, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} />}
      {dec && <mesh geometry={slab(0.6, 22, 0.14, 0.06)} material={m.snow} position={[SET.rightX - 0.25, 0.02, 1]} rotation={[-Math.PI / 2, 0, 0]} />}
      {/* ── the bank's wall: brick, a roller shutter at dock level, a steel door, lamps, a camera, a downpipe ── */}
      <mesh geometry={uvBox(0.5, 12, 24, 1.1)} material={m.brick} position={[SET.wallX - 0.25, 6, 1]} />
      <group position={[SET.wallX, 0, -5.5]}>
        {/* the shutter curtain (4 m × 3.4 m), its bottom bar and handle, the guide channels, the hood */}
        <mesh geometry={uvPlane(4.0, 3.35, 1.5)} material={m.shutter} position={[0.035, 1.2 + 3.35 / 2 + 0.005, 0]} rotation={[0, Math.PI / 2, 0]} />
        <mesh geometry={uvBox(0.07, 0.07, 4.0, 1)} material={m.dsteel} position={[0.06, 1.25, 0]} />
        {[-0.6, 0.6].map((z) => <mesh key={z} material={m.steel} position={[0.11, 1.45, z]}><boxGeometry args={[0.04, 0.05, 0.16]} /></mesh>)}
        {[-1, 1].map((s) => <mesh key={s} geometry={uvBox(0.12, 3.5, 0.1, 1)} material={m.dsteel} position={[0.06, 1.2 + 1.75, s * 2.05]} />)}
        <mesh geometry={slab(0.45, 0.5, 4.4, 0.03)} material={m.dsteel} position={[0.22, 4.85, 0]} />
        {dec && <mesh geometry={slab(0.42, 4.3, 0.05, 0.02)} material={m.snow} position={[0.22, 5.115, 0]} rotation={[-Math.PI / 2, 0, 0]} />}
      </group>
      <group position={[SET.wallX, 1.2, 4.0]}>
        <mesh geometry={slab(1.0, 2.15, 0.06, 0.01)} material={m.doorPaint} position={[0.03, 1.075, 0]} rotation={[0, Math.PI / 2, 0]} />
        <mesh material={m.dsteel} position={[0.02, 1.1, 0]}><boxGeometry args={[0.04, 2.25, 1.12]} /></mesh>
        <mesh material={m.steel} position={[0.08, 1.05, 0.38]}><boxGeometry args={[0.05, 0.04, 0.16]} /></mesh>
        <mesh material={m.glass} position={[0.065, 1.6, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[0.2, 0.42]} /></mesh>
      </group>
      <CageLamp p={[SET.wallX + 0.03, 5.35, -5.5]} m={m} I={16} />
      <CageLamp p={[SET.wallX + 0.03, 4.2, 1.2]} m={m} I={10} />
      <CageLamp p={[SET.wallX + 0.03, 4.2, 8.5]} m={m} I={10} />
      {/* security camera on its bracket, looking at the dock */}
      <group position={[SET.wallX + 0.05, 5.9, -2.2]}>
        <mesh material={m.dsteel} position={[0.12, 0, 0]}><boxGeometry args={[0.24, 0.04, 0.04]} /></mesh>
        <mesh geometry={slab(0.14, 0.12, 0.34, 0.03)} material={m.steel} position={[0.3, -0.06, 0.08]} rotation={[0.25, 0.5, 0]} />
      </group>
      {/* downpipe */}
      <mesh material={m.dsteel} position={[SET.wallX + 0.09, 5.5, -9.2]}><cylinderGeometry args={[0.055, 0.055, 11, 24]} /></mesh>
      {[1, 4, 7, 10].map((y) => <mesh key={y} material={m.dsteel} position={[SET.wallX + 0.05, y, -9.2]}><boxGeometry args={[0.1, 0.05, 0.16]} /></mesh>)}
      {/* ── the neighbouring building on the right ── */}
      <mesh geometry={uvBox(0.5, 13, 26, 1.1)} material={m.brickDark} position={[SET.rightX + 0.25, 6.5, 2]} />
      <group position={[SET.rightX - 0.02, 3.6, -3.0]}>
        <mesh geometry={slab(0.3, 0.22, 0.16, 0.02)} material={m.dsteel} position={[-0.08, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
        <mesh position={[-0.165, -0.02, 0]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[0.22, 0.12]} /><meshStandardMaterial color="#FFE7C4" emissive="#FFD9A0" emissiveIntensity={2.4} /></mesh>
        <pointLight position={[-0.5, -0.2, 0]} intensity={7} distance={12} decay={2} color="#FFD2A0" />
      </group>
      <mesh material={m.dsteel} position={[SET.rightX - 0.08, 6, 7.0]}><cylinderGeometry args={[0.055, 0.055, 12, 24]} /></mesh>
      {/* ── the drain in the yard ── */}
      <group position={[1.55, 0.006, 2.9]}>
        <mesh material={m.iron} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.56, 0.56]} /></mesh>
        {Array.from({ length: 9 }, (_, i) => <mesh key={i} material={m.dsteel} position={[-0.24 + i * 0.06, 0.008, 0]}><boxGeometry args={[0.025, 0.016, 0.5]} /></mesh>)}
        {[-0.27, 0.27].map((z) => <mesh key={z} material={m.dsteel} position={[0, 0.008, z]}><boxGeometry args={[0.56, 0.016, 0.03]} /></mesh>)}
      </group>
      {/* ── the street lamps ── */}
      <StreetLamp x={-6.5} z={-10.4} m={m} dir={-1} I={18} />
      <StreetLamp x={8.5} z={-17.4} m={m} dir={1} I={12} />
      {/* ── across the street: the stone office building, its LED quote board ── */}
      <mesh geometry={uvBox(48, 24, 3, 9)} material={m.stone} position={[0.5, 11, SET.farZ - 1.5]} />
      <ShopFront m={m} />
      <FarWindows />
      <group position={[B.x, B.y, SET.farZ]}>
        <mesh geometry={slab(B.w + 0.36, B.h + 0.36, 0.3, 0.03)} material={m.black} position={[0, 0, 0.17]} />
        <mesh material={boardMat(board)} position={[0, 0, 0.325]}><planeGeometry args={[B.w, B.h]} /></mesh>
        {[-1.6, 1.6].map((x) => <mesh key={x} material={m.dsteel} position={[x, B.h / 2 + 0.35, 0.12]}><boxGeometry args={[0.1, 0.5, 0.24]} /></mesh>)}
        {dec && <mesh geometry={slab(B.w + 0.3, 0.26, 0.06, 0.025)} material={m.snow} position={[0, B.h / 2 + 0.2, 0.18]} rotation={[-Math.PI / 2, 0, 0]} />}
      </group>
      {/* ── wet June: puddles and the lamps' reflections in them ── */}
      {!dec && <Puddles />}
      {!dec && (
        <>
          <Streak x={-1.02} z={2.2} len={2.6} w={0.18} color="#FF3020" o={0.55} />
          <Streak x={1.02} z={2.4} len={2.6} w={0.18} color="#FF3020" o={0.55} />
          <Streak x={0.95} z={6.0} len={3.2} w={0.35} color="#FFB060" o={0.3} />
          <Streak x={-0.8} z={4.6} len={2.4} w={0.4} color="#FFB060" o={0.22} />
        </>
      )}
      {dec && <SnowFall f={f} />}
    </group>
  );
};
