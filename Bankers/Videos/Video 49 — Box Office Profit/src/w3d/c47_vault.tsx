// @ts-nocheck
// ★ V46 builder C — THE VAULT, SEEN FROM ITS LOADING BAY (stand-in of V's shared door's footprint until /dev/shm/m46/SHARED lands):
//   a 1.2 m board-formed concrete vault wall with a round opening (clear r 2.62), a brushed-steel frame ring, the steel-lined throat,
//   the 6-m round door standing OPEN on its hinge column (105°: we see its inner face — the 24 locking bolts round the plug, the bolt-work
//   cover plate), and inside: a steel-lined vault room with walls of banded $100 bricks, warm light, the two conveyors' feed hoods.
//   Local frame: the wall's face at z = WALL.z (vault behind, −z), the door's axis at x 0, centre y DOOR.cy.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { bevelBox } from "./mx";
import { cpbr } from "./c47_pbr";
import { WALL, DOOR } from "./c47_path";
import { BRK, brickMats } from "./c47_tex";
import { brickGeo } from "./c47_conv";
import { VaultDoor47 } from "./v47_door";

const T = DOOR.wt;                // wall thickness (V's door: 1.6 m)
const HINGE = { x: 3.3, z: WALL.z + 0.62 };   // hinged on the RIGHT: the leaf stands open inside the conveyors' curve
export const DOOR_OPEN_DEG = 105;
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    wall: cpbr("concrete_block_wall", [0.25, 0.25], { color: "#8C9AAE", rough: 1, env: 0.35 }),
    steel: cpbr("Metal009", [1.2, 1.2], { color: "#C3CCD6", metal: 0.92, rough: 0.42, env: 1.0 }),
    door: cpbr("blue_metal_plate", [1.5, 1.5], { color: "#36578C", metal: 0.55, rough: 0.6, env: 0.8 }),
    dark: cpbr("blue_metal_plate", [2, 2], { color: "#24324A", metal: 0.5, rough: 0.7, env: 0.5 }),
    floor: cpbr("concrete_floor_worn_001", [0.25, 0.25], { color: "#7E8794", rough: 1, env: 0.4 }),
    core: new THREE.MeshStandardMaterial({ color: "#2C332F", roughness: 0.95 }),
  };
  return M;
};
// the wall with its round hole (extruded, so the hole has depth); UVs are in metres
const wallGeo = () => {
  const s = new THREE.Shape(); s.moveTo(-16, 0); s.lineTo(40, 0); s.lineTo(40, 15); s.lineTo(-16, 15); s.closePath();
  const h = new THREE.Path(); h.absarc(0, DOOR.cy, DOOR.open + 0.25, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false, curveSegments: 128 });
  g.translate(0, 0, -T);
  return g;
};
const ringGeo = (r0, r1, d) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 160 }); };

const DoorLeaf = () => {
  const K = mats();
  const G = useMemo(() => ({
    slab: new THREE.CylinderGeometry(DOOR.r, DOOR.r, 0.55, 160).rotateX(Math.PI / 2),
    step: new THREE.CylinderGeometry(DOOR.r - 0.12, DOOR.r, 0.08, 160).rotateX(Math.PI / 2),
    plug: new THREE.CylinderGeometry(DOOR.open - 0.04, DOOR.open - 0.04, 0.62, 160).rotateX(Math.PI / 2),
    bolt: new THREE.CylinderGeometry(0.075, 0.075, 0.34, 32).rotateZ(Math.PI / 2),
    boss: new THREE.CylinderGeometry(0.42, 0.46, 0.12, 96).rotateX(Math.PI / 2),
  }), []);
  return (
    <group>
      {/* the slab (front face at z 0.55), its stepped edge, the plug behind it with the 24 bolts thrown back */}
      <mesh geometry={G.slab} material={K.door} position={[0, 0, 0.275]} />
      <mesh geometry={G.step} material={K.steel} position={[0, 0, 0.59]} />
      <mesh geometry={G.plug} material={K.steel} position={[0, 0, -0.31]} />
      {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; const r = DOOR.open - 0.04 - 0.1; return <mesh key={i} geometry={G.bolt} material={K.steel} position={[Math.cos(a) * r, Math.sin(a) * r, -0.31]} rotation={[0, 0, a]} />; })}
      {/* the inner face: the bolt-work cover plate and the spindle boss */}
      <mesh material={K.dark} position={[0, 0, -0.64]} geometry={bevelBox(2.2, 2.2, 0.05, 0.02, 3)} />
      {[-0.95, 0.95].flatMap((x) => [-0.95, 0.95].map((y) => <mesh key={x + "" + y} material={K.steel} position={[x, y, -0.67]} rotation={[-Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.035, 0.035, 0.02, 24]} /></mesh>))}
      <mesh geometry={G.boss} material={K.steel} position={[0, 0, -0.72]} />
      {/* the bolt bars across the plate */}
      {[-0.55, 0, 0.55].map((y) => <mesh key={y} material={K.steel} position={[0, y, -0.69]} geometry={bevelBox(1.9, 0.12, 0.04, 0.012, 2)} />)}
    </group>
  );
};

// walls of bricks inside the vault (the faces toward the aisle + the top course; a dark core behind)
const Z0 = WALL.z - T - 0.35;
const VaultStacks = () => {
  const K = mats();
  const mesh = useMemo(() => {
    const items = [];
    const blocks = [[-1.6, 1], [1.6, -1]];   // x of the block's aisle face, which way the aisle is (+x / −x)
    for (const [bx, dir] of blocks) {
      for (let iz = 0; iz < 20; iz++) for (let iy = 0; iy < 16; iy++) {
        const z = Z0 - iz * (BRK.w + 0.006) - BRK.w / 2, y = iy * (BRK.h + 0.003) + BRK.h / 2 + 0.002;
        items.push([bx - dir * BRK.d / 2, y, z, Math.PI / 2, iz * 37 + iy]);
        if (iy === 15) for (let ix = 1; ix < 6; ix++) items.push([bx - dir * (BRK.d / 2 + ix * (BRK.d + 0.004)), y, z, Math.PI / 2, iz * 37 + ix * 101]);
      }
    }
    const m = new THREE.InstancedMesh(brickGeo(), brickMats(), items.length);
    const col = new THREE.Color();
    items.forEach(([x, y, z, ry, k], i) => {
      m.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x + (rnd(k) - 0.5) * 0.006, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry + (rnd(k + 3) - 0.5) * 0.02, 0)), new THREE.Vector3(1, 1, 1)));
      col.setRGB(1, 1, 1).multiplyScalar(0.85 + 0.15 * rnd(k + 9)); m.setColorAt(i, col);
    });
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false;
    return m;
  }, []);
  const H = 16 * (BRK.h + 0.003), L = 20 * (BRK.w + 0.006);
  return (
    <group>
      <primitive object={mesh} />
      {[[-1.6, 1], [1.6, -1]].map(([bx, dir]) => <mesh key={bx} material={K.core} position={[bx - dir * (BRK.d + 0.6), H / 2 - 0.02, Z0 - L / 2]}><boxGeometry args={[1.1, H - 0.06, L - 0.04]} /></mesh>)}
    </group>
  );
};

export const VaultWall = () => {
  const K = mats();
  return (
    <group>
      {/* V's shared door (SHARED/v47_door.tsx), fully open, in its frame and the vault wall */}
      <group position={[0, 0, WALL.z]}><VaultDoor47 deg={110} wheel={0} bolt={0} wall={{ x0: -46, x1: 18, h: 15 }} /></group>
      {/* the vault room behind: floor, walls, ceiling (steel), the brick walls, a warm light */}
      <mesh material={K.floor} position={[0, 0, WALL.z - T - 6]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[9, 12]} /></mesh>
      {[-4.4, 4.4].map((x) => <mesh key={x} material={K.dark} position={[x, 3.6, WALL.z - T - 6]} rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}><planeGeometry args={[12, 7.2]} /></mesh>)}
      <mesh material={K.dark} position={[0, 3.6, WALL.z - T - 12]}><planeGeometry args={[9, 7.2]} /></mesh>
      <mesh material={K.dark} position={[0, 7.2, WALL.z - T - 6]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[9, 12]} /></mesh>
      <VaultStacks />
      <pointLight position={[0, 6.2, WALL.z - T - 3.5]} color="#FFD7A0" intensity={14} distance={14} decay={1.5} />
    </group>
  );
};
