// @ts-nocheck
// ★ V45 v5 builder H — geometry helpers: boxes and planes whose UVs are in METRES / tile (so one PBR map keeps its real scale on
//   every face of every size: a brick stays a brick), rivet rows, a rounded slab.
import * as THREE from "three";

const gcache = new Map();
/** BoxGeometry with UVs scaled so 1 uv = `tile` metres on every face */
export const uvBox = (w, h, d, tile = 1) => {
  const k = `b${w}|${h}|${d}|${tile}`;
  if (gcache.has(k)) return gcache.get(k);
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  // faces: +x, -x (u: d, v: h), +y, -y (u: w, v: d), +z, -z (u: w, v: h)
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const j = f * 4 + i; uv.setXY(j, uv.getX(j) * dims[f][0] / tile, uv.getY(j) * dims[f][1] / tile); }
  uv.needsUpdate = true;
  gcache.set(k, g);
  return g;
};
export const uvPlane = (w, h, tile = 1, offU = 0, offV = 0) => {
  const k = `p${w}|${h}|${tile}|${offU}|${offV}`;
  if (gcache.has(k)) return gcache.get(k);
  const g = new THREE.PlaneGeometry(w, h);
  const uv = g.attributes.uv;
  for (let j = 0; j < uv.count; j++) uv.setXY(j, uv.getX(j) * w / tile + offU, uv.getY(j) * h / tile + offV);
  uv.needsUpdate = true;
  gcache.set(k, g);
  return g;
};
/** a rounded-edge slab (ExtrudeGeometry with a bevel), centred, w × h in x/y, depth d in z */
export const slab = (w, h, d, r = 0.01, seg = 3) => {
  const k = `s${w}|${h}|${d}|${r}`;
  if (gcache.has(k)) return gcache.get(k);
  const s = new THREE.Shape(), x = -w / 2 + r, y = -h / 2 + r, W = w - 2 * r, H = h - 2 * r;
  s.moveTo(x, y); s.lineTo(x + W, y); s.lineTo(x + W, y + H); s.lineTo(x, y + H); s.lineTo(x, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: seg, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  g.computeVertexNormals();
  gcache.set(k, g);
  return g;
};
/** rivet heads along polylines: pts = [[x,y,z], ...] (each a single rivet position) → one InstancedMesh (static) */
export const rivets = (pts, mat, r = 0.0075, axis = "z") => {
  const g = new THREE.SphereGeometry(r, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2); else if (axis === "x") g.rotateZ(-Math.PI / 2); else if (axis === "-x") g.rotateZ(Math.PI / 2);
  g.scale(1, 1, 1);
  const m = new THREE.InstancedMesh(g, mat, pts.length);
  const M = new THREE.Matrix4();
  pts.forEach((p, i) => { m.setMatrixAt(i, M.clone().makeTranslation(p[0], p[1], p[2])); });
  m.instanceMatrix.needsUpdate = true;
  return m;
};
export const line = (a, b, step) => { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step)); const out = []; for (let i = 0; i <= n; i++) out.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, a[2] + (b[2] - a[2]) * i / n]); return out; };
