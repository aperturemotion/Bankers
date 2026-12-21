// @ts-nocheck
// ★ V47 builder D — PLACE 2 (local z = +150 inside the cables station, world [800, 0, 150]): A BANK BRANCH, THE LOAN OFFICER'S DESK.
//   A generic branch at dusk: carpet, the officer's desk (grey-oak top, steel legs, a drawer pedestal), a 32" monitor facing the officer,
//   keyboard, mouse, desk phone, papers, a mug; the empty task chair pulled back with a navy jacket over it (the officer's trace — no
//   person, BUILD47 allows "the empty chair + nameless desk"); two visitor chairs; the cable from the desk grommet carrying the light
//   pulse (the data path surfacing); beyond: a hanging LOANS sign (double-sided), the teller counter with glass screens, belt stanchions,
//   tall windows onto a blue dusk street.
import React, { useMemo } from "react";
import * as THREE from "three";
import { std, rnd } from "./kit";
import { pbr, grain } from "./deq_pbr";
import { Spot } from "./deq_parts";
import { B, P, OfficeChair, DrapedJacket, Monitor, Keyboard, Mouse, Mug, Plant } from "./deq_parts";
import { branchScreen, loansSign, paperSheet, cityBokeh } from "./deq_tex";

export const BR_Z = 150;
export const DESK = { y: 0.75, mon: [-0.1, 0.765, -0.16], grom: [0.46, 0.75, -0.24] };
export const MON_W = 0.71, MON_H = 0.4;
const once = {};
const mats = () => once.m ?? (once.m = {
  carpet: pbr("Carpet012", [10 / 1.2, 12 / 1.2], { color: "#7E8796", rough: 1 }),
  oak: pbr("walnut_veneer", [1.6, 0.8], { rough: 0.55 }),
  walnut: pbr("walnut_veneer", [4, 1], { rough: 0.65 }),
  granite: pbr("granite_tile", [3, 0.4], { color: "#BFC4CB", rough: 0.4, env: 1 }),
  steel: grain("Metal009", [1, 1], "#2C323B", { rough: 0.45, metal: 0.8 }),
  wall: pbr("painted_plaster_wall", [6, 1.6], { color: "#DCE3EC", rough: 1 }),
  ceil: pbr("white_plaster_02", [5, 6], { color: "#E8EAEE", rough: 1 }),
  glass: new THREE.MeshStandardMaterial({ color: "#D8E6F4", roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false, envMapIntensity: 1.3 }),
  win: new THREE.MeshBasicMaterial({ map: cityBokeh(), toneMapped: false, color: "#8FA8CC" }),
  frame: grain("Metal009", [1, 2], "#3A414B", { rough: 0.5, metal: 0.7 }),
  chrome: std("#C9CED6", 0.22, 1.0),
  belt: std("#1C3A6B", 0.6, 0),
  phone: std("#1C1F24", 0.45, 0.1),
  paper: (s) => new THREE.MeshStandardMaterial({ map: paperSheet(s), roughness: 0.85 }),
  down: new THREE.MeshBasicMaterial({ color: "#FFE2B8", toneMapped: false }),
  cable: std("#2E6FD0", 0.5, 0),
});
const pulseSleeve = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { ph: { value: 0 }, col: { value: new THREE.Color("#BFE6FF") } },
  vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
  fragmentShader: "uniform float ph; uniform vec3 col; varying vec2 vUv; void main(){ float s=0.0; for(int i=0;i<3;i++){ float c=fract(ph+float(i)*0.3333); float d=(vUv.x-c)*14.0; s+=exp(-d*d); } gl_FragColor=vec4(col*s*2.4, s); }",
});
// the patch cable: up out of the grommet, over the desk's back edge to the monitor's back
const cableCurve = () => new THREE.CatmullRomCurve3([
  new THREE.Vector3(DESK.grom[0], 0.2, DESK.grom[2] - 0.02), new THREE.Vector3(DESK.grom[0], 0.55, DESK.grom[2]), new THREE.Vector3(DESK.grom[0], DESK.y + 0.03, DESK.grom[2]),
  new THREE.Vector3(DESK.grom[0] - 0.08, DESK.y + 0.06, DESK.grom[2] + 0.03), new THREE.Vector3(0.12, DESK.y + 0.03, -0.23), new THREE.Vector3(-0.08, DESK.y + 0.1, -0.24),
]);
export const BranchSet = ({ f, red, pulseCol = "#BFE6FF" }) => {
  const m = mats();
  const scr = useMemo(() => [0, 1, 2, 3, 4, 5, 6].map((i) => new THREE.MeshBasicMaterial({ map: branchScreen(i / 6), toneMapped: false })), []);
  const loans = useMemo(() => new THREE.MeshStandardMaterial({ map: loansSign(), roughness: 0.45, emissive: "#FFFFFF", emissiveMap: loansSign(), emissiveIntensity: 0.18 }), []);
  const cab = useMemo(() => { const c = cableCurve(); return { g: new THREE.TubeGeometry(c, 96, 0.0035, 12, false), s: new THREE.TubeGeometry(c, 96, 0.0052, 12, false), pm: pulseSleeve() }; }, []);
  cab.pm.uniforms.ph.value = (f * 0.03) % 1; cab.pm.uniforms.col.value.set(pulseCol);
  const k = Math.max(0, Math.min(6, Math.round(red * 6)));
  return (
    <group>
      {/* floor, ceiling, back wall with windows (behind the camera side is open dark office) */}
      <P w={10} h={12} p={[0, 0, -2]} r={[-Math.PI / 2, 0, 0]} m={m.carpet} />
      <P w={10} h={12} p={[0, 3.0, -2]} r={[Math.PI / 2, 0, 0]} m={m.ceil} ns />
      <P w={10} h={3} p={[0, 1.5, -8]} m={m.wall} ns />
      <P w={12} h={3} p={[-5, 1.5, -2]} r={[0, Math.PI / 2, 0]} m={m.wall} ns />
      <P w={12} h={3} p={[5, 1.5, -2]} r={[0, -Math.PI / 2, 0]} m={m.wall} ns />
      <P w={10} h={3} p={[0, 1.5, 4]} r={[0, Math.PI, 0]} m={m.wall} ns />
      {[-3, 0, 3].map((x) => (
        <group key={x}>
          <P w={2.2} h={2.1} p={[x, 1.45, -7.98]} m={m.win} ns />
          <B s={[2.3, 0.06, 0.08]} p={[x, 2.52, -7.95]} m={m.frame} /><B s={[2.3, 0.06, 0.08]} p={[x, 0.38, -7.95]} m={m.frame} />
          <B s={[0.06, 2.2, 0.08]} p={[x - 1.13, 1.45, -7.95]} m={m.frame} /><B s={[0.06, 2.2, 0.08]} p={[x + 1.13, 1.45, -7.95]} m={m.frame} />
        </group>
      ))}
      {/* downlights */}
      {[[-2, -1], [2, -1], [-2, -4.5], [2, -4.5], [0, 1.5]].map(([x, z], i) => <mesh key={i} position={[x, 2.995, z]} rotation={[Math.PI / 2, 0, 0]} material={m.down} userData={{ noShadow: true }}><circleGeometry args={[0.09, 48]} /></mesh>)}
      {/* THE DESK */}
      <B s={[1.6, 0.03, 0.8]} p={[0, DESK.y - 0.015, 0]} m={m.oak} bev={0.004} />
      <B s={[0.05, 0.72, 0.05]} p={[-0.76, 0.36, -0.36]} m={m.steel} /><B s={[0.05, 0.72, 0.05]} p={[-0.76, 0.36, 0.36]} m={m.steel} />
      <B s={[0.42, 0.66, 0.72]} p={[0.56, 0.36, 0]} m={m.oak} bev={0.004} />
      {[0.2, 0.42, 0.6].map((y) => <B key={y} s={[0.12, 0.012, 0.012]} p={[0.56, y, 0.365]} m={m.chrome} />)}
      <B s={[1.5, 0.5, 0.02]} p={[-0.03, 0.42, -0.38]} m={m.oak} />
      {/* the grommet ring in the desktop */}
      <mesh position={[DESK.grom[0], DESK.y + 0.002, DESK.grom[2]]} rotation={[-Math.PI / 2, 0, 0]} material={m.steel}><ringGeometry args={[0.024, 0.034, 48]} /></mesh>
      <mesh position={[DESK.grom[0], DESK.y + 0.001, DESK.grom[2]]} rotation={[-Math.PI / 2, 0, 0]} material={std("#050608", 1, 0)}><circleGeometry args={[0.024, 48]} /></mesh>
      <mesh geometry={cab.g} material={m.cable} />
      <mesh geometry={cab.s} material={cab.pm} userData={{ noShadow: true }} renderOrder={3} />
      {/* the monitor (32") facing the officer, keyboard, mouse, phone, papers, mug, a pen cup */}
      <Monitor p={DESK.mon} w={MON_W} h={MON_H} screen={scr[k]} lift={0.1} tilt={-0.04} />
      <Keyboard p={[-0.1, DESK.y, 0.16]} />
      <Mouse p={[0.25, DESK.y, 0.18]} />
      <group position={[-0.58, DESK.y, -0.05]} rotation={[0, 0.35, 0]}>
        <B s={[0.2, 0.05, 0.22]} p={[0, 0.025, 0]} r={[0.18, 0, 0]} m={m.phone} bev={0.01} />
        <B s={[0.05, 0.04, 0.2]} p={[-0.07, 0.06, 0]} m={m.phone} bev={0.015} />
      </group>
      <P w={0.215} h={0.28} p={[0.32, DESK.y + 0.002, 0.08]} r={[-Math.PI / 2, 0, 0.12]} m={m.paper(4)} />
      <P w={0.215} h={0.28} p={[0.34, DESK.y + 0.004, 0.06]} r={[-Math.PI / 2, 0, -0.05]} m={m.paper(5)} />
      <Mug p={[-0.48, DESK.y, 0.22]} color="#1F3B66" />
      <mesh position={[0.68, DESK.y + 0.05, -0.2]} material={std("#2B3038", 0.5, 0.4)}><cylinderGeometry args={[0.035, 0.035, 0.1, 48]} /></mesh>
      {/* the empty task chair pulled back, the jacket over it; two visitor chairs across the desk */}
      <OfficeChair p={[-0.12, 0, 0.82]} ry={Math.PI + 0.12} jacket={<DrapedJacket />} />
      <OfficeChair p={[-0.45, 0, -1.0]} ry={0.15} />
      <OfficeChair p={[0.35, 0, -1.05]} ry={-0.1} />
      {/* the hanging LOANS sign over the loan desks (two faces back to back, each readable from its side) */}
      <group position={[0.0, 2.15, -5.6]}>
        {[-0.4, 0.4].map((x) => <mesh key={x} position={[x, 0.5, 0]} material={m.chrome}><cylinderGeometry args={[0.003, 0.003, 0.7, 8]} /></mesh>)}
        <B s={[1.02, 0.33, 0.02]} p={[0, 0, 0]} m={std("#0B1F3A", 0.5, 0.1)} bev={0.006} />
        <mesh position={[0, 0, 0.0105]} material={loans}><planeGeometry args={[1.0, 0.3125]} /></mesh>
        <mesh position={[0, 0, -0.0105]} rotation={[0, Math.PI, 0]} material={loans}><planeGeometry args={[1.0, 0.3125]} /></mesh>
      </group>
      {/* the teller line beyond: counter with glass screens, belt stanchions */}
      <B s={[6, 1.05, 0.7]} p={[0, 0.525, -5.6]} m={m.walnut} bev={0.01} />
      <B s={[6.1, 0.04, 0.8]} p={[0, 1.07, -5.6]} m={m.granite} bev={0.005} />
      {[-2.25, -0.75, 0.75, 2.25].map((x) => <mesh key={x} position={[x, 1.45, -5.6]} material={m.glass} userData={{ noShadow: true }}><boxGeometry args={[1.3, 0.7, 0.012]} /></mesh>)}
      {[-2.4, -1.2, 0, 1.2].map((x, i) => (
        <group key={i} position={[x, 0, -3.6]}>
          <mesh position={[0, 0.02, 0]} material={m.chrome}><cylinderGeometry args={[0.16, 0.17, 0.04, 48]} /></mesh>
          <mesh position={[0, 0.5, 0]} material={m.chrome}><cylinderGeometry args={[0.03, 0.03, 0.95, 48]} /></mesh>
          {i < 3 && <B s={[1.17, 0.05, 0.004]} p={[0.6, 0.9, 0]} m={m.belt} />}
        </group>
      ))}
      <Plant p={[-4.3, 0, -7.2]} s={1.4} />
      <Plant p={[1.6, 0, 0.9]} s={1.0} />
    </group>
  );
};
export const BranchLights = () => (
  <group>
    <Spot p={[-0.3, 2.9, 0.9]} t={[-0.1, 0.75, -0.1]} color="#FFD9A8" intensity={14} angle={0.75} shadow />
    <pointLight position={[2, 2.6, -1]} color="#FFE2BE" intensity={3.5} distance={6} decay={2} />
    <pointLight position={[-2, 2.6, -4.5]} color="#FFE2BE" intensity={3} distance={6} decay={2} />
    <pointLight position={[2, 2.6, -4.5]} color="#FFE2BE" intensity={3} distance={6} decay={2} />
    <pointLight position={[0, 1.6, -7.2]} color="#6E9BE0" intensity={2} distance={6} decay={2} />
  </group>
);
