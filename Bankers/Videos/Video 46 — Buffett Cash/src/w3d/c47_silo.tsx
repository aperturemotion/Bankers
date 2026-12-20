// @ts-nocheck
// ★ V46 builder C — THE CASH SILO (the film's ONE fill). A tall dark-blue painted-steel silo (r 1.5 m, 9 m wall) on a concrete plinth:
//   welded courses with stiffening rings, a flat riveted front spine carrying a SIGHT GLASS strip (0.76 × 7.6 m) and an engraved brass
//   scale; a shallow roof with a hand-rail ring and a receiving hopper fed by the return incline. Through the glass: bricks POURING in
//   (each falls from behind the steel above the glass under gravity, tumbling a little, and lands on its course), so the level rises
//   course by course. A brass sign on brackets at the top: $15B A YEAR (engraved, on "$15 billion") and BEFORE TAX (on "before tax.").
//   Local frame: the silo's axis at x 0, z 0; the glass faces +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd, clamp01, ease, Glow, canvasTex } from "./kit";
import { bevelBox } from "./mx";
import { cpbr } from "./c47_pbr";
import { BRK, scaleTex, plateText } from "./c47_tex";
import { brickGeo } from "./c47_conv";
import { brickMats } from "./c47_tex";
import { FIGURE } from "./fonts3d";

export const SL = { r: 1.5, h: 9.0, g0: 0.75, g1: 8.4, gw: 0.76, zf: 1.52, floor: 0.62, plateY: 9.15 };
const HALF = Math.asin((SL.gw / 2 + 0.04) / SL.r);   // the shell's opening half-angle behind the spine
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    shell: cpbr("blue_metal_plate", [3, 3], { color: "#3F5F93", metal: 0.45, rough: 0.75, env: 0.6 }),
    ring: cpbr("blue_metal_plate", [3, 0.2], { color: "#2E4A78", metal: 0.5, rough: 0.7, env: 0.6 }),
    spine: cpbr("DiamondPlate008A", [0.4, 2], { color: "#3A5684", metal: 0.6, rough: 0.6, env: 0.6 }),
    frame: cpbr("Metal009", [0.3, 2], { color: "#B9C3CF", metal: 0.9, rough: 0.45, env: 0.9 }),
    brass: cpbr("Metal009", [1, 0.5], { color: "#C9A25A", metal: 0.95, rough: 0.38, env: 1.0 }),
    concrete: cpbr("concrete_floor_worn_001", [1.5, 0.4], { color: "#9AA3AE", rough: 1, env: 0.4 }),
    inner: new THREE.MeshStandardMaterial({ color: "#0B1322", roughness: 0.95, side: THREE.DoubleSide }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#DDEBFA", transparent: true, opacity: 0.12, roughness: 0.06, metalness: 0, envMapIntensity: 1.2, depthWrite: false }),
    rail: cpbr("Metal009", [0.5, 0.5], { color: "#E0B84C", metal: 0.4, rough: 0.55, env: 0.6 }),   // safety-yellow hand rail
  };
  M.glass.userData = {};
  return M;
};

// ── the pour: course k (bottom y0 + k·ch) holds 2 rows × 3 bricks; it is complete at frame LAND[k] ─────────────────────────────────
const CH = BRK.h + 0.002, NC = Math.floor((SL.g1 - 0.05 - SL.floor) / CH);
const SLOTS = [];
for (let k = 0; k < NC; k++) for (let row = 0; row < 1; row++) for (let j = 0; j < 3; j++) {
  const id = k * 3 + j, odd = k % 2;
  const x = (j - 1) * 0.31 + (odd ? 0.06 : -0.06) + (rnd(id * 3.1) - 0.5) * 0.04;
  const z = 1.30 + (rnd(id * 5.7) - 0.5) * 0.02;
  SLOTS.push({ k, id, x, z, y: SL.floor + k * CH + BRK.h / 2, yaw: (rnd(id * 7.3) - 0.5) * 0.45 + (rnd(id * 2.9) < 0.12 ? Math.PI / 2 : 0), tumble: (rnd(id * 9.1) - 0.5) * 2.2 });
}
let PM = null;
const pileMat = () => (PM ??= new THREE.MeshStandardMaterial({ map: pileTex(), roughness: 0.85, color: "#BFC6C0" }));
// the pile's face: brick ends and long sides in courses, seen through the gaps of the front row
const pileTex = () => { const t = canvasTex("c47_pile", 512, 512, (c, w, h) => {
  c.fillStyle = "#3A443F"; c.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let i = -1; i < 6; i++) {
    const x = i * 100 + (r % 2) * 50 + rnd(r * 13 + i) * 20, y = r * 64;
    c.fillStyle = rnd(r * 7 + i) < 0.5 ? "#D9DED2" : "#C9CFC2"; c.fillRect(x + 3, y + 3, 92 + rnd(i + r) * 20, 58);
    c.fillStyle = "rgba(40,50,45,0.5)"; for (let k = 1; k < 10; k++) c.fillRect(x + 3, y + 3 + k * 5.8, 92, 1);
  }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.25, 1); return t; };
// a quarter-turn brick takes 0.132 of x instead of 0.312: fine in any slot (it only leaves a gap)
const G = 0.0109, YTOP = SL.g1 + 0.45;            // gravity in m/f², the drop's start (hidden behind the steel above the glass)
/** the fill curve: frame → the share of courses landed (0 → 1) */
export const fillShare = (f, F0, F1) => ease(f, F0, F1);
export const SiloFill = ({ f, F0, F1 }) => {
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(brickGeo(), brickMats(), SLOTS.length);
    m.frustumCulled = false;
    const col = new THREE.Color();
    SLOTS.forEach((s, i) => { col.setRGB(1, 1, 1).multiplyScalar(0.86 + 0.14 * rnd(s.id + 400)); m.setColorAt(i, col); });
    m.instanceColor.needsUpdate = true;
    return m;
  }, []);
  // land frames: course k lands when the curve passes (k + 1)/NC, each brick ±2 f
  const landOf = useMemo(() => {
    const out = new Array(NC).fill(F1 + 1000);
    let k = 0;
    for (let g = F0 - 2; g <= F1 + 2 && k < NC; g += 0.25) { while (k < NC && fillShare(g, F0, F1) >= (k + 1) / NC) { out[k] = g; k++; } }
    return out;
  }, [F0, F1]);
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  let n = 0;
  for (const s of SLOTS) {
    const land = landOf[s.k] + (rnd(s.id * 4.4) - 0.5) * 4;
    const T = Math.sqrt((2 * (YTOP - s.y)) / G), t0 = land - T;
    if (f < t0) { mesh.setMatrixAt(n++, zero.clone()); continue; }
    const tt = Math.min(f - t0, T), y = Math.max(s.y, YTOP - 0.5 * G * tt * tt);
    const rem = clamp01((T - tt) / T);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(s.tumble * rem, s.yaw + 0.6 * s.tumble * rem, 0.4 * s.tumble * rem));
    mesh.setMatrixAt(n++, new THREE.Matrix4().compose(new THREE.Vector3(s.x, y, s.z), q, new THREE.Vector3(1, 1, 1)));
  }
  mesh.count = n; mesh.instanceMatrix.needsUpdate = true;
  // the pile behind the front row: a brick-faced block whose top follows the landed courses (a continuous rise, never a pop)
  const lvl = SL.floor + Math.max(0.002, NC * CH * fillShare(f - 1, F0, F1));
  pileMat().map.repeat.set(1.25, (lvl - SL.floor) / 0.89);
  return (
    <group>
      <primitive object={mesh} />
      <mesh material={pileMat()} position={[0, SL.floor + (lvl - SL.floor) / 2, 0.55]} scale={[1, lvl - SL.floor, 1]} userData={{ noShadow: true }}><boxGeometry args={[2.0, 1, 1.0]} /></mesh>
    </group>
  );
};

// the brass sign's two engraved lines, each fading in over 6 f on its word
export const SIGN = { w: 2.5, h: 1.18, y: SL.plateY, z: SL.zf + 0.22 };
const SignLines = ({ a1, a2 }) => {
  const t1 = useMemo(() => plateText("15b", "$15B A YEAR", 2048, 520, 380, FIGURE, 10, true), []);
  const t2 = useMemo(() => plateText("btax", "BEFORE TAX", 2048, 300, 260, FIGURE, 16, true), []);
  return (
    <group>
      <mesh position={[0, 0.17, 0.021]} renderOrder={6}><planeGeometry args={[2.3, 2.3 * 520 / 2048]} /><meshStandardMaterial map={t1} emissiveMap={t1} emissive="#8a6a30" emissiveIntensity={0.55} transparent opacity={a1} roughness={0.4} metalness={0.3} depthWrite={false} /></mesh>
      <mesh position={[0, -0.36, 0.021]} renderOrder={6}><planeGeometry args={[2.3, 2.3 * 300 / 2048]} /><meshStandardMaterial map={t2} emissiveMap={t2} emissive="#8a6a30" emissiveIntensity={0.55} transparent opacity={a2} roughness={0.4} metalness={0.3} depthWrite={false} /></mesh>
    </group>
  );
};

export const Silo = ({ f, F0, F1, a1 = 0, a2 = 0 }) => {
  const K = mats();
  const geo = useMemo(() => {
    const shell = new THREE.CylinderGeometry(SL.r, SL.r, SL.h - 0.3, 128, 1, true, HALF, Math.PI * 2 - 2 * HALF);
    const inner = new THREE.CylinderGeometry(SL.r - 0.03, SL.r - 0.03, SL.h - 0.3, 96, 1, true, HALF, Math.PI * 2 - 2 * HALF);
    const roof = new THREE.CylinderGeometry(0.35, SL.r + 0.06, 0.55, 128, 1, false);
    const ring = new THREE.TorusGeometry(SL.r + 0.02, 0.045, 12, 128); ring.rotateX(Math.PI / 2);
    return { shell, inner, roof, ring };
  }, []);
  const scale = useMemo(() => scaleTex(SL.g1 - SL.g0), []);
  const zs = SL.zf;
  return (
    <group>
      {/* the concrete plinth */}
      <mesh material={K.concrete} position={[0, 0.15, 0]}><cylinderGeometry args={[SL.r + 0.35, SL.r + 0.42, 0.3, 96]} /></mesh>
      {/* the shell (open behind the spine), its dark inside, the stiffening rings, the roof */}
      <mesh geometry={geo.shell} material={K.shell} position={[0, 0.3 + (SL.h - 0.3) / 2, 0]} />
      <mesh geometry={geo.inner} material={K.inner} position={[0, 0.3 + (SL.h - 0.3) / 2, 0]} userData={{ noShadow: true }} />
      <mesh material={K.inner} position={[0, SL.floor - 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[SL.r - 0.04, 64]} /></mesh>
      {[1.6, 3.1, 4.6, 6.1, 7.6].map((y) => <mesh key={y} geometry={geo.ring} material={K.ring} position={[0, y, 0]} />)}
      <mesh geometry={geo.roof} material={K.shell} position={[0, SL.h + 0.275, 0]} />
      {/* the roof's hand-rail ring: posts and a top rail */}
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; if (Math.abs(a - 1.5 * Math.PI) < 0.75) return null; return <mesh key={i} material={K.rail} position={[Math.sin(a) * (SL.r - 0.05), SL.h + 0.45, Math.cos(a) * (SL.r - 0.05)]}><cylinderGeometry args={[0.02, 0.02, 0.9, 12]} /></mesh>; })}
      <group rotation={[0, Math.PI - 0.7, 0]}><mesh material={K.rail} position={[0, SL.h + 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[SL.r - 0.05, 0.025, 10, 128, Math.PI * 2 - 1.4]} /></mesh></group>
      {/* the receiving hopper on the roof (under the incline's head drum) */}
      <group position={[-1.0, SL.h + 0.2, 0]}>
        <mesh material={K.spine} position={[0, 0.25, 0]}><cylinderGeometry args={[0.62, 0.38, 0.6, 4, 1, true, Math.PI / 4]} /></mesh>
        <mesh material={K.inner} position={[0, 0.25, 0]}><cylinderGeometry args={[0.6, 0.36, 0.58, 4, 1, true, Math.PI / 4]} /></mesh>
        <mesh material={K.frame} position={[0, 0.56, 0]} rotation={[0, Math.PI / 4, 0]}><torusGeometry args={[0.62 * Math.SQRT2 * 0.71, 0.02, 6, 4]} /></mesh>
      </group>
      {/* the front spine: two riveted chequer-plate stiles, a head and a sill, the glass between */}
      {[-1, 1].map((k) => <mesh key={k} material={K.spine} position={[k * (SL.gw / 2 + 0.17), (SL.g0 + SL.g1) / 2, zs - 0.11]} geometry={bevelBox(0.34, SL.g1 - SL.g0 + 0.5, 0.22, 0.012, 2)} />)}
      <mesh material={K.spine} position={[0, SL.g1 + 0.2, zs - 0.11]} geometry={bevelBox(SL.gw + 0.02, 0.4, 0.22, 0.012, 2)} />
      <mesh material={K.spine} position={[0, SL.g0 - 0.2, zs - 0.11]} geometry={bevelBox(SL.gw + 0.02, 0.4, 0.22, 0.012, 2)} />
      {/* the glass's steel bead frame (proud of the stiles) */}
      {[-1, 1].map((k) => <mesh key={"b" + k} material={K.frame} position={[k * (SL.gw / 2 + 0.02), (SL.g0 + SL.g1) / 2, zs + 0.012]} geometry={bevelBox(0.05, SL.g1 - SL.g0 + 0.08, 0.03, 0.008, 2)} />)}
      {[SL.g0 - 0.02, SL.g1 + 0.02].map((y) => <mesh key={"h" + y} material={K.frame} position={[0, y, zs + 0.012]} geometry={bevelBox(SL.gw + 0.09, 0.05, 0.03, 0.008, 2)} />)}
      {/* rivets down the stiles */}
      {[-1, 1].flatMap((k) => Array.from({ length: 30 }, (_, i) => <mesh key={k + "_" + i} material={K.frame} position={[k * (SL.gw / 2 + 0.29), SL.g0 - 0.1 + i * ((SL.g1 - SL.g0 + 0.2) / 29), zs + 0.006]} rotation={[Math.PI / 2, 0, 0]}><sphereGeometry args={[0.016, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>))}
      {/* the engraved brass scale on the left stile */}
      <mesh position={[-(SL.gw / 2 + 0.12), (SL.g0 + SL.g1) / 2, zs + 0.006]}><planeGeometry args={[0.13, SL.g1 - SL.g0]} /><meshStandardMaterial map={scale} metalness={0.85} roughness={0.4} envMapIntensity={1} /></mesh>
      {/* the glass */}
      <mesh material={K.glass} position={[0, (SL.g0 + SL.g1) / 2, zs - 0.01]} renderOrder={3} userData={{ noShadow: true }}><planeGeometry args={[SL.gw, SL.g1 - SL.g0 + 0.04]} /></mesh>
      {/* the pour behind it, and an inspection lamp inside under the head (lights the bricks through the glass) */}
      <SiloFill f={f} F0={F0} F1={F1} />
      <pointLight position={[0, SL.g1 - 0.1, 1.0]} color="#FFE2B0" intensity={5} distance={9} decay={1.4} />
      <pointLight position={[0, SL.g0 + 2.2, 1.0]} color="#FFE2B0" intensity={3} distance={6} decay={1.4} />
      {/* the brass sign on two brackets at the top */}
      <group position={[0, SIGN.y, SIGN.z]}>
        {[-0.8, 0.8].map((x) => <mesh key={x} material={K.frame} position={[x, -0.25, -0.27]} geometry={bevelBox(0.08, 0.5, 0.54, 0.01, 2)} />)}
        <mesh material={K.frame} geometry={bevelBox(SIGN.w + 0.08, SIGN.h + 0.08, 0.03, 0.01, 2)} position={[0, 0, -0.012]} />
        <mesh material={K.brass} geometry={bevelBox(SIGN.w, SIGN.h, 0.03, 0.008, 2)} position={[0, 0, 0.004]} />
        {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([i, j]) => <mesh key={i + "" + j} material={K.frame} position={[i * (SIGN.w / 2 - 0.07), j * (SIGN.h / 2 - 0.07), 0.021]} rotation={[Math.PI / 2, 0, 0]}><sphereGeometry args={[0.022, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>)}
        <SignLines a1={a1} a2={a2} />
      </group>
    </group>
  );
};
