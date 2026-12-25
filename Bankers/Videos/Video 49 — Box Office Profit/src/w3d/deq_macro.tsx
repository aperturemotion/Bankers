// @ts-nocheck
// ★ V47 rev 2 builder D2 — PLACE 4 (origin [800, 0, 450]): THE SCORING TEAM'S DESK AT NIGHT (Timur, 34–38 s: "add more details … more
//   eye-catching … I like the idea with the code … the credit score bar lowering. I love that … add some background into there without the
//   blue and goldish glow in the window … Add more detail into computer … and to the visual itself of the credit score and the
//   visualization of it dropping."). NO window: the desk stands against a exposed red-brick wall with a whiteboard (the release notes of the
//   change, in marker), a pinboard (on-call rota, sticky notes), a floating shelf of books with a plant, a wall clock.
//   On the walnut desk (steel sit-stand frame): two 27" monitors (Monitor2: bezel frame, recessed panel, rear shell, neck, foot, cable) —
//   LEFT the shared code (drawCode, line 45 edited), RIGHT the credit-monitoring app (score gauge, 742 → 717, history chart, factors);
//   a modelled 75 % keyboard with legends on a felt desk mat, a mouse, a mug, a notebook and pen, a desk lamp (warm).
import React, { useMemo } from "react";
import * as THREE from "three";
import { std } from "./kit";
import { pbr, grain } from "./d2eq_pbr";
import { B, P, Tube, Monitor2, Keyboard2, Mouse2, WallClock, Books, monitorPanel, devMats } from "./d2eq_parts";
import { Mug, DeskLamp, Spot } from "./deq_parts";
import { codeEdit, dashboard, whiteboard, sticky, printedPage, corkTex } from "./d2eq_tex";

export const DY = 0.74;
export const MW = 0.597, MH = 0.336, LIFT = 0.1;
export const LMON = { p: [-0.36, DY, -0.24], ry: 0.13 };
export const RMON = { p: [0.37, DY, -0.22], ry: -0.26 };
export const panelOf = (mon) => monitorPanel(mon.p, mon.ry, MW, MH, LIFT);
// a point (u, v ∈ −0.5…0.5 of width/height) on a monitor's panel, in the desk's space
export const screenPt = (mon, u, v, out = 0) => {
  const P0 = panelOf(mon);
  return [P0.c[0] + P0.r[0] * u * MW + P0.n[0] * out, P0.c[1] + v * MH, P0.c[2] + P0.r[2] * u * MW + P0.n[2] * out];
};
export const screenN = (mon) => panelOf(mon).n;
const WALL_Z = -0.66;
const once = {};
const mats = () => once.m ?? (once.m = {
  walnut: pbr("american_walnut_veneer", [1.6, 0.8], { rough: 0.62, env: 0.35, color: "#B98256" }),
  edge: pbr("american_walnut_veneer", [0.2, 2], { rough: 0.55, env: 0.5, color: "#9C6A46" }),
  carpet: pbr("Carpet016", [8, 8], { color: "#566070", rough: 1 }),
  wall: pbr("red_brick_03", [4.6, 2.15], { color: "#EBDCD6", rough: 1, env: 0.2, ns: 1.3 }),
  skirting: std("#E9ECEF", 0.6, 0),
  frame: grain("Metal009", [1, 2], "#2A2F36", { rough: 0.45, metal: 0.75 }),
  alu: grain("Metal009", [1, 1], "#B5BBC3", { rough: 0.35, metal: 0.9, env: 0.7 }),
  mat: grain("Fabric030", [3, 1.5], "#2B3240", { rough: 1, ns: 1.2 }),
  oak: pbr("white_oak_veneer", [1.2, 0.2], { rough: 0.6, color: "#D9A877" }),
  cork: new THREE.MeshStandardMaterial({ map: corkTex(), roughness: 1 }),
  cover: grain("brown_leather", [1, 1], "#1E2A3C", { rough: 0.75 }),
  pen: std("#14161A", 0.3, 0.6), penTip: std("#C9CED6", 0.25, 1.0),
  pin: std("#D7263D", 0.35, 0.1),
});
const Wall = () => {
  const m = mats();
  const wb = useMemo(() => new THREE.MeshStandardMaterial({ map: whiteboard(), roughness: 0.25, envMapIntensity: 0.3 }), []);
  const page = useMemo(() => new THREE.MeshStandardMaterial({ map: printedPage(), roughness: 0.85 }), []);
  const st = useMemo(() => [0, 1, 2, 3].map((i) => new THREE.MeshStandardMaterial({ map: sticky(i), roughness: 0.85 })), []);
  return (
    <group>
      <P w={6} h={2.8} p={[0, 1.4, WALL_Z]} m={m.wall} ns />
      <B s={[6, 0.1, 0.018]} p={[0, 0.05, WALL_Z + 0.009]} m={m.skirting} bev={0.003} />
      {/* the whiteboard: aluminium frame, the board, the marker tray with two markers */}
      <group position={[-0.55, 1.42, WALL_Z]}>
        <B s={[1.24, 0.8, 0.02]} p={[0, 0, 0.012]} m={m.alu} bev={0.006} />
        <mesh position={[0, 0, 0.0231]} material={wb}><planeGeometry args={[1.2, 0.76]} /></mesh>
        <B s={[0.6, 0.02, 0.06]} p={[0.1, -0.41, 0.04]} m={m.alu} bev={0.004} />
        {[["#1B3F8F", 0], ["#C8102E", 0.13]].map(([col, dx], i) => <mesh key={i} position={[0.02 + dx, -0.39, 0.045]} rotation={[0, 0, Math.PI / 2]} material={std(col, 0.4, 0)}><cylinderGeometry args={[0.009, 0.009, 0.12, 24]} /></mesh>)}
      </group>
      {/* the pinboard to the right: cork in an oak frame, the on-call rota and four sticky notes pinned */}
      <group position={[1.05, 1.35, WALL_Z]}>
        <B s={[0.7, 0.55, 0.02]} p={[0, 0, 0.012]} m={m.oak} bev={0.005} />
        <mesh position={[0, 0, 0.0225]} material={m.cork}><planeGeometry args={[0.64, 0.49]} /></mesh>
        <mesh position={[-0.12, 0.0, 0.0255]} rotation={[0, 0, 0.03]} material={page}><planeGeometry args={[0.21, 0.27]} /></mesh>
        {[[0.14, 0.12, 0.05], [0.2, -0.06, -0.06], [0.08, -0.17, 0.08], [0.24, 0.16, -0.04]].map(([x, y, r], i) => <mesh key={i} position={[x, y, 0.0262 + i * 0.0006]} rotation={[0, 0, r]} material={st[i]}><planeGeometry args={[0.075, 0.075]} /></mesh>)}
        {[[-0.12, 0.125], [0.14, 0.15], [0.2, -0.03], [0.08, -0.14], [0.24, 0.19]].map(([x, y], i) => <mesh key={"p" + i} position={[x, y, 0.032]} material={m.pin}><sphereGeometry args={[0.006, 16, 12]} /></mesh>)}
      </group>
      {/* the floating shelf: oak board on hidden brackets, books, a small plant */}
      <B s={[0.8, 0.028, 0.2]} p={[0.32, 1.37, WALL_Z + 0.1]} m={m.oak} bev={0.004} />
      <Books p={[0.0, 1.384, WALL_Z + 0.185]} n={11} seed={2} />
      {/* a stack of three books lying flat, a small framed photo of a team outing (a printed card in a black frame) */}
      <group position={[0.57, 1.384, WALL_Z + 0.1]} rotation={[0, 0.2, 0]}>
        {[[0.2, 0.03, "#2A3B5C"], [0.19, 0.026, "#7A2331"], [0.18, 0.024, "#D8D2C2"]].map(([w, h, col], i) => <B key={i} s={[w, h, 0.15]} p={[0, 0.015 + i * 0.028, 0]} m={std(col, 0.7, 0)} bev={0.003} />)}
      </group>
      <WallClock p={[0.32, 1.78, WALL_Z + 0.02]} r={0.13} />
    </group>
  );
};
const Desk = () => {
  const m = mats();
  return (
    <group>
      <B s={[1.7, 0.03, 0.78]} p={[0, DY - 0.015, -0.24]} m={m.walnut} bev={0.004} />
      {/* the sit-stand frame: two columns on T-feet, the crossbar */}
      {[-0.7, 0.7].map((x) => (
        <group key={x}>
          <B s={[0.07, DY - 0.06, 0.05]} p={[x, (DY - 0.06) / 2 + 0.03, -0.26]} m={m.frame} bev={0.006} />
          <B s={[0.07, 0.03, 0.68]} p={[x, 0.015, -0.26]} m={m.frame} bev={0.008} />
          <B s={[0.06, 0.03, 0.6]} p={[x, DY - 0.045, -0.26]} m={m.frame} bev={0.006} />
        </group>
      ))}
      <B s={[1.4, 0.05, 0.03]} p={[0, DY - 0.07, -0.42]} m={m.frame} bev={0.006} />
      {/* the felt desk mat */}
      <B s={[0.8, 0.003, 0.32]} p={[0.0, DY + 0.0015, 0.06]} m={m.mat} bev={0.001} />
    </group>
  );
};
const Notebook = ({ p, ry }) => {
  const m = mats();
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <B s={[0.15, 0.014, 0.21]} p={[0, 0.007, 0]} m={m.cover} bev={0.004} />
      <B s={[0.013, 0.015, 0.21]} p={[-0.07, 0.0075, 0]} m={std("#121820", 0.8, 0)} bev={0.003} />
      <group position={[0.11, 0.006, 0.0]} rotation={[0, 0.4, Math.PI / 2]}>
        <mesh material={m.pen}><cylinderGeometry args={[0.0055, 0.0055, 0.13, 32]} /></mesh>
        <mesh position={[0, -0.072, 0]} rotation={[Math.PI, 0, 0]} material={m.penTip}><coneGeometry args={[0.0055, 0.016, 32]} /></mesh>
        <B s={[0.002, 0.045, 0.004]} p={[0.0058, 0.035, 0]} m={m.penTip} bev={0.0008} />
      </group>
    </group>
  );
};
export const MacroSet = ({ codeStep, caretOn, score, k, alert }) => {
  const m = mats();
  const code = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);
  code.map = codeEdit(codeStep, caretOn); code.needsUpdate = true;
  const dash = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false, color: "#EEF3FA" }), []);
  dash.map = dashboard(score, k, alert); dash.needsUpdate = true;
  return (
    <group>
      <P w={8} h={8} p={[0, 0, 0.5]} r={[-Math.PI / 2, 0, 0]} m={m.carpet} />
      <Wall />
      <Desk />
      <Monitor2 p={LMON.p} ry={LMON.ry} w={MW} h={MH} lift={LIFT} screen={code} />
      <Monitor2 p={RMON.p} ry={RMON.ry} w={MW} h={MH} lift={LIFT} screen={dash} />
      <Keyboard2 p={[-0.02, DY + 0.003, 0.06]} ry={0.02} />
      <Mouse2 p={[0.3, DY + 0.003, 0.08]} ry={-0.12} />
      <Mug p={[0.66, DY, 0.05]} color="#E9E6DF" />
      <Notebook p={[0.62, DY, 0.24]} ry={-0.35} />
      <DeskLamp p={[-0.74, DY, -0.36]} ry={0.55} />
    </group>
  );
};
export const MacroLights = () => (
  <group>
    <Spot p={[-0.55, 1.3, -0.12]} t={[0.25, DY, 0.05]} color="#FFC890" intensity={14} angle={1.0} shadow />
    <pointLight position={[0.6, 1.1, 0.4]} color="#FFD2A0" intensity={1.4} distance={1.8} decay={2} />
    <pointLight position={[0.1, 1.05, 0.55]} color="#FFE2C0" intensity={1.0} distance={1.4} decay={2} />
    <pointLight position={[0.2, 2.2, 0.9]} color="#B9CCF0" intensity={1.8} distance={5} decay={2} />
    <pointLight position={[0.35, 1.05, 0.35]} color="#9DB8EE" intensity={0.5} distance={1.6} decay={2} />
    <pointLight position={[-0.4, 1.6, 0.2]} color="#E8EEF8" intensity={0.9} distance={2.4} decay={2} />
  </group>
);
