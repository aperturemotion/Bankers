// @ts-nocheck
// ★ V41 rev 1 (builder C) — geometry helpers for the boardroom's detailed objects (plates, case, chairs, vault, time lock, sconces).
//   Every frame / bezel is ONE extruded mesh with a bevel (no stacked bars meeting at the corners: those coplanar corner faces were the
//   "glitching corners" Timur saw at 26 s), every inlay sits ≥ 1.5 mm proud of / ≥ 3 mm recessed behind the face it decorates.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const rbox = (w, h, d, r = 0.01, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.max(1e-4, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4)));
const rrect = (path, x0, y0, x1, y1, r) => {
  r = Math.min(r, (x1 - x0) / 2 - 1e-5, (y1 - y0) / 2 - 1e-5);
  path.moveTo(x0 + r, y0); path.lineTo(x1 - r, y0); path.quadraticCurveTo(x1, y0, x1, y0 + r); path.lineTo(x1, y1 - r); path.quadraticCurveTo(x1, y1, x1 - r, y1);
  path.lineTo(x0 + r, y1); path.quadraticCurveTo(x0, y1, x0, y1 - r); path.lineTo(x0, y0 + r); path.quadraticCurveTo(x0, y0, x0 + r, y0);
  return path;
};
/** a rectangular frame (outer w × h, border b) of depth d, bevelled: ONE mesh, centred, its front face at z = +d/2 (+ bevel) */
export const frameGeo = (w, h, b, d, bev = 0.002, r = 0.004) => {
  const s = rrect(new THREE.Shape(), -w / 2 + bev, -h / 2 + bev, w / 2 - bev, h / 2 - bev, r);
  s.holes.push(rrect(new THREE.Path(), -w / 2 + b - bev, -h / 2 + b - bev, w / 2 - b + bev, h / 2 - b + bev, r * 0.5));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-4, d - 2 * bev), bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -(d - 2 * bev) / 2); g.computeVertexNormals();
  return g;
};
/** a round bezel ring (outer R, inner r) of depth d, bevelled, its axis along z, centred */
export const ringGeo = (R, r, d, bev = 0.0015, seg = 64) => {
  const s = new THREE.Shape(); s.absarc(0, 0, R - bev, 0, Math.PI * 2, false);
  const h = new THREE.Path(); h.absarc(0, 0, r + bev, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-4, d - 2 * bev), bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: seg });
  g.translate(0, 0, -(d - 2 * bev) / 2); g.computeVertexNormals();
  return g;
};
/** a bevelled slab (w × h, depth d): a plate / panel whose front face carries a map (planar UVs over the front, 0..1) */
export const slabGeo = (w, h, d, bev = 0.0015, r = 0.002) => {
  const s = rrect(new THREE.Shape(), -w / 2 + bev, -h / 2 + bev, w / 2 - bev, h / 2 - bev, r);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-4, d - 2 * bev), bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * bev) / 2);
  // planar UVs from x, y (the front reads the whole map)
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h);
  uv.needsUpdate = true; g.computeVertexNormals();
  return g;
};
/** a lathe from [r, y] pairs (a turned part: a foot, a finial, a fitter) */
export const latheGeo = (pts, seg = 40) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
/** an extruded profile: a 2-D polygon [[u, v] …] in the (z, y) plane, extruded along x over length L, centred on x */
export const profileGeo = (pts, L, bev = 0.0015) => {
  const s = new THREE.Shape(); pts.forEach(([u, v], i) => (i ? s.lineTo(u, v) : s.moveTo(u, v)));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(1e-4, L - 2 * bev), bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 2 });
  // shape x → world z, shape y → world y, extrusion → world −x
  g.rotateY(-Math.PI / 2); g.translate((L - 2 * bev) / 2, 0, 0); g.computeVertexNormals();
  return g;
};
/** a tube along a polyline / curve of points (piping, a sconce's arm, a bail handle) */
export const tubeGeo = (pts, r, seg = 48, rs = 10, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, "centripetal"), seg, r, rs, closed);
/** a rounded-rect loop of points (piping round a cushion's face), in the xy plane at z */
export const rrectPts = (w, h, r, z = 0, n = 6) => {
  const out = [], cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI], [w / 2 - r, -h / 2 + r, 1.5 * Math.PI]];
  cs.forEach(([cx, cy, a0]) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * (Math.PI / 2); out.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]); } });
  return out;
};
