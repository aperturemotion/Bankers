// @ts-nocheck
// ★ V47 builder D — small REAL furniture and fittings shared by D's places (boxes with bevels, an office chair, a monitor on a stand,
//   a keyboard, a mug, a desk lamp, a potted plant). Everything rests on its surface (y given as the surface height).
import React, { useMemo } from "react";
import * as THREE from "three";
import { bevelBox } from "./mx";
import { std } from "./kit";
import { pbr, grain } from "./deq_pbr";
import { keyboardTop } from "./deq_tex";

/** a bevelled box: size [w,h,d], position = its CENTRE */
export const B = ({ s, p = [0, 0, 0], r = [0, 0, 0], m, bev = 0.004, ns = false }) => (
  <mesh position={p} rotation={r} geometry={bevelBox(s[0], s[1], s[2], Math.min(bev, s[0] / 2.2, s[1] / 2.2, s[2] / 2.2), 2)} material={m} userData={ns ? { noShadow: true } : undefined} />
);
/** a plane (w × h) facing +z by default */
export const P = ({ w, h, p = [0, 0, 0], r = [0, 0, 0], m, ns = false, ro }) => (
  <mesh position={p} rotation={r} material={m} userData={ns ? { noShadow: true } : undefined} renderOrder={ro}>
    <planeGeometry args={[w, h]} />
  </mesh>
);
const M = {};
const mats = () => (M.ok ? M : Object.assign(M, {
  ok: true,
  black: std("#121417", 0.45, 0.2), plastic: std("#1B1E23", 0.5, 0.05), alu: grain("Metal009", [1, 1], "#A9B0B8", { rough: 0.55, metal: 0.85 }),
  chrome: std("#C9CED6", 0.22, 1.0), mesh: grain("Fabric030", [3, 3], "#20252D", { rough: 1 }), seat: grain("Fabric030", [2, 2], "#2A3342", { rough: 1 }),
  ceramic: std("#F3F1EC", 0.25, 0), coffee: std("#2B1608", 0.15, 0), soil: std("#2A2017", 1, 0), leaf: std("#2F5D34", 0.6, 0), pot: std("#D9D6CF", 0.8, 0),
  lampShade: std("#1F242B", 0.45, 0.5, { side: THREE.DoubleSide }), bulb: new THREE.MeshBasicMaterial({ color: "#FFE3B0", toneMapped: false }),
}));

/** an office task chair (mesh back, fabric seat, 5-star base on casters), facing +z; at floor y = 0 */
export const OfficeChair = ({ p = [0, 0, 0], ry = 0, jacket = null }) => {
  const m = mats();
  const legs = useMemo(() => [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {legs.map((a, i) => (
        <group key={i} rotation={[0, a, 0]}>
          <B s={[0.04, 0.03, 0.3]} p={[0, 0.07, 0.15]} m={m.alu} />
          <mesh position={[0, 0.03, 0.3]} material={m.black}><sphereGeometry args={[0.03, 24, 16]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.27, 0]} material={m.chrome}><cylinderGeometry args={[0.025, 0.025, 0.34, 48]} /></mesh>
      <B s={[0.5, 0.08, 0.48]} p={[0, 0.47, 0]} m={m.seat} bev={0.03} />
      <B s={[0.46, 0.56, 0.04]} p={[0, 0.84, -0.24]} r={[-0.12, 0, 0]} m={m.mesh} bev={0.02} />
      <B s={[0.5, 0.05, 0.05]} p={[0, 1.13, -0.28]} r={[-0.12, 0, 0]} m={m.plastic} bev={0.015} />
      {[-1, 1].map((sx) => <B key={sx} s={[0.05, 0.03, 0.26]} p={[sx * 0.28, 0.68, -0.02]} m={m.plastic} bev={0.012} />)}
      {[-1, 1].map((sx) => <B key={"a" + sx} s={[0.03, 0.2, 0.03]} p={[sx * 0.28, 0.57, -0.08]} m={m.plastic} />)}
      {jacket}
    </group>
  );
};
/** a navy suit jacket draped over a chair back (two panels hanging down front and back of the top rail, shoulders rounded) */
export const DrapedJacket = () => {
  const cloth = grain("Fabric030", [2, 2], "#1B2A44", { rough: 1, ns: 1.4 });
  return (
    <group position={[0, 0, -0.27]} rotation={[-0.12, 0, 0]}>
      <mesh position={[0, 1.165, 0]} rotation={[0, 0, Math.PI / 2]} material={cloth}><cylinderGeometry args={[0.045, 0.045, 0.56, 48]} /></mesh>
      <B s={[0.54, 0.46, 0.022]} p={[0, 0.93, 0.05]} m={cloth} bev={0.01} />
      <B s={[0.56, 0.4, 0.022]} p={[0, 0.96, -0.05]} m={cloth} bev={0.01} />
    </group>
  );
};
/** a desktop monitor on a stand; the screen face is `screen` (a material), w × h metres; the face looks +z; base on y = 0 */
export const Monitor = ({ p = [0, 0, 0], ry = 0, w = 0.6, h = 0.34, screen, lift = 0.12, tilt = -0.05 }) => {
  const m = mats();
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <B s={[0.24, 0.016, 0.18]} p={[0, 0.008, 0]} m={m.alu} bev={0.006} />
      <B s={[0.05, lift + h / 2, 0.025]} p={[0, (lift + h / 2) / 2, -0.06]} m={m.alu} bev={0.006} />
      <group position={[0, lift + h / 2, -0.03]} rotation={[tilt, 0, 0]}>
        <B s={[w + 0.02, h + 0.02, 0.022]} p={[0, 0, 0]} m={m.black} bev={0.006} />
        <mesh position={[0, 0, 0.0115]} material={screen}><planeGeometry args={[w, h]} /></mesh>
      </group>
    </group>
  );
};
export const Keyboard = ({ p = [0, 0, 0], ry = 0 }) => {
  const top = useMemo(() => new THREE.MeshStandardMaterial({ map: keyboardTop(), roughness: 0.6 }), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <B s={[0.44, 0.018, 0.14]} p={[0, 0.009, 0]} m={mats().plastic} bev={0.005} />
      <P w={0.43} h={0.13} p={[0, 0.0185, 0]} r={[-Math.PI / 2, 0, 0]} m={top} />
    </group>
  );
};
export const Mouse = ({ p = [0, 0, 0] }) => <mesh position={[p[0], p[1] + 0.012, p[2]]} scale={[0.032, 0.018, 0.055]} material={mats().plastic}><sphereGeometry args={[1, 48, 24]} /></mesh>;
export const Mug = ({ p = [0, 0, 0], color = "#F3F1EC" }) => {
  const m = mats(); const body = useMemo(() => std(color, 0.25, 0), [color]);
  return (
    <group position={p}>
      <mesh position={[0, 0.048, 0]} material={body}><cylinderGeometry args={[0.04, 0.037, 0.096, 48, 1, true]} /></mesh>
      <mesh position={[0, 0.003, 0]} material={body}><cylinderGeometry args={[0.037, 0.037, 0.006, 48]} /></mesh>
      <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.coffee}><circleGeometry args={[0.038, 48]} /></mesh>
      <mesh position={[0.048, 0.05, 0]} material={body}><torusGeometry args={[0.022, 0.006, 12, 48]} /></mesh>
    </group>
  );
};
/** a potted office plant (a ceramic pot, soil, a fan of broad leaves) on the floor */
export const Plant = ({ p = [0, 0, 0], s = 1 }) => {
  const m = mats();
  const leaves = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ a: (i / 14) * Math.PI * 2 + i * 0.3, t: 0.5 + 0.35 * ((i * 37) % 10) / 10, h: 0.55 + 0.4 * ((i * 53) % 10) / 10 })), []);
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 0.22, 0]} material={m.pot}><cylinderGeometry args={[0.2, 0.15, 0.44, 48]} /></mesh>
      <mesh position={[0, 0.43, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.soil}><circleGeometry args={[0.19, 48]} /></mesh>
      {leaves.map((l, i) => (
        <group key={i} position={[0, 0.43, 0]} rotation={[0, l.a, 0]}>
          <mesh position={[0, l.h / 2, 0.05]} rotation={[l.t * 0.6, 0, 0]} material={m.leaf}><cylinderGeometry args={[0.004, 0.006, l.h, 8]} /></mesh>
          <mesh position={[0, l.h * 0.95, 0.05 + l.h * 0.3 * l.t]} rotation={[l.t * 0.9 - 0.3, 0, 0]} scale={[0.07, 0.16, 0.01]} material={m.leaf}><sphereGeometry args={[1, 24, 12]} /></mesh>
        </group>
      ))}
    </group>
  );
};
/** an angled desk lamp with a warm bulb (the light itself is placed by the station) */
export const DeskLamp = ({ p = [0, 0, 0], ry = 0 }) => {
  const m = mats();
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh position={[0, 0.012, 0]} material={m.lampShade}><cylinderGeometry args={[0.08, 0.09, 0.024, 48]} /></mesh>
      <B s={[0.018, 0.4, 0.018]} p={[0, 0.21, 0]} r={[0.25, 0, 0]} m={m.lampShade} />
      <B s={[0.016, 0.34, 0.016]} p={[0, 0.48, 0.17]} r={[-0.9, 0, 0]} m={m.lampShade} />
      <group position={[0, 0.5, 0.32]} rotation={[0.5, 0, 0]}>
        <mesh material={m.lampShade}><coneGeometry args={[0.075, 0.13, 48, 1, true]} /></mesh>
        <mesh position={[0, -0.04, 0]} material={m.bulb}><sphereGeometry args={[0.03, 24, 12]} /></mesh>
      </group>
    </group>
  );
};

/** a spot light with its own target object in the scene (local coords) */
export const Spot = ({ p, t, color = "#FFE0B8", intensity = 10, angle = 0.6, penumbra = 0.7, shadow = false }) => {
  const tgt = useMemo(() => new THREE.Object3D(), []);
  tgt.position.set(t[0], t[1], t[2]);
  return (
    <>
      <primitive object={tgt} />
      <spotLight position={p} target={tgt} color={color} intensity={intensity} angle={angle} penumbra={penumbra} decay={2} distance={0} castShadow={shadow}
        shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0005} shadow-normalBias={0.02} />
    </>
  );
};
