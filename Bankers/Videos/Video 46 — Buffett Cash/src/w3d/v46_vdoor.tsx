// @ts-nocheck
// ★ V45 v5, builder V — THE ROUND VAULT DOOR, ITS ANTECHAMBER AND THE VAULT (station VAULT). Rebuilt for Timur's notes on v4:
//   "The vault is divided into like slices. Some slices are lighter, the other are darker" → the door face is now built piece by piece
//   (flat annuli with exact +z normals, cylinders with radial normals, chamfer cones: no averaged lathe normals) at 256 segments, in ONE
//   brushed-steel material (CC0 Metal009 colour + normal + roughness) with POLAR UVs, so the brushing runs round the door like real
//   turned steel; "a gap between the vault and the vault" → the door's rim (r 1.13) now closes IN FRONT of the frame plate's opening
//   (r 1.07) with an 8-mm shadow seam, so no dark ring shows anywhere; "the part on the top … more texturized, and the floor" → a
//   board-formed concrete wall (CC0 concrete_slab_wall), a riveted steel lintel and pilasters round the frame, a terrazzo floor
//   (CC0 Terrazzo013), riveted steel side linings (CC0 MetalPlates003), a concrete ceiling with steel beams.
//   Inside: polished concrete floor (CC0 concrete_floor_worn_001), riveted steel walls, painted steel shelving (v46_models).
//   Local frame: the door's axis on x 0, the wall's face at z 0 (antechamber +z, vault −z), floor y 0.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { bevelBox, DustMotes } from "./mx";
import { canvasTex } from "./kit";
import { pbr, preload } from "./v46_pbr";
import { dialTex } from "./v46_tex";

export const VD = { cy: 1.36, rh: 1.08, ro: 1.07, rim: 1.13, wt: 0.6, pin: [1.43, 0.37], ax0: -3.2, ax1: 3.2, ah: 3.4, az: 9.0, vx: 2.5, vz: -5.4, vh: 3.0 };
preload(["Metal009", "MetalPlates003", "Terrazzo013", "concrete_floor_worn_001", "concrete_slab_wall", "blue_metal_plate"]);

// ── polar-UV pieces of revolution (u runs round the axis in an integer number of tiles: no seam; v runs radially / along z) ──────────
const SEG = 256, TILE = 0.55;   // one texture tile = 0.55 m of steel
const nTiles = (r) => Math.max(1, Math.round((2 * Math.PI * r) / TILE));
/** a flat ring between radii r0 < r1 at depth z, facing +z (dir 1) or −z (dir −1) */
const annulus = (r0, r1, z, dir = 1, rU = (r0 + r1) / 2) => {
  const N = nTiles(rU), pos = [], nor = [], uv = [], idx = [];
  for (let j = 0; j <= SEG; j++) {
    const a = (j / SEG) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    for (const r of [r0, r1]) { pos.push(r * c, r * s, z); nor.push(0, 0, dir); uv.push((j / SEG) * N, r / TILE); }
  }
  for (let j = 0; j < SEG; j++) { const a = j * 2, b = a + 1, c = a + 2, d = a + 3; if (dir > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
  return geo(pos, nor, uv, idx);
};
/** a cone/cylinder wall from (r0, z0) to (r1, z1); out = its normal points away from the axis */
const wallRev = (r0, z0, r1, z1, out = true) => {
  const N = nTiles(Math.max(r0, r1)), pos = [], nor = [], uv = [], idx = [];
  const dr = r1 - r0, dz = z1 - z0, L = Math.hypot(dr, dz) || 1;
  // the profile's normal in (r, z): perpendicular to (dr, dz), pointing outward (+r) for out
  let nr = dz / L, nz = -dr / L;
  if ((out && nr < 0) || (!out && nr > 0)) { nr = -nr; nz = -nz; }
  for (let j = 0; j <= SEG; j++) {
    const a = (j / SEG) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    for (const [r, z, t] of [[r0, z0, 0], [r1, z1, 1]]) { pos.push(r * c, r * s, z); nor.push(nr * c, nr * s, nz); uv.push((j / SEG) * N, (z0 + t * L) / TILE); }
  }
  for (let j = 0; j < SEG; j++) { const a = j * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); }
  const g = geo(pos, nor, uv, idx);
  // make the winding agree with the normal (front faces outward/inward as asked)
  return fixWinding(g);
};
const geo = (pos, nor, uv, idx) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
};
// flip triangles whose geometric normal disagrees with the vertex normal (so FrontSide always shows the authored face)
const fixWinding = (g) => {
  const p = g.attributes.position, n = g.attributes.normal, I = g.index.array, A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3();
  for (let t = 0; t < I.length; t += 3) {
    A.fromBufferAttribute(p, I[t]); B.fromBufferAttribute(p, I[t + 1]); C.fromBufferAttribute(p, I[t + 2]);
    B.sub(A); C.sub(A); B.cross(C);
    N.fromBufferAttribute(n, I[t]);
    if (B.dot(N) < 0) { const k = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = k; }
  }
  g.index.needsUpdate = true;
  return g;
};
const merge = (list) => mergeGeometries(list.map(fixWinding));

// ── materials ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
const rep = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
let MM = null;
export const ENV_V = new Set();
export const vdMats = () => {
  if (MM) return MM;
  const steel = (tint, rough, metal, env, rx = 1, ry = 1, extra = {}) => new THREE.MeshPhysicalMaterial({ ...pbr("Metal009", rx, ry), color: tint, roughness: rough, metalness: metal, envMapIntensity: env, normalScale: new THREE.Vector2(0.55, 0.55), ...extra });
  MM = {
    // the door: one brushed steel (polar UVs, so repeat 1)
    door: steel("#C3CFDF", 0.85, 0.92, 0.75, 1, 1, { clearcoat: 0.25, clearcoatRoughness: 0.35 }),
    doorBack: steel("#9AA9BD", 0.95, 0.85, 0.6),
    frame: steel("#8A9AB2", 1.0, 0.85, 0.65, 1 / 0.9, 1 / 0.9),
    lintel: steel("#6F819C", 1.0, 0.8, 0.55, 1 / 0.9, 1 / 0.9),
    bore: steel("#AAB8CB", 0.9, 0.85, 0.6, 1, 1, { side: THREE.BackSide }),
    chrome: new THREE.MeshStandardMaterial({ color: "#E2EAF5", roughness: 0.12, metalness: 1.0, envMapIntensity: 1.0 }),
    knob: steel("#D4DDEA", 0.5, 1.0, 0.9),
    dial: new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.3, metalness: 0.6, envMapIntensity: 0.6 }),
    // the antechamber
    floorA: new THREE.MeshPhysicalMaterial({ ...pbr("Terrazzo013", VD.ax1 - VD.ax0, VD.az), color: "#C9D4E2", roughness: 0.55, metalness: 0.0, clearcoat: 0.6, clearcoatRoughness: 0.12, envMapIntensity: 0.45 }),
    wallC: new THREE.MeshStandardMaterial({ ...pbr("concrete_slab_wall", 1, 1), color: "#8697B0", roughness: 1.0, metalness: 0.0, envMapIntensity: 0.3 }),
    lining: new THREE.MeshStandardMaterial({ ...pbr("MetalPlates003", 1, 1), color: "#6A7E9C", roughness: 0.9, metalness: 0.75, envMapIntensity: 0.45 }),
    ceil: new THREE.MeshStandardMaterial({ ...pbr("concrete_slab_wall", 1, 1), color: "#4A5A74", roughness: 1.0, metalness: 0.0, envMapIntensity: 0.25 }),
    beam: steel("#3E5070", 1.0, 0.7, 0.45, 2, 1),
    // the vault
    floorV: new THREE.MeshPhysicalMaterial({ ...pbr("concrete_floor_worn_001", 2 * VD.vx / 2.2, (-VD.wt - VD.vz) / 2.2), color: "#AEBBCD", roughness: 0.8, metalness: 0.0, clearcoat: 0.35, clearcoatRoughness: 0.2, envMapIntensity: 0.4 }),
    cage: new THREE.MeshStandardMaterial({ color: "#1B2738", roughness: 0.5, metalness: 0.6 }),
    warm: new THREE.MeshBasicMaterial({ color: "#FFD9A6", toneMapped: false }),
    cool: new THREE.MeshBasicMaterial({ color: "#E4EEFF", toneMapped: false }),
  };
  for (const m of Object.values(MM)) if (!m.isMeshBasicMaterial) ENV_V.add(m);
  return MM;
};
// a wall/plane material with its maps repeated for a w × h metre surface (tile metres per repeat)
const sized = (base, w, h, tile) => {
  const m = base.clone();
  for (const k of ["map", "normalMap", "roughnessMap"]) if (base[k]) { m[k] = base[k].clone(); m[k].repeat.set(w / tile, h / tile); m[k].needsUpdate = base[k].image ? true : false; }
  ENV_V.add(m);
  return m;
};
const noShadow = (o) => { if (o) { o.userData.noShadow = true; o.receiveShadow = true; o.castShadow = false; } };

// ── geometry (module cache) ─────────────────────────────────────────────────────────────────────────────────────────────────
const P = { back: 0.10, rimF: 0.255, aZ: 0.273, bZ: 0.309, gZ: 0.301, fZ: 0.289, hZ: 0.33, plugB: -0.34 };
let G = null;
const geos = () => {
  if (G) return G;
  const R = VD.rim;
  // the door's machined face: rim, chamfer, the bolt annulus, a raised ring with a turned groove, a recessed field, the hub boss
  const face = merge([
    wallRev(R, P.back, R, P.rimF, true),
    wallRev(R, P.rimF, R - 0.018, P.aZ, true),
    annulus(0.985, R - 0.018, P.aZ),
    wallRev(0.985, P.aZ, 0.985, P.bZ - 0.012, true),
    wallRev(0.985, P.bZ - 0.012, 0.973, P.bZ, true),
    annulus(0.86, 0.973, P.bZ),
    wallRev(0.86, P.bZ, 0.86, P.gZ, false),
    annulus(0.80, 0.86, P.gZ),
    wallRev(0.80, P.gZ, 0.80, P.bZ, true),
    annulus(0.74, 0.80, P.bZ),
    wallRev(0.74, P.bZ, 0.72, P.fZ, false),
    annulus(0.36, 0.72, P.fZ),
    wallRev(0.36, P.fZ, 0.33, P.hZ, true),
    annulus(0.0, 0.33, P.hZ, 1, 0.2),
  ]);
  // its back: the rim's back face, the tapered plug into the bore, the plug's back
  const back = merge([
    annulus(1.0, R, P.back, -1),
    wallRev(1.0, P.back, 0.92, P.plugB, true),
    annulus(0.0, 0.92, P.plugB, -1, 0.5),
  ]);
  // the door wall: board-formed concrete, the round bore through it
  const sh = new THREE.Shape(); sh.moveTo(VD.ax0, 0); sh.lineTo(VD.ax1, 0); sh.lineTo(VD.ax1, VD.ah); sh.lineTo(VD.ax0, VD.ah); sh.lineTo(VD.ax0, 0);
  const hole = new THREE.Path(); hole.absarc(0, VD.cy, VD.rh, 0, Math.PI * 2, true); sh.holes.push(hole);
  const wall = new THREE.ExtrudeGeometry(sh, { depth: VD.wt, bevelEnabled: false, curveSegments: 192 }); wall.translate(0, 0, -VD.wt);
  // the frame plate (2.9 m square, 9 cm proud, bevelled), its opening r 1.07
  const s = 1.45, fp = new THREE.Shape(); fp.moveTo(-s, -s); fp.lineTo(s, -s); fp.lineTo(s, s); fp.lineTo(-s, s); fp.lineTo(-s, -s);
  const fh = new THREE.Path(); fh.absarc(0, 0, VD.ro, 0, Math.PI * 2, true); fp.holes.push(fh);
  const frame = new THREE.ExtrudeGeometry(fp, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 256 });
  // the bore's steel lining
  const bore = new THREE.CylinderGeometry(VD.rh - 0.004, VD.rh - 0.004, VD.wt + 0.002, 256, 1, true); bore.rotateX(Math.PI / 2);
  return (G = { face, back, wall, frame, bore,
    dome: new THREE.SphereGeometry(0.022, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    hexHead: new THREE.CylinderGeometry(0.026, 0.026, 0.018, 6),
    rivet: new THREE.SphereGeometry(0.013, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    bolt: (() => { const b = new THREE.CylinderGeometry(0.034, 0.034, 0.07, 32); b.rotateZ(Math.PI / 2); return b; })() });
};

// ── the door leaf in its own frame (closed: axis through [0, 0], face toward +z) ────────────────────────────────────────────────
const DoorLeaf = ({ wheel }) => {
  const M = vdMats(), g = geos();
  return (
    <group>
      <mesh geometry={g.face} material={M.door} />
      <mesh geometry={g.back} material={M.doorBack} />
      {/* 40 domed bolt heads on the outer annulus */}
      {Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2 + 0.04, r = 1.052; return <mesh key={"b" + i} geometry={g.dome} material={M.chrome} position={[r * Math.cos(a), r * Math.sin(a), P.aZ - 0.002]} rotation={[Math.PI / 2, 0, 0]} />; })}
      {/* 16 hex cap screws on the raised ring */}
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.2, r = 0.915; return <mesh key={"h" + i} geometry={g.hexHead} material={M.knob} position={[r * Math.cos(a), r * Math.sin(a), P.bZ + 0.007]} rotation={[Math.PI / 2, 0, a]} />; })}
      {/* sixteen locking bolts round the plug (withdrawn: inside the bore's clearance) */}
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.1; return (
        <group key={"lb" + i} rotation={[0, 0, a]}><mesh geometry={g.bolt} material={M.chrome} position={[0.975, 0, -0.14]} /></group>
      ); })}
      {/* the hub and the six-spoke capstan wheel */}
      <group position={[0, 0, P.hZ]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.03]} material={M.knob}><cylinderGeometry args={[0.1, 0.12, 0.06, 96]} /></mesh>
        <group rotation={[0, 0, wheel]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.08]} material={M.chrome}><cylinderGeometry args={[0.055, 0.075, 0.05, 96]} /></mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.108]} material={M.knob}><cylinderGeometry args={[0.035, 0.05, 0.012, 64]} /></mesh>
          {Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.26; return (
            <group key={"s" + i} rotation={[0, 0, a]}>
              <mesh position={[0.25, 0, 0.08]} rotation={[0, 0, Math.PI / 2]} material={M.chrome}><cylinderGeometry args={[0.015, 0.021, 0.4, 32]} /></mesh>
              <mesh position={[0.455, 0, 0.08]} rotation={[0, 0, Math.PI / 2]} material={M.chrome}><cylinderGeometry args={[0.019, 0.019, 0.02, 32]} /></mesh>
              <mesh position={[0.48, 0, 0.08]} material={M.chrome}><sphereGeometry args={[0.036, 48, 24]} /></mesh>
            </group>
          ); })}
        </group>
      </group>
      {/* the combination dial on the field, above the hub */}
      <group position={[0, 0.53, P.fZ]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.012]} material={M.chrome}><cylinderGeometry args={[0.1, 0.106, 0.024, 96]} /></mesh>
        <mesh position={[0, 0, 0.0245]} material={M.dial}><circleGeometry args={[0.088, 96]} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.045]} material={M.knob}><cylinderGeometry args={[0.032, 0.038, 0.04, 48]} /></mesh>
        <mesh position={[0, 0.112, 0.006]} material={M.chrome}><boxGeometry args={[0.012, 0.016, 0.012]} /></mesh>
      </group>
      {/* the hinge arm: two heavy arms bolted on the rim's right, each ending in a knuckle round the pin */}
      {[-0.46, 0.46].map((y) => (
        <group key={"arm" + y}>
          <mesh geometry={bevelBox(VD.pin[0] - 0.93, 0.15, 0.13, 0.02)} material={M.frame} position={[(0.93 + VD.pin[0]) / 2 - 0.04, y, 0.332]} />
          <mesh position={[VD.pin[0], y, VD.pin[1]]} material={M.frame}><cylinderGeometry args={[0.088, 0.088, 0.15, 64]} /></mesh>
          {[-0.04, 0.04].map((dy) => <mesh key={dy} geometry={g.hexHead} material={M.knob} position={[1.02, y + dy, 0.4]} rotation={[Math.PI / 2, 0, 0]} />)}
        </group>
      ))}
    </group>
  );
};

// a caged bulkhead lamp (a cast fitting: a glass dome in a steel cage)
const Bulkhead = ({ position, rotation = [0, 0, 0], warm = true }) => {
  const M = vdMats();
  return (
    <group position={position} rotation={rotation}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={M.cage}><cylinderGeometry args={[0.1, 0.11, 0.04, 48]} /></mesh>
      <mesh position={[0, 0, 0.03]} material={warm ? M.warm : M.cool}><sphereGeometry args={[0.075, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0, 0.03]} rotation={[Math.PI / 2, (i * Math.PI) / 4, 0]} material={M.cage}><torusGeometry args={[0.08, 0.006, 8, 48, Math.PI]} /></mesh>)}
    </group>
  );
};

/** <VaultSet f deg wheel>{inside}</VaultSet> — deg: the door's opening (degrees); wheel: the capstan's turn (radians) */
export const VaultSet = ({ f, deg = 0, wheel = 0, children }) => {
  const M = vdMats(), g = geos();
  const th = (deg * Math.PI) / 180;
  const aW = VD.ax1 - VD.ax0, aD = VD.az;
  const vW = 2 * VD.vx, vD = -VD.wt - VD.vz, vzc = (-VD.wt + VD.vz) / 2;
  const S = useMemo(() => ({
    wallC: sized(M.wallC, aW, VD.ah, 2.4),
    sideA: sized(M.lining, aD, VD.ah, 1.7),
    ceilA: sized(M.ceil, aW, aD, 3.0),
    sideV: sized(M.lining, vD, VD.vh, 1.7),
    backV: sized(M.lining, vW, VD.vh, 1.7),
    ceilV: sized(M.ceil, vW, vD, 3.0),
  }), []);
  const rivRow = (x0, x1, y, z, n, key) => Array.from({ length: n }, (_, i) => <mesh key={key + i} geometry={g.rivet} material={M.knob} position={[x0 + ((x1 - x0) * (i + 0.5)) / n, y, z]} rotation={[Math.PI / 2, 0, 0]} />);
  return (
    <group>
      {/* ── the antechamber: terrazzo floor, riveted steel side linings, concrete ceiling with steel beams ── */}
      <mesh ref={noShadow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, aD / 2]} material={M.floorA}><planeGeometry args={[aW, aD]} /></mesh>
      <mesh ref={noShadow} position={[VD.ax0, VD.ah / 2, aD / 2]} rotation={[0, Math.PI / 2, 0]} material={S.sideA}><planeGeometry args={[aD, VD.ah]} /></mesh>
      <mesh ref={noShadow} position={[VD.ax1, VD.ah / 2, aD / 2]} rotation={[0, -Math.PI / 2, 0]} material={S.sideA}><planeGeometry args={[aD, VD.ah]} /></mesh>
      <mesh ref={noShadow} position={[0, VD.ah, aD / 2]} rotation={[Math.PI / 2, 0, 0]} material={S.ceilA}><planeGeometry args={[aW, aD]} /></mesh>
      {[1.0, 3.6, 6.2].map((z) => <mesh key={"bm" + z} ref={noShadow} geometry={bevelBox(aW, 0.24, 0.2, 0.012)} material={M.beam} position={[0, VD.ah - 0.12, z]} />)}
      {[VD.ax0, VD.ax1].map((x, i) => <mesh key={"sk" + i} ref={noShadow} geometry={bevelBox(0.03, 0.16, aD, 0.006)} material={M.lintel} position={[x + (i ? -0.016 : 0.016), 0.08, aD / 2]} />)}

      {/* ── the door wall: board-formed concrete, the bore, a riveted steel lintel and two pilasters, the frame plate ── */}
      <mesh geometry={g.wall} material={S.wallC} />
      <mesh geometry={g.bore} material={M.bore} position={[0, VD.cy, -VD.wt / 2]} ref={noShadow} />
      <mesh geometry={bevelBox(4.2, 0.36, 0.14, 0.02)} material={M.lintel} position={[0, VD.cy + 1.45 + 0.24, 0.07]} />
      {rivRow(-2.0, 2.0, VD.cy + 1.45 + 0.34, 0.142, 26, "lr")}
      {rivRow(-2.0, 2.0, VD.cy + 1.45 + 0.14, 0.142, 26, "lr2")}
      {[-1, 1].map((sx) => (
        <group key={"pil" + sx}>
          <mesh geometry={bevelBox(0.5, VD.cy + 1.45 + 0.06, 0.1, 0.016)} material={M.lintel} position={[sx * 1.76, (VD.cy + 1.45 + 0.06) / 2, 0.05]} />
          {Array.from({ length: 9 }, (_, i) => <mesh key={i} geometry={g.rivet} material={M.knob} position={[sx * 1.76 + (i % 2 ? 0.17 : -0.17), 0.2 + (i * (VD.cy + 1.3)) / 9, 0.101]} rotation={[Math.PI / 2, 0, 0]} />)}
        </group>
      ))}
      <mesh ref={noShadow} geometry={bevelBox(aW, 0.16, 0.03, 0.006)} material={M.lintel} position={[0, 0.08, 0.016]} />
      <Bulkhead position={[-2.55, 2.66, 0.02]} />
      <Bulkhead position={[2.55, 2.66, 0.02]} />
      <pointLight position={[-2.55, 2.58, 0.3]} color="#FFC890" intensity={1.2} distance={3.4} decay={2} />
      <pointLight position={[2.55, 2.58, 0.3]} color="#FFC890" intensity={1.2} distance={3.4} decay={2} />
      <group position={[0, VD.cy, 0]}>
        <mesh geometry={g.frame} material={M.frame} />
        {/* hex bolts round the frame plate's edge */}
        {Array.from({ length: 28 }, (_, i) => {
          const side = Math.floor(i / 7), k = (i % 7) - 3, e = 1.33, t = k * 0.36;
          const [x, y] = side === 0 ? [t, e] : side === 1 ? [e, -t] : side === 2 ? [-t, -e] : [-e, t];
          if (side === 1 && Math.abs(y) < 0.8) return null;   // the hinge side keeps clear for the brackets
          return <mesh key={"fb" + i} geometry={g.hexHead} material={M.knob} position={[x, y, 0.1]} rotation={[Math.PI / 2, 0, 0]} />;
        })}
        {/* the hinge's fixed knuckles on two brackets, the pin through all four */}
        <mesh position={[VD.pin[0], 0, VD.pin[1]]} material={M.chrome}><cylinderGeometry args={[0.04, 0.04, 1.5, 48]} /></mesh>
        {[-0.64, 0, 0.64].map((y) => (
          <group key={"kn" + y}>
            <mesh position={[VD.pin[0], y, VD.pin[1]]} material={M.frame}><cylinderGeometry args={[0.088, 0.088, y === 0 ? 0.7 : 0.15, 64]} /></mesh>
            <mesh geometry={bevelBox(0.17, y === 0 ? 0.6 : 0.14, VD.pin[1] - 0.04, 0.015)} material={M.frame} position={[VD.pin[0] + 0.02, y, (VD.pin[1] + 0.06) / 2]} />
          </group>
        ))}
        {[-0.72, 0.72].map((y) => <mesh key={"cap" + y} position={[VD.pin[0], y, VD.pin[1]]} material={M.chrome}><cylinderGeometry args={[0.07, 0.07, 0.02, 48]} /></mesh>)}
        {/* the door, swung on the pin */}
        <group position={[VD.pin[0], 0, VD.pin[1]]} rotation={[0, th, 0]}>
          <group position={[-VD.pin[0], 0, -VD.pin[1]]}><DoorLeaf wheel={wheel} /></group>
        </group>
      </group>

      {/* ── the vault: polished concrete floor, riveted steel walls, concrete ceiling, two steel beams ── */}
      <mesh ref={noShadow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, vzc]} material={M.floorV}><planeGeometry args={[vW, vD]} /></mesh>
      <mesh ref={noShadow} position={[-VD.vx, VD.vh / 2, vzc]} rotation={[0, Math.PI / 2, 0]} material={S.sideV}><planeGeometry args={[vD, VD.vh]} /></mesh>
      <mesh ref={noShadow} position={[VD.vx, VD.vh / 2, vzc]} rotation={[0, -Math.PI / 2, 0]} material={S.sideV}><planeGeometry args={[vD, VD.vh]} /></mesh>
      <mesh ref={noShadow} position={[0, VD.vh / 2, VD.vz]} material={S.backV}><planeGeometry args={[vW, VD.vh]} /></mesh>
      <mesh ref={noShadow} position={[0, VD.vh, vzc]} rotation={[Math.PI / 2, 0, 0]} material={S.ceilV}><planeGeometry args={[vW, vD]} /></mesh>
      {[-1.9, -3.6].map((z) => <mesh key={"vb" + z} ref={noShadow} geometry={bevelBox(vW, 0.16, 0.14, 0.01)} material={M.beam} position={[0, VD.vh - 0.08, z]} />)}
      {children}
      <DustMotes f={f} position={[0.2, 1.3, -2.4]} box={[2.6, 2.0, 3.0]} n={90} size={0.008} opacity={0.3} seed={146} />
    </group>
  );
};
