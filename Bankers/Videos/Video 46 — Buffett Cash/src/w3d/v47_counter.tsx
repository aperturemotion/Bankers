// @ts-nocheck
// ★ V46 BuffettCash, builder V — THE SPLIT-FLAP CASH COUNTER (SHARED: builder C's perday uses the same design).
//   <SplitFlap47 v={0…42} />: a 2.36 × 1.26 × 0.3 m dark steel housing (CC0 ambientCG Metal009), its face at local z = +0.156 (faces +z):
//   four big flaps $ / digit / digit / M over seven small flaps PER DAY, lit from inside (emissive 0.32). v = the integer millions shown;
//   the canvas is cached per value (v47_tex counterTex). Centre at the origin; rotate the group to face the camera.
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox } from "./mx";
import { pbr } from "./v47_pbr";
import { COUNTER, counterTex } from "./v47_tex";
let HM = null;
export const COUNTER_MATS = new Set();
const housing = () => { if (!HM) { HM = new THREE.MeshStandardMaterial({ ...pbr("Metal009", 2, 1), color: "#6C7C98", roughness: 0.55, metalness: 0.35, envMapIntensity: 0.6 }); COUNTER_MATS.add(HM); } return HM; };
export const SplitFlap47 = ({ v = 42 }) => {
  const tex = counterTex(v);
  const mat = useMemo(() => { const m = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.1, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.32, envMapIntensity: 0.3 }); COUNTER_MATS.add(m); return m; }, []);
  if (mat.userData.k !== v) { mat.map = tex; mat.emissiveMap = tex; mat.needsUpdate = true; mat.userData.k = v; }
  return (
    <group>
      <mesh geometry={bevelBox(COUNTER.w + 0.16, COUNTER.h + 0.16, 0.3, 0.03)} material={housing()} />
      <mesh position={[0, 0, 0.156]} material={mat}><planeGeometry args={[COUNTER.w, COUNTER.h]} /></mesh>
    </group>
  );
};
