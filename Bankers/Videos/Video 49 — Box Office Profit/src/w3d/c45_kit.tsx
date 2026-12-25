// @ts-nocheck
// ★ V45 builder C — small geometry helpers for the records room and the recorder (copied/adapted from V41's d_mould / d_envfix / d_fakeshade
//   into this builder's own file, so the stations depend on nothing but kit / mx / p45_props / h_tex).
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { blobTex, rectTex } from "./c45_tex";

// a mitred rectangular moulding: each profile point [d, h] is a rectangle inset d from the outer W × H edge, standing h proud (+z)
export const rframe = (W, H, prof, { cap = false } = {}) => {
  const pos = [], uv = [], idx = [];
  const corner = (d) => [[-W / 2 + d, -H / 2 + d], [W / 2 - d, -H / 2 + d], [W / 2 - d, H / 2 - d], [-W / 2 + d, H / 2 - d]];
  const put = (x, y, z) => { pos.push(x, y, z); uv.push(x / W + 0.5, y / H + 0.5); return pos.length / 3 - 1; };
  for (let s = 0; s < 4; s++) {
    const base = pos.length / 3;
    for (const [d, h] of prof) { const c = corner(d), A = c[s], B = c[(s + 1) % 4]; put(A[0], A[1], h); put(B[0], B[1], h); }
    for (let i = 0; i < prof.length - 1; i++) { const a0 = base + i * 2, b0 = a0 + 1, a1 = a0 + 2, b1 = a0 + 3; idx.push(a0, b0, b1, a0, b1, a1); }
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  if (cap) {
    const [d, h] = prof[prof.length - 1], c = corner(d);
    const cg = new THREE.BufferGeometry(), p = [], u = [];
    for (const [x, y] of c) { p.push(x, y, h); u.push(x / W + 0.5, y / H + 0.5); }
    cg.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); cg.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); cg.setIndex([0, 1, 2, 0, 2, 3]);
    cg.computeVertexNormals();
    g = mergeGeometries([g.toNonIndexed(), cg.toNonIndexed()]);
  }
  return g;
};
// a straight moulding along x: profile points [z, y] (z out of the wall, y up), extruded over len
export const runX = (prof, len) => {
  const pos = [], uv = [], idx = [];
  let acc = 0; const vs = [0]; for (let i = 1; i < prof.length; i++) { acc += Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]); vs.push(acc); }
  for (let i = 0; i < prof.length; i++) { const [z, y] = prof[i]; pos.push(-len / 2, y, z, len / 2, y, z); uv.push(0, vs[i] / acc, len, vs[i] / acc); }
  for (let i = 0; i < prof.length - 1; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, d, a, d, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
// ── a bag of geometry per material, merged into one mesh each ────────────────────────────────
const strip = (g) => { const n = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(n.attributes)) if (k !== "position" && k !== "normal" && k !== "uv") n.deleteAttribute(k); if (!n.attributes.uv) n.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); if (!n.attributes.normal) n.computeVertexNormals(); return n; };
export class Bag {
  constructor() { this.m = {}; }
  // add a geometry under a material key at a position / rotation / scale
  add(key, geo, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const g = strip(geo);
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...(typeof s === "number" ? [s, s, s] : s))));
    (this.m[key] ??= []).push(g); return this;
  }
  geos() { const o = {}; for (const k of Object.keys(this.m)) o[k] = mergeGeometries(this.m[k]); return o; }
}
export const Meshes = ({ geos, mats, noShadow }) => <>{Object.keys(geos).map((k) => <mesh key={k} geometry={geos[k]} material={mats[k]} castShadow={!noShadow} receiveShadow userData={noShadow ? { noShadow: true } : undefined} />)}</>;
// primitives (all centred unless said): a bevelled box, a cylinder along y / x / z, a lathe, a sphere, a tube
export const rbox = (w, h, d, r = 0.004, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 1e-5, h / 2 - 1e-5, d / 2 - 1e-5));
export const cyl = (r, h, seg = 48, r2 = r) => new THREE.CylinderGeometry(r2, r, h, seg);
export const lathe = (pts, seg = 48) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg);
export const ball = (r, seg = 32) => new THREE.SphereGeometry(r, seg, Math.round(seg * 0.6));
export const tube = (pts, r, seg = 48, rs = 12) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, rs, false);
// a knurled knob (axis y, base at y 0): a fluted barrel between two bevelled rims, a domed cap
export const knob = (r, h, flutes = 28) => {
  const parts = [lathe([[0, 0], [r * 0.82, 0], [r, h * 0.1], [r, h * 0.2], [r * 0.9, h * 0.24], [r * 0.9, h * 0.76], [r, h * 0.8], [r, h * 0.9], [r * 0.8, h], [0, h * 1.04]], 48)];
  for (let k = 0; k < flutes; k++) { const a = (k / flutes) * Math.PI * 2, g = new THREE.CylinderGeometry(r * 0.07, r * 0.07, h * 0.5, 8); g.translate(Math.cos(a) * r * 0.9, h * 0.5, Math.sin(a) * r * 0.9); parts.push(g); }
  return mergeGeometries(parts.map(strip));
};
// a slotted screw head (axis z, head toward +z)
export const screw = (r = 0.004) => { const h = lathe([[0, 0], [r, 0], [r, r * 0.3], [r * 0.7, r * 0.6], [0, r * 0.7]], 20); h.rotateX(Math.PI / 2); return h; };
// ── material.envMapIntensity only counts when the material carries the scene's environment itself (three r169) ──
import { useThree } from "@react-three/fiber";
export const useEnvFix = (materials) => {
  const { scene } = useThree();
  useFrame(() => { const env = scene.environment; if (!env) return; for (const m of materials) if (m && m.envMap !== env) { m.envMap = env; m.needsUpdate = true; } }, -2);
};
// the house key's shadow bias is set for big boxes; for this 1.2-m box the nib, the rods and the flags need a fine one
export const KeyShadowTune = ({ normalBias = 0.0035, bias = -0.0003 }) => {
  const ref = useRef();
  useFrame(() => {
    const st = ref.current?.parent?.parent; if (!st) return;
    st.children.forEach((o) => { if (o.isDirectionalLight && o.castShadow) { o.shadow.normalBias = normalBias; o.shadow.bias = bias; } });
  }, -2);
  return <group ref={ref} />;
};
// ── fake contact shadows: soft dark quads lying on a horizontal surface (one mesh per kind) ───
export const Contact = ({ list }) => {
  const ms = useMemo(() => {
    const out = [];
    for (const kind of ["blob", "rect"]) {
      const L = list.filter((q) => (q.kind ?? "rect") === kind); if (!L.length) continue;
      const pos = [], uv = [], col = [], idx = [];
      L.forEach((q, i) => {
        const [x, y, z] = q.p, w = q.w / 2, d = q.d / 2;
        pos.push(x - w, y, z + d, x + w, y, z + d, x + w, y, z - d, x - w, y, z - d); uv.push(0, 0, 1, 0, 1, 1, 0, 1);
        for (let j = 0; j < 4; j++) col.push(0, 0, 0, q.k ?? 0.5);
        const b = i * 4; idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 4)); g.setIndex(idx);
      const m = new THREE.MeshBasicMaterial({ map: kind === "blob" ? blobTex() : rectTex(), vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 2; mesh.userData.noShadow = true; out.push(mesh);
    }
    return out;
  }, []);
  return <>{ms.map((m, i) => <primitive key={i} object={m} />)}</>;
};
