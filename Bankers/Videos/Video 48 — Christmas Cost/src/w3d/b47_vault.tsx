// @ts-nocheck
// ★ V46 builder B — THE VAULT IN THE PLAZA (honest1, honest2). The door + frame + wall are builder V's SHARED VaultDoor47 (v47_door.tsx,
//   copied unchanged from /dev/shm/m46/SHARED); VaultWall below wraps it. (The earlier same-footprint stand-in DoorLeaf is kept unused: a 6-m round vault door of dark-blue painted steel (CC0 blue_metal_plate) with a brushed-steel bolt ring and 24 locking
//   bolts on its edge (CC0 Metal009), a spoked control wheel, a brass BERKSHIRE HATHAWAY INC. band, a hinge column on the left; in a
//   riveted steel collar set in a board-formed concrete wall (CC0 concrete_slab_wall). Behind it: a steel-lined vault (CC0
//   MetalPlates003, concrete_floor_worn_001) with loads of banded $100 bricks on steel pallets running back into the dark; the front
//   load in the doorway carries a paper band: DRY POWDER.
//   Local frame: the wall's face at z 0 (plaza +z, vault −z), the door's axis on x 0 at height DOOR.cy, floor y 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { canvasTex, rnd, clamp01 } from "./kit";
import { SERIF, FIGURE, BODY } from "./fonts3d";
import { pbr, preload } from "./b47_pbr";
import { MoneyLoad, loadSize } from "./b47_money";
import { VaultDoor47, D47 } from "./v47_door";

preload(["blue_metal_plate", "Metal009", "concrete_slab_wall", "MetalPlates003", "concrete_floor_worn_001", "granite_tile"]);
export const DOOR = { cy: D47.cy, r: D47.R, ro: 3.62, t: 0.62, hinge: [-3.9, 0.55] };
// the vault's floor is level with the bore's foot (the bore r 2.88 about cy 3.6 → 0.72 m) plus 2 cm
export const VFLOOR = D47.cy - D47.bore + 0.02;
const SEG = 128;
let VM = null;
const vmats = () => {
  if (VM) return VM;
  VM = {
    paint: new THREE.MeshStandardMaterial({ ...pbr("blue_metal_plate", 3, 3), color: "#2C5499", metalness: 0.15, roughness: 0.48 }),
    steel: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 3, 1), color: "#D4DAE2", metalness: 0.7, roughness: 0.34 }),
    dark: new THREE.MeshStandardMaterial({ color: "#1B222C", metalness: 0.6, roughness: 0.5 }),
    brass: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 2, 1), color: "#D4AF5F", metalness: 1, roughness: 0.25 }),
    wall: new THREE.MeshStandardMaterial({ ...pbr("concrete_slab_wall", 6, 3), color: "#6E84A8", roughness: 0.85 }),
    lining: new THREE.MeshStandardMaterial({ ...pbr("MetalPlates003", 4, 2), color: "#7E8C9C", metalness: 0.6, roughness: 0.45 }),
    vfloor: new THREE.MeshStandardMaterial({ ...pbr("concrete_floor_worn_001", 3, 5), color: "#9AA0A6", roughness: 0.6 }),
  };
  return VM;
};
// the mark: BERKSHIRE HATHAWAY INC. in spaced serif capitals, engraved into a brass band
const markTex = () => canvasTex("b47_bhmark", 4096, 512, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#E6C77F"); g.addColorStop(0.5, "#C9A253"); g.addColorStop(1, "#A9853E");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(255,240,200,${rnd(i) * 0.08})`; c.fillRect(rnd(i + 1) * w, rnd(i + 2) * h, 30 + rnd(i + 3) * 120, 1); }
  c.strokeStyle = "#5A4318"; c.lineWidth = 8; c.strokeRect(24, 24, w - 48, h - 48); c.lineWidth = 3; c.strokeRect(48, 48, w - 96, h - 96);
  c.fillStyle = "#3A2A0C"; c.textAlign = "center"; c.textBaseline = "middle";
  if ("letterSpacing" in c) c.letterSpacing = "30px";
  let px = 300; c.font = `400 ${px}px ${SERIF}`; while (c.measureText("BERKSHIRE HATHAWAY INC.").width > w * 0.88) { px -= 8; c.font = `400 ${px}px ${SERIF}`; }
  c.fillText("BERKSHIRE HATHAWAY INC.", w / 2 + 15, h / 2 + 12);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
/** the door, closed pose: face at z ≈ +0.28 (proud of the collar), its plug reaching back into the opening */
const DoorLeaf = ({ wheel = 0 }) => {
  const M = vmats();
  const mark = useMemo(() => new THREE.MeshStandardMaterial({ map: markTex(), metalness: 0.85, roughness: 0.32 }), []);
  const R = DOOR.r;
  const bolts = useMemo(() => Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2), []);
  return (
    <group>
      {/* the plug (stepped): the face disc, a chamfer, the body reaching back */}
      <mesh material={M.paint} position={[0, 0, 0.27]}><circleGeometry args={[R - 0.06, SEG]} /></mesh>
      <mesh material={M.steel} position={[0, 0, 0.13]} rotation-x={Math.PI / 2}><cylinderGeometry args={[R - 0.06, R - 0.02, 0.28, SEG, 1, true]} /></mesh>
      <mesh material={M.dark} position={[0, 0, -0.32]} rotation-x={Math.PI / 2}><cylinderGeometry args={[R - 0.02, R - 0.12, 0.62, SEG, 1, true]} /></mesh>
      <mesh material={M.dark} position={[0, 0, -0.63]} rotation-x={-Math.PI / 2}><circleGeometry args={[R - 0.12, SEG]} /></mesh>
      {/* the brushed-steel bolt ring on the face, and the 24 locking bolts proud of the plug's edge */}
      <mesh material={M.steel} position={[0, 0, 0.278]}><ringGeometry args={[R - 0.55, R - 0.22, SEG]} /></mesh>
      {bolts.map((a, i) => (
        <group key={i} rotation-z={a}>
          <mesh material={M.steel} position={[R - 0.38, 0, 0.29]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 0.03, 32]} /></mesh>
          <mesh material={M.steel} position={[R + 0.02, 0, -0.2]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.075, 0.075, 0.16, 32]} /></mesh>
        </group>
      ))}
      {/* the brass mark band across the face, above the wheel */}
      <mesh material={mark} position={[0, 1.15, 0.282]}><planeGeometry args={[4.1, 0.51]} /></mesh>
      {/* the control wheel: hub, five spokes, a rim, the spindle */}
      <group position={[0, -0.15, 0.3]} rotation-z={wheel}>
        <mesh material={M.steel} rotation-x={Math.PI / 2} position={[0, 0, 0.06]}><cylinderGeometry args={[0.2, 0.24, 0.12, 64]} /></mesh>
        <mesh material={M.steel} position={[0, 0, 0.22]}><torusGeometry args={[0.95, 0.055, 24, 128]} /></mesh>
        {Array.from({ length: 5 }, (_, i) => (
          <group key={i} rotation-z={(i / 5) * Math.PI * 2}>
            <mesh material={M.steel} position={[0.48, 0, 0.16]} rotation-z={Math.PI / 2} rotation-y={0}><cylinderGeometry args={[0.035, 0.045, 0.8, 24]} /></mesh>
          </group>
        ))}
        <mesh material={M.brass} rotation-x={Math.PI / 2} position={[0, 0, 0.15]}><cylinderGeometry args={[0.1, 0.1, 0.06, 48]} /></mesh>
      </group>
      {/* the hinge arm reaching from the hinge column to the door */}
      <mesh material={M.steel} position={[-R - 0.35, 0.9, 0.42]}><boxGeometry args={[1.0, 0.36, 0.3]} /></mesh>
      <mesh material={M.steel} position={[-R - 0.35, -0.9, 0.42]}><boxGeometry args={[1.0, 0.36, 0.3]} /></mesh>
    </group>
  );
};
/** V's door in its frame and wall, and the vault behind; deg = door open angle (degrees), wheel = radians, bolt = 1 thrown … 0 withdrawn */
export const VaultWall = ({ deg = 0, wheel = 0, bolt = 0, children }) => (
  <group>
    <VaultDoor47 deg={deg} wheel={wheel} bolt={bolt} wall={{ x0: -16, x1: 16, h: 13 }} />
    <group position={[0, VFLOOR, 0]}>{children}</group>
  </group>
);
// ── the vault behind the wall: lining, floor, ceiling lamps, loads of bricks in two rows; the front load's DRY POWDER band ─────────
export const VAULT = { x0: -6, x1: 6, z0: -D47.wt - 0.02, z1: -22, h: 7.5 };
const powderTex = () => canvasTex("b47_drypowder", 2048, 700, (c, w, h) => {
  c.fillStyle = "#E4DECF"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rnd(i) < 0.5 ? "120,105,80" : "255,255,255"},${rnd(i + 1) * 0.06})`; c.fillRect(rnd(i + 2) * w, rnd(i + 3) * h, 2, 2); }
  c.fillStyle = "#0E3E86"; c.fillRect(0, 26, w, 12); c.fillRect(0, h - 38, w, 12);
  c.textAlign = "center"; c.textBaseline = "middle";
  if ("letterSpacing" in c) c.letterSpacing = "16px";
  let px = 520; c.font = `400 ${px}px ${FIGURE}`; while (c.measureText("DRY POWDER").width > w * 0.9) { px -= 8; c.font = `400 ${px}px ${FIGURE}`; }
  c.fillText("DRY POWDER", w / 2 + 8, h / 2 + 10);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
});
const VPallet = () => {
  const M = vmats();
  return (
    <group>
      <mesh material={M.steel} position={[0, 0.13, 0]}><boxGeometry args={[1.1, 0.02, 1.1]} /></mesh>
      {[-1, 0, 1].map((k) => <mesh key={k} material={M.paint} position={[k * 0.43, 0.06, 0]}><boxGeometry args={[0.1, 0.12, 1.0]} /></mesh>)}
    </group>
  );
};
export const POWDER = { x: 0, z: -2.6, courses: 14, band: { y: 0.95, h: 0.5 } };
export const VaultInside = ({ powderO = 1 }) => {
  const M = vmats();
  const pt = useMemo(() => new THREE.MeshStandardMaterial({ map: powderTex(), roughness: 0.86 }), []);
  const pe = useMemo(() => new THREE.MeshStandardMaterial({ color: "#E0D9C8", roughness: 0.9 }), []);
  const S = loadSize(3, 3, POWDER.courses);
  const loads = [];
  // two rows of loads running back, staggered heights
  for (let r = 0; r < 7; r++) for (const x of [-3.4, -2.0, 2.0, 3.4]) loads.push({ x, z: -2.2 - r * 2.2, c: 10 + Math.floor(rnd(r * 7 + x * 3) * 8), s: r * 10 + Math.round(x * 3) + 50 });
  for (let r = 1; r < 7; r++) loads.push({ x: 0, z: -2.6 - r * 2.2, c: 12 + Math.floor(rnd(r * 13) * 6), s: r + 90 });
  return (
    <group>
      <mesh material={M.vfloor} rotation-x={-Math.PI / 2} position={[0, 0.001, (VAULT.z0 + VAULT.z1) / 2]}><planeGeometry args={[VAULT.x1 - VAULT.x0, VAULT.z0 - VAULT.z1]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} material={M.lining} position={[k * VAULT.x1, VAULT.h / 2, (VAULT.z0 + VAULT.z1) / 2]} rotation-y={-k * Math.PI / 2}><planeGeometry args={[VAULT.z0 - VAULT.z1, VAULT.h]} /></mesh>)}
      <mesh material={M.lining} position={[0, VAULT.h, (VAULT.z0 + VAULT.z1) / 2]} rotation-x={Math.PI / 2}><planeGeometry args={[VAULT.x1 - VAULT.x0, VAULT.z0 - VAULT.z1]} /></mesh>
      <mesh material={M.lining} position={[0, VAULT.h / 2, VAULT.z1]}><planeGeometry args={[VAULT.x1 - VAULT.x0, VAULT.h]} /></mesh>
      {loads.map((l, i) => (
        <group key={i} position={[l.x, 0, l.z]}>
          <VPallet />
          <group position={[0, 0.141, 0]}><MoneyLoad bi={3} bj={3} courses={l.c} kind="tsy" seed={l.s} /></group>
        </group>
      ))}
      {/* the front load on the door's axis, in the doorway's light: its paper band DRY POWDER */}
      <group position={[POWDER.x, 0, POWDER.z]}>
        <VPallet />
        <group position={[0, 0.141, 0]}>
          <MoneyLoad bi={3} bj={3} courses={POWDER.courses} kind="tsy" seed={77} />
          {powderO > 0.003 && (() => { const op = powderO >= 0.999; for (const m of [pt, pe]) { m.transparent = !op; m.opacity = powderO; m.depthWrite = op; } return (
            <mesh material={[pe, pe, pe, pe, pt, pe]} position={[0, POWDER.band.y + 0.04 * (1 - powderO), 0]}><boxGeometry args={[S.w + 0.014, POWDER.band.h, S.d + 0.014]} /></mesh>); })()}
        </group>
      </group>
      {/* ceiling lamps: steel shades in a line down the aisle (the light comes from the station's point lights) */}
      {[-3, -7.5, -12, -16.5].map((z) => (
        <group key={z} position={[0, VAULT.h - 0.6, z]}>
          <mesh material={M.steel} position={[0, 0.3, 0]}><cylinderGeometry args={[0.012, 0.012, 0.6, 8]} /></mesh>
          <mesh material={M.paint} position={[0, -0.05, 0]}><coneGeometry args={[0.35, 0.25, 48, 1, true]} /></mesh>
          <mesh position={[0, -0.12, 0]}><circleGeometry args={[0.28, 48]} /><meshBasicMaterial color="#FFE7C2" side={THREE.DoubleSide} /></mesh>
        </group>
      ))}
    </group>
  );
};
