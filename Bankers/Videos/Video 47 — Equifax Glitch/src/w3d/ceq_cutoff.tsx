// @ts-nocheck
// ★ V47 builder C — THE CUTOFF: a glass-walled mortgage office on an overcast morning (calm daylight, the same level as the tower's
//   honest part). A white-oak desk with a 27-inch monitor on its stand, keyboard, mouse, a desk phone, a pen cup, a closed folder labelled
//   LOAN APPLICATION, a coffee mug; the officer's empty mesh chair pushed back; glass partitions on aluminium mullions with a frosted band;
//   the open-plan office beyond (desks, screens, ceiling tiles and panel lights); a window wall with the overcast city.
//   The monitor shows the lender's CREDIT REQUEST screen: CREDIT SCORE, a score bar with the CUTOFF line; the applicant's marker (a
//   separate cut-out plane, 5 mm proud of the panel) arrives just under the line, then nudges past it; the APPROVED badge (6 mm proud)
//   fades on. Local metres; the desk top at y 0.75, the monitor panel centre MON.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Parts, blobTex } from "./ceq_kit";
import { pbrMat } from "./ceq_pbr";
import { rnd } from "./kit";
import { screenTex, markerTex, badgeTex, folderLabelTex, SC, MK, BADGE, bgScreenTex } from "./ceq_print";

const TOP = 0.75;
export const MON = { x: 0, y: TOP + 0.115 + 0.168, z: -0.42, w: 0.597, h: 0.336 };
const PX = MON.w / SC.w;   // metres per screen-canvas pixel
/** a screen-canvas point → monitor-local (x right, y up) on the panel */
export const sxy = (cx, cy) => [(cx - SC.w / 2) * PX, (SC.h / 2 - cy) * PX];

const useMats = () => useMemo(() => ({
  oak: pbrMat("white_oak_veneer", [1 / 1.2, 1 / 1.2], { color: "#E8DCCB", rough: 0.75, ns: 0.6, phys: { clearcoat: 0.25, clearcoatRoughness: 0.4 } }),
  carpet: pbrMat("Carpet012", [1 / 1.2, 1 / 1.2], { color: "#6D7891", rough: 1 }),
  ceil: pbrMat("ceiling_interior", [1 / 1.2, 1 / 1.2], { color: "#E9EDF2", rough: 1 }),
  wall: pbrMat("painted_plaster_wall", [1 / 2, 1 / 2], { color: "#C9D6E6", rough: 1, ns: 0.5 }),
  alu: pbrMat("Metal009", [2, 2], { color: "#B9C0CA", rough: 0.35, metal: 0.9, env: 1.0 }),
  black: pbrMat("Metal009", [3, 3], { color: "#1A1D23", rough: 0.45, metal: 0.4 }),
  plastic: new THREE.MeshStandardMaterial({ color: "#23262D", roughness: 0.5 }),
  keyc: new THREE.MeshStandardMaterial({ color: "#2E323A", roughness: 0.65 }),
  mesh: pbrMat("Fabric030", [1 / 0.12, 1 / 0.12], { color: "#2A2E37", rough: 1, ns: 1.2 }),
  folder: new THREE.MeshStandardMaterial({ color: "#1F3E73", roughness: 0.7 }),
  mug: new THREE.MeshPhysicalMaterial({ color: "#F4F4F0", roughness: 0.25, clearcoat: 0.8 }),
  coffee: new THREE.MeshStandardMaterial({ color: "#2A160B", roughness: 0.15 }),
  panelLight: new THREE.MeshStandardMaterial({ color: "#FFFFFF", emissive: "#EEF4FF", emissiveIntensity: 1.4 }),
  sky: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#C7D3E2", emissiveIntensity: 0.9 }),
  bldg: new THREE.MeshStandardMaterial({ color: "#7E8BA0", roughness: 0.6 }),
  far: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: bgScreenTex(), emissiveIntensity: 0.45 }),
  frost: new THREE.MeshStandardMaterial({ color: "#EEF3F8", roughness: 0.9, transparent: true, opacity: 0.5, depthWrite: false }),
  pens: [new THREE.MeshStandardMaterial({ color: "#0B1F3A", roughness: 0.4 }), new THREE.MeshStandardMaterial({ color: "#C9A25A", roughness: 0.3, metalness: 1 }), new THREE.MeshStandardMaterial({ color: "#005DC8", roughness: 0.4 })],
}), []);

const build = () => {
  const P = new Parts();
  // the room: carpet tiles, a ceiling of acoustic tiles with panel lights, a solid wall to the right, glass to the back and left
  P.box("carpet", -9, 9, -0.03, 0, -9, 5);
  P.box("ceil", -9, 9, 2.75, 2.8, -9, 5);
  for (let x = -7.2; x < 8; x += 2.4) for (let z = -7.8; z < 4; z += 2.4) P.box("panelLight", x - 0.29, x + 0.29, 2.735, 2.75, z - 0.29, z + 0.29);
  for (let x = -8.4; x < 9; x += 0.6) P.box("alu", x - 0.006, x + 0.006, 2.73, 2.75, -9, 5);
  for (let z = -8.4; z < 5; z += 0.6) P.box("alu", -9, 9, 2.73, 2.75, z - 0.006, z + 0.006);
  P.box("wall", 2.8, 2.95, 0, 2.75, -2.2, 3);
  P.box("wall", -9, 9, 0, 2.8, -9.3, -9.0); P.box("wall", 8.8, 9.0, 0, 2.8, -9, 5); P.box("wall", -9, 9, 0, 2.8, 5, 5.2);
  for (let x = -6; x <= 6; x += 3) { P.box("sky", x - 1.0, x + 1.0, 0.9, 2.4, -9.0, -8.98); P.box("alu", x - 1.05, x + 1.05, 0.85, 0.9, -9.0, -8.9); P.box("alu", x - 1.05, x + 1.05, 2.4, 2.45, -9.0, -8.95); }
  // the glass partition behind the desk: mullions, head and base tracks (the glass itself and its frosted band are separate meshes)
  for (const x of [-2.8, -1.6, -0.4, 0.8, 2.0]) P.box("alu", x - 0.025, x + 0.025, 0, 2.73, -2.24, -2.16);
  P.box("alu", -3.0, 2.8, 2.66, 2.73, -2.25, -2.15); P.box("alu", -3.0, 2.8, 0, 0.07, -2.25, -2.15);
  // the window wall on the left (mullions + sill), the city beyond it
  for (let z = -8; z < 4; z += 1.5) P.box("alu", -3.08, -3.0, 0, 2.75, z - 0.03, z + 0.03);
  P.box("alu", -3.1, -2.9, 0.75, 0.82, -9, 4); P.box("sky", -14, -13.9, 0, 30, -40, 20);
  for (let i = 0; i < 6; i++) P.box("bldg", -30 + 0 * i, -18, 0, 12 + 18 * rnd(i * 3), -30 + i * 8, -24 + i * 8);
  // the desk: oak top, two panel legs, a modesty panel
  P.box("oak", -0.85, 0.85, TOP - 0.035, TOP, -0.75, 0.05, 0.006);
  for (const s of [-1, 1]) P.box("oak", s * 0.8 - 0.025, s * 0.8 + 0.025, 0, TOP - 0.035, -0.72, 0.02, 0.004);
  P.box("oak", -0.78, 0.78, 0.3, TOP - 0.035, -0.7, -0.68);
  // the open-plan office beyond the glass: rows of desks with screens (backs), low partitions
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
    const x = -4.2 + k * 2.2, z = -4.4 - r * 2.2;
    P.box("oak", x - 0.75, x + 0.75, 0.72, 0.75, z - 0.4, z + 0.4, 0.004);
    P.box("alu", x - 0.72, x - 0.68, 0, 0.72, z - 0.35, z + 0.35); P.box("alu", x + 0.68, x + 0.72, 0, 0.72, z - 0.35, z + 0.35);
    P.box("mesh", x - 0.75, x + 0.75, 0.75, 1.15, z - 0.44, z - 0.4, 0.01);
    P.box("plastic", x - 0.28, x + 0.28, 0.85, 1.18, z - 0.1, z - 0.07, 0.006);
  }
  // keyboard (body + key rows), mouse, phone, pen cup
  P.box("plastic", -0.22, 0.22, TOP, TOP + 0.014, -0.2, -0.06, 0.005);
  for (let r = 0; r < 5; r++) for (let k = 0; k < 15; k++) P.box("keyc", -0.205 + k * 0.0273, -0.205 + k * 0.0273 + 0.023, TOP + 0.014, TOP + 0.021, -0.19 + r * 0.026, -0.19 + r * 0.026 + 0.022, 0.003);
  P.box("plastic", 0.3, 0.36, TOP, TOP + 0.03, -0.17, -0.07, 0.025);
  P.box("plastic", -0.62, -0.42, TOP, TOP + 0.045, -0.5, -0.32, 0.012);
  P.box("plastic", -0.6, -0.44, TOP + 0.045, TOP + 0.07, -0.49, -0.44, 0.01);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) P.box("keyc", -0.5 + k * 0.03, -0.5 + k * 0.03 + 0.022, TOP + 0.045, TOP + 0.05, -0.42 + r * 0.022, -0.42 + r * 0.022 + 0.016, 0.003);
  P.cyl("black", 0.62, TOP, TOP + 0.11, -0.45, 0.038, 0.04);
  return P.build();
};
const Chair = ({ M, pos, ry }) => {
  const G = useMemo(() => {
    const P = new Parts();
    P.box("plastic", -0.26, 0.26, 0.45, 0.52, -0.24, 0.26, 0.04);
    P.box("mesh", -0.24, 0.24, 0.52, 0.55, -0.22, 0.24, 0.02);
    P.box("mesh", -0.25, 0.25, 0.6, 1.12, -0.33, -0.29, 0.03);
    P.box("mesh", -0.23, 0.23, 0.63, 1.09, -0.29, -0.27, 0.01);
    for (const s of [-1, 1]) { P.box("plastic", s * 0.29 - 0.025, s * 0.29 + 0.025, 0.66, 0.69, -0.15, 0.17, 0.01); P.box("plastic", s * 0.29 - 0.015, s * 0.29 + 0.015, 0.5, 0.66, -0.05, -0.01); }
    P.cyl("alu", 0, 0.1, 0.45, 0, 0.028, 0.028, 32);
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5, g = new THREE.BoxGeometry(0.32, 0.035, 0.05); g.translate(0.16, 0.08, 0); g.rotateY(a); P.geo("alu", g); const w = new THREE.SphereGeometry(0.028, 24, 12); w.translate(0.3 * Math.cos(a), 0.028, -0.3 * Math.sin(a)); P.geo("black", w); }
    return P.build();
  }, []);
  return <group position={pos} rotation={[0, ry, 0]}>{Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} />)}</group>;
};
/** the monitor: stand, arm, bezel; the panel (emissive screen texture) + the marker + the badge */
export const Monitor = ({ M, markerX, badge }) => {
  const scr = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: screenTex(), emissiveIntensity: 0.95, roughness: 0.35 }), []);
  const mk = useMemo(() => new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#FFFFFF", emissiveMap: markerTex(), map: markerTex(), alphaTest: 0.5, emissiveIntensity: 0.95 }), []);
  const bd = useMemo(() => new THREE.MeshBasicMaterial({ map: badgeTex(), transparent: true, opacity: 0, depthWrite: false, toneMapped: true }), []);
  bd.opacity = badge; bd.color.setScalar(0.92);
  const [mx, my] = sxy(markerX, SC.barY + SC.barH / 2 - 8 + MK.h / 2);
  const [bx, by] = sxy(BADGE.cx, BADGE.cy);
  return (
    <group position={[MON.x, MON.y, MON.z]}>
      <mesh position={[0, 0, -0.014]} material={M.black}><boxGeometry args={[MON.w + 0.018, MON.h + 0.018, 0.026]} /></mesh>
      <mesh position={[0, 0, -0.05]} material={M.black}><boxGeometry args={[0.36, 0.22, 0.05]} /></mesh>
      <mesh position={[0, -0.21, -0.09]} material={M.alu}><boxGeometry args={[0.06, 0.27, 0.025]} /></mesh>
      <mesh position={[0, -MON.y + TOP + 0.006, -0.08]} material={M.alu}><boxGeometry args={[0.26, 0.012, 0.2]} /></mesh>
      <mesh position={[0, -MON.h / 2 - 0.006, 0.0005]} material={M.plastic}><boxGeometry args={[MON.w + 0.018, 0.012, 0.004]} /></mesh>
      <mesh position={[0, 0, 0.0005]} material={scr}><planeGeometry args={[MON.w, MON.h]} /></mesh>
      <mesh position={[mx, my, 0.0055]} material={mk}><planeGeometry args={[MK.w * PX, MK.h * PX]} /></mesh>
      {badge > 0.004 && <mesh position={[bx, by, 0.0065]} material={bd} renderOrder={4}><planeGeometry args={[BADGE.w * PX, BADGE.h * PX]} /></mesh>}
    </group>
  );
};
export const CutoffOffice = ({ markerX, badge }) => {
  const M = useMats();
  const G = useMemo(build, []);
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#DCE8F2", transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0, clearcoat: 1, depthWrite: false }), []);
  const label = useMemo(() => new THREE.MeshStandardMaterial({ map: folderLabelTex(), roughness: 0.8 }), []);
  const blob = useMemo(() => new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.45 }), []);
  return (
    <group>
      {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={M[k]} userData={k === "ceil" || k === "panelLight" ? { noShadow: true } : undefined} />)}
      <mesh position={[-0.1, 1.33, -2.2]} material={glass} renderOrder={2}><planeGeometry args={[5.8, 2.6]} /></mesh>
      <mesh position={[-0.1, 1.15, -2.17]} material={M.frost} renderOrder={1}><planeGeometry args={[5.8, 0.09]} /></mesh>
      <Monitor M={M} markerX={markerX} badge={badge} />
      <mesh position={[0, TOP + 0.001, -0.5]} rotation={[-Math.PI / 2, 0, 0]} material={blob}><planeGeometry args={[0.4, 0.3]} /></mesh>
      {/* the folder LOAN APPLICATION (closed, on the right), a mug, pens in the cup */}
      <group position={[0.52, TOP + 0.006, -0.2]} rotation={[0, -0.22, 0]}>
        <mesh material={M.folder}><boxGeometry args={[0.235, 0.012, 0.31]} /></mesh>
        <mesh position={[0, 0.0063, -0.07]} rotation={[-Math.PI / 2, 0, 0]} material={label}><planeGeometry args={[0.17, 0.033]} /></mesh>
      </group>
      <group position={[-0.62, TOP, -0.12]}>
        <mesh position={[0, 0.05, 0]} material={M.mug}><cylinderGeometry args={[0.041, 0.038, 0.1, 48]} /></mesh>
        <mesh position={[0, 0.1005, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M.coffee}><circleGeometry args={[0.035, 48]} /></mesh>
        <mesh position={[0.048, 0.052, 0]} material={M.mug}><torusGeometry args={[0.024, 0.006, 16, 48, Math.PI]} /></mesh>
      </group>
      {[0, 1, 2].map((i) => <mesh key={i} position={[0.62 + 0.012 * (i - 1), TOP + 0.14, -0.45 + 0.01 * (i % 2)]} rotation={[0.08 * (i - 1), 0, 0.1 * (i - 1)]} material={M.pens[i]}><cylinderGeometry args={[0.0045, 0.0045, 0.15, 24]} /></mesh>)}
      <Chair M={M} pos={[0.62, 0, 0.62]} ry={Math.PI - 0.5} />
      {/* overcast daylight through the window wall, the ceiling panels' even light */}
      <directionalLight position={[-12, 9, 3]} intensity={0.9} color="#E4ECF7" />
      <pointLight position={[0, 2.6, -0.6]} intensity={5} distance={6} decay={2} color="#F4F7FF" />
    </group>
  );
};
