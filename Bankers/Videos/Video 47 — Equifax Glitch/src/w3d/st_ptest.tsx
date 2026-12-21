// @ts-nocheck
// V45 prop test (not registered in the film): the shared rocket, the two certificate stacks, dust and a shaft.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Rocket45, CertStack45, CertSheet45, brass, LOOK } from "./p45_props";
import { DustMotes, Shaft, bevelBox, spring } from "./mx";
import { marbleTex } from "./h_tex";
const Scene = ({ f }) => {
  const floor = useMemo(() => { const t = marbleTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.25, metalness: 0.1 }); }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={floor} receiveShadow><planeGeometry args={[30, 30]} /></mesh>
      <mesh geometry={bevelBox(1.6, 0.8, 0.9, 0.02)} position={[0, 0.4, 0]} castShadow receiveShadow><meshStandardMaterial color={LOOK.navy} roughness={0.4} /></mesh>
      <Rocket45 scale={0.9} position={[0, 0.86 + 0.05 * spring(f, 0), 0]} flame={1} f={f} />
      <mesh geometry={bevelBox(0.2, 0.04, 0.2, 0.006)} material={brass()} position={[0, 0.82, 0]} castShadow />
      <CertStack45 co="spacex" sheets={600} position={[-0.5, 0.8, 0.1]} rotation={[0, 0.2, 0]} />
      <CertStack45 co="tesla" sheets={250} position={[0.5, 0.8, 0.1]} rotation={[0, -0.2, 0]} />
      <CertSheet45 co="tesla" position={[0.1, 0.802, 0.32]} rotation={[0, 0.1, 0]} />
      <DustMotes f={f} position={[0, 1.5, 0]} box={[2, 1.6, 1.4]} />
      <Shaft position={[0, 2.2, 0]} h={2.8} r1={0.8} />
    </group>
  );
};
export const ST = { id: "hook", origin: [0, 0, 0], from: -8, to: 4000, light: { target: [0, 0.8, 0], shadowBox: 2.2, keyI: 2.6, fillI: 0.6, rimI: 1.4 },
  shots: () => [{ a: -10, b: -10, pos: [0.9, 1.5, 2.0], target: [0, 1.15, 0], fov: 34 }, { a: -10, b: 300, pos: [0.5, 1.45, 1.7], target: [0, 1.15, 0], fov: 34 }], Scene, sfx: () => [] };
