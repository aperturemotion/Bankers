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
// each orchard tree: a gnarled forked trunk (it leans and wanders), 3–5 scaffold limbs, branches and twigs (recursive, tapering, bending);
// the canopy is MANY leaf clusters (alpha-tested leaf-cluster cards) at the twig ends and along the outer branches — broken and irregular,
// the limbs visible through it; a few apples hang in it and a few lie under it. Varied size, lean, shape per tree.
const orchardGeo = () => {
  if (OT) return OT;
  const wood = [], cards = [], apples = [], ground = [];
  const up = new THREE.Vector3(0, 1, 0);
  ORCHARD.forEach(([x, z, s, ry], n) => {
    const R = (i) => rnd(n * 131 + i);
    const seg = (a, b, r0, r1) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); const g = new THREE.CylinderGeometry(r1, r0, L, 6, 1, true); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.clone().normalize())); g.translate(a.x, a.y, a.z); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * L * 2); wood.push(g.toNonIndexed()); };
    const lean = new THREE.Vector3((R(1) - 0.5) * 0.35, 1, (R(2) - 0.5) * 0.35).normalize();
    // the trunk: three wandering segments
    let p = new THREE.Vector3(x, -0.06, z), r = (0.15 + R(3) * 0.05) * s;
    for (let k = 0; k < 3; k++) { const q = p.clone().add(lean.clone().multiplyScalar(0.45 * s)).add(new THREE.Vector3((R(10 + k) - 0.5) * 0.12, 0, (R(20 + k) - 0.5) * 0.12)); seg(p, q, r, r * 0.88); p = q; r *= 0.88; }
    const branch = (a, dir, len, rr, depth, sd) => {
      let cur = a.clone(), d = dir.clone().normalize();
      for (let k = 0; k < 2; k++) { d.add(new THREE.Vector3(rnd(sd + k) - 0.5, (rnd(sd + k + 5) - 0.3) * 0.5, rnd(sd + k + 9) - 0.5).multiplyScalar(0.4)).normalize(); const nx = cur.clone().add(d.clone().multiplyScalar(len / 2)); seg(cur, nx, rr, rr * 0.8); cur = nx; rr *= 0.8;
        if (depth <= 1) cards.push([cur.x, cur.y, cur.z, (0.55 + rnd(sd + k + 3) * 0.45) * s, rnd(sd + k + 4)]); }
      if (depth <= 0 || rr < 0.012 * s) { cards.push([cur.x, cur.y + 0.05, cur.z, (0.7 + rnd(sd + 2) * 0.5) * s, rnd(sd + 6)]); if (rnd(sd + 7) < 0.35) apples.push([cur.x + (rnd(sd + 8) - 0.5) * 0.3, cur.y - 0.2, cur.z + (rnd(sd + 11) - 0.5) * 0.3]); return; }
      const kids = depth >= 3 ? 3 : 2;
      for (let i = 0; i < kids; i++) { const a2 = (i / kids) * 6.28 + rnd(sd + 20 + i) * 1.4; branch(cur, d.clone().add(new THREE.Vector3(Math.cos(a2), 0.45 + rnd(sd + 30 + i) * 0.4, Math.sin(a2)).multiplyScalar(0.85)), len * (0.62 + rnd(sd + 40 + i) * 0.2), rr * 0.75, depth - 1, sd * 3 + i * 17 + 5); }
    };
    const nl = 3 + Math.floor(R(4) * 3);
    for (let k = 0; k < nl; k++) { const a2 = ry + (k / nl) * 6.28 + (R(50 + k) - 0.5) * 0.6; branch(p, new THREE.Vector3(Math.cos(a2), 0.55 + R(60 + k) * 0.5, Math.sin(a2)), (1.0 + R(70 + k) * 0.5) * s, r * 0.75, z > -24 ? 3 : 2, n * 1000 + k * 97); }
    // a few windfalls on the ground under it
    for (let q = 0; q < 4; q++) { const a2 = R(80 + q) * 6.28, rr2 = (0.4 + R(90 + q) * 1.2) * s; ground.push([x + Math.cos(a2) * rr2, 0.035, z + Math.sin(a2) * rr2]); }
  });
  OT = { wood: mergeGeometries(wood), cards, apples, ground };
  return OT;
};
// a leaf-cluster card texture: a spray of overlapping leaves on twiglets (two tones, midribs), transparent between them
const clusterTex = () => canvasTex("o_cluster", 512, 512, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  c.strokeStyle = "rgba(60,45,30,0.9)"; c.lineWidth = 3; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(w / 2, h * 0.9); c.quadraticCurveTo(w / 2 + (rnd(k) - 0.5) * 200, h / 2, 60 + rnd(k + 1) * (w - 120), 60 + rnd(k + 2) * (h * 0.5)); c.stroke(); }
  for (let i = 0; i < 120; i++) {
    const x = 50 + rnd(i * 3) * (w - 100), y = 40 + rnd(i * 3 + 1) * (h - 110), a = rnd(i * 3 + 2) * 6.28, L = 26 + rnd(i + 5) * 22, two = rnd(i + 7) < 0.35;
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = two ? `hsl(${78 + rnd(i + 8) * 14},40%,${36 + rnd(i + 9) * 12}%)` : `hsl(${100 + rnd(i + 8) * 22},45%,${20 + rnd(i + 9) * 14}%)`;
    c.beginPath(); c.moveTo(0, -L); c.bezierCurveTo(L * 0.45, -L * 0.4, L * 0.4, L * 0.5, 0, L); c.bezierCurveTo(-L * 0.4, L * 0.5, -L * 0.45, -L * 0.4, 0, -L); c.fill();
    c.strokeStyle = "rgba(200,225,160,0.35)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -L); c.lineTo(0, L); c.stroke(); c.restore();
  }
});
// ── the fence: a weathered split-rail (worm) fence — rough SPLIT rails (an irregular wedge section, not round) with grain, cracks and grey
//    weathering, stacked in a zig-zag, their ends crossing and resting on each other at every corner, uneven and sagging a little; a short
//    stake at each corner; grass and moss round the corners' feet (instanced in Orchard), soft contact shadows under them ──────────────
const railTex = () => canvasTex("o_rail", 1024, 128, (c, w, h) => {
  c.fillStyle = "#8C8A82"; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const y = rnd(i) * h; c.strokeStyle = `rgba(${rnd(i + 1) < 0.5 ? "60,55,50" : "190,188,178"},${0.15 + rnd(i + 2) * 0.25})`; c.lineWidth = 0.8 + rnd(i + 3) * 2; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 40) c.lineTo(x, y + Math.sin(x / 90 + i) * 2); c.stroke(); }
  for (let i = 0; i < 14; i++) { const x = rnd(i + 40) * w, y = rnd(i + 41) * h, L = 60 + rnd(i + 42) * 220; c.strokeStyle = "rgba(25,22,20,0.7)"; c.lineWidth = 1.5 + rnd(i + 43) * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y + (rnd(i + 44) - 0.5) * 10); c.stroke(); }   // cracks
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(90,120,70,${0.15 + rnd(i + 60) * 0.25})`; c.beginPath(); c.ellipse(rnd(i + 61) * w, rnd(i + 62) * h, 10 + rnd(i + 63) * 30, 4 + rnd(i + 64) * 8, 0, 0, 6.28); c.fill(); }   // moss/lichen
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(30,28,25,${rnd(i + 80) * 0.1})`; c.fillRect(rnd(i + 81) * w, rnd(i + 82) * h, 3, 1); }
});
export const FENCE_CORNERS = (() => { const out = []; for (let k = -9; k <= 9; k++) out.push([k * 2.4, FENCE_Z + (k % 2 ? 0.38 : -0.38)]); return out; })();
const fenceGeo = () => {
  const parts = [];
  // a split rail: an irregular 4–5-sided section (a quarter-split log), extruded along the rail, twisted a little, its ends slightly ragged
  const rail = (a, b, seed) => {
    const sh = new THREE.Shape(), r = 0.055 + rnd(seed) * 0.015;
    const pts = [[-r, -r * 0.6], [r * 0.9, -r * 0.75], [r * (0.7 + rnd(seed + 1) * 0.3), r * 0.55], [-r * 0.2, r * (0.8 + rnd(seed + 2) * 0.2)], [-r * (0.9 + rnd(seed + 3) * 0.2), r * 0.1]];
    sh.moveTo(...pts[0]); pts.slice(1).forEach((q) => sh.lineTo(...q)); sh.lineTo(...pts[0]);
    const L = a.distanceTo(b), g = new THREE.ExtrudeGeometry(sh, { depth: L, steps: 8, bevelEnabled: false });
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = p.getZ(i) / L, tw = (t - 0.5) * 0.25 * (rnd(seed + 5) - 0.5), sag = -0.035 * Math.sin(Math.PI * t); const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x * Math.cos(tw) - y * Math.sin(tw), x * Math.sin(tw) + y * Math.cos(tw) + sag, p.getZ(i)); }
    g.computeVertexNormals();
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getZ(i) / 2.6 + rnd(seed) * 0.5, uv.getY(i) * 0.5 + p.getX(i) * 4);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), b.clone().sub(a).normalize()); g.applyQuaternion(q); g.translate(a.x, a.y, a.z);
    parts.push(g.index ? g.toNonIndexed() : g);
  };
  // zig-zag panels: 5 rails a panel, each layer resting on the crossing rails of the neighbouring panels (heights alternate by half a rail)
  for (let k = 0; k < FENCE_CORNERS.length - 1; k++) {
    const [x0, z0] = FENCE_CORNERS[k], [x1, z1] = FENCE_CORNERS[k + 1], off = k % 2 ? 0.065 : 0;
    for (let L = 0; L < 5; L++) {
      const y = 0.09 + L * 0.13 + off + (rnd(k * 7 + L) - 0.5) * 0.02;
      const ext = 0.28 + rnd(k * 11 + L) * 0.12;   // the rail ends run past the corners (as real ones do)
      const d = new THREE.Vector3(x1 - x0, 0, z1 - z0).normalize();
      rail(new THREE.Vector3(x0, y, z0).addScaledVector(d, -ext), new THREE.Vector3(x1, y + (rnd(k * 13 + L) - 0.5) * 0.04, z1).addScaledVector(d, ext), k * 100 + L);
    }
  }
  // a weathered stake at every corner (leaning in), rough-sided
  FENCE_CORNERS.forEach(([x, z], k) => { const g = new THREE.CylinderGeometry(0.035, 0.05, 1.05, 5); g.rotateZ((rnd(k + 300) - 0.5) * 0.25); g.translate(x + 0.08, 0.5, z + 0.05); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 0.5); parts.push(g.toNonIndexed()); });
  return mergeGeometries(parts.map((g) => { const q = g.clone(); if (!q.attributes.normal) q.computeVertexNormals(); return q; }));
};
// the barn and the farmhouse far down the rows: board walls, gable roofs, a warm lit window
const Buildings = () => {
  const m = useMemo(() => ({ wall: new THREE.MeshStandardMaterial({ color: "#1E1616", roughness: 1, envMapIntensity: 0.1 }), roof: new THREE.MeshStandardMaterial({ color: "#0C0F14", roughness: 1, envMapIntensity: 0.1 }),
    house: new THREE.MeshStandardMaterial({ color: "#1C2028", roughness: 1, envMapIntensity: 0.1 }), win: new THREE.MeshBasicMaterial({ color: "#8A5426", toneMapped: false, fog: false }) }), []);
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
    _V.set(0.17 + Math.cos(a) * r, 0.004 + rnd(i * 7) * 0.004, -0.325 + Math.sin(a) * r);   // (rev 3: round the moved trunk)
    if (_V.x > 0.5 && _V.z > -0.45) _V.y = -1;   // keep the steps' and the crate's ground clear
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
    const bt = barkTexO(); bt.wrapS = bt.wrapT = THREE.RepeatWrapping;
    const rt = railTex(); rt.wrapS = rt.wrapT = THREE.RepeatWrapping;
    return {
      bark: new THREE.MeshStandardMaterial({ map: bt, bumpMap: bt, bumpScale: 2.5, roughness: 0.95, color: "#B8B0A6" }),
      card: new THREE.MeshStandardMaterial({ map: clusterTex(), alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.75, color: "#B9CDB2", emissive: new THREE.Color("#16301A"), emissiveIntensity: 0.25 }),
      apple: new THREE.MeshStandardMaterial({ color: "#9A2218", roughness: 0.35 }),
      fence: new THREE.MeshStandardMaterial({ map: rt, bumpMap: rt, bumpScale: 2, roughness: 0.95, color: "#C8C6BE" }),
      hills: new THREE.MeshStandardMaterial({ color: "#0F2540", roughness: 1.0 }),
      stars: new THREE.PointsMaterial({ size: 1.1, vertexColors: true, sizeAttenuation: true, fog: false, transparent: true, opacity: 0.85, depthWrite: false }),
      moon: new THREE.SpriteMaterial({ map: moonTex(), fog: false, depthWrite: false, transparent: true }),
      cloud: new THREE.SpriteMaterial({ map: cloudTex(), fog: false, depthWrite: false, transparent: true, opacity: 0.9 }),
      shade: new THREE.MeshBasicMaterial({ color: "#000000", transparent: true, opacity: 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    };
  }, []);
  // the canopy: leaf-cluster cards (each turned at random, two crossed planes so a cluster has volume from every side)
  const cards = useMemo(() => {
    const geo = (() => { const a = new THREE.PlaneGeometry(1, 1), b = new THREE.PlaneGeometry(1, 1); b.rotateY(Math.PI / 2); return mergeGeometries([a, b]); })();
    const m = new THREE.InstancedMesh(geo, M.card, G.cards.length);
    const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color();
    G.cards.forEach(([x, y, z, s, r], i) => { _V.set(x, y, z); _Q.setFromEuler(_E.set((r - 0.5) * 0.8, r * 6.28 + i, (rnd(i + 7) - 0.5) * 0.6)); _S.set(s, s * (0.8 + rnd(i + 3) * 0.4), s); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M); _C.setHSL(0.27 + rnd(i + 11) * 0.06, 0.25, 0.55 + rnd(i + 13) * 0.25); m.setColorAt(i, _C); });
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.userData.noShadow = true; return m;
  }, []);
  const apples = useMemo(() => {
    const list = [...G.apples, ...G.ground], m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.042, 12, 9), M.apple, list.length);
    const _M = new THREE.Matrix4(); list.forEach((p, i) => { _M.makeTranslation(p[0], p[1], p[2]); m.setMatrixAt(i, _M); }); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; return m;
  }, []);
  // the fence's feet: soft contact shadows and tufts of grass at every corner
  const feet = useMemo(() => {
    const blade = new THREE.PlaneGeometry(0.012, 0.3, 1, 3); blade.translate(0, 0.15, 0);
    const N = FENCE_CORNERS.length * 40, m = new THREE.InstancedMesh(blade, new THREE.MeshStandardMaterial({ color: "#5E7F58", roughness: 0.8, side: THREE.DoubleSide }), N);
    const _M = new THREE.Matrix4(), _Q = new THREE.Quaternion(), _E = new THREE.Euler(), _V = new THREE.Vector3(), _S = new THREE.Vector3(), _C = new THREE.Color();
    let i = 0; FENCE_CORNERS.forEach(([x, z], k) => { for (let q = 0; q < 40; q++, i++) { _V.set(x + (rnd(i) - 0.5) * 0.5, 0, z + (rnd(i + 1) - 0.5) * 0.5); _Q.setFromEuler(_E.set((rnd(i + 2) - 0.5) * 0.7, rnd(i + 3) * 6.28, (rnd(i + 4) - 0.5) * 0.7)); const s = 0.6 + rnd(i + 5); _S.set(s, s, s); _M.compose(_V, _Q, _S); m.setMatrixAt(i, _M); _C.setHSL(0.22 + rnd(i + 6) * 0.08, 0.35, 0.22 + rnd(i + 7) * 0.12); m.setColorAt(i, _C); } });
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.frustumCulled = false; m.userData.noShadow = true; return m;
  }, []);
  const fence = useMemo(fenceGeo, []), hills = useMemo(hillsGeo, []), stars = useMemo(skyStuff, []);
  return (
    <group>
      <mesh geometry={G.wood} material={M.bark} />
      <primitive object={cards} />
      <primitive object={apples} />
      <mesh geometry={fence} material={M.fence} />
      {FENCE_CORNERS.map(([x, z], k) => <mesh key={k} position={[x, 0.002, z]} rotation-x={-Math.PI / 2} material={M.shade} userData={{ noShadow: true }}><circleGeometry args={[0.32, 20]} /></mesh>)}
      <primitive object={feet} />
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
