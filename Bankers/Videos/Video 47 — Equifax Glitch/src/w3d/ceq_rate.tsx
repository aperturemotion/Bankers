// @ts-nocheck
// ★ V47 rev 2 I1 — THE RATE SHEET: a loan officer's desk at evening. Walnut desk, a navy leather desk pad, the printed lender RATE SHEET
//   (i1eq_print: real header, product lines, CREDIT SCORE / POINTS / MONTHLY P&I / RATE table, footnotes; no blurred lines) on a short stack
//   of papers, an amber acrylic line guide with printed ruler ticks on the 7.15 % tier (it slides up one tier to 7.40 % on "helps set"),
//   a ballpoint, a desk calculator with real legends on raised keys, a coffee mug, a brass banker's lamp with a green glass shade, manila
//   folders; behind: the monitor (a pricing-engine page with words), a window with blinds at dusk, a bookcase with binders.
//   Local metres; the desk top at y 0.77, its front edge at z 0.42 (the camera side).
import React, { useMemo } from "react";
import * as THREE from "three";
import { Parts, blobTex } from "./ceq_kit";
import { pbrMat } from "./ceq_pbr";
import { rnd } from "./kit";
import { duskTex } from "./ceq_print";
import { rateSheetTex, RS, guideTex, calcTex, lenderScreenTex } from "./i1eq_print";

export const TOP = 0.77;
export const SHEET = { x: -0.02, y: TOP + 0.005 + 0.0055, z: 0.02, w: 0.216, h: 0.2795, ry: 0.035 };
/** the z (sheet-local, before its small turn) of a rate row's centre */
export const rowZ = (i) => -SHEET.h / 2 + ((RS.rowY0 + i * RS.rowH + RS.rowH / 2) / RS.h) * SHEET.h;

const useMats = () => useMemo(() => ({
  walnut: pbrMat("american_walnut_veneer", [1 / 1.0, 1 / 1.0], { color: "#A47E62", rough: 0.8, ns: 0.7, phys: { clearcoat: 0.55, clearcoatRoughness: 0.25 } }),
  walnutDk: pbrMat("smoked_walnut_veneer", [1, 1], { color: "#7A5D4A", rough: 0.85, ns: 0.6, phys: { clearcoat: 0.4, clearcoatRoughness: 0.3 } }),
  pad: pbrMat("brown_leather", [1 / 0.2, 1 / 0.2], { color: "#22355A", rough: 0.7, ns: 0.6 }),
  carpet: pbrMat("Carpet012", [1 / 1.2, 1 / 1.2], { color: "#4F5F7C", rough: 1 }),
  wall: pbrMat("painted_plaster_wall", [1 / 2, 1 / 2], { color: "#6F8CB6", rough: 1, ns: 0.6 }),
  brass: pbrMat("Metal009", [3, 3], { color: "#C9A25A", rough: 0.28, metal: 1, env: 1.2 }),
  black: pbrMat("Metal009", [3, 3], { color: "#17191F", rough: 0.5, metal: 0.3 }),
  plastic: new THREE.MeshStandardMaterial({ color: "#2A2E36", roughness: 0.55 }),
  keys: new THREE.MeshStandardMaterial({ color: "#3A3F49", roughness: 0.6 }),
  keyLight: new THREE.MeshStandardMaterial({ color: "#C9CED6", roughness: 0.6 }),
  display: new THREE.MeshStandardMaterial({ color: "#7D8A78", roughness: 0.3 }),
  paper: new THREE.MeshStandardMaterial({ color: "#EFECE4", roughness: 0.9 }),
  manila: new THREE.MeshStandardMaterial({ color: "#D9C08A", roughness: 0.85 }),
  mug: new THREE.MeshPhysicalMaterial({ color: "#F2F2EE", roughness: 0.25, clearcoat: 0.8 }),
  mugBand: new THREE.MeshPhysicalMaterial({ color: "#0B2A5C", roughness: 0.25, clearcoat: 0.8 }),
  coffee: new THREE.MeshStandardMaterial({ color: "#2A160B", roughness: 0.15 }),
  shade: new THREE.MeshPhysicalMaterial({ color: "#0E5A36", roughness: 0.15, clearcoat: 1, emissive: "#0A3A22", emissiveIntensity: 0.5 }),
  shadeIn: new THREE.MeshStandardMaterial({ color: "#FFF2D6", emissive: "#FFD9A0", emissiveIntensity: 2.2, side: THREE.BackSide }),
  screen: new THREE.MeshStandardMaterial({ color: "#000000", roughness: 0.25, emissive: "#FFFFFF", emissiveMap: lenderScreenTex(), emissiveIntensity: 0.62 }),
  calcTop: new THREE.MeshStandardMaterial({ map: calcTex(), roughness: 0.5 }),
  calcKey: new THREE.MeshStandardMaterial({ map: calcTex(), roughness: 0.45 }),
  dusk: new THREE.MeshStandardMaterial({ map: duskTex(), emissive: "#FFFFFF", emissiveMap: duskTex(), emissiveIntensity: 0.7 }),
  slat: new THREE.MeshStandardMaterial({ color: "#C9D2DE", roughness: 0.6 }),
  binder: [new THREE.MeshStandardMaterial({ color: "#1C3766", roughness: 0.6 }), new THREE.MeshStandardMaterial({ color: "#2A2F3A", roughness: 0.6 }), new THREE.MeshStandardMaterial({ color: "#6B7B92", roughness: 0.6 })],
}), []);

const build = () => {
  const P = new Parts();
  P.box("carpet", -4, 4, -0.03, 0, -3, 4);
  P.box("wall", -4, 4, 0, 3, -1.95, -1.8);
  // the desk: a thick walnut top with a bevel, a modesty panel, two pedestals with drawers and brass pulls
  P.box("walnut", -0.85, 0.85, TOP - 0.04, TOP, -0.42, 0.42, 0.008);
  P.box("walnutDk", -0.8, 0.8, 0.12, TOP - 0.04, -0.4, -0.36);
  for (const s of [-1, 1]) {
    P.box("walnutDk", s * 0.62 - 0.21, s * 0.62 + 0.21, 0.02, TOP - 0.04, -0.38, 0.38, 0.006);
    for (let d = 0; d < 3; d++) { const y0 = 0.07 + d * 0.22; P.box("walnut", s * 0.62 - 0.19, s * 0.62 + 0.19, y0, y0 + 0.2, 0.38, 0.395, 0.004); P.box("brass", s * 0.62 - 0.05, s * 0.62 + 0.05, y0 + 0.14, y0 + 0.155, 0.395, 0.41, 0.003); }
  }
  // the leather desk pad with stitched leather ends
  P.box("pad", -0.34, 0.34, TOP, TOP + 0.005, -0.24, 0.26, 0.002);
  for (const s of [-1, 1]) P.box("pad", s > 0 ? 0.27 : -0.34, s > 0 ? 0.34 : -0.27, TOP + 0.005, TOP + 0.011, -0.24, 0.26, 0.003);
  // the calculator (right): body, a sloped display window (off), 5 × 5 keys
  const cx = 0.33, cz = -0.02;
  P.box("plastic", cx - 0.07, cx + 0.07, TOP, TOP + 0.022, cz - 0.095, cz + 0.095, 0.008);
  // manila folders (left, a short stack)
  for (let i = 0; i < 4; i++) P.boxC("manila", [-0.48 + 0.004 * i, TOP + 0.003 + i * 0.006, -0.12 + 0.003 * i], [0.24, 0.005, 0.31], 0.12 - 0.05 * i, 0.001);
  // the paper stack under the rate sheet (5 sheets of dressing)
  P.boxC("paper", [SHEET.x + 0.002, TOP + 0.005 + 0.0025, SHEET.z - 0.002], [0.215, 0.005, 0.279], SHEET.ry + 0.02, 0.0005);
  // the window behind (dusk), its frame and blinds half down; a bookcase to the left with binders
  P.box("dusk", -0.2, 1.6, 0.9, 2.5, -1.8, -1.79);
  P.box("walnutDk", -0.26, 1.66, 0.84, 0.9, -1.8, -1.68, 0.01); P.box("walnutDk", -0.26, 1.66, 2.5, 2.56, -1.8, -1.72, 0.01);
  for (const x of [-0.23, 0.7, 1.63]) P.box("walnutDk", x - 0.03, x + 0.03, 0.9, 2.5, -1.8, -1.73, 0.005);
  for (let y = 1.9; y < 2.5; y += 0.035) P.box("slat", -0.18, 1.58, y, y + 0.025, -1.76, -1.755);
  P.box("walnutDk", -2.3, -0.6, 0, 2.2, -1.8, -1.45, 0.01);
  for (let sh = 0; sh < 5; sh++) {
    P.box("walnut", -2.26, -0.64, 0.05 + sh * 0.43, 0.08 + sh * 0.43, -1.78, -1.44, 0.004);
    let x = -2.22; let i = 0;
    while (x < -0.72) { const w = 0.05 + 0.03 * rnd(sh * 31 + i); const h = 0.28 + 0.06 * rnd(sh * 17 + i); P.box("b" + Math.floor(rnd(sh * 7 + i * 3) * 3), x, x + w, 0.08 + sh * 0.43, 0.08 + sh * 0.43 + h, -1.74, -1.5, 0.004); x += w + 0.006; i++; }
  }
  return P.build();
};
const Mug = ({ M, pos }) => (
  <group position={pos}>
    <mesh position={[0, 0.05, 0]} material={M.mug}><cylinderGeometry args={[0.042, 0.039, 0.1, 48, 1, true]} /></mesh>
    <mesh position={[0, 0.05, 0]} material={M.mug}><cylinderGeometry args={[0.037, 0.035, 0.098, 48, 1, true]} /></mesh>
    <mesh position={[0, 0.003, 0]} material={M.mug}><cylinderGeometry args={[0.039, 0.039, 0.006, 48]} /></mesh>
    <mesh position={[0, 0.06, 0]} material={M.mugBand}><cylinderGeometry args={[0.0425, 0.0415, 0.025, 48, 1, true]} /></mesh>
    <mesh position={[0, 0.099, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.mug}><torusGeometry args={[0.0395, 0.0025, 12, 48]} /></mesh>
    <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M.coffee}><circleGeometry args={[0.036, 48]} /></mesh>
    <mesh position={[0.05, 0.052, 0]} material={M.mug}><torusGeometry args={[0.025, 0.006, 16, 48, Math.PI]} /></mesh>
  </group>
);
const Lamp = ({ M, pos }) => (
  <group position={pos} rotation={[0, 0.5, 0]}>
    <mesh position={[0, 0.012, 0]} material={M.brass}><cylinderGeometry args={[0.07, 0.085, 0.024, 48]} /></mesh>
    <mesh position={[0, 0.2, 0]} material={M.brass}><cylinderGeometry args={[0.009, 0.009, 0.36, 32]} /></mesh>
    <mesh position={[0, 0.38, 0]} rotation={[0, 0, Math.PI / 2]} material={M.brass}><cylinderGeometry args={[0.006, 0.006, 0.3, 32]} /></mesh>
    <mesh position={[0, 0.39, 0]} scale={[1.9, 0.62, 0.62]} material={M.shade}><sphereGeometry args={[0.1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    <mesh position={[0, 0.389, 0]} scale={[1.85, 0.58, 0.58]} material={M.shadeIn}><sphereGeometry args={[0.1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
  </group>
);
// the calculator: body top printed with calcTex (display, labels, key wells), 20 raised keys whose tops carry the same atlas (real legends)
const CX = 0.33, CZ = -0.02, CW = 0.14, CD = 0.19, TW = 512, TH = 720;
const keyGeo = (px, py, pw, ph) => {
  const w = pw / TW * CW, d = ph / TH * CD, g = new THREE.BoxGeometry(w, 0.006, d), uv = g.attributes.uv;
  const set = (i, u, v) => uv.setXY(i, (px + u * pw) / TW, 1 - (py + (1 - v) * ph) / TH);
  set(8, 0, 1); set(9, 1, 1); set(10, 0, 0); set(11, 1, 0); uv.needsUpdate = true;
  return { g, x: CX - CW / 2 + (px + pw / 2) / TW * CW, z: CZ - CD / 2 + (py + ph / 2) / TH * CD };
};
const CalcKeys = ({ M }) => {
  const keys = useMemo(() => { const a = []; for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) a.push(keyGeo(30 + i * 118, 230 + r * 96, 100, 78)); return a; }, []);
  return (
    <group>
      <mesh position={[CX, TOP + 0.0222, CZ]} rotation={[-Math.PI / 2, 0, 0]} material={M.calcTop}><planeGeometry args={[CW - 0.004, CD - 0.004]} /></mesh>
      {keys.map((k, i) => <mesh key={i} geometry={k.g} position={[k.x, TOP + 0.0245, k.z]} material={M.calcKey} />)}
    </group>
  );
};
/** the amber acrylic reading guide: lies on the sheet; its local z follows the tier */
export const Guide = ({ z }) => {
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#FFC766", transparent: true, opacity: 0.3, roughness: 0.15, clearcoat: 1, depthWrite: false }), []);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C9741A", roughness: 0.3 }), []);
  const ticks = useMemo(() => new THREE.MeshBasicMaterial({ map: guideTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), []);
  return (
    <group position={[0, 0.0022, z]}>
      <mesh material={mat} renderOrder={3} userData={{ noShadow: true }}><boxGeometry args={[0.26, 0.003, 0.026]} /></mesh>
      <mesh position={[0, 0.00155, 0]} rotation={[-Math.PI / 2, 0, 0]} material={ticks} renderOrder={4} userData={{ noShadow: true }}><planeGeometry args={[0.26, 0.0254]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[0, 0.0005, s * 0.0137]} material={edge}><boxGeometry args={[0.26, 0.0035, 0.0014]} /></mesh>)}
    </group>
  );
};
export const RateDesk = ({ guideZ }) => {
  const M = useMats();
  const G = useMemo(build, []);
  const sheetMat = useMemo(() => new THREE.MeshStandardMaterial({ map: rateSheetTex(), roughness: 0.92 }), []);
  const blob = useMemo(() => new THREE.MeshBasicMaterial({ map: blobTex(), transparent: true, depthWrite: false, opacity: 0.5 }), []);
  return (
    <group>
      {Object.entries(G).map(([k, g]) => <mesh key={k} geometry={g} material={k[0] === "b" && k.length === 2 ? M.binder[+k[1]] : M[k]} />)}
      {/* the rate sheet (top page) and its guide */}
      <group position={[SHEET.x, SHEET.y, SHEET.z]} rotation={[0, SHEET.ry, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} material={sheetMat}><planeGeometry args={[SHEET.w, SHEET.h]} /></mesh>
        <Guide z={guideZ} />
      </group>
      {/* a ballpoint pen beside the sheet */}
      <group position={[0.17, TOP + 0.005 + 0.0056, 0.1]} rotation={[0, -0.35, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={M.black}><cylinderGeometry args={[0.0055, 0.0055, 0.13, 32]} /></mesh>
        <mesh position={[0.07, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={M.brass}><cylinderGeometry args={[0.0056, 0.0015, 0.014, 32]} /></mesh>
        <mesh position={[-0.03, 0.007, 0]} material={M.brass}><boxGeometry args={[0.045, 0.0016, 0.0028]} /></mesh>
      </group>
      <Mug M={M} pos={[0.47, TOP, -0.25]} />
      <Lamp M={M} pos={[-0.55, TOP, -0.3]} />
      {/* the monitor at the back of the desk, turned away to the right */}
      <group position={[0.45, TOP, -0.33]} rotation={[0, -0.55, 0]}>
        <mesh position={[0, 0.006, 0]} material={M.black}><boxGeometry args={[0.22, 0.012, 0.16]} /></mesh>
        <mesh position={[0, 0.14, -0.02]} material={M.black}><boxGeometry args={[0.04, 0.26, 0.02]} /></mesh>
        <mesh position={[0, 0.3, 0.0]} material={M.black}><boxGeometry args={[0.56, 0.33, 0.025]} /></mesh>
        <mesh position={[0, 0.3, 0.0131]} material={M.screen}><planeGeometry args={[0.54, 0.305]} /></mesh>
      </group>
      <mesh position={[-0.55, TOP + 0.001, -0.3]} rotation={[-Math.PI / 2, 0, 0]} material={blob}><planeGeometry args={[0.3, 0.3]} /></mesh>
      <CalcKeys M={M} />
      {/* the lamp's warm pool on the desk, a cool fill from the window */}
      <pointLight position={[-0.5, TOP + 0.3, -0.25]} intensity={1.6} distance={2.5} decay={2} color="#FFD3A0" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.002} />
      <pointLight position={[0.8, 2.0, -1.2]} intensity={2.2} distance={6} decay={2} color="#8FB4EA" />
    </group>
  );
};
