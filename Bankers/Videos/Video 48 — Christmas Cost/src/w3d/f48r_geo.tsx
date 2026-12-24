// @ts-nocheck
// ★ V48 revision 1, builder F — small making helpers shared by the suitcase and the front hall's things: real thread stitches along a seam, fleece (shearling) tufts,
//   a rounded shell raised over a foot-shaped outline, soft tubes. All deterministic, metre UVs.
import React, { useMemo } from "react";
import * as THREE from "three";
import { rnd } from "./kit";
import { worldUV } from "./ceq_kit";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Parts } from "./ceq_kit";
import { paper } from "./f48_gifts";
import { plain, pbr, grain } from "./f48_pbr";

// two more fabrics that public/tex already holds (Poly Haven, CC0): start loading with the module, as f48_pbr does
if (typeof window !== "undefined" && typeof document !== "undefined" && typeof document.createElementNS === "function") for (const n of ["curly_teddy_natural", "knitted_fleece"]) pbr(n, 1);

export const V3 = (p) => new THREE.Vector3(...p);
export const curve = (pts, closed = false) => new THREE.CatmullRomCurve3(pts.map(V3), closed, "centripetal");
export const tube = (pts, r, seg = 60, rs = 10, closed = false) => { const g = new THREE.TubeGeometry(curve(pts, closed), seg, r, rs, closed), L = curve(pts, closed).getLength(), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L, uv.getY(i) * 6.283 * r); return g; };
let ST_G = null;
const stG = () => (ST_G ??= (() => { const g = new THREE.CapsuleGeometry(0.5, 1.6, 4, 8); g.rotateZ(Math.PI / 2); g.scale(1 / 2.6, 1, 0.62); return g; })());   // unit length along x, y across, z = the normal
/** seams: [{ pts: [[x,y,z]…] , n: [x,y,z] | (p, t) => normal, closed }] → thread stitches of length L every `pitch` */
export const Stitches = ({ seams, L = 0.0038, pitch = 0.0062, r = 0.00042, color = "#D8BC8E", deps = [] }) => {
  const o = useMemo(() => {
    const M = [], b = new THREE.Matrix4(), q = new THREE.Quaternion();
    for (const s of seams) {
      const cv = s.straight ? new THREE.LineCurve3(V3(s.pts[0]), V3(s.pts[1])) : curve(s.pts, !!s.closed), len = cv.getLength(), n = Math.max(1, Math.floor(len / pitch));
      for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, p = cv.getPointAt(u), t = cv.getTangentAt(u), N0 = V3(typeof s.n === "function" ? s.n(p, t) : s.n).normalize(), B = N0.clone().cross(t).normalize(), N = t.clone().cross(B).normalize(); b.makeBasis(t, B, N); q.setFromRotationMatrix(b); M.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(L, r * 2, r * 2))); }
    }
    const o = new THREE.InstancedMesh(stG(), plain(color, 0.85), M.length); M.forEach((m, i) => o.setMatrixAt(i, m)); o.frustumCulled = false; o.userData.noShadow = true; return o;
  }, deps);
  return <primitive object={o} />;
};
/** the shearling: hundreds of small overlapping curls on a surface. list: [x, y, z, nx, ny, nz, size] */
let TF = null;
const tuftG = () => (TF ??= (() => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.16 * Math.sin(x * 6 + y * 5) * Math.cos(z * 7 - y * 4) + 0.09 * Math.sin(z * 13 + x * 11); p.setXYZ(i, x * k, y * k, z * k * 0.72); } g.computeVertexNormals(); return worldUV(g); })());
export const Tufts = ({ list, color = "#F4EAD8", deps = [] }) => {
  const o = useMemo(() => {
    const m = grain("curly_teddy_natural", 1.1, { color: "#FFFFFF", rough: 1, ns: 1.3, env: 0.25 }), o = new THREE.InstancedMesh(tuftG(), m, list.length), c = new THREE.Color(), base = new THREE.Color(color), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
    list.forEach(([x, y, z, a, b, d, s], i) => { q.setFromUnitVectors(Z, new THREE.Vector3(a, b, d).normalize()); q2.setFromAxisAngle(Z, rnd(i * 3) * 6.283); q.multiply(q2); const k = s * (0.7 + 0.65 * rnd(i * 7)); o.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(k, k * (0.8 + 0.3 * rnd(i * 5)), k))); c.copy(base).multiplyScalar(0.84 + 0.18 * rnd(i * 11)); o.setColorAt(i, c); });
    o.frustumCulled = false; return o;
  }, deps);
  return <primitive object={o} />;
};
/** tufts all round a tube path: rings of n, radius r */
export const tuftTube = (pts, r, { closed = false, step = 0.0042, n = 7, size = 0.0046, half = null } = {}) => {
  const cv = curve(pts, closed), len = cv.getLength(), N = Math.round(len / step), fr = cv.computeFrenetFrames(N, closed), out = [];
  for (let i = 0; i < (closed ? N : N + 1); i++) { const p = cv.getPointAt(i / N); for (let j = 0; j < n; j++) { const a = (j / n) * 6.283 + (i % 2) * (3.14 / n) + (rnd(i * 13 + j) - 0.5) * 0.5, d = fr.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[i], Math.sin(a)); if (half && !half(d, p)) continue; const k = r * (0.84 + 0.32 * rnd(i * 5 + j * 17)); out.push([p.x + d.x * k, p.y + d.y * k, p.z + d.z * k, d.x, d.y, d.z, size]); } }
  return out;
};
/** a parcel w × h × d on y = 0: patterned paper with the ends folded in (two flaps, a crease), a ribbon both ways with its woven edges, optionally a tied bow */
export const Parcel = ({ s: [w, h, d], paper: pk, ribbon = "#B3202C", rw = 0.0085, bow = 0 }) => {
  const G = useMemo(() => {
    const P = new Parts(), t = 0.0009; P.geo("p", worldUV(new RoundedBoxGeometry(w, h, d, 3, 0.0018)).translate(0, h / 2, 0));
    for (const q of [-1, 1]) for (const [y0, y1] of [[h * 0.98, h * 0.42], [h * 0.02, h * 0.56]]) { const f = new THREE.Shape(); f.moveTo(-d / 2 + 0.001, y0); f.lineTo(d / 2 - 0.001, y0); f.lineTo(d * 0.17, y1); f.lineTo(-d * 0.17, y1); f.closePath(); const g = new THREE.ExtrudeGeometry(f, { depth: 0.0005, bevelEnabled: false }); g.rotateY(q * Math.PI / 2); g.translate(q * (w / 2 + (y0 > y1 ? 0.0006 : 0.0001)), 0, 0); P.geo("p", worldUV(g)); }
    const b = rw; P.box("r", -b, b, -0.0002, h + t, -d / 2 - t, d / 2 + t, 0.0004); P.box("r", -w / 2 - 2 * t, w / 2 + 2 * t, -0.0002, h + 0.8 * t, -b, b, 0.0004);
    for (const q of [-1, 1]) { P.box("e", q * b * 0.86 - 0.0005, q * b * 0.86 + 0.0005, h + t, h + t + 0.0003, -d / 2, d / 2); P.box("e", q * b * 0.86 - 0.0005, q * b * 0.86 + 0.0005, 0, h, d / 2 + t, d / 2 + t + 0.0003); }
    if (bow) { for (const [a, k] of [[0.35, 1], [Math.PI + 0.25, 1], [1.9, 0.62], [Math.PI + 1.75, 0.62]]) { const pos = [], uv = [], idx = [], n = 26, hw = b * 0.95 * (k < 1 ? 0.8 : 1); for (let i = 0; i <= n; i++) { const u = i / n * 6.283, r = bow * k * 0.5 * (1 - Math.cos(u)), y = h + 0.004 + bow * 0.36 * k * Math.sin(u) * Math.sin(u / 2) + bow * 0.13 * (1 - Math.cos(u)), q = hw * (0.42 + 0.58 * Math.min(1, r / (bow * 0.45))); for (const v of [-1, -0.33, 0.33, 1]) { pos.push(r, y - 0.0016 * (v * v), v * q); uv.push(i * bow * 0.1, v * q); } if (i < n) for (let j = 0; j < 3; j++) { const c = i * 4 + j; idx.push(c, c + 1, c + 4, c + 1, c + 5, c + 4); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.rotateY(a); g.computeVertexNormals(); P.geo("b", g); }
      for (const [a, L] of [[2.55, 1.5], [-0.62, 1.7]]) { const pos = [], uv = [], idx = [], n = 14; for (let i = 0; i <= n; i++) { const u = i / n, r = u * bow * L, y = h + 0.0022 + bow * 0.12 * Math.sin(u * 3.1) * (1 - u * 0.4); for (const v of [-1, 1]) { pos.push(r + (i === n && v > 0 ? 0.004 : 0), y, v * b * 0.85); uv.push(r, v * b); } if (i < n) { const c = i * 2; idx.push(c, c + 1, c + 2, c + 1, c + 3, c + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.rotateY(a); g.computeVertexNormals(); P.geo("b", g); }
      const k = new THREE.SphereGeometry(b * 0.95, 18, 12); k.scale(1, 0.72, 1.1); k.translate(0, h + 0.005, 0); P.geo("b", worldUV(k)); }
    return P.build();
  }, []);
  const rm = grain("Fabric030", 0.028, { color: ribbon, rough: 0.62, ns: 0.3, env: 0.5 }), two = useMemo(() => { const m = rm.clone(); m.side = THREE.DoubleSide; return m; }, [rm]);
  return <><mesh geometry={G.p} material={paper(pk)} /><mesh geometry={G.r} material={rm} /><mesh geometry={G.e} material={plain("#D9B45C", 0.45, 0.4)} />{G.b && <mesh geometry={G.b} material={two} />}</>;
};
