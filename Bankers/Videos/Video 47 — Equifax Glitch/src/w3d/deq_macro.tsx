// @ts-nocheck
// ★ V47 builder D — PLACE 4 (origin [800, 0, 450]): A DEVELOPER'S DESK AT NIGHT, two monitors on a walnut desk in a dark office.
//   Left monitor: the scoring code (JetBrains Mono, dark theme). Right monitor (angled in): a credit-monitoring card with an analogue
//   score dial and the words CREDIT SCORE — no number anywhere. A desk lamp (warm), a keyboard, a mug, a notebook; behind, a window
//   onto the night city (blurred lights) and the dim open office.
import React, { useMemo } from "react";
import * as THREE from "three";
import { std } from "./kit";
import { pbr, grain } from "./deq_pbr";
import { B, P, Monitor, Keyboard, Mouse, Mug, DeskLamp, OfficeChair, Plant, Spot } from "./deq_parts";
import { codeScreen, dialScreen, cityBokeh, bgScreen, paperSheet } from "./deq_tex";

export const DY = 0.74;
export const MW = 0.6, MH = 0.375;
export const LMON = { p: [-0.33, DY, -0.12], ry: 0.12 };
export const RMON = { p: [0.36, DY, -0.08], ry: -0.32 };
const LIFT = 0.13;
// the world position of a point (u, v) on a monitor's screen (u, v in −0.5…0.5 of its width/height), for the camera
export const screenPt = (mon, u, v, out = 0) => {
  const cy = mon.p[1] + LIFT + MH / 2, c = Math.cos(mon.ry), s = Math.sin(mon.ry);
  const lx = u * MW, lz = -0.03 + 0.0115 + out;
  return [mon.p[0] + lx * c + lz * s, cy + v * MH, mon.p[2] - lx * s + lz * c];
};
export const screenN = (mon) => [Math.sin(mon.ry), 0, Math.cos(mon.ry)];
const once = {};
const mats = () => once.m ?? (once.m = {
  walnut: pbr("walnut_veneer", [1.8, 0.8], { rough: 0.6 }),
  carpet: pbr("Carpet012", [10, 10], { color: "#5E6674", rough: 1 }),
  wall: pbr("painted_plaster_wall", [6, 1.5], { color: "#9AA6B8", rough: 1 }),
  city: new THREE.MeshBasicMaterial({ map: cityBokeh(), toneMapped: false, color: "#9DB3D6" }),
  frame: grain("Metal009", [1, 2], "#23282F", { rough: 0.5, metal: 0.7 }),
  steel: grain("Metal009", [1, 1], "#2C323B", { rough: 0.45, metal: 0.8 }),
  note: new THREE.MeshStandardMaterial({ map: paperSheet(8), roughness: 0.85 }),
  cover: grain("brown_leather", [1, 1], "#1E2A3C", { rough: 0.8 }),
});
export const MacroSet = ({ step, codeBlur, dialA, dialRed, dialBlur }) => {
  const m = mats();
  const code = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);
  code.map = codeScreen(step, codeBlur); code.needsUpdate = true;
  const dial = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);
  dial.map = dialScreen(dialA, dialRed, dialBlur); dial.needsUpdate = true;
  const bg = useMemo(() => [0, 1, 2, 3].map((v) => new THREE.MeshBasicMaterial({ map: bgScreen(v), toneMapped: false, color: "#7F90A8" })), []);
  return (
    <group>
      <P w={12} h={12} p={[0, 0, -2]} r={[-Math.PI / 2, 0, 0]} m={m.carpet} />
      {/* the window wall behind the desk: mullions and the night city */}
      <P w={8} h={2.6} p={[0, 1.55, -2.2]} m={m.city} ns />
      {[-3, -1.5, 0, 1.5, 3].map((x) => <B key={x} s={[0.06, 2.7, 0.08]} p={[x, 1.55, -2.16]} m={m.frame} />)}
      <B s={[8, 0.08, 0.1]} p={[0, 2.86, -2.16]} m={m.frame} /><B s={[8, 0.08, 0.1]} p={[0, 0.25, -2.16]} m={m.frame} />
      <P w={8} h={0.25} p={[0, 0.125, -2.2]} m={m.wall} ns />
      {/* THE DESK */}
      <B s={[1.8, 0.035, 0.8]} p={[0, DY - 0.0175, -0.05]} m={m.walnut} bev={0.004} />
      {[-0.86, 0.86].map((x) => <B key={x} s={[0.05, DY - 0.035, 0.7]} p={[x, (DY - 0.035) / 2, -0.05]} m={m.steel} />)}
      <Monitor p={LMON.p} ry={LMON.ry} w={MW} h={MH} screen={code} lift={LIFT} tilt={0} />
      <Monitor p={RMON.p} ry={RMON.ry} w={MW} h={MH} screen={dial} lift={LIFT} tilt={0} />
      <Keyboard p={[-0.12, DY, 0.2]} ry={0.05} />
      <Mouse p={[0.27, DY, 0.22]} />
      <Mug p={[0.62, DY, 0.18]} color="#E9E6DF" />
      <DeskLamp p={[-0.75, DY, -0.25]} ry={0.6} />
      <group position={[0.55, DY, 0.24]} rotation={[0, -0.3, 0]}>
        <B s={[0.15, 0.014, 0.21]} p={[0, 0.007, 0]} m={m.cover} bev={0.004} />
        <P w={0.14} h={0.2} p={[0.0, 0.0145, 0]} r={[-Math.PI / 2, 0, 0]} m={m.note} />
      </group>
      <OfficeChair p={[0.0, 0, 0.85]} ry={Math.PI} />
      {/* the dim open office to the right: two more desks with screens */}
      {[2.2, 3.8].map((x, i) => (
        <group key={x} position={[x, 0, -0.6]}>
          <B s={[1.4, 0.03, 0.75]} p={[0, 0.735, 0]} m={m.walnut} />
          <Monitor p={[0, 0.75, -0.15]} w={0.56} h={0.32} screen={bg[i + 1]} />
        </group>
      ))}
      <Plant p={[-1.6, 0, -1.5]} s={1.3} />
    </group>
  );
};
export const MacroLights = () => (
  <group>
    <Spot p={[-0.62, 1.32, -0.05]} t={[0.0, DY, 0.1]} color="#FFC890" intensity={5} angle={0.85} shadow />
    <pointLight position={[0.0, 1.1, 0.5]} color="#7FA8EE" intensity={0.6} distance={2.5} decay={2} />
    <pointLight position={[1.6, 2.6, 0.6]} color="#B9CCF0" intensity={1.6} distance={6} decay={2} />
  </group>
);
