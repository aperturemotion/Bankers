// @ts-nocheck
// ★ V46 builder T — STAND-IN for the SHARED vault door (builder V's spine), same footprint: a round door ≈ 6 m across in a riveted
//   dark-blue steel vault front, hinged on the LEFT, standing open toward the gallery. To be swapped for V's component (/dev/shm/m46/SHARED)
//   when it is published. Local frame: the vault front's face at z 0 (the gallery +z, the vault −z), the door's axis on x 0, floor y 0.
//   Inside: a warm-lit steel vault with stacks of banded $100 bricks on steel pallets.
import React, { useMemo } from "react";
import * as THREE from "three";
import { tpbr } from "./t47_pbr";
import { stackMesh, BUN } from "./t47_money";
import { canvasTex, rnd } from "./kit";
import { BODY } from "./fonts3d";

export const VDOOR = { cy: 2.95, r: 3.15, door: 3.05, hinge: [-3.62, 0.62], open: (100 * Math.PI) / 180, wall: 1.2, W: 7.0, H: 9.0 };
let MM = null;
const mats = () => {
  if (MM) return MM;
  const navy = tpbr("blue_metal_plate", [3, 3], { color: "#5C79A8", rough: 0.55, metal: 0.55, ns: 0.8 });
  const steel = tpbr("Metal009", [2, 2], { color: "#AEB6C2", rough: 0.32, metal: 0.95, ns: 0.5, env: 1.0 });
  const steelDark = tpbr("Metal009", [2, 2], { color: "#56606E", rough: 0.42, metal: 0.9, ns: 0.5 });
  const doorPaint = tpbr("blue_metal_plate", [1.5, 1.5], { color: "#3E5A8C", rough: 0.42, metal: 0.6, ns: 0.6, env: 0.8 });
  const brass = tpbr("Metal009", [1, 1], { color: "#D8A955", rough: 0.3, metal: 1, ns: 0.4, env: 1.1 });
  const floor = tpbr("DiamondPlate008A", [6, 6], { color: "#8A96A8", rough: 0.6, metal: 0.7 });
  const lining = steelDark.clone(); lining.side = THREE.BackSide;
  MM = { navy, steel, steelDark, doorPaint, brass, floor, lining };
  return MM;
};
/** the vault front: a wall with the round bore, its brushed collar with bolt heads, the bore lining */
const Front = () => {
  const M = mats();
  const g = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-VDOOR.W, 0); s.lineTo(VDOOR.W, 0); s.lineTo(VDOOR.W, VDOOR.H); s.lineTo(-VDOOR.W, VDOOR.H); s.lineTo(-VDOOR.W, 0);
    const hole = new THREE.Path(); hole.absarc(0, VDOOR.cy, VDOOR.r, 0, Math.PI * 2, true); s.holes.push(hole);
    const wall = new THREE.ExtrudeGeometry(s, { depth: VDOOR.wall, bevelEnabled: false, curveSegments: 128 });
    wall.translate(0, 0, -VDOOR.wall);
    const uv = wall.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2.0, uv.getY(i) / 2.0);
    const collar = new THREE.RingGeometry(VDOOR.r, VDOOR.r + 0.55, 160, 1);
    const lining = new THREE.CylinderGeometry(VDOOR.r - 0.002, VDOOR.r - 0.002, VDOOR.wall, 160, 1, true);
    const bolt = new THREE.CylinderGeometry(0.045, 0.045, 0.03, 24);
    return { wall, collar, lining, bolt };
  }, []);
  const bolts = [];
  for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, r = VDOOR.r + 0.33; bolts.push(<mesh key={i} geometry={g.bolt} material={M.steel} position={[r * Math.cos(a), VDOOR.cy + r * Math.sin(a), 0.026]} rotation-x={Math.PI / 2} />); }
  return (
    <group>
      <mesh geometry={g.wall} material={M.navy} />
      <mesh geometry={g.collar} material={M.steel} position={[0, VDOOR.cy, 0.01]} />
      {bolts}
      <mesh geometry={g.lining} material={M.lining} position={[0, VDOOR.cy, -VDOOR.wall / 2]} rotation-x={Math.PI / 2}>
      </mesh>
    </group>
  );
};
/** the door, open: a 0.45 m slab (front) + a 0.55 m plug with 24 bolts, the wheel on its face; its back (bolt-work) faces the gallery */
const Door = () => {
  const M = mats();
  const g = useMemo(() => ({
    slab: new THREE.CylinderGeometry(VDOOR.door, VDOOR.door, 0.45, 160, 1),
    plug: new THREE.CylinderGeometry(VDOOR.r - 0.12, VDOOR.r - 0.12, 0.55, 160, 1),
    plate: new THREE.CylinderGeometry(1.9, 1.9, 0.04, 128, 1),
    bolt: new THREE.CylinderGeometry(0.11, 0.11, 0.42, 32),
    bar: new THREE.BoxGeometry(1.0, 0.07, 0.05),
    hub: new THREE.CylinderGeometry(0.35, 0.35, 0.12, 64),
    hingeCol: new THREE.CylinderGeometry(0.28, 0.28, 6.2, 64),
    arm: new THREE.BoxGeometry(0.5, 0.5, 0.9),
  }), []);
  // door-local: the axis along z, the front face at z +0.45 (toward the gallery when closed), the plug behind it
  const inner = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, r = VDOOR.r - 0.12 + 0.15;
    inner.push(<mesh key={"b" + i} geometry={g.bolt} material={M.steel} position={[r * Math.cos(a), r * Math.sin(a), -0.27]} rotation-z={a - Math.PI / 2} />);
    const rb = 1.4;
    inner.push(<mesh key={"l" + i} geometry={g.bar} material={M.steelDark} position={[(rb + 0.5) * Math.cos(a), (rb + 0.5) * Math.sin(a), -0.575]} rotation-z={a} />);
  }
  const [hx, hz] = VDOOR.hinge;
  return (
    <group position={[hx, VDOOR.cy, hz]} rotation-y={-VDOOR.open}>
      <mesh geometry={g.hingeCol} material={M.steel} position={[0, 0, 0]} />
      <mesh geometry={g.arm} material={M.steelDark} position={[0.45, 1.8, -0.1]} />
      <mesh geometry={g.arm} material={M.steelDark} position={[0.45, -1.8, -0.1]} />
      <group position={[-hx, 0, -hz]}>
        <group position={[0, 0, 0.3]}>
          <mesh geometry={g.slab} material={M.doorPaint} rotation-x={Math.PI / 2} position={[0, 0, 0.0]} />
          <mesh geometry={g.plug} material={M.steel} rotation-x={Math.PI / 2} position={[0, 0, -0.5]} />
          <mesh geometry={g.plate} material={M.steelDark} rotation-x={Math.PI / 2} position={[0, 0, -0.795]} />
          <mesh geometry={g.hub} material={M.brass} rotation-x={Math.PI / 2} position={[0, 0, -0.86]} />
          <group position={[0, 0, 0]}>{inner}</group>
        </group>
      </group>
    </group>
  );
};
/** the warm vault inside: steel floor, walls, a ceiling, stacks of banded bricks on steel pallets both sides of an aisle */
const Inside = () => {
  const M = mats();
  const g = useMemo(() => ({ pal: new THREE.BoxGeometry(1.3, 0.12, 1.1), floor: new THREE.PlaneGeometry(14, 12), wall: new THREE.PlaneGeometry(12, 7) }), []);
  const stacks = [];
  const sm = stackMesh(8, 16, 60, 9);
  [-1, 1].forEach((side) => [0, 1, 2, 3].forEach((k) => {
    const x = side * 2.6, z = -2.6 - k * 1.5;
    stacks.push(<group key={side + "_" + k} position={[x, 0, z]}>
      <mesh geometry={g.pal} material={M.steelDark} position={[0, 0.06, 0]} />
      <primitive object={k === 0 && side === -1 ? sm : sm.clone()} position={[0, 0.121, 0]} rotation-y={Math.PI / 2} />
    </group>);
  }));
  return (
    <group>
      <mesh geometry={g.floor} material={M.floor} rotation-x={-Math.PI / 2} position={[0, -0.001, -7.2]} />
      <mesh geometry={g.wall} material={M.steelDark} position={[0, 3.5, -10]} />
      <mesh geometry={g.wall} material={M.steelDark} position={[-4.2, 3.5, -6]} rotation-y={Math.PI / 2} />
      <mesh geometry={g.wall} material={M.steelDark} position={[4.2, 3.5, -6]} rotation-y={-Math.PI / 2} />
      {stacks}
      <pointLight position={[0, 4.6, -4.2]} color="#FFC88A" intensity={14} distance={12} decay={2} />
    </group>
  );
};
export const VaultDoor = () => (
  <group>
    <Front />
    <Door />
    <Inside />
  </group>
);
