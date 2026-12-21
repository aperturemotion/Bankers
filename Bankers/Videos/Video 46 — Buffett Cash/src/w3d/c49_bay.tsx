// @ts-nocheck
// ★ V46 v2 builder C (2026-12-21) — THE BAY IN THE CLEAN STYLE (CLAUDE.md "CLEAN MINIMAL STYLE"; scratchpad/REBUILD49.md, builder C).
//   Timur liked the conveyor scene ("easy to see, understand, and visualize … clean and this minimalist style") minus "the background having
//   these little dots" (the concrete-block wall) and "the vault just looks weird" (the round door). So the bay keeps its idea and loses the rest:
//   · NeutralLook49 — while one of OUR stations is the picture: the house's navy fog thinned to a pale neutral haze and a neutral white fill
//                    (same values as builder B's b49_look, so the film reads as one place). Set every frame from f, so it never leaks: kit
//                    Setup recreates the fog on every render, and the lights mount only on our own frames.
//   · PortalWall   — the vault's wall as ONE plain brushed-steel wall (clean46 MetalWall) with a plain rectangular steel portal the two lines
//                    run out of; a dark steel-lined throat and the vault's cash stacks inside; the one Plate "BERKSHIRE HATHAWAY" over it.
//   · BayFloor     — polished concrete (clean46 CleanFloor), nothing painted on it.
//   No columns, no pendant lamps, no floor stripes, no round door, no rails.
import React, { useMemo } from "react";
import * as THREE from "three";
import { useThree, useFrame } from "@react-three/fiber";
import { rnd } from "./kit";
import { MetalWall, CleanFloor, Plate, PAL } from "./clean46";
import { WALL } from "./c47_path";
import { BRK, brickMats } from "./c47_tex";
import { brickGeo } from "./c47_conv";

export const NeutralLook49 = ({ on, fog = PAL.BLUE_FOG, density = 0.009, hemi = 0.6, fill = 0.55, fillPos = [4, 6, 12], target = [0, 1.5, 4] }) => {
  const { scene } = useThree();
  useFrame(() => { if (on && scene.fog) { scene.fog.density = density; scene.fog.color.set(fog); } if (on && scene.background?.isColor) scene.background.set(fog); }, -2);
  const tgt = useMemo(() => new THREE.Object3D(), []);
  if (!on) return null;
  return (
    <group>
      <primitive object={tgt} position={target} />
      <hemisphereLight args={["#ffffff", "#8e8a84", hemi]} />
      <directionalLight position={fillPos} target={tgt} intensity={fill} color="#fffaf2" />
    </group>
  );
};

export const PORTAL = { w: 3.1, h: 2.5, t: 1.6 };   // the opening (centred on x 0, floor to h), the wall's thickness
let M = null;
const mats = () => {
  if (M) return M;
  M = {
    frame: new THREE.MeshStandardMaterial({ color: PAL.STEEL_DK, metalness: 0.6, roughness: 0.38 }),
    throat: new THREE.MeshStandardMaterial({ color: "#3b4047", metalness: 0.5, roughness: 0.55 }),
    room: new THREE.MeshStandardMaterial({ color: "#2a2e33", metalness: 0.2, roughness: 0.8 }),
  };
  return M;
};

// the vault's cash inside the portal: two plain walls of banded bricks either side of the lines' aisle, a dark room behind
const InsideStacks = () => {
  const mesh = useMemo(() => {
    const items = [];
    const z0 = WALL.z - PORTAL.t - 0.5;
    for (const side of [-1, 1]) for (let iz = 0; iz < 12; iz++) for (let iy = 0; iy < 14; iy++) {
      const x = side * (1.45 + BRK.d / 2), z = z0 - iz * (BRK.w + 0.006) - BRK.w / 2, y = iy * (BRK.h + 0.003) + BRK.h / 2;
      items.push([x, y, z, iz * 31 + iy * 7 + (side > 0 ? 500 : 0)]);
    }
    const m = new THREE.InstancedMesh(brickGeo(), brickMats(), items.length);
    const col = new THREE.Color();
    items.forEach(([x, y, z, k], i) => {
      m.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)), new THREE.Vector3(1, 1, 1)));
      col.setRGB(1, 1, 1).multiplyScalar(0.88 + 0.12 * rnd(k)); m.setColorAt(i, col);
    });
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false;
    return m;
  }, []);
  return <primitive object={mesh} />;
};

/** the vault wall: face at z = WALL.z (vault behind, −z), the portal centred on x 0 */
export const PortalWall = ({ plate = true }) => {
  const K = mats();
  const { w, h, t } = PORTAL, z = WALL.z, H = 26, L = 70, X0 = -38, X1 = 32;   // wall from x −38 to 32, 26 m high (a high shot never sees over it)
  const leftW = -w / 2 - X0, rightW = X1 - w / 2;
  const fr = 0.16;   // the portal's steel frame width
  return (
    <group>
      {/* three plain brushed-steel panels round the opening (one material, one grain direction: reads as one wall) */}
      <MetalWall w={leftW} h={H} position={[X0 + leftW / 2, H / 2, z]} color={PAL.BLUE_WALL} />
      <MetalWall w={rightW} h={H} position={[w / 2 + rightW / 2, H / 2, z]} color={PAL.BLUE_WALL} />
      <MetalWall w={w + 0.02} h={H - h} position={[0, h + (H - h) / 2, z]} color={PAL.BLUE_WALL} />
      {/* the plain steel frame round the opening, proud of the wall by 6 cm */}
      {[-1, 1].map((k) => <mesh key={k} material={K.frame} position={[k * (w / 2 + fr / 2), h / 2 + fr / 4, z + 0.03]}><boxGeometry args={[fr, h + fr / 2, 0.06]} /></mesh>)}
      <mesh material={K.frame} position={[0, h + fr / 2, z + 0.03]}><boxGeometry args={[w + 2 * fr, fr, 0.06]} /></mesh>
      {/* the throat through the wall's thickness, lined in darker steel */}
      {[-1, 1].map((k) => <mesh key={"t" + k} material={K.throat} position={[k * (w / 2 + 0.01), h / 2, z - t / 2]}><boxGeometry args={[0.02, h, t]} /></mesh>)}
      <mesh material={K.throat} position={[0, h + 0.01, z - t / 2]}><boxGeometry args={[w, 0.02, t]} /></mesh>
      {/* the vault room behind: dark plain walls, the cash stacks along the aisle */}
      <mesh material={K.room} position={[0, 1.8, z - t - 6.6]}><boxGeometry args={[4.4, 3.6, 0.1]} /></mesh>
      {[-1, 1].map((k) => <mesh key={"r" + k} material={K.room} position={[k * 2.2, 1.8, z - t - 3.3]}><boxGeometry args={[0.1, 3.6, 6.6]} /></mesh>)}
      <mesh material={K.room} position={[0, 3.6, z - t - 3.3]}><boxGeometry args={[4.4, 0.1, 6.6]} /></mesh>
      <InsideStacks />
      <pointLight position={[0, 3.0, z - t - 3.0]} color="#fff4e6" intensity={10} distance={10} decay={1.6} />
      {/* whose vault it is: the ONE plate style, centred over the portal */}
      {plate && <Plate id="c49_bh" lines={[{ t: "BERKSHIRE HATHAWAY", px: 420, weight: 800, track: 24 }]} size={[3.4, 0.5]} dark position={[0, h + 0.75, z + 0.04]} />}
    </group>
  );
};

export const BayFloor = () => <CleanFloor w={140} d={90} y={0} />;
