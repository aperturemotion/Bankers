// @ts-nocheck
// ★ V41 rev 1 (builder C) — THE EXECUTIVE BOARDROOM CHAIR (Timur, 2026-12-02: "make the chairs look a lot more realistic and a bit more
//   luxury … right now it's just blue chairs … provide them with some texture, chair texture"). A high-back executive chair in deep navy
//   hide: a channel-stitched seat cushion (five channels, each seam a sunk crease with twin rows of stitching: colour map + bump map) with
//   piping round its crown; a moulded back shell carrying a channel-stitched back cushion (six horizontal channels) and a rolled head
//   cushion; padded leather armrests on polished walnut arm sweeps with brass ferrules; a polished five-star base on twin-wheel
//   casters, a chrome column with a black bellows shroud and the seat mechanism. Local: floor y 0, the seat faces +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { chairFaceTex, chairFaceBump, hideTex, hideBump } from "./c_tex41";
import { rbox, tubeGeo, rrectPts, latheGeo } from "./c_geo41";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const hideMat = (map, bump, k = 1) => new THREE.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 1.2 * k, color: "#BCC8E0", roughness: 0.46, sheen: 0.3, sheenColor: new THREE.Color("#6B88C0"), clearcoat: 0.3, clearcoatRoughness: 0.42, envMapIntensity: 0.45 });
const useChair = () => useMemo(() => {
  const hide = hideMat(hideTex(), hideBump(), 0.5);
  const seatTop = hideMat(chairFaceTex(5, "v"), chairFaceBump(5, "v"));
  const backFace = hideMat(chairFaceTex(6, "h"), chairFaceBump(6, "h"));
  // the five-star base: tapered, slightly arched spokes (one merged mesh) and the hub
  const spoke = () => {
    const g = rbox(0.31, 0.034, 0.05, 0.014, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.155, t = x / 0.31; p.setZ(i, p.getZ(i) * (1 - 0.35 * t)); p.setY(i, p.getY(i) * (1 - 0.3 * t) + 0.035 * Math.sin(Math.PI * Math.min(1, t * 1.1)) - 0.02 * t); p.setX(i, x); }
    g.computeVertexNormals(); return g;
  };
  const star = mergeGeometries(Array.from({ length: 5 }, (_, i) => { const g = spoke(); g.rotateY((i / 5) * Math.PI * 2 + Math.PI / 2); g.translate(0, 0.085, 0); return g; }));
  const hub = latheGeo([[0, 0.06], [0.05, 0.062], [0.058, 0.085], [0.05, 0.11], [0.035, 0.118], [0, 0.119]], 40);
  const bellows = mergeGeometries(Array.from({ length: 7 }, (_, i) => { const g = new THREE.TorusGeometry(0.03, 0.006, 8, 28); g.rotateX(Math.PI / 2); g.translate(0, 0.14 + i * 0.016, 0); return g; }));
  const caster = mergeGeometries([
    (() => { const g = latheGeo([[0, 0], [0.014, 0.004], [0.016, 0.016], [0.006, 0.03], [0, 0.031]], 20); g.translate(0, 0.03, 0); return g; })(),
  ]);
  const wheel = (() => { const g = new THREE.CylinderGeometry(0.026, 0.026, 0.014, 28); g.rotateZ(Math.PI / 2); return g; })();
  // piping round a cushion's crown (a closed rounded-rect loop)
  const pipe = (w, h, r, z) => tubeGeo(rrectPts(w, h, r, z, 6), 0.0055, 120, 8, true);
  return {
    hide, seatTop, backFace,
    chrome: new THREE.MeshStandardMaterial({ color: "#DDE4EE", roughness: 0.12, metalness: 1.0, envMapIntensity: 1.2 }),
    black: new THREE.MeshStandardMaterial({ color: "#14171C", roughness: 0.5, metalness: 0.3 }),
    rubber: new THREE.MeshStandardMaterial({ color: "#101216", roughness: 0.8 }),
    brass: new THREE.MeshStandardMaterial({ color: "#E2C47E", roughness: 0.22, metalness: 1.0, envMapIntensity: 1.2 }),
    star, hub, bellows, caster, wheel,
    seat: rbox(0.54, 0.11, 0.54, 0.045, 5),
    seatPipe: (() => { const g = pipe(0.45, 0.45, 0.03, 0); g.rotateX(-Math.PI / 2); return g; })(),
    shell: rbox(0.58, 0.9, 0.08, 0.04, 5),
    backCush: rbox(0.5, 0.66, 0.065, 0.03, 5),
    backPipe: pipe(0.44, 0.6, 0.02, 0),
    head: rbox(0.5, 0.14, 0.085, 0.05, 5),
    pan: rbox(0.42, 0.05, 0.42, 0.01, 2),
    armPad: rbox(0.085, 0.05, 0.42, 0.024, 4),
    armSweep: rbox(0.06, 0.024, 0.46, 0.011, 3),
    armPost: rbox(0.05, 0.2, 0.05, 0.014, 3),
    ferrule: new THREE.CylinderGeometry(0.024, 0.024, 0.012, 24),
  };
}, []);

export const ExecChair = ({ walnut, x = 0, z = 0, ry = 0 }) => {
  const C = useChair();
  const cushion = [C.hide, C.hide, C.seatTop, C.hide, C.hide, C.hide];
  const backF = [C.hide, C.hide, C.hide, C.hide, C.backFace, C.hide];
  return (
    <group position={[x, 0, z]} rotation-y={ry}>
      {/* the base: five arched spokes, the hub, twin-wheel casters, the column and its bellows, the seat mechanism */}
      <mesh geometry={C.star} material={C.chrome} />
      <mesh geometry={C.hub} material={C.chrome} />
      {Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * Math.PI * 2 + Math.PI / 2; const cx = Math.sin(a) * 0.305, cz = Math.cos(a) * 0.305; return (
        <group key={i} position={[cx, 0, cz]} rotation-y={a + 0.6}>
          <mesh geometry={C.caster} material={C.black} />
          {[-0.009, 0.009].map((o, k) => <mesh key={k} geometry={C.wheel} material={C.rubber} position={[o, 0.026, 0.014]} />)}
        </group>
      ); })}
      <mesh position={[0, 0.27, 0]} material={C.chrome}><cylinderGeometry args={[0.022, 0.024, 0.32, 24]} /></mesh>
      <mesh geometry={C.bellows} material={C.black} />
      <mesh geometry={C.pan} material={C.black} position={[0, 0.425, 0]} />
      {/* the seat cushion, channel-stitched, piped round its crown */}
      <mesh geometry={C.seat} material={cushion} position={[0, 0.505, 0.02]} />
      <mesh geometry={C.seatPipe} material={C.hide} position={[0, 0.5604, 0.02]} />
      {/* the back: the shell, the channel-stitched cushion, the head roll — reclined 10° */}
      <group position={[0, 0.52, -0.25]} rotation-x={-0.17}>
        <mesh geometry={C.shell} material={C.hide} position={[0, 0.47, -0.01]} />
        <mesh geometry={C.backCush} material={backF} position={[0, 0.38, 0.055]} />
        <mesh geometry={C.backPipe} material={C.hide} position={[0, 0.38, 0.0875]} />
        <mesh geometry={C.head} material={C.hide} position={[0, 0.8, 0.045]} />
      </group>
      {/* the arms: polished walnut sweeps on posts with brass ferrules, padded leather tops */}
      {[-0.3, 0.3].map((ax, i) => (
        <group key={i} position={[ax, 0, 0.02]}>
          <mesh geometry={C.armPost} material={walnut} position={[0, 0.565, 0.14]} />
          <mesh geometry={C.armPost} material={walnut} position={[0, 0.565, -0.15]} />
          <mesh geometry={C.ferrule} material={C.brass} position={[0, 0.468, 0.14]} />
          <mesh geometry={C.ferrule} material={C.brass} position={[0, 0.468, -0.15]} />
          <mesh geometry={C.armSweep} material={walnut} position={[0, 0.676, -0.005]} />
          <mesh geometry={C.armPad} material={C.hide} position={[0, 0.71, -0.005]} />
        </group>
      ))}
    </group>
  );
};
