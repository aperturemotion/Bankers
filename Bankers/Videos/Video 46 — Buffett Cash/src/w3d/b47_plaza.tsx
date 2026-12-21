// @ts-nocheck
// ★ V46 builder B — THE PLAZA IN FRONT OF THE VAULT (honest1, honest2): one place. Polished granite floor (CC0 granite_tile), the vault
//   wall (b47_vault), the big factory model on its plinth across the plaza on the door's axis (honest1), a row of four business models
//   to the LEFT of the door along the wall (honest2; V's door swings open to the right), and a cast-bronze wall plaque above them: EARNING / BILL RATES.
//   Local frame = b47_vault's: wall face z 0, door axis x 0, plaza toward +z.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd } from "./kit";
import { FIGURE } from "./fonts3d";
import { pbr, preload } from "./b47_pbr";
import { VaultWall, VaultInside, DOOR } from "./b47_vault";
import { Plinth, BigFactory, BIG, SMALL, Store, Plant, Tower, Depot } from "./b47_models";

preload(["granite_tile", "Metal009", "painted_plaster_wall"]);
export const BIGAT = { x: 0, z: 13.2, ry: 0 };
export const ROW = { z: 2.7, xs: [-10.75, -9.0, -7.25, -5.5] };
export const PLAQUE = { x: -8.1, y: 4.35, w: 3.3, h: 1.35 };
let PM = null;
const mats = () => {
  if (PM) return PM;
  PM = {
    floor: new THREE.MeshStandardMaterial({ ...pbr("granite_tile", 12, 12), color: "#B7C0CC", roughness: 0.35, envMapIntensity: 0.7 }),
    plaque: new THREE.MeshStandardMaterial({ map: plaqueTex(), ...{ normalMap: pbr("Metal009", 1, 1).normalMap }, metalness: 0.85, roughness: 0.38 }),
    bronze: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 1, 0.3), color: "#8A6A3A", metalness: 0.9, roughness: 0.35 }),
  };
  return PM;
};
const plaqueTex = () => canvasTex("b47_plaque", 2048, 840, (c, w, h) => {
  // cast bronze: a dark patinated field, raised polished letters and a raised double border
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#5C4526"); g.addColorStop(1, "#3E2D17");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "20,14,6" : "150,120,70"},${rnd(i + 1) * 0.12})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  const gold = c.createLinearGradient(0, 0, 0, h); gold.addColorStop(0, "#F1D58E"); gold.addColorStop(0.55, "#D3AE5E"); gold.addColorStop(1, "#B48D41");
  c.strokeStyle = gold; c.lineWidth = 14; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 5; c.strokeRect(62, 62, w - 124, h - 124);
  c.fillStyle = gold; c.textAlign = "center"; c.textBaseline = "alphabetic";
  if ("letterSpacing" in c) c.letterSpacing = "24px";
  const fit = (s, maxW, px) => { c.font = `400 ${px}px ${FIGURE}`; while (c.measureText(s).width > maxW) { px -= 6; c.font = `400 ${px}px ${FIGURE}`; } };
  // a shadow under the raised letters
  const txt = (s, y) => { c.save(); c.fillStyle = "rgba(10,6,2,0.7)"; c.fillText(s, w / 2 + 16, y + 6); c.restore(); c.fillText(s, w / 2 + 12, y); };
  fit("BILL RATES", w * 0.84, 330); txt("EARNING", 380); txt("BILL RATES", 735);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const Plaque = () => {
  const M = mats();
  return (
    <group position={[PLAQUE.x, PLAQUE.y, 0]}>
      <mesh material={[M.bronze, M.bronze, M.bronze, M.bronze, M.plaque, M.bronze]} position={[0, 0, 0.05]}><boxGeometry args={[PLAQUE.w, PLAQUE.h, 0.06]} /></mesh>
      {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([i, j]) => <mesh key={i + "" + j} material={M.bronze} position={[i * (PLAQUE.w / 2 - 0.09), j * (PLAQUE.h / 2 - 0.09), 0.087]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.03, 0.03, 0.014, 32]} /></mesh>)}
    </group>
  );
};
/** the whole place. deg/wheel: the door; grow(i) → 0..1 for the row models */
export const Plaza = ({ deg, wheel, bolt = 0, grow = () => 0, powderO = 1 }) => {
  const M = mats();
  const G = [Store, Plant, Tower, Depot];
  return (
    <group>
      <mesh material={M.floor} rotation-x={-Math.PI / 2} position={[0, 0, 14]}><planeGeometry args={[40, 28]} /></mesh>
      <VaultWall deg={deg} wheel={wheel} bolt={bolt}><VaultInside powderO={powderO} /></VaultWall>
      <Plaque />
      {/* the big model across the plaza */}
      <group position={[BIGAT.x, 0, BIGAT.z]} rotation-y={BIGAT.ry}>
        <Plinth w={BIG.w + 0.16} d={BIG.d + 0.16} h={BIG.h} />
        <group position={[0, BIG.h + 0.03, 0]}><BigFactory /></group>
      </group>
      {/* the row of four by the wall */}
      {ROW.xs.map((x, i) => { const C = G[i]; return (
        <group key={i} position={[x, 0, ROW.z]}>
          <Plinth w={SMALL.w + 0.1} d={SMALL.d + 0.1} h={SMALL.h} />
          <group position={[0, SMALL.h + 0.03, 0]}><C g={grow(i)} /></group>
        </group>
      ); })}
    </group>
  );
};
