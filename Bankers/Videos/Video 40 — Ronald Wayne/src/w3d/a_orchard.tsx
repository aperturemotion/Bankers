// @ts-nocheck
// ★ V40 builder A — THE ORCHARD AT NIGHT (hook background; Timur: "create a background for this scene, not just plain blue"): an apple
//   orchard in the Santa Clara Valley — rows of apple trees receding into the blue fog behind the hero tree (each a gnarled trunk and a
//   lumpy leafy crown with a few apples), a split-rail fence along a row, tall grass between the rows, fallen leaves under the trees, a barn
//   and a farmhouse far down the rows with one warm lit window, a silhouette of rolling hills, and a starry navy sky with the moon behind
//   thin cloud. All merged/instanced; nothing per frame. The hero area (the tree, the steps, the crate) is left clear.
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canvasTex, rnd, Glow } from "./kit";

const leafCardTex = () => canvasTex("o_leafcard", 256, 256, (c, w, h) => {
  // a cluster of leaves on a transparent card (alpha-tested): the background crowns' leafy edge
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = 30 + rnd(i) * (w - 60), y = 30 + rnd(i + 1) * (h - 60), a = rnd(i + 2) * Math.PI * 2, L = 18 + rnd(i + 3) * 16;
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = `hsl(${95 + rnd(i + 4) * 30},${35 + rnd(i + 5) * 20}%,${22 + rnd(i + 6) * 16}%)`;
    c.beginPath(); c.ellipse(0, 0, L * 0.38, L, 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
});
const barkTexO = () => canvasTex("o_bark", 128, 256, (c, w, h) => {
  c.fillStyle = "#38322C"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(10,8,6,${0.4 + rnd(i) * 0.3})`; c.fillRect(rnd(i + 1) * w, 0, 2 + rnd(i + 2) * 4, h); }
});
const FENCE_Z = -3.6;
// the orchard's tree positions: rows along z behind the scene and to its sides (kept clear of x −3.5 … 3.5, z −2 … 3)
export const ORCHARD = (() => {
  const out = [];
  for (let r = -5; r <= 5; r++) for (let k = 0; k < 9; k++) {
    const x = r * 4.2 + (rnd(r * 13 + k) - 0.5) * 0.5, z = -5 - k * 4.6 + (rnd(r * 7 + k * 3) - 0.5) * 0.6;
    if (Math.abs(x) < 3.2 && z > -7) continue;
    out.push([x, z, 0.85 + rnd(r * 3 + k * 11) * 0.35, rnd(r * 5 + k * 17) * 6.28]);
  }
  for (let k = 0; k < 4; k++) for (const x of [-7.5, -11.7, 7.5, 11.7]) if (Math.abs(1.5 - k * 2.8 - FENCE_Z) > 0.9) out.push([x + (rnd(k + x) - 0.5) * 0.4, 1.5 - k * 2.8, 0.9 + rnd(k * 3 + x) * 0.3, rnd(k + x * 2) * 6.28]);
  return out;
})();
let OT = null;
const orchardGeo = () => {
  if (OT) return OT;
  const trunks = [], crowns = [], cards = [], apples = [];
  const up = new THREE.Vector3(0, 1, 0);
  ORCHARD.forEach(([x, z, s, ry], n) => {
    // a short gnarled trunk splitting into three limbs
    const seg = (a, b, r0, r1) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); const g = new THREE.CylinderGeometry(r1, r0, L, 7); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.clone().normalize())); g.translate(a.x, a.y, a.z); trunks.push(g.toNonIndexed()); };
    const base = new THREE.Vector3(x, -0.05, z), top = new THREE.Vector3(x + 0.1 * s, 1.3 * s, z);
    seg(base, top, 0.17 * s, 0.11 * s);
    for (let k = 0; k < 3; k++) { const a = ry + k * 2.1; seg(top, top.clone().add(new THREE.Vector3(Math.cos(a) * 0.7 * s, 0.75 * s, Math.sin(a) * 0.7 * s)), 0.09 * s, 0.04 * s); }
    // the crown: lumpy blobs (an icosphere pushed by noise), then leafy cards over its surface
    for (let b = 0; b < 4; b++) {
      const a = ry + b * 1.6, cx = x + Math.cos(a) * 0.65 * s, cy = (2.25 + rnd(n * 9 + b) * 0.5) * s, cz = z + Math.sin(a) * 0.65 * s, R = (0.75 + rnd(n * 7 + b) * 0.3) * s;
      const g = mergeVertices(new THREE.IcosahedronGeometry(R, 3)); const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const k = 0.82 + 0.3 * rnd(Math.round(p.getX(i) * 97 + p.getY(i) * 61 + p.getZ(i) * 31) + n); p.setXYZ(i, p.getX(i) * k + cx, p.getY(i) * k * 0.85 + cy, p.getZ(i) * k + cz); }
      g.computeVertexNormals(); crowns.push(g.toNonIndexed());   // (smooth normals: computed on the welded mesh)
      for (let q = 0; q < 30; q++) cards.push([cx + (rnd(n * 31 + b * 7 + q) - 0.5) * R * 1.9, cy + (rnd(n * 37 + b * 5 + q) - 0.5) * R * 1.5, cz + (rnd(n * 41 + b * 3 + q) - 0.5) * R * 1.9, 0.5 + rnd(n + q + b) * 0.5]);
      for (let q = 0; q < 3; q++) apples.push([cx + (rnd(n * 53 + b * 3 + q) - 0.5) * R * 1.6, cy - R * 0.55 + rnd(n * 59 + q) * 0.3, cz + (rnd(n * 61 + q + b) - 0.5) * R * 1.6]);
    }
  });
  OT = { trunks: mergeGeometries(trunks), crowns: mergeGeometries(crowns), cards, apples };
  return OT;
};
// the fence: a split-rail (zig-zag worm) fence along x at z = FENCE_Z, behind the scene
const fenceGeo = () => {
  const parts = [], up = new THREE.Vector3(0, 1, 0);
  const rail = (a, b, r) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); const g = new THREE.CylinderGeometry(r, r * 1.1, L, 6); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.clone().normalize())); g.translate(a.x, a.y, a.z); parts.push(g.toNonIndexed()); };
  for (let k = -9; k < 9; k++) {
    const x0 = k * 2.4, x1 = x0 + 2.4, z0 = FENCE_Z + (k % 2 ? 0.35 : -0.35), z1 = FENCE_Z + (k % 2 ? -0.35 : 0.35);
    for (const y of [0.32, 0.66, 1.0]) rail(new THREE.Vector3(x0, y + (rnd(k * 3 + y * 10) - 0.5) * 0.06, z0), new THREE.Vector3(x1, y + 0.08 + (rnd(k * 5 + y * 10) - 0.5) * 0.06, z1), 0.05);
    rail(new THREE.Vector3(x0, -0.05, z0), new THREE.Vector3(x0 + 0.02, 1.25, z0), 0.055);
  }
  return mergeGeometries(parts);
};
// the barn and the farmhouse far down the rows: board walls, gable roofs, a warm lit window
const Buildings = () => {
  const m = useMemo(() => ({ wall: new THREE.MeshStandardMaterial({ color: "#3A2A28", roughness: 0.9 }), roof: new THREE.MeshStandardMaterial({ color: "#20242C", roughness: 0.8 }),
    house: new THREE.MeshStandardMaterial({ color: "#5C6470", roughness: 0.9 }), win: new THREE.MeshBasicMaterial({ color: "#FFC27A", toneMapped: false }) }), []);
  const gable = (w, d, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
  const bg = useMemo(() => gable(9.0, 13.2, 3.6), []), hg = useMemo(() => gable(7.4, 9.4, 2.4), []);
  return (
    <group>
      <group position={[-13, 0, -34]} rotation-y={0.35}>
        <mesh position={[0, 2.6, 0]} material={m.wall}><boxGeometry args={[8.4, 5.2, 12.6]} /></mesh>
        <mesh geometry={bg} position={[0, 5.18, 0]} material={m.roof} />
        <mesh position={[1.2, 1.6, 6.31]} material={m.win}><planeGeometry args={[0.9, 1.1]} /></mesh>
      </group>
      <group position={[11, 0, -30]} rotation-y={-0.4}>
        <mesh position={[0, 1.6, 0]} material={m.house}><boxGeometry args={[7, 3.2, 9]} /></mesh>
        <mesh geometry={hg} position={[0, 3.18, 0]} material={m.roof} />
        <mesh position={[-1.4, 1.5, 4.51]} material={m.win}><planeGeometry args={[1.1, 1.0]} /></mesh>
        <mesh position={[1.6, 1.5, 4.51]} material={m.win}><planeGeometry args={[1.1, 1.0]} /></mesh>
      </group>
      <Glow position={[-12.3, 1.7, -27.9]} size={4} color="#FFB060" opacity={0.5} />
      <Glow position={[10.5, 1.6, -25.9]} size={4.5} color="#FFB060" opacity={0.45} />
    </group>
  );
};
// the hills: a long low ridge of rounded humps, close enough to show through the fog as a silhouette
const hillsGeo = () => {
  const g = new THREE.PlaneGeometry(220, 26, 220, 26); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const hgt = (8 + 4 * Math.sin(x / 13) + 3 * Math.sin(x / 5.7 + 1) + 1.5 * Math.sin(x / 2.3)) * Math.max(0, (y + 13) / 26); p.setXYZ(i, x, hgt - 0.5, -y * 1.5); }
  g.computeVertexNormals(); g.translate(0, 0, -52); return g;
};
// the sky: stars (points), the moon (a disc + halo) behind thin cloud (soft cards); none of it fogged
const skyStuff = () => {
  const N = 1400, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const a = rnd(i) * Math.PI * 2, e = 0.12 + rnd(i + 1) * 1.3, R = 300; pos[i * 3] = Math.cos(a) * Math.cos(e) * R; pos[i * 3 + 1] = Math.sin(e) * R; pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * R - 20;
    const b = 0.5 + rnd(i + 2) * 0.5; col[i * 3] = b * 0.85; col[i * 3 + 1] = b * 0.92; col[i * 3 + 2] = b; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
};
const moonTex = () => canvasTex("o_moon", 256, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h); const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "rgba(235,242,255,1)"); g.addColorStop(0.32, "rgba(225,235,255,1)"); g.addColorStop(0.36, "rgba(170,200,245,0.45)"); g.addColorStop(1, "rgba(120,160,230,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) { c.fillStyle = `rgba(160,175,200,${0.15 + rnd(i) * 0.2})`; c.beginPath(); c.arc(w / 2 + (rnd(i + 1) - 0.5) * 60, h / 2 + (rnd(i + 2) - 0.5) * 60, 4 + rnd(i + 3) * 9, 0, Math.PI * 2); c.fill(); }   // maria
});
const cloudTex = () => canvasTex("o_cloud", 512, 256, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); const x = 40 + rnd(i) * (w - 80), y = h / 2 + (rnd(i + 1) - 0.5) * h * 0.4, r = 30 + rnd(i + 2) * 60;
    c.save(); c.translate(x, y); c.scale(r * 1.8, r * 0.6); g.addColorStop(0, "rgba(150,175,215,0.18)"); g.addColorStop(1, "rgba(150,175,215,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, Math.PI * 2); c.fill(); c.restore(); }
});
// fallen leaves on the ground under the hero tree and along the rows
const FALLEN = new THREE.PlaneGeometry(0.05, 0.075); FALLEN.rotateX(-Math.PI / 2);
let FL = null;
const fallen = () => {
  if (FL) return FL;
  const N = 900, m = new THREE.InstancedMesh(FALLEN, new THREE.MeshStandardMaterial({ map: leafCardTex(), color: "#9A8A5A", roughness: 0.8, side: THREE.DoubleSide, alphaTest: 0.4 }), N);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(1, 1, 1), _C = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const a = rnd(i * 3) * Math.PI * 2, r = Math.sqrt(rnd(i * 5)) * 2.2;
    _V.set(-1.15 + Math.cos(a) * r, 0.004 + rnd(i * 7) * 0.004, -0.55 + Math.sin(a) * r);
    if (_V.x > -0.05 && _V.z > -0.45) _V.y = -1;   // keep the steps' and the crate's ground clear
    _Q.setFromEuler(_E.set((rnd(i * 11) - 0.5) * 0.3, rnd(i * 13) * 6.28, (rnd(i * 17) - 0.5) * 0.3)); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M);
    _C.setHSL(0.1 + rnd(i * 19) * 0.12, 0.45, 0.25 + rnd(i * 23) * 0.15); m.setColorAt(i, _C);
  }
  m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;
  FL = m; return m;
};
// tall grass between the rows (instanced blades, taller than the lawn round the scene)
const TALL = (() => { const g = new THREE.PlaneGeometry(0.012, 0.42, 1, 4); g.translate(0, 0.21, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * (1 - y / 0.45)); p.setZ(i, (y / 0.42) ** 2 * 0.08); } g.computeVertexNormals(); return g; })();
let TG2 = null;
const tallGrass = () => {
  if (TG2) return TG2;
  const N = 14000, m = new THREE.InstancedMesh(TALL, new THREE.MeshStandardMaterial({ color: "#5E7F58", roughness: 0.8, side: THREE.DoubleSide }), N);
  const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const x = (rnd(i * 3) - 0.5) * 40, z = 4 - rnd(i * 5) * 40;
    _V.set(x, 0, z); if (Math.abs(x) < 3.6 && z > -3.2) _V.y = -2;   // the scene's own lawn is short
    _Q.setFromEuler(_E.set((rnd(i * 7) - 0.5) * 0.6, rnd(i * 11) * 6.28, (rnd(i * 13) - 0.5) * 0.6)); const s = 0.6 + rnd(i * 17) * 0.9; _S.set(s, s, s);
    _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M); _C.setHSL(0.2 + rnd(i * 19) * 0.08, 0.3, 0.2 + rnd(i * 23) * 0.15); m.setColorAt(i, _C);
  }
  m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; m.userData.noShadow = true;
  TG2 = m; return m;
};
export const Orchard = () => {
  const G = orchardGeo();
  const M = useMemo(() => {
    const lt = leafCardTex();
    return {
      bark: new THREE.MeshStandardMaterial({ map: barkTexO(), roughness: 0.95 }),
      crown: new THREE.MeshStandardMaterial({ color: "#223A26", roughness: 0.9, emissive: new THREE.Color("#0E2214"), emissiveIntensity: 0.3 }),
      card: new THREE.MeshStandardMaterial({ map: lt, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.8, color: "#9FB89A" }),
      apple: new THREE.MeshStandardMaterial({ color: "#8E2018", roughness: 0.4 }),
      fence: new THREE.MeshStandardMaterial({ color: "#5A4C3C", roughness: 0.95 }),
      hills: new THREE.MeshStandardMaterial({ color: "#0F2540", roughness: 1.0 }),
      stars: new THREE.PointsMaterial({ size: 1.1, vertexColors: true, sizeAttenuation: true, fog: false, transparent: true, opacity: 0.85, depthWrite: false }),
      moon: new THREE.SpriteMaterial({ map: moonTex(), fog: false, depthWrite: false, transparent: true }),
      cloud: new THREE.SpriteMaterial({ map: cloudTex(), fog: false, depthWrite: false, transparent: true, opacity: 0.9 }),
    };
  }, []);
  const cards = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.9, 0.9), M.card, G.cards.length);
    const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3();
    G.cards.forEach(([x, y, z, s], i) => { _V.set(x, y, z); _Q.setFromEuler(_E.set(rnd(i) * 6.28, rnd(i + 1) * 6.28, 0)); _S.set(s * 1.4, s * 1.4, s * 1.4); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M); });
    m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; m.userData.noShadow = true; return m;
  }, []);
  const apples = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 10, 8), M.apple, G.apples.length);
    const _M = new THREE.Matrix4(); G.apples.forEach((p, i) => { _M.makeTranslation(p[0], p[1], p[2]); m.setMatrixAt(i, _M); }); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; return m;
  }, []);
  const fence = useMemo(fenceGeo, []), hills = useMemo(hillsGeo, []), stars = useMemo(skyStuff, []);
  return (
    <group>
      <mesh geometry={G.trunks} material={M.bark} />
      <mesh geometry={G.crowns} material={M.crown} />
      <primitive object={cards} />
      <primitive object={apples} />
      <mesh geometry={fence} material={M.fence} />
      <mesh geometry={hills} material={M.hills} userData={{ noShadow: true }} />
      <primitive object={fallen()} />
      <primitive object={tallGrass()} />
      <Buildings />
      <points geometry={stars} material={M.stars} />
      <sprite position={[-70, 120, -240]} scale={[48, 48, 1]} material={M.moon} />
      <sprite position={[-60, 118, -230]} scale={[120, 34, 1]} material={M.cloud} />
      <sprite position={[-95, 128, -238]} scale={[90, 22, 1]} material={M.cloud} />
    </group>
  );
};
