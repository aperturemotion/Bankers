// @ts-nocheck
// ★ V46 BuffettCash, builder V — THE VAULT HALL and THE VAULT (local = world: origin [0,0,0]; the vault wall's face at z = 0).
//   · the hall (z 0…50, x ±14, 13 m high): polished terrazzo (CC0 Terrazzo013), navy woven wallcovering (CC0 fabric_pattern_07 normal/
//     roughness, navy colour) over a walnut wainscot (CC0 walnut_veneer) with a brass chair rail, walnut pilasters with brass sconces,
//     brass stanchions with navy ropes flanking the approach;
//   · the vault (z −1.6…−70, x ±8, 6.5 m): worn polished concrete (CC0 concrete_floor_worn_001), riveted steel walls (CC0 MetalPlates003),
//     concrete ceiling (CC0 concrete_slab_wall) with steel beams, caged pendant lamps; ~430 pallet stacks of banded $100 bundles (two tiers
//     on wooden pallets, 6 × 18 bundles × 87 layers each), the front block of four stacks wrapped in a paper band: $352 BILLION;
//   · the roller conveyor (x −0.75, rollers' top at 1.1 m) from the hall's far end through the door's bore down the vault, the T-bill
//     brick stream on it (instanced), the split-flap counter on its steel gantry inside the door (faces into the vault).
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { bevelBox } from "./mx";
import { canvasTex, rnd, Glow, ease } from "./kit";
import { pbr, pbrNR, preload } from "./v47_pbr";
import { TIER, stackTopTex, stackSideTex, TB, tbTopTex, tbSideTex, tbStrapTex, BAND, bandPaperTex, bandInkTex, COUNTER, counterTex } from "./v47_tex";
import { D47 } from "./v47_door";
import { SplitFlap47, COUNTER_MATS } from "./v47_counter";

preload(["marble016", "fabric_pattern_07", "walnut_veneer", "concrete_floor_worn_001", "MetalPlates003", "concrete_slab_wall", "Metal009"]);
export const HALL = { x: 8.5, z: 50, h: 13 };
export const VR = { x: 8, z0: -D47.wt, z1: -70, h: 6.5 };
export const CONV = { x: -1.0, top: 1.3, w: 0.52, z0: 60, z1: -50 };
export const GANTRY = { z: -14, y: 2.55 };   // deep in the aisle; its face toward the door (+z)
export const PAL = { w: 1.0, h: 0.144, d: 1.2 };
export const STACK_H = 2 * (PAL.h + TIER.h);   // 2.184
// the front block (the band): four stacks side by side
export const BLOCK = { z: -4.6, xs: [-0.21, 0.75, 1.71] };   // centred near the door's axis: the whole band reads through the bore
export const BAND_Y = PAL.h * 2 + TIER.h * 1.5;   // the band's centre on the upper tier (1.71)
export const BAND_Z = BLOCK.z + TIER.d / 2 + 0.006;

// ── materials ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
let MM = null;
export const HALL_MATS = new Set();
const sized = (name, w, h, tile, extra) => new THREE.MeshPhysicalMaterial({ ...pbr(name, w / tile, h / tile), ...extra });
const palletTex = (top) => canvasTex("v47_pallet" + (top ? "T" : "S"), 512, top ? 512 : 128, (g, w, h) => {
  g.fillStyle = "#3A2A18"; g.fillRect(0, 0, w, h);
  const board = (x, y, bw, bh, k) => {
    g.fillStyle = ["#B08A58", "#A57F4E", "#B99566"][k % 3]; g.fillRect(x, y, bw, bh);
    for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(90,60,30,${0.12 + rnd(k * 9 + i) * 0.2})`; g.lineWidth = 1 + rnd(i + k) * 1.5; g.beginPath(); const yy = y + rnd(k * 5 + i) * bh; if (bw > bh) { g.moveTo(x, yy); g.lineTo(x + bw, yy + (rnd(i) - 0.5) * 4); } else { const xx = x + rnd(k * 5 + i) * bw; g.moveTo(xx, y); g.lineTo(xx + (rnd(i) - 0.5) * 4, y + bh); } g.stroke(); }
    g.strokeStyle = "rgba(30,18,8,0.7)"; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, bw - 2, bh - 2);
  };
  if (top) { for (let i = 0; i < 7; i++) board(0, i * (h / 7) + 4, w, h / 7 - 14, i); }
  else { board(0, 0, w, h * 0.17, 1); board(0, h * 0.83, w, h * 0.17, 2); for (let i = 0; i < 3; i++) board(i * (w - 70) / 2, h * 0.17, 70, h * 0.66, i + 4); }
});
export const hallMats = () => {
  if (MM) return MM;
  const steel = (tint, rough, rx = 1, ry = 1) => new THREE.MeshStandardMaterial({ ...pbr("Metal009", rx, ry), color: tint, roughness: rough, metalness: 0.85, envMapIntensity: 0.6 });
  const top = new THREE.MeshStandardMaterial({ map: stackTopTex(), color: "#C4CCBE", roughness: 0.8, envMapIntensity: 0.3 });
  const sideL = new THREE.MeshStandardMaterial({ map: stackSideTex(true), color: "#C4CBC0", roughness: 0.88, envMapIntensity: 0.3 });
  const sideS = new THREE.MeshStandardMaterial({ map: stackSideTex(false), color: "#C4CBC0", roughness: 0.88, envMapIntensity: 0.3 });
  const pT = new THREE.MeshStandardMaterial({ map: palletTex(true), roughness: 0.9, envMapIntensity: 0.2 });
  const pS = new THREE.MeshStandardMaterial({ map: palletTex(false), roughness: 0.9, envMapIntensity: 0.2 });
  const tbT = new THREE.MeshStandardMaterial({ map: tbTopTex(), roughness: 0.78, envMapIntensity: 0.35 });
  const tbL = new THREE.MeshStandardMaterial({ map: tbSideTex(true), roughness: 0.85, envMapIntensity: 0.3 });
  const tbS = new THREE.MeshStandardMaterial({ map: tbSideTex(false), roughness: 0.85, envMapIntensity: 0.3 });
  const stT = new THREE.MeshStandardMaterial({ map: tbStrapTex("top"), roughness: 0.7, envMapIntensity: 0.35 });
  const stS = new THREE.MeshStandardMaterial({ map: tbStrapTex("side"), roughness: 0.7, envMapIntensity: 0.35 });
  const stP = new THREE.MeshStandardMaterial({ color: "#E9E3CF", roughness: 0.75, envMapIntensity: 0.3 });
  MM = {
    floorH: sized("marble016", 2 * HALL.x, HALL.z, 2.5, { color: "#A9B9D4", roughness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.06, envMapIntensity: 0.7 }),
    fabric: new THREE.MeshStandardMaterial({ ...pbrNR("fabric_pattern_07", HALL.z / 1.2, (HALL.h - 1.3) / 1.2), color: "#1B3768", roughness: 0.92, envMapIntensity: 0.3 }),
    walnut: new THREE.MeshStandardMaterial({ ...pbr("walnut_veneer", HALL.z / 2.5, 1), color: "#8A6A55", roughness: 0.5, envMapIntensity: 0.4 }),
    walnutP: new THREE.MeshStandardMaterial({ ...pbr("walnut_veneer", 0.4, 4), color: "#7A5A46", roughness: 0.5, envMapIntensity: 0.4 }),
    brass: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 1, 1), color: "#D6A954", roughness: 0.3, metalness: 1.0, envMapIntensity: 1.0 }),
    rope: new THREE.MeshStandardMaterial({ ...pbrNR("fabric_pattern_07", 6, 0.5), color: "#1A2D5C", roughness: 0.85, envMapIntensity: 0.2 }),
    ceilH: new THREE.MeshStandardMaterial({ ...pbr("concrete_slab_wall", 6, 10), color: "#1C2B45", roughness: 1, envMapIntensity: 0.15 }),
    floorV: sized("concrete_floor_worn_001", 2 * VR.x, -VR.z1, 3.0, { color: "#9AA8BC", roughness: 0.7, clearcoat: 0.3, clearcoatRoughness: 0.25, envMapIntensity: 0.4 }),
    wallV: new THREE.MeshStandardMaterial({ ...pbr("MetalPlates003", -VR.z1 / 2.2, VR.h / 2.2), color: "#5A6E8E", roughness: 0.85, metalness: 0.7, envMapIntensity: 0.4 }),
    ceilV: new THREE.MeshStandardMaterial({ ...pbr("concrete_slab_wall", 4, 18), color: "#2E3D58", roughness: 1, envMapIntensity: 0.2 }),
    beam: steel("#3C4E6E", 0.9, 8, 1),
    rail: steel("#7F90AA", 0.7, 20, 1),
    roller: new THREE.MeshStandardMaterial({ color: "#B9C4D3", roughness: 0.3, metalness: 1.0, envMapIntensity: 0.9 }),
    leg: steel("#56657E", 0.8),
    housing: new THREE.MeshStandardMaterial({ ...pbr("Metal009", 2, 1), color: "#6C7C98", roughness: 0.55, metalness: 0.35, envMapIntensity: 0.6 }),
    shade: new THREE.MeshStandardMaterial({ color: "#26324A", roughness: 0.5, metalness: 0.7, side: THREE.DoubleSide }),
    warm: new THREE.MeshBasicMaterial({ color: "#FFD8A0", toneMapped: false }),
    stack: [sideS, sideS, top, top, sideL, sideL],
    pallet: [pS, pS, pT, pT, pS, pS],
    tb: [tbS, tbS, tbT, tbT, tbL, tbL],
    strap: [stP, stP, stT, stP, stS, stS],
    bandPaper: new THREE.MeshStandardMaterial({ map: bandPaperTex(), roughness: 0.85, envMapIntensity: 0.3 }),
    bandEdge: new THREE.MeshStandardMaterial({ color: "#EAE4D2", roughness: 0.85, envMapIntensity: 0.3 }),
    bandInk: new THREE.MeshStandardMaterial({ map: bandInkTex(), transparent: true, roughness: 0.6, depthWrite: false, envMapIntensity: 0.3 }),
  };
  for (const m of Object.values(MM)) for (const q of [].concat(m)) if (!q.isMeshBasicMaterial) HALL_MATS.add(q);
  for (const q of COUNTER_MATS) HALL_MATS.add(q);
  return MM;
};

// ── instancing helpers: a fresh Matrix4 per instance per render ───────────────────────────────────────────────────────────────
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
const place = (mesh, list) => {
  list.forEach(([x, y, z, ry = 0, s = 1], i) => { const m = new THREE.Matrix4(); _q.setFromEuler(_e.set(0, ry, 0)); m.compose(new THREE.Vector3(x, y, z), _q, new THREE.Vector3(s, s, s)); mesh.setMatrixAt(i, m); });
  mesh.count = list.length; mesh.instanceMatrix.needsUpdate = true; mesh.frustumCulled = false;
};

// ── the stacks: every pallet stack in the vault (the front block included) ───────────────────────────────────────────────────────
export const STACKS = (() => {
  const out = [];
  BLOCK.xs.forEach((x) => out.push([x, BLOCK.z, 0]));
  const L = [-2.0, -3.2, -4.4, -5.6, -6.8], Rr = [0.33, 1.29, 2.25, 3.21, 4.6, 5.8, 7.0];
  for (let z = -6.4, j = 0; z > -64; z -= 1.42, j++) {
    for (const x of L) out.push([x + (rnd(j * 7 + x) - 0.5) * 0.03, z, (rnd(j * 3 + x) - 0.5) * 0.02]);
    for (const x of Rr) if (z < -6.3) out.push([x + (rnd(j * 5 + x) - 0.5) * 0.03, z - 0.4, (rnd(j * 11 + x) - 0.5) * 0.02]);
  }
  // the left rows start right inside the door too
  for (const x of L) out.push([x, -3.4, (rnd(x) - 0.5) * 0.02]);
  // clearance round the counter gantry's two posts (x = CONV.x ± 1.25 at GANTRY.z)
  return out.filter(([x, z]) => !(Math.abs(z - GANTRY.z) < 0.85 && (Math.abs(x - (CONV.x - 1.25)) < 0.62 || Math.abs(x - (CONV.x + 1.25)) < 0.62)));
})();
const Stacks = () => {
  const M = hallMats();
  const meshes = useMemo(() => {
    const tier = new THREE.InstancedMesh(new THREE.BoxGeometry(TIER.w, TIER.h, TIER.d), M.stack, STACKS.length * 2);
    const pal = new THREE.InstancedMesh(new THREE.BoxGeometry(PAL.w, PAL.h, PAL.d), M.pallet, STACKS.length * 2);
    const t = [], p = [];
    STACKS.forEach(([x, z, ry]) => {
      p.push([x, PAL.h / 2, z, ry]); t.push([x, PAL.h + TIER.h / 2, z, ry]);
      p.push([x, PAL.h + TIER.h + PAL.h / 2 + 0.001, z, ry]); t.push([x, 2 * PAL.h + 1.5 * TIER.h + 0.002, z, ry]);
    });
    place(tier, t); place(pal, p);
    return { tier, pal };
  }, []);
  return <group><primitive object={meshes.tier} /><primitive object={meshes.pal} /></group>;
};
/** the paper band round the front block's upper tier; ink 0…1 = the print's fade-in */
const Band = ({ ink }) => {
  const M = hallMats();
  const x0 = BLOCK.xs[0] - TIER.w / 2 - 0.012, x1 = BLOCK.xs[BLOCK.xs.length - 1] + TIER.w / 2 + 0.012, w = x1 - x0;
  return (
    <group position={[(x0 + x1) / 2, BAND_Y, BLOCK.z]}>
      <mesh material={[M.bandEdge, M.bandEdge, M.bandEdge, M.bandEdge, M.bandPaper, M.bandEdge]}><boxGeometry args={[w, BAND.h, TIER.d + 0.012]} /></mesh>
      {ink > 0.001 && <mesh position={[0, 0, TIER.d / 2 + 0.012]} material={M.bandInk} material-opacity={ink} renderOrder={6}><planeGeometry args={[BAND.w, BAND.h]} /></mesh>}
    </group>
  );
};

// ── the conveyor: two channel rails, rollers every 12 cm, legs every 2.5 m (none in the bore), the gantry with the counter ────────
const ROLL_P = 0.12;
const Conveyor = () => {
  const M = hallMats();
  const L = CONV.z0 - CONV.z1, zc = (CONV.z0 + CONV.z1) / 2;
  const meshes = useMemo(() => {
    const rg = new THREE.CylinderGeometry(0.034, 0.034, CONV.w + 0.04, 20); rg.rotateZ(Math.PI / 2);
    const n = Math.floor(L / ROLL_P);
    const roll = new THREE.InstancedMesh(rg, M.roller, n);
    place(roll, Array.from({ length: n }, (_, i) => [CONV.x, CONV.top - 0.034, CONV.z1 + (i + 0.5) * ROLL_P]));
    const legs = [];
    for (let z = CONV.z1 + 1; z < CONV.z0; z += 2.5) if (z > 0.8 || z < -D47.wt - 0.6) for (const s of [-1, 1]) legs.push([CONV.x + s * (CONV.w / 2 + 0.04), (CONV.top - 0.13) / 2, z]);
    const leg = new THREE.InstancedMesh(bevelBox(0.06, CONV.top - 0.13, 0.06, 0.008), M.leg, legs.length);
    place(leg, legs);
    const br = []; for (let z = CONV.z1 + 1; z < CONV.z0; z += 2.5) if (z > 0.8 || z < -D47.wt - 0.6) br.push([CONV.x, 0.3, z]);
    const brace = new THREE.InstancedMesh(bevelBox(CONV.w + 0.08, 0.05, 0.05, 0.006), M.leg, br.length);
    place(brace, br);
    return { roll, leg, brace };
  }, []);
  return (
    <group>
      {[-1, 1].map((s) => <mesh key={s} geometry={bevelBox(0.05, 0.13, L, 0.01)} material={M.rail} position={[CONV.x + s * (CONV.w / 2 + 0.035), CONV.top - 0.04, zc]} />)}
      <primitive object={meshes.roll} /><primitive object={meshes.leg} /><primitive object={meshes.brace} />
    </group>
  );
};
/** the split-flap counter (v47_counter) on its gantry over the conveyor, its face toward the door (+z) */
export const Counter = ({ v }) => {
  const M = hallMats();
  const px = [CONV.x - 1.25, CONV.x + 1.25];
  return (
    <group position={[0, 0, GANTRY.z]}>
      {px.map((x) => <mesh key={x} geometry={bevelBox(0.14, GANTRY.y + 0.75, 0.14, 0.015)} material={M.housing} position={[x, (GANTRY.y + 0.75) / 2, 0]} />)}
      <mesh geometry={bevelBox(2.64, 0.14, 0.16, 0.015)} material={M.housing} position={[CONV.x, GANTRY.y + 0.68, 0]} />
      <group position={[CONV.x, GANTRY.y, 0]}><SplitFlap47 v={v} /></group>
    </group>
  );
};
// ── the T-bill stream on the conveyor: brick i at z = S0 + i·GAP − d(f); d(f) the belt's travel (constant speed V from frame 0) ──────
export const STREAM = { S0: 44, GAP: 0.6, V: 0.33, N: 230 };   // the head passes the door at ≈ 147, enters the inflow frame ≈ 156 ("pays")
const Stream = ({ f, on }) => {
  const M = hallMats();
  const meshes = useMemo(() => ({
    b: new THREE.InstancedMesh(new RoundedBoxGeometry(TB.w, TB.h, TB.d, 2, 0.006), M.tb, STREAM.N),
    s: new THREE.InstancedMesh(new THREE.BoxGeometry(TB.sw, TB.h + 0.006, TB.d + 0.006), M.strap, STREAM.N),
  }), []);
  const list = [];
  if (on) for (let i = 0; i < STREAM.N; i++) {
    const z = STREAM.S0 + i * STREAM.GAP - STREAM.V * f;
    if (z < CONV.z1 + 0.3 || z > CONV.z0 - 0.3) continue;
    list.push([CONV.x + (rnd(i) - 0.5) * 0.04, CONV.top + 0.002 + TB.h / 2, z, (rnd(i + 5) - 0.5) * 0.05]);
  }
  place(meshes.b, list); place(meshes.s, list);
  return <group><primitive object={meshes.b} /><primitive object={meshes.s} /></group>;
};

// ── a caged pendant lamp (shade, bulb, a soft glow) ──────────────────────────────────────────────────────────────────────────────
const Pendant = ({ p, drop = 1.2 }) => {
  const M = hallMats();
  return (
    <group position={p}>
      <mesh position={[0, drop / 2, 0]} material={M.leg}><cylinderGeometry args={[0.012, 0.012, drop, 8]} /></mesh>
      <mesh material={M.shade}><cylinderGeometry args={[0.08, 0.36, 0.26, 48, 1, true]} /></mesh>
      <mesh position={[0, -0.1, 0]} material={M.warm}><sphereGeometry args={[0.09, 24, 12]} /></mesh>
      <Glow position={[0, -0.16, 0]} size={1.4} color="#FFC888" opacity={0.55} />
    </group>
  );
};
// ── a brass sconce on a pilaster: backplate, arm, a frosted shade, a glow ─────────────────────────────────────────────────────────
const Sconce = ({ p, ry }) => {
  const M = hallMats();
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <mesh geometry={bevelBox(0.22, 0.4, 0.04, 0.01)} material={M.brass} position={[0, 0, 0.02]} />
      <mesh position={[0, 0.05, 0.16]} rotation={[Math.PI / 2, 0, 0]} material={M.brass}><cylinderGeometry args={[0.02, 0.02, 0.26, 16]} /></mesh>
      <mesh position={[0, 0.2, 0.3]} material={M.warm}><cylinderGeometry args={[0.1, 0.14, 0.24, 32]} /></mesh>
      <Glow position={[0, 0.22, 0.34]} size={2.2} color="#FFC27A" opacity={0.6} />
    </group>
  );
};

// ── the hall ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const Hall = ({ lamps = true }) => {
  const M = hallMats();
  const sides = [-1, 1];
  const pil = []; for (let z = 4; z < HALL.z; z += 7) pil.push(z);
  const posts = []; for (let z = 2.6; z <= 13.8; z += 1.6) posts.push(z);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, HALL.z / 2]} material={M.floorH}><planeGeometry args={[2 * HALL.x, HALL.z]} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, HALL.h, HALL.z / 2]} material={M.ceilH}><planeGeometry args={[2 * HALL.x, HALL.z]} /></mesh>
      {sides.map((s) => (
        <group key={s}>
          <mesh position={[s * HALL.x, 1.3 + (HALL.h - 1.3) / 2, HALL.z / 2]} rotation={[0, -s * Math.PI / 2, 0]} material={M.fabric}><planeGeometry args={[HALL.z, HALL.h - 1.3]} /></mesh>
          <mesh geometry={bevelBox(0.06, 1.3, HALL.z, 0.01)} material={M.walnut} position={[s * (HALL.x - 0.03), 0.65, HALL.z / 2]} />
          <mesh position={[s * (HALL.x - 0.09), 1.32, HALL.z / 2]} rotation={[Math.PI / 2, 0, 0]} material={M.brass}><cylinderGeometry args={[0.035, 0.035, HALL.z, 24]} /></mesh>
          {pil.map((z) => (
            <group key={z}>
              <mesh geometry={bevelBox(0.3, HALL.h, 0.9, 0.02)} material={M.walnutP} position={[s * (HALL.x - 0.15), HALL.h / 2, z]} />
              <mesh geometry={bevelBox(0.36, 0.2, 1.0, 0.02)} material={M.brass} position={[s * (HALL.x - 0.17), 5.4, z]} />
              {lamps && <Sconce p={[s * (HALL.x - 0.3), 3.4, z]} ry={-s * Math.PI / 2} />}
            </group>
          ))}
        </group>
      ))}
      {/* two big brass lanterns on the vault wall, either side of the door's frame */}
      {lamps && [-5.4, 5.4].map((x) => (
        <group key={"ln" + x} position={[x, 4.4, 0]} scale={[1.8, 1.8, 1.8]}><Sconce p={[0, 0, 0]} ry={0} /></group>
      ))}
      {/* brass stanchions with navy ropes either side of the approach */}
      {[-3.2, 3.2].map((x) => (
        <group key={"st" + x}>
          {posts.map((z) => (
            <group key={z} position={[x, 0, z]}>
              <mesh position={[0, 0.03, 0]} material={M.brass}><cylinderGeometry args={[0.17, 0.19, 0.06, 48]} /></mesh>
              <mesh position={[0, 0.5, 0]} material={M.brass}><cylinderGeometry args={[0.03, 0.035, 0.9, 32]} /></mesh>
              <mesh position={[0, 0.98, 0]} material={M.brass}><sphereGeometry args={[0.055, 32, 16]} /></mesh>
            </group>
          ))}
          {posts.slice(1).map((z) => {
            const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, 0.9, z - 1.6 + 0.06), new THREE.Vector3(x, 0.68, z - 0.8), new THREE.Vector3(x, 0.9, z - 0.06)]);
            return <mesh key={"r" + z} material={M.rope}><tubeGeometry args={[c, 24, 0.022, 10, false]} /></mesh>;
          })}
        </group>
      ))}
    </group>
  );
};

// ── the vault room ───────────────────────────────────────────────────────────────────────────────────────────────────────────
const VaultRoom = ({ lamps = true }) => {
  const M = hallMats();
  const d = VR.z0 - VR.z1, zc = (VR.z0 + VR.z1) / 2;
  const pend = []; for (let z = -4; z > -60; z -= 6) for (const x of [-4.4, 3.4]) pend.push([x, VR.h - 1.5, z]);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, zc]} material={M.floorV}><planeGeometry args={[2 * VR.x, d]} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, VR.h, zc]} material={M.ceilV}><planeGeometry args={[2 * VR.x, d]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * VR.x, VR.h / 2, zc]} rotation={[0, -s * Math.PI / 2, 0]} material={M.wallV}><planeGeometry args={[d, VR.h]} /></mesh>)}
      <mesh position={[0, VR.h / 2, VR.z1]} material={M.wallV}><planeGeometry args={[2 * VR.x, VR.h]} /></mesh>
      {Array.from({ length: 11 }, (_, i) => <mesh key={"bm" + i} geometry={bevelBox(2 * VR.x, 0.3, 0.2, 0.012)} material={M.beam} position={[0, VR.h - 0.15, -3 - i * 6]} />)}
      {lamps && pend.map((p, i) => <Pendant key={i} p={p} />)}
    </group>
  );
};

/** the whole place. o: { band (ink 0…1), stream, counter (value or null), lamps, hallLamps } */
export const VaultWorld = ({ f, band = 1, stream = false, counter = null, lamps = true, hallLamps = true, conveyor = true }) => (
  <group>
    <Hall lamps={hallLamps} />
    <VaultRoom lamps={lamps} />
    <Stacks />
    <Band ink={band} />
    {conveyor && <Conveyor />}
    {conveyor && <Stream f={f} on={stream} />}
    {counter !== null && <Counter v={counter} />}
  </group>
);
