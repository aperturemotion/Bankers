// @ts-nocheck
// ★ V46 builder T — THE LOAN AND THE BILL: one place for both stations (loan, steps), origin [1600, 0, 0].
//   A long polished-marble gallery runs from the vault's loading door (z 0, the round door open toward the gallery) to the front of the
//   US TREASURY at its far end (the Treasury Building in Washington is the model: a three-step stone base (crepidoma), six fluted Ionic
//   columns, a three-fascia architrave, the frieze inscribed US TREASURY, a dentil cornice and a pediment, bronze doors in an ashlar wall,
//   the bronze Treasury seal above them). Navy panelled side walls with pilasters and brass sconces; brass floor rails from the vault to
//   the steps. THE BRICK rides out on a brass-and-walnut rail cart; on the steps it climbs MONTH 1 / MONTH 2 / MONTH 3 (carved, gilded
//   tablets set in the risers). Local frame: x across, y up, z from the vault (0) to the Treasury (+).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clamp01, ease, smoother, rnd } from "./kit";
import { tpbr, tnormal, trough } from "./t47_pbr";
import { sealTex, tagTex, interestTex, riserTex, friezeTex, TAG, TABLET, STONE } from "./t47_tex";
import { Brick, BRICK, stackMesh, BUN } from "./t47_money";
import { VaultDoor } from "./t47_vdoor";

// ── the layout ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const G = { hw: 7.0, wallH: 8.0, zEnd: 13.4 };
export const S = { z0: 8.0, rise: 0.4, tread: 0.8, n: 3 };                 // the crepidoma: riser i at z0 + i·tread, tread i top at (i+1)·rise
export const STY = { y: S.rise * S.n, z0: S.z0 + (S.n - 1) * S.tread, z1: 12.6 };  // the stylobate (top step): y 1.2, z 9.6 … 12.6
export const COL = { z: 10.35, xs: [-5.5, -3.3, -1.1, 1.1, 3.3, 5.5], r: 0.36, h: 5.0 };
export const WALL_Z = 11.8;                                                // the portico's back wall (its face)
export const ENT = { y0: STY.y + COL.h, arch: 0.5, frieze: 0.5, corn: 0.42, zf: 9.95 };
export const DOORW = { w: 2.0, h: 3.0 };
export const SEAL = { y: STY.y + DOORW.h + 0.45 + 0.78, r: 0.72 };      // centre 5.43, top 6.15 < the architrave (6.2)
export const RAIL = { x: 0.3, z0: -6, z1: S.z0 - 0.05 };
export const CART = { w: 0.8, d: 0.56, deck: 0.2, wheel: 0.06 };
export const CART_STOP = S.z0 - 0.1 - CART.d / 2;                          // 7.62: the cart's centre when it stops at the bottom riser

// ── materials ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
let MM = null;
export const setMats = () => {
  if (MM) return MM;
  MM = {
    floor: tpbr("Marble012", [7, 7], { color: "#B9C3D2", rough: 0.55, ns: 0.6, env: 0.9, extra: { roughness: 0.6 } }),
    runner: tpbr("marble_01", [2, 8], { color: "#7C8796", rough: 0.9, ns: 0.6 }),
    wall: tpbr("painted_plaster_wall", [6, 4], { color: "#27457A", rough: 1, ns: 0.8 }),
    panel: tpbr("painted_plaster_wall", [1, 2], { color: "#2D4E86", rough: 1, ns: 0.8 }),
    trim: tpbr("painted_plaster_wall", [3, 0.3], { color: "#3A5D96", rough: 0.9, ns: 0.6 }),
    stone: tpbr("marble_01", [3, 3], { color: "#BDB5A6", rough: 1, ns: 0.9 }),
    stoneCol: tpbr("sandstone_blocks_04", [1, 3], { color: "#BBB4A6", rough: 1, ns: 0.7, gray: true }),
    stoneStep: tpbr("sandstone_blocks_04", [6, 1], { color: "#B3AC9F", rough: 1, ns: 0.8, gray: true }),
    stoneTop: tpbr("sandstone_blocks_04", [6, 2], { color: "#B8B1A4", rough: 1, ns: 0.8, gray: true }),
    trimStone: tpbr("sandstone_blocks_04", [4, 0.5], { color: "#BFB8AB", rough: 1, ns: 0.6, gray: true }),
    brass: tpbr("Metal009", [1, 1], { color: "#D9AA58", rough: 0.28, metal: 1, ns: 0.35, env: 1.1 }),
    bronze: tpbr("Metal009", [1, 2], { color: "#7A5630", rough: 0.42, metal: 0.95, ns: 0.6, env: 0.9 }),
    steel: tpbr("Metal009", [1, 1], { color: "#6D7684", rough: 0.4, metal: 0.9, ns: 0.4 }),
    walnut: tpbr("smoked_walnut_veneer", [1, 1], { color: "#C8A080", rough: 0.55, ns: 0.6 }),
    shade: new THREE.MeshStandardMaterial({ color: "#F6E2BC", emissive: new THREE.Color("#FFC878"), emissiveIntensity: 1.6, roughness: 0.9 }),
  };
  const sm = sealTex();
  MM.seal = new THREE.MeshStandardMaterial({ map: sm, bumpMap: sm, bumpScale: 2.0, color: "#FFFFFF", roughness: 0.42, metalness: 0.85, envMapIntensity: 1.0 });
  MM.frieze = new THREE.MeshStandardMaterial({ map: friezeTex(), normalMap: tnormal("marble_01", [4, 0.5]), roughness: 0.9, color: "#FFFFFF" });
  MM.risers = [1, 2, 3].map((n) => new THREE.MeshStandardMaterial({ map: riserTex(n), normalMap: tnormal("sandstone_blocks_04", [1.5, 0.3]), roughness: 0.92, color: "#FFFFFF" }));
  return MM;
};

// ── the gallery: floor (marble with a darker runner along the rails), brass rails, panelled navy walls with pilasters and sconces ─
const Sconce = ({ p, ry }) => {
  const M = setMats();
  return (
    <group position={p} rotation-y={ry}>
      <mesh material={M.brass} position={[0, 0, 0.012]}><boxGeometry args={[0.16, 0.3, 0.024]} /></mesh>
      <mesh material={M.brass} position={[0, -0.04, 0.12]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.012, 0.012, 0.2, 16]} /></mesh>
      <mesh material={M.brass} position={[0, 0.02, 0.22]}><cylinderGeometry args={[0.02, 0.026, 0.12, 24]} /></mesh>
      <mesh material={M.shade} position={[0, 0.17, 0.22]}><cylinderGeometry args={[0.09, 0.14, 0.2, 48, 1, true]} /></mesh>
      <mesh material={M.brass} position={[0, 0.27, 0.22]}><torusGeometry args={[0.09, 0.006, 8, 48]} /></mesh>
    </group>
  );
};
const SideWall = ({ side }) => {
  const M = setMats();
  const x = side * G.hw, ry = -side * Math.PI / 2, items = [];
  const zs = [1.5, 4.5, 7.5, 10.5, 13.0];
  zs.forEach((z, i) => {
    // pilaster with its base and capital
    items.push(<mesh key={"p" + i} material={M.trim} position={[x - side * 0.08, G.wallH / 2, z]}><boxGeometry args={[0.16, G.wallH, 0.56]} /></mesh>);
    items.push(<mesh key={"pb" + i} material={M.trim} position={[x - side * 0.11, 0.2, z]}><boxGeometry args={[0.22, 0.4, 0.66]} /></mesh>);
    items.push(<mesh key={"pc" + i} material={M.trim} position={[x - side * 0.11, 6.35, z]}><boxGeometry args={[0.22, 0.3, 0.66]} /></mesh>);
    if (i < zs.length - 1) {
      const zm = (z + zs[i + 1]) / 2, w = zs[i + 1] - z - 0.9;
      // a raised panel with its moulding frame between pilasters, above the dado
      items.push(<mesh key={"rp" + i} material={M.panel} position={[x - side * 0.03, 3.4, zm]}><boxGeometry args={[0.06, 3.6, w - 0.3]} /></mesh>);
      [[0, 1.6], [0, 5.2]].forEach(([, y], k) => items.push(<mesh key={"mh" + i + k} material={M.brass} position={[x - side * 0.075, y, zm]}><boxGeometry args={[0.03, 0.035, w - 0.2]} /></mesh>));
      [-1, 1].forEach((k) => items.push(<mesh key={"mv" + i + k} material={M.brass} position={[x - side * 0.075, 3.4, zm + k * (w / 2 - 0.1)]}><boxGeometry args={[0.03, 3.635, 0.035]} /></mesh>));
      items.push(<Sconce key={"s" + i} p={[x - side * 0.16, 3.0, z]} ry={ry} />);
    }
  });
  return (
    <group>
      <mesh material={M.wall} position={[x + side * 0.05, G.wallH / 2, (G.zEnd - 1.2) / 2 - 0.6]}><boxGeometry args={[0.1, G.wallH, G.zEnd + 1.2]} /></mesh>
      {/* skirting, dado rail, cornice */}
      <mesh material={M.trim} position={[x - side * 0.04, 0.16, G.zEnd / 2]}><boxGeometry args={[0.08, 0.32, G.zEnd]} /></mesh>
      <mesh material={M.brass} position={[x - side * 0.045, 1.05, G.zEnd / 2]}><boxGeometry args={[0.07, 0.06, G.zEnd]} /></mesh>
      <mesh material={M.trim} position={[x - side * 0.2, G.wallH - 0.25, G.zEnd / 2]}><boxGeometry args={[0.4, 0.5, G.zEnd]} /></mesh>
      {items}
    </group>
  );
};
const Gallery = () => {
  const M = setMats();
  return (
    <group>
      <mesh material={M.floor} rotation-x={-Math.PI / 2} position={[0, 0, G.zEnd / 2]}><planeGeometry args={[2 * G.hw, G.zEnd]} /></mesh>
      {/* the runner: a band of darker stone inset 4 mm below the marble's top? no — 3 mm proud, its edges bevelled by the brass rails */}
      <mesh material={M.runner} position={[0, 0.0015, (S.z0 - 0.05) / 2]}><boxGeometry args={[1.0, 0.003, S.z0 - 0.05]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} material={M.brass} position={[k * RAIL.x, 0.003, (RAIL.z0 + RAIL.z1) / 2]}><boxGeometry args={[0.05, 0.008, RAIL.z1 - RAIL.z0]} /></mesh>)}
      <SideWall side={-1} />
      <SideWall side={1} />
    </group>
  );
};

// ── the US Treasury front ────────────────────────────────────────────────────────────────────────────────────────────────────
const fluted = () => {
  // a fluted, slightly tapered shaft: 24 flutes, 192 segments round, smooth normals
  const H = COL.h - 0.55 - 0.45, g = new THREE.CylinderGeometry(COL.r * 0.86, COL.r, H, 192, 12, false);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const r = Math.hypot(v.x, v.z); if (r < 1e-4) continue;
    const a = Math.atan2(v.z, v.x), f = Math.pow(Math.max(0, Math.cos(24 * a)), 2) * 0.022;
    const k = (r - f) / r; p.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  g.computeVertexNormals();
  return { g, H };
};
const volute = () => {
  // an Archimedean spiral (2.5 turns) as a tube: the Ionic volute's scroll
  const pts = [];
  for (let i = 0; i <= 160; i++) { const t = i / 160, a = t * Math.PI * 5, r = 0.16 * (1 - t * 0.82); pts.push(new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), 0)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.018, 10, false);
};
const Column = ({ x, fl, vg }) => {
  const M = setMats();
  const y0 = STY.y, base = 0.55;
  return (
    <group position={[x, y0, COL.z]}>
      {/* Attic base: a square plinth, a torus, the scotia, a smaller torus */}
      <mesh material={M.stoneCol} position={[0, 0.07, 0]}><boxGeometry args={[COL.r * 2.7, 0.14, COL.r * 2.7]} /></mesh>
      <mesh material={M.stoneCol} position={[0, 0.22, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[COL.r * 1.08, 0.08, 24, 96]} /></mesh>
      <mesh material={M.stoneCol} position={[0, 0.34, 0]}><cylinderGeometry args={[COL.r * 1.02, COL.r * 1.08, 0.12, 96]} /></mesh>
      <mesh material={M.stoneCol} position={[0, 0.46, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[COL.r * 1.0, 0.055, 24, 96]} /></mesh>
      <mesh geometry={fl.g} material={M.stoneCol} position={[0, base + fl.H / 2 - 0.0, 0]} />
      {/* the Ionic capital: echinus, the bolsters with their volutes front and back, the abacus */}
      <group position={[0, base + fl.H, 0]}>
        <mesh material={M.stoneCol} position={[0, 0.05, 0]}><cylinderGeometry args={[COL.r * 0.98, COL.r * 0.88, 0.1, 96]} /></mesh>
        <mesh material={M.stoneCol} position={[0, 0.12, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[COL.r * 0.9, 0.06, 20, 96]} /></mesh>
        <mesh material={M.stoneCol} position={[0, 0.25, 0]}><boxGeometry args={[COL.r * 2.3, 0.1, COL.r * 1.9]} /></mesh>
        {[-1, 1].map((sx) => (
          <group key={sx} position={[sx * COL.r * 1.05, 0.17, 0]}>
            <mesh material={M.stoneCol} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.15, 0.15, COL.r * 1.9, 48]} /></mesh>
            {[-1, 1].map((sz) => (
              <group key={sz} position={[0, 0, sz * (COL.r * 0.95 + 0.012)]} rotation-y={sz < 0 ? Math.PI : 0}>
                <mesh material={M.stoneCol}><cylinderGeometry args={[0.165, 0.165, 0.02, 48]} /></mesh>
                <mesh geometry={vg} material={M.stoneCol} position={[0, 0, 0.012]} scale={[sx, 1, 1]} />
              </group>
            ))}
          </group>
        ))}
        <mesh material={M.stoneCol} position={[0, 0.36, 0]}><boxGeometry args={[COL.r * 2.6, 0.1, COL.r * 2.6]} /></mesh>
      </group>
    </group>
  );
};
const Treasury = () => {
  const M = setMats();
  const fl = useMemo(fluted, []), vg = useMemo(volute, []);
  const ped = useMemo(() => {
    const W = 6.85, Hp = 1.75, s = new THREE.Shape(); s.moveTo(-W, 0); s.lineTo(W, 0); s.lineTo(0, Hp); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 2.8, bevelEnabled: false });
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 3, uv.getY(i) / 3);
    return { g, W, Hp, ang: Math.atan2(Hp, W), len: Math.hypot(W, Hp) };
  }, []);
  const dent = useMemo(() => new THREE.BoxGeometry(0.09, 0.11, 0.09), []);
  const y0 = ENT.y0, yF = y0 + ENT.arch, yC = yF + ENT.frieze, yP = yC + ENT.corn;
  const dentils = [];
  for (let x = -6.6; x <= 6.6 + 1e-6; x += 0.18) dentils.push(<mesh key={x.toFixed(2)} geometry={dent} material={M.trimStone} position={[x, yC + 0.075, ENT.zf - 0.08]} />);
  const steps = [0, 1, 2].map((i) => {
    const w = 2 * (7.2 - i * 0.3), z0 = S.z0 + i * S.tread, z1 = STY.z1;
    return <mesh key={i} material={i === 2 ? M.stoneTop : M.stoneStep} position={[0, (i + 0.5) * S.rise, (z0 + z1) / 2]}><boxGeometry args={[w, S.rise, z1 - z0]} /></mesh>;
  });
  const tablets = [0, 1, 2].map((i) => (
    <mesh key={"t" + i} material={[M.stoneStep, M.stoneStep, M.stoneStep, M.stoneStep, M.stoneStep, M.risers[i]]} position={[0, (i + 0.5) * S.rise, S.z0 + i * S.tread - 0.007]}>
      <boxGeometry args={[TABLET.w, TABLET.h, 0.012]} />
    </mesh>
  ));
  return (
    <group>
      {steps}
      {tablets}
      {/* the back wall (ashlar) and the two end walls of the portico */}
      <mesh material={M.stone} position={[0, STY.y + COL.h / 2, (WALL_Z + STY.z1) / 2]}><boxGeometry args={[13.2, COL.h, STY.z1 - WALL_Z]} /></mesh>
      {[-1, 1].map((k) => <mesh key={k} material={M.stone} position={[k * 6.4, STY.y + COL.h / 2, (10.0 + STY.z1) / 2]}><boxGeometry args={[0.5, COL.h, STY.z1 - 10.0]} /></mesh>)}
      {COL.xs.map((x) => <Column key={x} x={x} fl={fl} vg={vg} />)}
      {/* the architrave in three fasciae, the frieze with its inscription, the dentils, the corona */}
      {[0, 1, 2].map((i) => <mesh key={"a" + i} material={M.trimStone} position={[0, y0 + (i + 0.5) * (ENT.arch / 3), (ENT.zf - i * 0.03 + STY.z1) / 2]}><boxGeometry args={[13.3, ENT.arch / 3, STY.z1 - (ENT.zf - i * 0.03)]} /></mesh>)}
      <mesh material={M.trimStone} position={[0, yF + ENT.frieze / 2, (ENT.zf + STY.z1) / 2]}><boxGeometry args={[13.3, ENT.frieze, STY.z1 - ENT.zf]} /></mesh>
      <mesh material={[M.trimStone, M.trimStone, M.trimStone, M.trimStone, M.trimStone, M.frieze]} position={[0, yF + ENT.frieze / 2, ENT.zf - 0.008]}><boxGeometry args={[3.4, 0.425, 0.012]} /></mesh>
      {dentils}
      <mesh material={M.trimStone} position={[0, yC + 0.06, (ENT.zf - 0.02 + STY.z1) / 2]}><boxGeometry args={[13.4, 0.12, STY.z1 - ENT.zf + 0.02]} /></mesh>
      <mesh material={M.trimStone} position={[0, yC + 0.29, (ENT.zf - 0.42 + STY.z1) / 2]}><boxGeometry args={[13.9, 0.26, STY.z1 - ENT.zf + 0.42]} /></mesh>
      <mesh material={M.trimStone} position={[0, yP - 0.02, (ENT.zf - 0.46 + STY.z1) / 2]}><boxGeometry args={[14.0, 0.06, STY.z1 - ENT.zf + 0.46]} /></mesh>
      {/* the pediment: the tympanum and the two raking cornices */}
      <mesh geometry={ped.g} material={M.stone} position={[0, yP, ENT.zf + 0.06]} />
      {[-1, 1].map((k) => (
        <mesh key={"r" + k} material={M.trimStone} position={[k * ped.W / 2, yP + ped.Hp / 2 + 0.06, (ENT.zf - 0.4 + STY.z1) / 2]} rotation-z={-k * ped.ang}>
          <boxGeometry args={[ped.len + 0.35, 0.3, STY.z1 - ENT.zf + 0.4]} />
        </mesh>
      ))}
      {/* the bronze doors in their stone surround, the door cornice, the seal */}
      <group position={[0, STY.y, WALL_Z]}>
        {[-1, 1].map((k) => (
          <group key={k} position={[k * DOORW.w / 4, DOORW.h / 2, -0.03]}>
            <mesh material={M.bronze}><boxGeometry args={[DOORW.w / 2 - 0.01, DOORW.h, 0.06]} /></mesh>
            {[0.75, -0.55].map((y, j) => <mesh key={j} material={M.bronze} position={[0, y, -0.04]}><boxGeometry args={[DOORW.w / 2 - 0.26, j ? 1.6 : 1.1, 0.03]} /></mesh>)}
            <mesh material={M.brass} position={[-k * (DOORW.w / 4 - 0.12), 0, -0.075]} rotation-y={0}><torusGeometry args={[0.07, 0.012, 12, 40]} /></mesh>
          </group>
        ))}
        <mesh material={M.trimStone} position={[0, DOORW.h + 0.11, -0.06]}><boxGeometry args={[DOORW.w + 0.6, 0.22, 0.12]} /></mesh>
        <mesh material={M.trimStone} position={[0, DOORW.h + 0.3, -0.12]}><boxGeometry args={[DOORW.w + 0.9, 0.16, 0.24]} /></mesh>
        {[-1, 1].map((k) => <mesh key={"j" + k} material={M.trimStone} position={[k * (DOORW.w / 2 + 0.14), DOORW.h / 2, -0.06]}><boxGeometry args={[0.28, DOORW.h, 0.12]} /></mesh>)}
      </group>
      <group position={[0, SEAL.y, WALL_Z - 0.05]}>
        <mesh material={M.bronze}><torusGeometry args={[SEAL.r + 0.02, 0.04, 16, 128]} /></mesh>
        <mesh material={[M.bronze, M.seal, M.bronze]} rotation-x={-Math.PI / 2} rotation-y={-Math.PI / 2}><cylinderGeometry args={[SEAL.r, SEAL.r, 0.06, 128]} /></mesh>
      </group>
    </group>
  );
};

// ── THE CART, THE BRICK, THE TAGS ─────────────────────────────────────────────────────────────────────────────────────────────
const Cart = ({ spin = 0 }) => {
  const M = setMats();
  const g = useMemo(() => ({
    deck: new RoundedBoxGeometry(CART.w, 0.03, CART.d, 3, 0.008),
    frame: new THREE.BoxGeometry(CART.w - 0.04, 0.05, CART.d - 0.04),
    wheel: new THREE.CylinderGeometry(CART.wheel, CART.wheel, 0.035, 48),
    flange: new THREE.CylinderGeometry(CART.wheel + 0.012, CART.wheel + 0.012, 0.008, 48),
    post: new THREE.CylinderGeometry(0.012, 0.012, 0.07, 16),
    rodX: new THREE.CylinderGeometry(0.007, 0.007, CART.w - 0.02, 12),
    rodZ: new THREE.CylinderGeometry(0.007, 0.007, CART.d - 0.02, 12),
  }), []);
  const yTop = CART.deck, ax = CART.wheel + 0.003;
  const wheels = [];
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => wheels.push(
    <group key={sx + "" + sz} position={[sx * RAIL.x, ax, sz * (CART.d / 2 - 0.1)]} rotation-x={spin}>
      <mesh geometry={g.wheel} material={M.steel} rotation-z={Math.PI / 2} />
      <mesh geometry={g.flange} material={M.brass} rotation-z={Math.PI / 2} position={[-sx * 0.021, 0, 0]} />
    </group>)));
  const posts = [];
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => posts.push(<mesh key={sx + "p" + sz} geometry={g.post} material={M.brass} position={[sx * (CART.w / 2 - 0.01), yTop + 0.035, sz * (CART.d / 2 - 0.01)]} />)));
  return (
    <group>
      {wheels}
      <mesh geometry={g.frame} material={M.steel} position={[0, yTop - 0.03 - 0.025, 0]} />
      <mesh geometry={g.deck} material={M.walnut} position={[0, yTop - 0.015, 0]} />
      {/* the brass gallery rail round the deck */}
      {posts}
      {[-1, 1].map((sz) => <mesh key={"rx" + sz} geometry={g.rodX} material={M.brass} position={[0, yTop + 0.07, sz * (CART.d / 2 - 0.01)]} rotation-z={Math.PI / 2} />)}
      {[-1, 1].map((sx) => <mesh key={"rz" + sx} geometry={g.rodZ} material={M.brass} position={[sx * (CART.w / 2 - 0.01), yTop + 0.07, 0]} rotation-x={Math.PI / 2} />)}
      {/* the brass skirt plates front and back */}
      {[-1, 1].map((sz) => <mesh key={"sk" + sz} material={M.brass} position={[0, yTop - 0.065, sz * (CART.d / 2 - 0.005)]}><boxGeometry args={[CART.w - 0.06, 0.04, 0.008]} /></mesh>)}
    </group>
  );
};
/** the tag on its swivel: side A faces +z at theta 0 (side B −z); stem on the brick's front strap */
const TagCard = ({ theta, a, b }) => {
  const M = setMats();
  const g = useMemo(() => ({ card: new THREE.BoxGeometry(TAG.w, TAG.h, 0.003), stem: new THREE.CylinderGeometry(0.006, 0.006, 0.11, 16), clip: new THREE.BoxGeometry(0.06, 0.04, 0.02), cap: new THREE.BoxGeometry(0.08, 0.012, 0.012) }), []);
  const mA = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.95, envMapIntensity: 0.2, color: "#CFC6B4" }), []), mB = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.95, envMapIntensity: 0.2, color: "#CFC6B4" }), []);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C9AE74", roughness: 0.9 }), []);
  if (mA.map !== a) { mA.map = a; mA.needsUpdate = true; }
  if (mB.map !== b) { mB.map = b; mB.needsUpdate = true; }
  return (
    <group>
      <mesh geometry={g.clip} material={M.brass} position={[0, BRICK.h - 0.005, 0]} />
      <mesh geometry={g.stem} material={M.brass} position={[0, BRICK.h + 0.04, 0]} />
      <group position={[0, BRICK.h + 0.07, 0]} rotation-y={theta}>
        <mesh geometry={g.cap} material={M.brass} position={[0, 0.006, 0]} />
        <mesh geometry={g.card} material={[edge, edge, edge, edge, mA, mB]} position={[0, 0.012 + TAG.h / 2, 0]} />
      </group>
    </group>
  );
};
export const InterestTag = ({ s }) => {
  const M = setMats();
  const g = useMemo(() => ({ card: new THREE.BoxGeometry(0.42, 0.26, 0.003), foot: new THREE.CylinderGeometry(0.06, 0.07, 0.015, 32), stem: new THREE.CylinderGeometry(0.006, 0.006, 0.1, 16), clip: new THREE.BoxGeometry(0.07, 0.02, 0.012) }), []);
  const m = useMemo(() => new THREE.MeshStandardMaterial({ map: interestTex(), roughness: 0.85 }), []);
  const edge = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C9AE74", roughness: 0.9 }), []);
  if (s <= 0.001) return null;
  return (
    <group scale={[s, s, s]}>
      <mesh geometry={g.foot} material={M.brass} position={[0, 0.0075, 0]} />
      <mesh geometry={g.stem} material={M.brass} position={[0, 0.065, 0]} />
      <mesh geometry={g.clip} material={M.brass} position={[0, 0.118, 0]} />
      <mesh geometry={g.card} material={[edge, edge, edge, edge, edge, m]} position={[0, 0.125 + 0.13, 0]} />
    </group>
  );
};

// ── the timeline (story frames; the stations hand in their word frames) ───────────────────────────────────────────────────────────
/** the cart's centre z: rolls out of the vault (inside at z −3.6) from `go`, through the door plane on `bill`, stops at the steps by `stop`
 *  — a velocity ramp (smoothstep up over 18 f, cruise, smoothstep down over 30 f), integrated per frame from the definition (no state) */
export const cartZ = (f, go, stop) => {
  const z0 = -4.2, z1 = CART_STOP, T = stop - go, up = 18, dn = 30;
  const v = (t) => (t <= 0 || t >= T ? 0 : Math.min(smoother(t / up), smoother((T - t) / dn)));
  // closed-form-free but deterministic: integrate v on a fixed 0.25-f grid from 0 to t
  const area = (t) => { let s = 0; const n = Math.max(0, Math.round(t * 4)); for (let i = 0; i < n; i++) s += v((i + 0.5) / 4) / 4; return s; };
  const tot = area(T);
  return z0 + (z1 - z0) * clamp01(area(clamp01((f - go) / T) * T) / tot);
};
const HOP = (f, a) => clamp01((f - a) / 10);
/** the brick's position on the steps: on the cart deck, then three hops (each 10 f: up 0.4, forward 0.8, an arc 0.16 above) */
export const brickOnSteps = (f, hops) => {
  const deckY = CART.deck + 0.001;
  const spots = [[deckY, CART_STOP], [S.rise, S.z0 + 0.4], [2 * S.rise, S.z0 + S.tread + 0.4], [3 * S.rise, STY.z0 + 0.45]];
  let p = spots[0];
  for (let i = 0; i < 3; i++) {
    const t = HOP(f, hops[i]);
    if (t <= 0) break;
    const s = smoother(t), a = spots[i], b = spots[i + 1];
    p = [a[0] + (b[0] - a[0]) * s + 0.16 * Math.sin(Math.PI * s) * (b[0] > a[0] ? 1 : 1), a[1] + (b[1] - a[1]) * s];
    if (t < 1) break;
  }
  return { y: p[0], z: p[1] };
};

/** THE PLACE. props: f, cart (z of the cart), brick ({ y, z } or null: on the cart), theta (tag turn), tagA/tagB (textures), grow (0..1 the
 *  added layer sliding in), interest (0..1 the second tag's scale), lights */
export const LoanSet = ({ cart, brick, theta, tagA, tagB, grow = 0, interest = 0 }) => {
  const layer = useMemo(() => stackMesh(4, 5, 2, 41, "#D7DFE8").clone(), []);
  const onCart = !brick;
  const by = onCart ? CART.deck + 0.001 : brick.y, bz = onCart ? cart : brick.z;
  const spin = -(cart + 4.2) / CART.wheel;   // the wheels roll with the cart
  const gz = (1 - smoother(grow)) * 0.6;
  return (
    <group>
      <Gallery />
      <VaultDoor />
      <Treasury />
      <group position={[0, 0, cart]}><Cart spin={spin} /></group>
      <group position={[0, by, bz]}>
        <Brick seed={3} />
        {grow > 0 && <primitive object={layer} position={[0, BRICK.h + 0.0075, gz]} />}
        <group position={[0, 0, -BRICK.d / 2 - 0.019]}><TagCard theta={theta} a={tagA} b={tagB} /></group>
      </group>
      {interest > 0 && <group position={[-0.64, STY.y, STY.z0 + 0.15]}><InterestTag s={interest} /></group>}
    </group>
  );
};

/** the place's own lights (identical for both stations — no lighting change): warm sconce spill, the vault's glow, warm uplights on
 *  the Treasury front, a warm pool on the steps */
export const LoanLights = () => {
  const t1 = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 4.2, WALL_Z); return o; }, []);
  const t2 = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 0.6, S.z0 + 1.0); return o; }, []);
  return (
    <group>
      <primitive object={t1} />
      <primitive object={t2} />
      <pointLight position={[-6.2, 3.3, 6.0]} color="#FFC27A" intensity={9} distance={9} decay={2} />
      <pointLight position={[6.2, 3.3, 6.0]} color="#FFC27A" intensity={9} distance={9} decay={2} />
      <pointLight position={[-6.2, 3.3, 1.5]} color="#FFC27A" intensity={6} distance={7} decay={2} />
      <spotLight position={[0, 0.3, 6.2]} target={t1} color="#FFD8A6" intensity={34} angle={0.62} penumbra={0.7} decay={2} distance={0} />
      <spotLight position={[1.6, 5.6, 5.0]} target={t2} color="#FFE2BE" intensity={6} angle={0.42} penumbra={0.8} decay={2} distance={0} castShadow={false} />
    </group>
  );
};
